import { describe, expect, it } from "vitest";
import { parseQuestionTemplateText } from "../src/lib/exam/text-parser";

describe("parseQuestionTemplateText", () => {
  it("parses single choice, multi choice, true/false, and fill questions", () => {
    const raw = `
Câu 1: Triết học ra đời từ đâu?
*A. Từ thực tiễn
B. Từ suy tư

Câu 2: Chọn 2 ý đúng?
*A. Ý 1
B. Ý 2
*C. Ý 3

Câu 3 [TF]: Nhận định đúng sai:
1) Ý một [Đ]
2) Ý hai [S]

Câu 4 [FILL]: Triết học là ___ của con người.
*thế giới quan | tôn giáo | nghệ thuật
`;
    const res = parseQuestionTemplateText(raw);
    expect(res.errors).toHaveLength(0);
    expect(res.questions).toHaveLength(4);
    expect(res.questions[0].type).toBe("SINGLE_CHOICE");
    expect(res.questions[1].type).toBe("MULTI_CHOICE");
    expect(res.questions[2].type).toBe("TRUE_FALSE");
    expect(res.questions[3].type).toBe("DRAG_FILL");
  });

  it("reports line errors when missing * marker", () => {
    const raw = `
Câu 1: Thiếu đáp án đúng?
A. Đáp án 1
B. Đáp án 2
`;
    const res = parseQuestionTemplateText(raw);
    expect(res.questions).toHaveLength(0);
    expect(res.errors).toHaveLength(1);
  });
});
