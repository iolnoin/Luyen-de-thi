import { QuestionInputSchema } from "./schemas";
import type { QuestionSeedInput } from "./types";

export interface TextParseResult {
  questions: QuestionSeedInput[];
  errors: { blockIndex: number; line: number; message: string }[];
}

/**
 * Parses a structured plain-text exam template into validated QuestionSeedInput objects.
 *
 * Supported formats per block (blocks separated by blank lines or starting with "Câu <n>:"):
 * 1) Single / Multi Choice:
 *    Câu 1: Nội dung câu hỏi?
 *    *A. Đáp án đúng
 *    B. Đáp án sai
 *    *C. Đáp án đúng 2 (nếu có >= 2 dấu * sẽ tự nhận là MULTI_CHOICE)
 *    D. Đáp án sai
 *
 * 2) True / False ([TF]):
 *    Câu 2 [TF]: Chỉ ra các phát biểu đúng/sai:
 *    1) Phát biểu 1 [Đ]
 *    2) Phát biểu 2 [S]
 *
 * 3) Fill in the blank ([FILL]):
 *    Câu 3 [FILL]: Phần trước ___ phần sau
 *    *Đáp án đúng | Phương án nhiễu 1 | Phương án nhiễu 2
 */
export function parseQuestionTemplateText(rawText: string, startOrder = 1): TextParseResult {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const blocks: { startLine: number; lines: string[] }[] = [];
  let current: { startLine: number; lines: string[] } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    const isHeader = /^(Câu\s+\d+|Q\d+)\s*(\[[^\]]+\])?\s*:/i.test(trimmed);

    if (isHeader) {
      if (current && current.lines.length > 0) {
        blocks.push(current);
      }
      current = { startLine: i + 1, lines: [trimmed] };
    } else if (trimmed.length === 0) {
      if (current && current.lines.length > 0) {
        blocks.push(current);
        current = null;
      }
    } else {
      if (!current) {
        current = { startLine: i + 1, lines: [trimmed] };
      } else {
        current.lines.push(trimmed);
      }
    }
  }
  if (current && current.lines.length > 0) {
    blocks.push(current);
  }

  const questions: QuestionSeedInput[] = [];
  const errors: { blockIndex: number; line: number; message: string }[] = [];
  let orderCounter = startOrder;

  blocks.forEach((block, idx) => {
    const blockIndex = idx + 1;
    const firstLine = block.lines[0];
    const headerMatch = firstLine.match(/^(?:(?:Câu\s+\d+|Q\d+)\s*(?:\[([^\]]+)\])?\s*:\s*)(.*)$/i);

    const tag = headerMatch?.[1]?.toUpperCase().trim() ?? "";
    let prompt = headerMatch ? headerMatch[2].trim() : firstLine;
    const bodyLines = block.lines.slice(1);

    // Collect extra prompt lines before options/statements/fill line
    const contentLines: string[] = [];
    for (const l of bodyLines) {
      const isOption = /^\*?\s*[A-F][.)]\s+/i.test(l);
      const isStatement = /^\d+[.)]\s+.*\[(Đ|D|S|TRUE|FALSE)\]\s*$/i.test(l);
      const isFill = tag === "FILL" && l.includes("|");
      if (isOption || isStatement || isFill || contentLines.length > 0) {
        contentLines.push(l);
      } else if (/^Ghi chú:|^HD:|^Hướng dẫn:/i.test(l)) {
        contentLines.push(l);
      } else {
        prompt = prompt ? `${prompt}\n${l}` : l;
      }
    }

    if (!prompt) {
      errors.push({ blockIndex, line: block.startLine, message: "Thiếu nội dung câu hỏi" });
      return;
    }

    // Check instruction line if any
    let instruction: string | null = null;
    const filteredLines: string[] = [];
    for (const l of contentLines) {
      const instMatch = l.match(/^(?:HD|Hướng dẫn|Ghi chú)\s*:\s*(.+)$/i);
      if (instMatch) {
        instruction = instMatch[1].trim();
      } else {
        filteredLines.push(l);
      }
    }

    try {
      if (tag === "TF" || filteredLines.some((l) => /^\d+[.)]\s+.*\[(Đ|D|S|TRUE|FALSE)\]\s*$/i.test(l))) {
        const statements: { id: string; text: string }[] = [];
        const map: Record<string, boolean> = {};
        filteredLines.forEach((l, sIdx) => {
          const m = l.match(/^(?:\d+[.)]\s*)?(.+?)\s*\[(Đ|D|S|TRUE|FALSE)\]\s*$/i);
          if (m) {
            const id = String(sIdx + 1);
            statements.push({ id, text: m[1].trim() });
            const flag = m[2].toUpperCase();
            map[id] = flag === "Đ" || flag === "D" || flag === "TRUE";
          }
        });

        const candidate: QuestionSeedInput = {
          order: orderCounter++,
          type: "TRUE_FALSE",
          prompt,
          instruction: instruction ?? "Chọn Đúng hoặc Sai cho mỗi phát biểu",
          payload: { statements },
          answer: { map },
        };
        const parsed = QuestionInputSchema.safeParse(candidate);
        if (!parsed.success) {
          errors.push({ blockIndex, line: block.startLine, message: parsed.error.issues[0]?.message ?? "Dữ liệu Đúng/Sai không hợp lệ" });
          orderCounter--;
          return;
        }
        questions.push(candidate);
        return;
      }

      if (tag === "FILL" || prompt.includes("___")) {
        const parts = prompt.split("___");
        if (parts.length < 2) {
          errors.push({ blockIndex, line: block.startLine, message: "Câu điền chỗ trống phải chứa ký hiệu ___" });
          return;
        }
        const chipLine = filteredLines[0] ?? "";
        const rawChips = chipLine
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean);

        let correctChipId = "";
        const chips = rawChips.map((raw, cIdx) => {
          const id = `c${cIdx + 1}`;
          const isCorrect = raw.startsWith("*");
          const text = isCorrect ? raw.slice(1).trim() : raw;
          if (isCorrect) correctChipId = id;
          return { id, text };
        });

        const candidate: QuestionSeedInput = {
          order: orderCounter++,
          type: "DRAG_FILL",
          prompt: "Kéo thả đáp án đúng vào chỗ trống:",
          instruction,
          payload: {
            textBefore: parts[0],
            textAfter: parts.slice(1).join("___"),
            chips,
          },
          answer: { correctChipId },
        };
        const parsed = QuestionInputSchema.safeParse(candidate);
        if (!parsed.success) {
          errors.push({ blockIndex, line: block.startLine, message: parsed.error.issues[0]?.message ?? "Dữ liệu điền chỗ trống không hợp lệ" });
          orderCounter--;
          return;
        }
        questions.push(candidate);
        return;
      }

      // Default: SINGLE_CHOICE or MULTI_CHOICE
      const options: { id: string; text: string }[] = [];
      const correctIds: string[] = [];

      for (const l of filteredLines) {
        const m = l.match(/^(\*)?\s*([A-F])[.)]\s+(.+)$/i);
        if (m) {
          const id = m[2].toUpperCase();
          const text = m[3].trim();
          options.push({ id, text });
          if (m[1] === "*") {
            correctIds.push(id);
          }
        }
      }

      if (options.length < 2) {
        errors.push({ blockIndex, line: block.startLine, message: "Cần ít nhất 2 phương án A, B..." });
        return;
      }
      if (correctIds.length === 0) {
        errors.push({ blockIndex, line: block.startLine, message: "Chưa đánh dấu đáp án đúng bằng dấu * (ví dụ: *A. ...)" });
        return;
      }

      const isMulti = tag === "N" || tag === "MULTI" || correctIds.length > 1;
      const candidate: QuestionSeedInput = isMulti
        ? {
            order: orderCounter++,
            type: "MULTI_CHOICE",
            prompt,
            instruction: instruction ?? `Chọn ${correctIds.length} phương án đúng nhất`,
            payload: { options, selectCount: correctIds.length },
            answer: { correctIds },
          }
        : {
            order: orderCounter++,
            type: "SINGLE_CHOICE",
            prompt,
            instruction,
            payload: { options },
            answer: { correctId: correctIds[0] },
          };

      const parsed = QuestionInputSchema.safeParse(candidate);
      if (!parsed.success) {
        errors.push({ blockIndex, line: block.startLine, message: parsed.error.issues[0]?.message ?? "Dữ liệu câu hỏi không hợp lệ" });
        orderCounter--;
        return;
      }
      questions.push(candidate);
    } catch (e) {
      errors.push({
        blockIndex,
        line: block.startLine,
        message: e instanceof Error ? e.message : "Lỗi phân tích câu hỏi",
      });
    }
  });

  return { questions, errors };
}
