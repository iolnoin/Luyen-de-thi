import { z } from "zod";

export const QuestionTypeEnum = z.enum([
  "SINGLE_CHOICE",
  "MULTI_CHOICE",
  "TRUE_FALSE",
  "DRAG_CATEGORIZE",
  "DRAG_MATCH",
  "DRAG_FILL",
]);

export const ChoiceOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

export const DragChipSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

export const SingleChoicePayloadSchema = z.object({
  options: z.array(ChoiceOptionSchema).min(2),
});
export const SingleChoiceAnswerSchema = z.object({
  correctId: z.string().min(1),
});

export const MultiChoicePayloadSchema = z.object({
  options: z.array(ChoiceOptionSchema).min(2),
  selectCount: z.number().int().min(2),
});
export const MultiChoiceAnswerSchema = z.object({
  correctIds: z.array(z.string().min(1)).min(2),
});

export const TrueFalsePayloadSchema = z.object({
  statements: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
      })
    )
    .min(1),
});
export const TrueFalseAnswerSchema = z.object({
  map: z.record(z.string(), z.boolean()),
});

export const DragCategorizePayloadSchema = z.object({
  columns: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
      })
    )
    .min(2),
  chips: z.array(DragChipSchema).min(1),
});
export const DragCategorizeAnswerSchema = z.object({
  columnMap: z.record(z.string(), z.array(z.string().min(1))),
});

export const DragMatchPayloadSchema = z.object({
  prompts: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
      })
    )
    .min(1),
  chips: z.array(DragChipSchema).min(1),
});
export const DragMatchAnswerSchema = z.object({
  matchMap: z.record(z.string(), z.string().min(1)),
});

export const DragFillPayloadSchema = z.object({
  textBefore: z.string(),
  textAfter: z.string(),
  chips: z.array(DragChipSchema).min(1),
});
export const DragFillAnswerSchema = z.object({
  correctChipId: z.string().min(1),
});

export const QuestionInputSchema = z
  .object({
    order: z.number().int().min(1),
    type: QuestionTypeEnum,
    prompt: z.string().min(1),
    instruction: z.string().nullable().optional(),
    payload: z.unknown(),
    answer: z.unknown(),
    explanation: z.string().nullable().optional(),
  })
  .superRefine((val, ctx) => {
    switch (val.type) {
      case "SINGLE_CHOICE": {
        const p = SingleChoicePayloadSchema.safeParse(val.payload);
        const a = SingleChoiceAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid SINGLE_CHOICE payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid SINGLE_CHOICE answer: ${a.error.message}` });
          return;
        }
        const ids = new Set(p.data.options.map((o) => o.id));
        if (!ids.has(a.data.correctId)) {
          ctx.addIssue({ code: "custom", message: `correctId "${a.data.correctId}" not found in options` });
        }
        break;
      }
      case "MULTI_CHOICE": {
        const p = MultiChoicePayloadSchema.safeParse(val.payload);
        const a = MultiChoiceAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid MULTI_CHOICE payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid MULTI_CHOICE answer: ${a.error.message}` });
          return;
        }
        const ids = new Set(p.data.options.map((o) => o.id));
        for (const cid of a.data.correctIds) {
          if (!ids.has(cid)) {
            ctx.addIssue({ code: "custom", message: `correctId "${cid}" not found in options` });
          }
        }
        break;
      }
      case "TRUE_FALSE": {
        const p = TrueFalsePayloadSchema.safeParse(val.payload);
        const a = TrueFalseAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid TRUE_FALSE payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid TRUE_FALSE answer: ${a.error.message}` });
          return;
        }
        for (const st of p.data.statements) {
          if (typeof a.data.map[st.id] !== "boolean") {
            ctx.addIssue({ code: "custom", message: `Missing boolean answer for statement "${st.id}"` });
          }
        }
        break;
      }
      case "DRAG_CATEGORIZE": {
        const p = DragCategorizePayloadSchema.safeParse(val.payload);
        const a = DragCategorizeAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_CATEGORIZE payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_CATEGORIZE answer: ${a.error.message}` });
          return;
        }
        const colIds = new Set(p.data.columns.map((c) => c.id));
        const chipIds = new Set(p.data.chips.map((c) => c.id));
        let totalMapped = 0;
        for (const [colId, cids] of Object.entries(a.data.columnMap)) {
          if (!colIds.has(colId)) {
            ctx.addIssue({ code: "custom", message: `Unknown columnId "${colId}" in answer` });
          }
          for (const cid of cids) {
            totalMapped++;
            if (!chipIds.has(cid)) {
              ctx.addIssue({ code: "custom", message: `Unknown chipId "${cid}" in answer` });
            }
          }
        }
        if (totalMapped === 0) {
          ctx.addIssue({ code: "custom", message: "DRAG_CATEGORIZE must map at least 1 chip" });
        }
        break;
      }
      case "DRAG_MATCH": {
        const p = DragMatchPayloadSchema.safeParse(val.payload);
        const a = DragMatchAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_MATCH payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_MATCH answer: ${a.error.message}` });
          return;
        }
        const chipIds = new Set(p.data.chips.map((c) => c.id));
        for (const pr of p.data.prompts) {
          const cid = a.data.matchMap[pr.id];
          if (!cid || !chipIds.has(cid)) {
            ctx.addIssue({ code: "custom", message: `Invalid match chipId "${cid}" for prompt "${pr.id}"` });
          }
        }
        break;
      }
      case "DRAG_FILL": {
        const p = DragFillPayloadSchema.safeParse(val.payload);
        const a = DragFillAnswerSchema.safeParse(val.answer);
        if (!p.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_FILL payload: ${p.error.message}` });
          return;
        }
        if (!a.success) {
          ctx.addIssue({ code: "custom", message: `Invalid DRAG_FILL answer: ${a.error.message}` });
          return;
        }
        const chipIds = new Set(p.data.chips.map((c) => c.id));
        if (!chipIds.has(a.data.correctChipId)) {
          ctx.addIssue({ code: "custom", message: `correctChipId "${a.data.correctChipId}" not found in chips` });
        }
        break;
      }
    }
  });

export const SubjectImportSchema = z.object({
  chapters: z
    .array(
      z.object({
        order: z.number().int().min(1),
        title: z.string().min(1),
        shortTitle: z.string().min(1),
        description: z.string().nullable().optional(),
        defaultTime: z.number().int().min(1).optional(),
        questions: z.array(QuestionInputSchema),
      })
    )
    .optional(),
  skillTests: z
    .array(
      z.object({
        order: z.number().int().min(1),
        title: z.string().min(1),
        description: z.string().nullable().optional(),
        questionCount: z.number().int().min(1).default(45),
        durationMinutes: z.number().int().min(1).default(45),
        chapterOrders: z.array(z.number().int().min(1)),
      })
    )
    .optional(),
  questions: z.array(QuestionInputSchema).optional(),
});
