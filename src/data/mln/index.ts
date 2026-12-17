import type { QuestionSeedInput } from "@/lib/exam/types";
import { topic1Questions } from "./topic-1";
import { topic2Questions } from "./topic-2";
import { topic3Questions } from "./topic-3";
import { topic4Questions } from "./topic-4";
import { topic5Questions } from "./topic-5";
import { topic6Questions } from "./topic-6";
import { topic7Questions } from "./topic-7";
import { topic8Questions } from "./topic-8";
import { topic9Questions } from "./topic-9";

export interface ChapterSeedInput {
  order: number;
  shortTitle: string;
  title: string;
  description: string;
  defaultTime: number;
  questions: QuestionSeedInput[];
}

export const mlnChapters: ChapterSeedInput[] = [
  {
    order: 1,
    shortTitle: "Bài 1",
    title: "Chủ đề 1: Khái luận về Triết học, Triết học Mác - Lênin và vai trò của Triết học Mác - Lênin trong công cuộc đổi mới ở Việt Nam hiện nay",
    description: "Nguồn gốc triết học, điều kiện ra đời, đối tượng và chức năng của Triết học Mác - Lênin.",
    defaultTime: 30,
    questions: topic1Questions,
  },
  {
    order: 2,
    shortTitle: "Bài 2",
    title: "Chủ đề 2: Quan niệm của chủ nghĩa duy vật biện chứng về vật chất, ý thức",
    description: "Định nghĩa vật chất của V.I. Lênin, nguồn gốc tự nhiên - xã hội và bản chất của ý thức.",
    defaultTime: 30,
    questions: topic2Questions,
  },
  {
    order: 3,
    shortTitle: "Bài 3",
    title: "Chủ đề 3: Mối quan hệ biện chứng giữa vật chất và ý thức",
    description: "Vai trò quyết định của vật chất, tính độc lập tương đối của ý thức và nguyên tắc phương pháp luận.",
    defaultTime: 30,
    questions: topic3Questions,
  },
  {
    order: 4,
    shortTitle: "Bài 4",
    title: "Chủ đề 4: Hai nguyên lý, sáu cặp phạm trù của phép biện chứng duy vật",
    description: "Nguyên lý mối liên hệ phổ biến, nguyên lý sự phát triển và 6 cặp phạm trù cơ bản.",
    defaultTime: 30,
    questions: topic4Questions,
  },
  {
    order: 5,
    shortTitle: "Bài 5",
    title: "Chủ đề 5: Các quy luật cơ bản của phép biện chứng duy vật",
    description: "Quy luật lượng - chất, quy luật mâu thuẫn và quy luật phủ định của phủ định.",
    defaultTime: 30,
    questions: topic5Questions,
  },
  {
    order: 6,
    shortTitle: "Bài 6",
    title: "Chủ đề 6: Lý luận nhận thức của chủ nghĩa duy vật biện chứng",
    description: "Thực tiễn, các giai đoạn nhận thức cảm tính - lý tính và con đường biện chứng của chân lý.",
    defaultTime: 30,
    questions: topic6Questions,
  },
  {
    order: 7,
    shortTitle: "Bài 7",
    title: "Chủ đề 7: Quan điểm của chủ nghĩa Mác - Lênin về các quy luật của hình thái kinh tế - xã hội",
    description: "Lực lượng sản xuất, quan hệ sản xuất, cơ sở hạ tầng và kiến trúc thượng tầng.",
    defaultTime: 30,
    questions: topic7Questions,
  },
  {
    order: 8,
    shortTitle: "Bài 8",
    title: "Chủ đề 8: Hình thái kinh tế - xã hội và Ý thức xã hội",
    description: "Quá trình lịch sử - tự nhiên, tồn tại xã hội, ý thức xã hội và các hình thái ý thức.",
    defaultTime: 30,
    questions: topic8Questions,
  },
  {
    order: 9,
    shortTitle: "Bài 9",
    title: "Bài 9: Giai cấp và dân tộc",
    description: "Nguồn gốc, kết cấu giai cấp, đấu tranh giai cấp và đặc trưng hình thành dân tộc.",
    defaultTime: 30,
    questions: topic9Questions,
  },
];

export const mlnSkillTests = [
  {
    order: 1,
    title: "Bài Test Kĩ Năng 1",
    description: "Tổng hợp kiến thức Bài 1, 2, 3 (Khái luận Triết học, Vật chất & Ý thức, Mối quan hệ biện chứng).",
    questionCount: 45,
    durationMinutes: 45,
    chapterOrders: [1, 2, 3],
  },
  {
    order: 2,
    title: "Bài Test Kĩ Năng 2",
    description: "Tổng hợp kiến thức Bài 4, 5, 6 (Hai nguyên lý, Sáu cặp phạm trù, Ba quy luật cơ bản, Lý luận nhận thức).",
    questionCount: 45,
    durationMinutes: 45,
    chapterOrders: [4, 5, 6],
  },
  {
    order: 3,
    title: "Bài Test Kĩ Năng 3",
    description: "Tổng hợp kiến thức Bài 7, 8, 9 (Quy luật hình thái KT-XH, Ý thức xã hội, Giai cấp và Dân tộc).",
    questionCount: 45,
    durationMinutes: 45,
    chapterOrders: [7, 8, 9],
  },
];

