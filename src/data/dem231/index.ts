import type { ChapterSeedInput } from "@/data/mln";
import type { SubjectStudyExtras } from "./types";
import { topic1Questions, topic1Summary, topic1Flashcards } from "./topic-1";
import { topic2Questions, topic2Summary, topic2Flashcards } from "./topic-2";
import { topic3Questions, topic3Summary, topic3Flashcards } from "./topic-3";
import { topic4Questions, topic4Summary, topic4Flashcards } from "./topic-4";
import { topic5Questions, topic5Summary, topic5Flashcards } from "./topic-5";
import { topic6Questions, topic6Summary, topic6Flashcards } from "./topic-6";
import { topic7Questions, topic7Summary, topic7Flashcards } from "./topic-7";
import { topic8Questions, topic8Summary, topic8Flashcards } from "./topic-8";
import { topic9Questions, topic9Summary, topic9Flashcards } from "./topic-9";
import { dem231WrittenSkillGroups } from "./written-skills";
import { dem231OralExams } from "./oral-exams";

export const dem231Chapters: ChapterSeedInput[] = [
  {
    order: 1,
    shortTitle: "Chủ đề 1",
    title: "Chủ đề 1: Đại số mệnh đề & Logic vị từ",
    description:
      "Mệnh đề, phép toán logic, luật tương đương, chính tắc/chuẩn tắc (CNF/DNF), Quine-McCluskey và lượng từ.",
    defaultTime: 20,
    questions: topic1Questions,
  },
  {
    order: 2,
    shortTitle: "Chủ đề 2",
    title: "Chủ đề 2: Suy luận và chứng minh toán học",
    description:
      "Các quy tắc suy luận cơ bản, nhận diện ngụy biện và 4 phương pháp chứng minh (trực tiếp, phản chứng, chia TH, quy nạp).",
    defaultTime: 20,
    questions: topic2Questions,
  },
  {
    order: 3,
    shortTitle: "Chủ đề 3",
    title: "Chủ đề 3: Thuật toán và độ phức tạp thuật toán",
    description:
      "Đặc trưng & biểu diễn thuật toán, đánh giá Big-O, quy tắc cộng/nhân và thuật toán đệ quy (Tháp Hà Nội, Fibonacci, sumToN).",
    defaultTime: 20,
    questions: topic3Questions,
  },
  {
    order: 4,
    shortTitle: "Chủ đề 4",
    title: "Chủ đề 4: Bài toán đếm và bài toán liệt kê",
    description:
      "Nguyên lý cộng/nhân, Bao hàm - Loại trừ, tổ hợp chỉnh hợp, Phương pháp Sinh và Thuật toán Quay lui.",
    defaultTime: 20,
    questions: topic4Questions,
  },
  {
    order: 5,
    shortTitle: "Chủ đề 5",
    title: "Chủ đề 5: Bài toán tồn tại và bài toán tối ưu",
    description:
      "Bài toán 36 sĩ quan, phản chứng, nguyên lý Dirichlet tổng quát, tối ưu TSP, Cái túi 0-1, Tham lam và Nhánh cận.",
    defaultTime: 20,
    questions: topic5Questions,
  },
  {
    order: 6,
    shortTitle: "Chủ đề 6",
    title: "Chủ đề 6: Mô hình đồ thị và phương pháp duyệt đồ thị",
    description:
      "Đơn/đa/giả đồ thị, 3 định lý bậc, liên thông, 5 cách biểu diễn (ma trận kề, trọng số, DS kề) và duyệt BFS/DFS.",
    defaultTime: 20,
    questions: topic6Questions,
  },
  {
    order: 7,
    shortTitle: "Chủ đề 7",
    title: "Chủ đề 7: Đồ thị đặc biệt, Đồ thị Euler và Đồ thị Hamilton",
    description:
      "Đồ thị đầy đủ Kₙ, vòng Cₙ, bánh xe Wₙ, phân đôi K_{m,n}, lập phương Qₙ; Euler (Fleury) và Hamilton (Dirac, Ore, Rédei).",
    defaultTime: 20,
    questions: topic7Questions,
  },
  {
    order: 8,
    shortTitle: "Chủ đề 8",
    title: "Chủ đề 8: Bài toán tìm đường đi ngắn nhất",
    description:
      "Thuật toán Dijkstra, Dijkstra mở rộng (nhược điểm cạnh âm) và thuật toán Floyd (phát hiện chu trình âm).",
    defaultTime: 20,
    questions: topic8Questions,
  },
  {
    order: 9,
    shortTitle: "Chủ đề 9",
    title: "Chủ đề 9: Bài toán cây khung nhỏ nhất",
    description:
      "Định nghĩa & 6 tính chất tương đương của cây, cây khung, thuật toán Kruskal và thuật toán Prim.",
    defaultTime: 20,
    questions: topic9Questions,
  },
];

export const dem231SkillTests = [
  {
    order: 1,
    title: "Trắc nghiệm Tổng hợp 1 (Chủ đề 1 – 3)",
    description:
      "Ôn nhanh bằng trắc nghiệm các chủ đề Đại số mệnh đề, Suy luận chứng minh và Độ phức tạp/Đệ quy.",
    questionCount: 25,
    durationMinutes: 30,
    chapterOrders: [1, 2, 3],
  },
  {
    order: 2,
    title: "Trắc nghiệm Tổng hợp 2 (Chủ đề 4 – 6)",
    description:
      "Ôn nhanh bằng trắc nghiệm các chủ đề Bài toán đếm/quay lui, Tồn tại/Tối ưu và Mô hình đồ thị/BFS-DFS.",
    questionCount: 25,
    durationMinutes: 30,
    chapterOrders: [4, 5, 6],
  },
  {
    order: 3,
    title: "Trắc nghiệm Tổng hợp 3 (Chủ đề 7 – 9)",
    description:
      "Ôn nhanh bằng trắc nghiệm các chủ đề Đồ thị đặc biệt, Euler/Hamilton, Dijkstra/Floyd và Kruskal/Prim.",
    questionCount: 25,
    durationMinutes: 30,
    chapterOrders: [7, 8, 9],
  },
];

export const dem231StudyExtras: SubjectStudyExtras = {
  subjectSlug: "toan-roi-rac",
  hasOralExams: true,
  hasWrittenSkills: true,
  hasFlashcards: true,
  oralExams: dem231OralExams,
  writtenSkillGroups: dem231WrittenSkillGroups,
  topicSummaries: [
    topic1Summary,
    topic2Summary,
    topic3Summary,
    topic4Summary,
    topic5Summary,
    topic6Summary,
    topic7Summary,
    topic8Summary,
    topic9Summary,
  ],
  flashcards: [
    ...topic1Flashcards,
    ...topic2Flashcards,
    ...topic3Flashcards,
    ...topic4Flashcards,
    ...topic5Flashcards,
    ...topic6Flashcards,
    ...topic7Flashcards,
    ...topic8Flashcards,
    ...topic9Flashcards,
  ],
};

const EXTRAS_BY_SLUG: Record<string, SubjectStudyExtras> = {
  "toan-roi-rac": dem231StudyExtras,
  "subj-dem231": dem231StudyExtras,
};

export function getSubjectStudyExtras(slugOrId: string): SubjectStudyExtras | null {
  return EXTRAS_BY_SLUG[slugOrId] ?? null;
}
