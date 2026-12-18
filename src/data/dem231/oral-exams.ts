import type { GraphSpec, OralExamItem } from "./types";

const GRAPH_EULER_HAMILTON_5: GraphSpec = {
  title: "Đồ thị 5 đỉnh biểu diễn từ Ma trận kề (Đề 02 & Đề 05)",
  width: 360,
  height: 250,
  nodes: [
    { id: "1", label: "1", x: 180, y: 34 },
    { id: "2", label: "2", x: 316, y: 112 },
    { id: "3", label: "3", x: 264, y: 218 },
    { id: "4", label: "4", x: 96, y: 218 },
    { id: "5", label: "5", x: 44, y: 112 },
  ],
  edges: [
    { from: "1", to: "2" },
    { from: "1", to: "3" },
    { from: "1", to: "5" },
    { from: "2", to: "3" },
    { from: "2", to: "4" },
    { from: "3", to: "4" },
    { from: "4", to: "5" },
  ],
};

const GRAPH_HAMILTON_5_SOLVED: GraphSpec = {
  title: "Chu trình Hamilton tìm được: 1 → 2 → 3 → 4 → 5 → 1 (tô xanh)",
  width: 360,
  height: 250,
  nodes: [
    { id: "1", label: "1", x: 180, y: 34, highlight: "start" },
    { id: "2", label: "2", x: 316, y: 112, highlight: "active" },
    { id: "3", label: "3", x: 264, y: 218, highlight: "active" },
    { id: "4", label: "4", x: 96, y: 218, highlight: "active" },
    { id: "5", label: "5", x: 44, y: 112, highlight: "active" },
  ],
  edges: [
    { from: "1", to: "2", highlight: true },
    { from: "1", to: "3" },
    { from: "1", to: "5", highlight: true },
    { from: "2", to: "3", highlight: true },
    { from: "2", to: "4" },
    { from: "3", to: "4", highlight: true },
    { from: "4", to: "5", highlight: true },
  ],
};

const GRAPH_DIJKSTRA_DE03: GraphSpec = {
  title: "Đồ thị có trọng số Đề 03 (Tìm đường ngắn nhất từ 1 đến 5)",
  width: 380,
  height: 230,
  nodes: [
    { id: "1", label: "1", x: 48, y: 116, highlight: "start" },
    { id: "3", label: "3", x: 136, y: 42 },
    { id: "2", label: "2", x: 136, y: 190 },
    { id: "4", label: "4", x: 250, y: 42 },
    { id: "6", label: "6", x: 250, y: 190 },
    { id: "5", label: "5", x: 334, y: 116, highlight: "end" },
  ],
  edges: [
    { from: "1", to: "3", weight: 1, labelOffsetY: -10 },
    { from: "1", to: "2", weight: 7, labelOffsetY: 12 },
    { from: "3", to: "2", weight: 1, labelOffsetX: -12 },
    { from: "3", to: "4", weight: 5, labelOffsetY: -10 },
    { from: "2", to: "4", weight: 6, labelOffsetX: -8, labelOffsetY: -8 },
    { from: "2", to: "6", weight: 2, labelOffsetY: 12 },
    { from: "4", to: "6", weight: 1, labelOffsetX: 10 },
    { from: "4", to: "5", weight: 4, labelOffsetY: -10 },
    { from: "6", to: "5", weight: 1, labelOffsetY: 12 },
  ],
};

const GRAPH_DIJKSTRA_DE03_SOLVED: GraphSpec = {
  title: "Đường đi ngắn nhất từ 1 → 5: 1 → 3 → 2 → 6 → 5 (Tổng = 5)",
  width: 380,
  height: 230,
  nodes: [
    { id: "1", label: "1", x: 48, y: 116, highlight: "start" },
    { id: "3", label: "3", x: 136, y: 42, highlight: "active" },
    { id: "2", label: "2", x: 136, y: 190, highlight: "active" },
    { id: "4", label: "4", x: 250, y: 42 },
    { id: "6", label: "6", x: 250, y: 190, highlight: "active" },
    { id: "5", label: "5", x: 334, y: 116, highlight: "end" },
  ],
  edges: [
    { from: "1", to: "3", weight: 1, highlight: true, labelOffsetY: -10 },
    { from: "1", to: "2", weight: 7, labelOffsetY: 12 },
    { from: "3", to: "2", weight: 1, highlight: true, labelOffsetX: -12 },
    { from: "3", to: "4", weight: 5, labelOffsetY: -10 },
    { from: "2", to: "4", weight: 6, labelOffsetX: -8, labelOffsetY: -8 },
    { from: "2", to: "6", weight: 2, highlight: true, labelOffsetY: 12 },
    { from: "4", to: "6", weight: 1, labelOffsetX: 10 },
    { from: "4", to: "5", weight: 4, labelOffsetY: -10 },
    { from: "6", to: "5", weight: 1, highlight: true, labelOffsetY: 12 },
  ],
};

const GRAPH_MST_DE04_06: GraphSpec = {
  title: "Đồ thị có trọng số 6 đỉnh (Đề 04 & Đề 06)",
  width: 380,
  height: 220,
  nodes: [
    { id: "1", label: "1", x: 66, y: 46 },
    { id: "2", label: "2", x: 190, y: 46 },
    { id: "3", label: "3", x: 314, y: 46 },
    { id: "4", label: "4", x: 66, y: 174 },
    { id: "5", label: "5", x: 190, y: 174 },
    { id: "6", label: "6", x: 314, y: 174 },
  ],
  edges: [
    { from: "1", to: "2", weight: 2, labelOffsetY: -10 },
    { from: "1", to: "4", weight: 1, labelOffsetX: -12 },
    { from: "1", to: "5", weight: 4, labelOffsetX: 8, labelOffsetY: -8 },
    { from: "2", to: "3", weight: 4, labelOffsetY: -10 },
    { from: "2", to: "5", weight: 5, labelOffsetX: 10 },
    { from: "3", to: "5", weight: 7, labelOffsetX: -10, labelOffsetY: -6 },
    { from: "3", to: "6", weight: 5, labelOffsetX: 12 },
    { from: "4", to: "5", weight: 3, labelOffsetY: 12 },
    { from: "5", to: "6", weight: 6, labelOffsetY: 12 },
  ],
};

const GRAPH_MST_DE04_06_SOLVED: GraphSpec = {
  title: "Cây khung nhỏ nhất T (Tổng trọng số = 1 + 2 + 3 + 4 + 5 = 15)",
  width: 380,
  height: 220,
  nodes: [
    { id: "1", label: "1", x: 66, y: 46, highlight: "start" },
    { id: "2", label: "2", x: 190, y: 46, highlight: "active" },
    { id: "3", label: "3", x: 314, y: 46, highlight: "active" },
    { id: "4", label: "4", x: 66, y: 174, highlight: "active" },
    { id: "5", label: "5", x: 190, y: 174, highlight: "active" },
    { id: "6", label: "6", x: 314, y: 174, highlight: "active" },
  ],
  edges: [
    { from: "1", to: "2", weight: 2, highlight: true, labelOffsetY: -10 },
    { from: "1", to: "4", weight: 1, highlight: true, labelOffsetX: -12 },
    { from: "1", to: "5", weight: 4, labelOffsetX: 8, labelOffsetY: -8 },
    { from: "2", to: "3", weight: 4, highlight: true, labelOffsetY: -10 },
    { from: "2", to: "5", weight: 5, labelOffsetX: 10 },
    { from: "3", to: "5", weight: 7, labelOffsetX: -10, labelOffsetY: -6 },
    { from: "3", to: "6", weight: 5, highlight: true, labelOffsetX: 12 },
    { from: "4", to: "5", weight: 3, highlight: true, labelOffsetY: 12 },
    { from: "5", to: "6", weight: 6, labelOffsetY: 12 },
  ],
};

const WEIGHT_MATRIX_DE04_06 = {
  title: "Ma trận trọng số W[6×6] của đồ thị",
  headers: ["1", "2", "3", "4", "5", "6"],
  rows: [
    [0, 2, "∞", 1, 4, "∞"],
    [2, 0, 4, "∞", 5, "∞"],
    ["∞", 4, 0, "∞", 7, 5],
    [1, "∞", "∞", 0, 3, "∞"],
    [4, 5, 7, 3, 0, 6],
    ["∞", "∞", 5, "∞", 6, 0],
  ],
};

export const dem231OralExams: OralExamItem[] = [
  {
    id: "oral-01",
    examNumber: "ĐỀ SỐ 01",
    title: "Suy luận logic • Nguyên lý đếm & Bao hàm loại trừ • Duyệt đồ thị DFS",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 2", "Chủ đề 4", "Chủ đề 6"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 2: Suy luận logic",
        promptBlocks: [
          {
            type: "text",
            text: "Sinh viên A nói: “Hôm nay trời không mưa hoặc tôi sẽ đi học, tôi không có ô hoặc tôi sẽ đi học”. Hãy cho biết từ những tiền đề trên có thể suy ra kết luận sau đây hay không? Giải thích bằng quy tắc suy luận (hoặc bảng giá trị chân lý).",
          },
          { type: "text", text: "Kết luận: “Nếu hôm nay trời mưa và tôi có ô thì tôi sẽ đi học”." },
        ],
        thinkingHints: [
          "Đặt 3 biến mệnh đề rõ ràng: p (trời mưa), q (có ô), r (đi học).",
          "Viết lại tiền đề dưới dạng hợp logic: (¬p ∨ r) ∧ (¬q ∨ r).",
          "Gợi ý nhanh: dùng tính chất phân phối ngược để gom `∨ r` ra ngoài, rồi dùng De Morgan!",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "Bước 1: Đặt biến & Biểu diễn",
            items: [
              "p: “Hôm nay trời mưa” ;  q: “Tôi có ô” ;  r: “Tôi đi học”.",
              "Tiền đề P = (¬p ∨ r) ∧ (¬q ∨ r).",
              "Kết luận Q = (p ∧ q) → r.",
            ],
          },
          {
            type: "formula",
            title: "Bước 2: Biến đổi & Suy luận logic",
            lines: [
              "P = (¬p ∨ r) ∧ (¬q ∨ r)",
              "  ≡ (¬p ∧ ¬q) ∨ r           [Luật phân phối ngược]",
              "  ≡ ¬(p ∨ q) ∨ r            [Luật De Morgan]",
              "  ≡ (p ∨ q) → r             [Luật kéo theo]",
              "",
              "Mà ta luôn có: (p ∧ q) → (p ∨ q)   [Luật rút gọn + cộng]",
              "Theo Tam đoạn luận giả định: từ (p ∧ q) → (p ∨ q) và (p ∨ q) → r",
              "⇒ Suy ra được: (p ∧ q) → r  (ĐÚNG!).",
            ],
          },
          {
            type: "text",
            text: "Cách giải thích trực quan cho thầy cô nghe khi vấn đáp: Khi 'hôm nay trời mưa' (p = 1) thì ¬p = 0, bắt buộc vế 'tôi sẽ đi học' (r = 1) phải đúng dựa trên câu 1! Vậy không cần dùng đến ô vẫn suy ra đi học, nên chắc chắn có cả mưa VÀ ô thì càng đi học!",
          },
        ],
        essenceExplanation:
          "Điểm mấu chốt khiến suy luận đúng là: Tiền đề thực chất mạnh hơn kết luận — chỉ cần TRỜI MƯA (hoặc CÓ Ô) thôi đã đủ kéo theo ĐI HỌC `(p ∨ q) → r`, nên khi đồng thời có CẢ HAI `(p ∧ q)` thì kết luận `r` càng chắc chắn đúng!",
        miniFollowUps: [
          {
            q: "Nếu kết luận đổi 'và' thành 'hoặc' (như Đề 06) thì còn suy ra được không?",
            a: "Vẫn suy ra được — thậm chí còn TƯƠNG ĐƯƠNG LOGIC hoàn toàn với hai tiền đề!",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 4: Nguyên lý đếm",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày các nguyên lý đếm.",
              "2. Cho tập X = {1, 2, ..., 1000}, hỏi có bao nhiêu số trong X không chia hết cho bất cứ số nào trong các số 2, 5, 9?",
            ],
          },
        ],
        thinkingHints: [
          "Ý 1: Nêu đủ 3 nguyên lý: Nguyên lý Cộng, Nguyên lý Nhân, và Nguyên lý Bù trừ (Bao hàm - Loại trừ).",
          "Ý 2: Tính phần bù — đếm xem có bao nhiêu số CHIA HẾT cho ÍT NHẤT 1 số trong {2, 5, 9} bằng Bao hàm - Loại trừ cho 3 tập, rồi lấy 1000 trừ đi.",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "1. Trình bày các nguyên lý đếm",
            items: [
              "Nguyên lý Cộng: Một công việc chọn 1 trong k phương án rời nhau, phương án i có nᵢ cách ⇒ có n₁ + n₂ + ... + nₖ cách.",
              "Nguyên lý Nhân: Một công việc gồm k giai đoạn nối tiếp, bước i có nᵢ cách ⇒ có n₁ × n₂ × ... × nₖ cách.",
              "Nguyên lý Bù trừ (Bao hàm - Loại trừ): |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C|.",
            ],
          },
          {
            type: "formula",
            title: "2. Đếm số trong {1..1000} không chia hết cho 2, 5, 9",
            lines: [
              "Gọi A₂, A₅, A₉ là tập các số ∈ X chia hết cho 2, 5, 9. (2, 5, 9 đôi một nguyên tố cùng nhau):",
              "• |A₂| = ⌊1000 / 2⌋ = 500 ;  |A₅| = ⌊1000 / 5⌋ = 200 ;  |A₉| = ⌊1000 / 9⌋ = 111",
              "• |A₂ ∩ A₅| = ⌊1000 / 10⌋ = 100",
              "• |A₂ ∩ A₉| = ⌊1000 / 18⌋ = 55",
              "• |A₅ ∩ A₉| = ⌊1000 / 45⌋ = 22",
              "• |A₂ ∩ A₅ ∩ A₉| = ⌊1000 / 90⌋ = 11",
              "",
              "Số lượng chia hết cho ít nhất một số:",
              "|A₂ ∪ A₅ ∪ A₉| = (500 + 200 + 111) - (100 + 55 + 22) + 11 = 811 - 177 + 11 = 645",
              "",
              "⇒ Số lượng KHÔNG chia hết cho bất cứ số nào trong {2, 5, 9}:",
              "1000 - 645 = 355 (số).",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao trong công thức lại lúc trừ lúc cộng? Khi cộng |A|+|B|+|C|, phần giao đôi bị đếm dư 2 lần nên phải trừ đi 1 lần; nhưng lúc trừ 3 giao đôi thì phần giao cả 3 |A∩B∩C| ban đầu cộng 3 lần xong lại bị trừ hết 3 lần (còn 0 lần!), vì vậy cuối cùng phải CỘNG LẠI 1 lần |A∩B∩C| để mỗi phần tử đều được đếm đúng 1 lần.",
        miniFollowUps: [
          {
            q: "Tại sao bài này nhân trực tiếp 2×5=10, 2×9=18, 5×9=45 mà không cần tìm BCNN phức tạp?",
            a: "Vì 2, 5 và 9 ĐÔI MỘT NGUYÊN TỐ CÙNG NHAU (ƯCLN bằng 1), nên BCNN chính bằng tích. Nếu đề hỏi {2, 4, 6} thì BCNN(4, 6) = 12 chứ không phải 24!",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 6: Duyệt đồ thị DFS",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày các phương pháp duyệt đồ thị.",
              "2. Cho đồ thị G như hình sau, hãy cho biết thứ tự duyệt đồ thị theo chiều sâu (DFS) với đỉnh xuất phát là đỉnh 1?",
            ],
          },
          {
            type: "graph",
            graph: {
              title: "Đồ thị 8 đỉnh (Đề thi số 01)",
              width: 340,
              height: 290,
              nodes: [
                { id: "1", label: "1", x: 170, y: 36, highlight: "start" },
                { id: "2", label: "2", x: 74, y: 108 },
                { id: "3", label: "3", x: 170, y: 108 },
                { id: "4", label: "4", x: 266, y: 108 },
                { id: "5", label: "5", x: 74, y: 186 },
                { id: "6", label: "6", x: 170, y: 186 },
                { id: "7", label: "7", x: 266, y: 186 },
                { id: "8", label: "8", x: 170, y: 254 },
              ],
              edges: [
                { from: "1", to: "2" },
                { from: "1", to: "3" },
                { from: "1", to: "4" },
                { from: "2", to: "5" },
                { from: "3", to: "6" },
                { from: "4", to: "7" },
                { from: "5", to: "8" },
                { from: "6", to: "8" },
                { from: "7", to: "8" },
              ],
            },
          },
        ],
        thinkingHints: [
          "Ý 1: Trình bày đủ 2 phương pháp: Duyệt theo chiều rộng (BFS - Queue) và Duyệt theo chiều sâu (DFS - Stack / Đệ quy).",
          "Ý 2: Quy ước thứ tự chọn đỉnh kề (ưu tiên đỉnh nhỏ hơn trước khi đệ quy). Từ 1 đi 1→2→5→8, tại 8 đi đâu tiếp?",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "1. Các phương pháp duyệt đồ thị",
            items: [
              "BFS (Duyệt theo chiều rộng): Dùng Hàng đợi Queue (FIFO), đi theo từng lớp gần đến xa khỏi đỉnh xuất phát.",
              "DFS (Duyệt theo chiều sâu): Dùng Ngăn xếp Stack (LIFO) hoặc Đệ quy, đi sâu hết một nhánh trước khi quay lui sang nhánh khác.",
            ],
          },
          {
            type: "text",
            text: "2. Thứ tự duyệt DFS từ đỉnh 1 (quy ước ưu tiên thăm đỉnh kề có chỉ số nhỏ hơn trước bằng đệ quy):",
          },
          {
            type: "formula",
            lines: [
              "1 → 2 → 5 → 8 → 6 → 3 → 7 → 4",
              "",
              "Giải thích vết đi (Call Stack):",
              "• Bắt đầu ở 1 (kề {2,3,4}) → chọn 2.",
              "• Ở 2 (kề {1(đã thăm), 5}) → chọn 5.",
              "• Ở 5 (kề {2(đã thăm), 8}) → chọn 8.",
              "• Ở 8 (kề {5(đã thăm), 6, 7}) → chọn 6.",
              "• Ở 6 (kề {3, 8(đã thăm)}) → chọn 3. Ở 3 hết đỉnh chưa thăm → quay lui về 6 → quay lui về 8.",
              "• Tại 8 còn đỉnh 7 chưa thăm → chọn 7 → chọn 4. Hết đỉnh → kết thúc!",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao một số bạn ra đáp án `1, 4, 7, 8, 6, 3, 5, 2`? Nếu dùng Stack tường minh (đẩy tất cả đỉnh kề 2, 3, 4 vào Stack theo thứ tự tăng dần thì đỉnh 4 nằm trên cùng và bị pop ra trước!), còn dùng Đệ quy hoặc đẩy ngược từ lớn về nhỏ thì ra `1, 2, 5, 8, 6, 3, 7, 4`. Khi trả lời vấn đáp, HÃY NÓI RÕ QUY ƯỚC BẠN CHỌN — thầy cô đánh giá cực cao!",
        miniFollowUps: [
          {
            q: "Nếu đề hỏi duyệt BFS từ đỉnh 1 cho hình này thì thứ tự là gì?",
            a: "Lớp 0: {1} → Lớp 1: {2, 3, 4} → Lớp 2: {5, 6, 7} → Lớp 3: {8}. Thứ tự: 1, 2, 3, 4, 5, 6, 7, 8.",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o1-f1",
        question: "So sánh trực tiếp khi nào nên dùng BFS và khi nào nên dùng DFS?",
        whyAsked: "Kiểm tra hiểu bản chất Câu 3 thay vì chỉ học thuộc lý thuyết.",
        modelAnswer: [
          {
            type: "text",
            text: "Dùng BFS khi muốn tìm đường đi ít cạnh nhất trên đồ thị không trọng số (nhờ duyệt theo lớp khoảng cách), hoặc kiểm tra đồ thị phân đôi. Dùng DFS khi muốn kiểm tra chu trình, tìm thành phần liên thông mạnh, sắp xếp Topo hay vét cạn trạng thái (quay lui).",
          },
        ],
      },
      {
        id: "o1-f2",
        question: "Ở Câu 2, nếu đổi tập ước số thành {4, 6, 10} trong {1..1000} thì làm thế nào?",
        whyAsked: "Thử xem sinh viên có máy móc nhân `4×6=24` hay biết dùng BCNN.",
        modelAnswer: [
          {
            type: "text",
            text: "Vì 4, 6, 10 KHÔNG nguyên tố cùng nhau nên giao của hai tập chia hết phải tính theo BCNN: BCNN(4,6)=12, BCNN(4,10)=20, BCNN(6,10)=30, BCNN(4,6,10)=60. Sau đó lấy phần nguyên ⌊1000 / BCNN⌋ tương tự.",
          },
        ],
      },
      {
        id: "o1-f3",
        question: "Nếu không có đỉnh 8 nối với 7, tức đồ thị bị tách thành 2 phần, khi gọi DFS(1) có thăm được hết 8 đỉnh không? Xử lý thế nào?",
        whyAsked: "Kiểm tra hiểu biết về đồ thị không liên thông.",
        modelAnswer: [
          {
            type: "text",
            text: "Không! Gọi DFS(1) chỉ thăm được thành phần liên thông chứa đỉnh 1. Để duyệt toàn bộ đồ thị có thể không liên thông, ta phải đặt một vòng lặp `for (v = 1..n) if (!visited[v]) DFS(v);`.",
          },
        ],
      },
      {
        id: "o1-f4",
        question: "Đồ thị ở Câu 3 có phải đồ thị Euler hoặc đồ thị Hamilton không?",
        whyAsked: "Câu hỏi liên thông kiến thức từ Chủ đề 6 sang Chủ đề 7.",
        modelAnswer: [
          {
            type: "text",
            text: "Kiểm tra bậc: deg(1)=3, deg(8)=3, các đỉnh còn lại đều bậc 2. Vì có đúng 2 đỉnh bậc lẻ {1, 8} nên nó KHÔNG phải đồ thị Euler (chỉ là Nửa Euler). Nó cũng KHÔNG phải đồ thị Hamilton vì không có chu trình nào qua cả 8 đỉnh đúng 1 lần (muốn qua 2,3,4 thì đỉnh 1 và 8 phải dùng ít nhất 3 lần tổng bậc, thực tế chia làm 3 nhánh song song nên đi xong nhánh này qua nhánh kia là kẹt).",
          },
        ],
      },
    ],
  },
  {
    id: "oral-02",
    examNumber: "ĐỀ SỐ 02",
    title: "Chuẩn tắc hội (CNF) • Quay lui `current_sum` • Đồ thị Euler từ ma trận kề",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 1", "Chủ đề 4", "Chủ đề 7"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 1: Chuẩn tắc tuyển / hội",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Trình bày khái niệm dạng chuẩn tắc tuyển và chuẩn tắc hội.",
              "b) Cho biểu thức logic G = (¬p → q) ∧ (p → r). Hãy cho biết dạng chuẩn tắc hội (CNF) của biểu thức G.",
            ],
          },
        ],
        thinkingHints: [
          "Nhớ đúng định nghĩa: Tuyển sơ cấp (tuyển các biến/phủ định biến), Hội sơ cấp (hội các biến/phủ định biến). CNF = hội của các tuyển sơ cấp; DNF = tuyển của các hội sơ cấp.",
          "Với ý b): chỉ cần khử 2 dấu kéo theo `→` là biểu thức đã lập tức biến thành CNF!",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "a) Khái niệm",
            items: [
              "Hội sơ cấp (HSC): là hội (∧) của các biến mệnh đề hoặc phủ định của chúng (vd: p ∧ ¬q).",
              "Dạng chuẩn tắc tuyển (DNF): là TUYỂN (∨) của các hội sơ cấp.",
              "Tuyển sơ cấp (TSC): là tuyển (∨) của các biến mệnh đề hoặc phủ định của chúng (vd: p ∨ q).",
              "Dạng chuẩn tắc hội (CNF): là HỘI (∧) của các tuyển sơ cấp.",
            ],
          },
          {
            type: "formula",
            title: "b) Tìm CNF của G = (¬p → q) ∧ (p → r)",
            lines: [
              "G = (¬p → q) ∧ (p → r)",
              "  ≡ (¬(¬p) ∨ q) ∧ (¬p ∨ r)     [Luật kéo theo]",
              "  ≡ (p ∨ q) ∧ (¬p ∨ r)          [Luật phủ định kép]",
              "⇒ Dạng chuẩn tắc hội (CNF) của G là: (p ∨ q) ∧ (¬p ∨ r).",
            ],
          },
        ],
        essenceExplanation:
          "Vì sao lại cần đưa về CNF/DNF trong khoa học máy tính? Vì máy tính giải bài toán thỏa mãn SAT hay chứng minh tự động (Resolution) hoạt động trực tiếp trên dạng chuẩn tắc CNF (mỗi ngoặc là một mệnh đề tuyển chuẩn).",
        miniFollowUps: [
          {
            q: "Thế còn dạng DNF của biểu thức này là gì (chính là câu 1 Đề 05)?",
            a: "Nhân phân phối: (p ∧ ¬p) ∨ (p ∧ r) ∨ (q ∧ ¬p) ∨ (q ∧ r) ≡ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r).",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 4: Thuật toán Quay lui",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Mô tả thuật toán quay lui.",
              "b) Chương trình sau đây liệt kê các tập con có tổng bằng S. Giải thích vai trò của biến `current_sum` trong chương trình.",
            ],
          },
          {
            type: "code",
            title: "Code C nguyên văn trong Đề số 02",
            language: "c",
            code: `#include <stdio.h>
#define N 5
int A[]={1,2,3,4,5};
int x[N];
int S=5;
int current_sum;
void print_subset(int x[], int A[], int n) {
    printf("{ ");
    for (int i = 0; i < n; i++) {
        if (x[i] == 1) printf("%d ", A[i]);
    }
    printf("}\\n");
}
void Backtrack(int i, int n) {
    if (i == n) {
        if (current_sum == S) {
            print_subset(x, A, n);
        }
        return;
    }
    if (current_sum + A[i] <= S) {
        x[i] = 1;
        current_sum += A[i];
        Backtrack(i + 1, n);
        current_sum -= A[i];
    }
    x[i] = 0;
    Backtrack(i + 1, n);
}`,
          },
        ],
        thinkingHints: [
          "Nhìn vào 4 nơi xuất hiện `current_sum`: Dòng 6 (biến toàn cục), Dòng 16 (kiểm tra đích), Dòng 21 (cắt nhánh), Dòng 23 & 25 (cộng vào và trừ ra khi quay lui).",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Thuật toán quay lui xây dựng lời giải từng bước dưới dạng bộ (x₁, ..., xₙ). Tại bước i, thử gán lần lượt từng giá trị ứng viên cho x[i]; nếu thỏa ràng buộc thì cập nhật trạng thái và đệ quy sang i+1; khi hoàn thành 1 cấu hình thì kiểm tra in nghiệm, sau đó quay lui khôi phục lại trạng thái trước khi thử phương án khác.",
          },
          {
            type: "list",
            title: "b) Giải thích 3 vai trò cốt lõi của biến `current_sum`",
            items: [
              "1. Tối ưu việc kiểm tra tổng (Dòng 16): `current_sum` luôn lưu tổng các phần tử đã chọn trên nhánh đệ quy hiện tại. Nhờ vậy khi `i == n`, ta chỉ cần so sánh `current_sum == S` trong O(1) thay vì phải viết vòng for tính lại tổng từ đầu.",
              "2. Cắt nhánh sớm / Tối ưu tốc độ (Dòng 21): Điều kiện `if (current_sum + A[i] <= S)` giúp kiểm tra trước khi chọn A[i] — nếu tổng vượt quá S thì KHÔNG đi vào nhánh chọn A[i] (do các phần tử trong mảng A đều dương {1,2,3,4,5}).",
              "3. Đồng bộ trạng thái khi quay lui (Dòng 23 & 25): Trước khi đi sâu vào nhánh chọn (`x[i] = 1`), ta tăng `current_sum += A[i]`. Ngay sau khi nhánh đó quay về, bắt buộc phải thực hiện `current_sum -= A[i]` (hoàn tác / backtrack) để trả lại giá trị tổng sạch cho nhánh không chọn (`x[i] = 0`, dòng 27).",
            ],
          },
        ],
        essenceExplanation:
          "Biến toàn cục `current_sum` chính là 'trạng thái dùng chung' trên cây tìm kiếm quay lui. Mỗi lần rẽ xuống một nhánh (dòng 23) thì cộng thêm, và lúc bước lùi trở lên (dòng 25) thì phải trừ trả lại đúng chừng ấy — đó chính là bản chất của cơ chế Hoàn tác (Undo / Backtracking)!",
        miniFollowUps: [
          {
            q: "Với A={1,2,3,4,5} và S=5, chương trình trên in ra những tập con nào?",
            a: "In ra 3 tập: `{ 1 4 }`, `{ 2 3 }`, `{ 5 }`.",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 7: Đồ thị Euler",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày khái niệm đồ thị Euler.",
              "2. Cho đồ thị G gồm 5 đỉnh {1,2,3,4,5} được cho bởi ma trận kề sau, hãy vẽ đồ thị và cho biết đồ thị có phải là đồ thị Euler hay không? Hãy chỉ ra một chu trình Euler nếu G là đồ thị Euler.",
            ],
          },
          {
            type: "matrix",
            matrix: {
              headers: ["1", "2", "3", "4", "5"],
              rows: [
                [0, 1, 1, 0, 1],
                [1, 0, 1, 1, 0],
                [1, 1, 0, 1, 0],
                [0, 1, 1, 0, 1],
                [1, 0, 0, 1, 0],
              ],
            },
          },
        ],
        thinkingHints: [
          "Cộng các số trên từng hàng của ma trận để tìm bậc của 5 đỉnh.",
          "Kiểm tra xem có đỉnh nào bậc lẻ không!",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "1. Khái niệm đồ thị Euler",
            items: [
              "Đường đi Euler: đường đi qua TẤT CẢ các cạnh của đồ thị, mỗi cạnh đúng 1 lần.",
              "Chu trình Euler: đường đi Euler khép kín (đỉnh đầu trùng đỉnh cuối).",
              "Đồ thị Euler: đồ thị có chứa ít nhất một chu trình Euler (vô hướng liên thông ⇔ mọi đỉnh đều bậc chẵn).",
            ],
          },
          { type: "graph", graph: GRAPH_EULER_HAMILTON_5 },
          {
            type: "list",
            title: "2. Tính bậc & Kết luận",
            items: [
              "deg(1) = 3 (kề 2, 3, 5) — bậc LẺ",
              "deg(2) = 3 (kề 1, 3, 4) — bậc LẺ",
              "deg(3) = 3 (kề 1, 2, 4) — bậc LẺ",
              "deg(4) = 3 (kề 2, 3, 5) — bậc LẺ",
              "deg(5) = 2 (kề 1, 4) — bậc chẵn",
              "Kết luận: Đồ thị G KHÔNG phải đồ thị Euler (cũng không phải nửa Euler) vì có tới 4 đỉnh bậc lẻ là {1, 2, 3, 4}. Do đó KHÔNG tồn tại chu trình Euler.",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao điều kiện bắt buộc của chu trình Euler là mọi đỉnh đều bậc chẵn? Vì trong một hành trình khép kín đi qua hết mọi cạnh: mỗi lần đi VÀO một đỉnh qua 1 cạnh thì bắt buộc phải đi RA khỏi đỉnh đó qua 1 cạnh khác chưa dùng (tốn từng cặp 2 cạnh = số chẵn)! Đỉnh bậc lẻ sẽ luôn bị thừa ra 1 cạnh cụt khiến hành trình bị kẹt!",
        miniFollowUps: [
          {
            q: "Đồ thị này không phải Euler, thế nó có phải đồ thị Hamilton không?",
            a: "CÓ (chính là Câu 3 Đề 05)! Chu trình Hamilton: 1 → 2 → 3 → 4 → 5 → 1.",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o2-f1",
        question: "Trong Câu 2, nếu quên mất dòng 25 (`current_sum -= A[i];`) thì chương trình bị sai như thế nào?",
        whyAsked: "Kiểm tra hiểu sâu code đệ quy quay lui.",
        modelAnswer: [
          {
            type: "text",
            text: "Nếu bỏ dòng 25, `current_sum` sẽ liên tục tích lũy giá trị của các phần tử ở nhánh cũ sang nhánh mới (`x[i] = 0`). Khi tới `i == n`, dù `x[i] = 0` nhưng `current_sum` vẫn cộng cả `A[i]`, dẫn tới in sai cả những tập không có tổng bằng S và cắt nhánh nhầm ở những nhánh sau.",
          },
        ],
      },
      {
        id: "o2-f2",
        question: "Nếu mảng A[] trong Câu 2 có chứa số ÂM (ví dụ A = {-2, 3, 4, 5}), dòng 21 `if (current_sum + A[i] <= S)` có còn đúng không?",
        whyAsked: "Câu hỏi nâng cao kiểm tra điều kiện áp dụng cắt nhánh.",
        modelAnswer: [
          {
            type: "text",
            text: "KHÔNG còn đúng! Vì nếu `current_sum + A[i] > S` nhưng các phần tử phía sau `A[i+1..n-1]` có số âm kéo tổng giảm xuống lại bằng S thì điều kiện cắt nhánh dòng 21 sẽ loại oan nghiệm đúng. Khi mảng có số âm phải bỏ điều kiện cắt nhánh dòng 21 (hoặc dùng cận tổng các số âm còn lại).",
          },
        ],
      },
      {
        id: "o2-f3",
        question: "Cần thêm tối thiểu bao nhiêu cạnh vào đồ thị ở Câu 3 để nó trở thành đồ thị Euler?",
        whyAsked: "Kiểm tra hiểu định lý Euler & cách biến đổi đồ thị.",
        modelAnswer: [
          {
            type: "text",
            text: "Hiện có 4 đỉnh bậc lẻ {1, 2, 3, 4}. Mỗi cạnh thêm vào nối 2 đỉnh khác nhau sẽ tăng bậc mỗi đỉnh lên 1 (biến 2 đỉnh lẻ thành chẵn). Vậy cần thêm tối thiểu 4 / 2 = 2 cạnh. Ví dụ thêm cạnh (1, 4) và giữ nguyên phần còn lại... (hoặc với đơn đồ thị không được nối cạnh song song thì chọn cặp chưa nối: (1,4) và một cặp chưa nối là không có giữa 2 và 3 vì đã nối rồi! À, (1,4) chưa nối và (2,5)-(5,3)? Để biến {1,2,3,4} thành bậc chẵn bằng đơn đồ thị, ta thêm 2 cạnh nối qua đỉnh trung gian hoặc kiểm tra cặp chưa có cạnh: trong {1,2,3,4} thiếu mỗi (1,4), không thiếu cạnh khác giữa 2 và 3! Vậy nếu không cho đa cạnh thì phải nối (1,4), (2,5)? Nếu nối (2,5) và (3,5) và (1,4) thì cần 3 cạnh để 5 vẫn chẵn (deg(5)=4), còn nếu cho phép đa đồ thị thêm cạnh song song (1,4) và (2,3) thì chỉ cần 2 cạnh!).",
          },
        ],
      },
      {
        id: "o2-f4",
        question: "Phân biệt Chuẩn tắc hội (CNF) với Chính tắc hội (Full CNF)?",
        whyAsked: "Thầy cô rất hay đối chiếu Đề 02 với Đề 04.",
        modelAnswer: [
          {
            type: "text",
            text: "Chuẩn tắc hội là hội của các tuyển sơ cấp (mỗi ngoặc KHÔNG bắt buộc đủ hết tất cả biến, vd `(p ∨ q) ∧ (¬p ∨ r)` thiếu r và q). Chính tắc hội bắt buộc MỖI tuyển cơ bản đều phải chứa ĐỦ toàn bộ các biến của biểu thức.",
          },
        ],
      },
    ],
  },
  {
    id: "oral-03",
    examNumber: "ĐỀ SỐ 03",
    title: "Chính tắc tuyển • Đánh giá Big-O Bubble Sort • Đường đi ngắn nhất Dijkstra",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 1", "Chủ đề 3", "Chủ đề 8"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 1: Dạng chính tắc",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Trình bày khái niệm dạng chính tắc tuyển và chính tắc hội.",
              "b) Cho biểu thức logic G = (p → q) ∧ (p → r). Hãy cho biết dạng chính tắc tuyển của biểu thức G.",
            ],
          },
        ],
        thinkingHints: [
          "Chính tắc tuyển = tuyển của các hội cơ bản (mỗi hội cơ bản chứa ĐỦ 3 biến p, q, r).",
          "Cách chắc chắn nhất: Lập bảng chân lý 8 dòng cho (p, q, r), nhặt tất cả các dòng có G = 1!",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "a) Khái niệm",
            items: [
              "Hội cơ bản theo p₁..pₙ: là hội của đủ n biến (mỗi biến xuất hiện đúng 1 lần dưới dạng pᵢ hoặc ¬pᵢ). Chính tắc tuyển (Full DNF) là tuyển (∨) của các hội cơ bản.",
              "Tuyển cơ bản theo p₁..pₙ: là tuyển của đủ n biến. Chính tắc hội (Full CNF) là hội (∧) của các tuyển cơ bản.",
            ],
          },
          {
            type: "table",
            title: "b) Bảng chân lý của G = (p → q) ∧ (p → r)",
            table: {
              headers: ["p", "q", "r", "p → q", "p → r", "G", "Hội cơ bản (G = 1)"],
              rows: [
                ["1", "1", "1", "1", "1", "1", "p ∧ q ∧ r"],
                ["1", "1", "0", "1", "0", "0", "—"],
                ["1", "0", "1", "0", "1", "0", "—"],
                ["1", "0", "0", "0", "0", "0", "—"],
                ["0", "1", "1", "1", "1", "1", "¬p ∧ q ∧ r"],
                ["0", "1", "0", "1", "1", "1", "¬p ∧ q ∧ ¬r"],
                ["0", "0", "1", "1", "1", "1", "¬p ∧ ¬q ∧ r"],
                ["0", "0", "0", "1", "1", "1", "¬p ∧ ¬q ∧ ¬r"],
              ],
            },
          },
          {
            type: "formula",
            lines: [
              "Dạng chính tắc tuyển (gồm 5 hội cơ bản) của G là:",
              "G ≡ (p ∧ q ∧ r) ∨ (¬p ∧ q ∧ r) ∨ (¬p ∧ q ∧ ¬r) ∨ (¬p ∧ ¬q ∧ r) ∨ (¬p ∧ ¬q ∧ ¬r)",
            ],
          },
        ],
        essenceExplanation:
          "Nhìn bảng chân lý thấy ngay bản chất của `G = (p→q)∧(p→r)`: Khi `p = 0`, cả hai phép kéo theo đều tự động đúng (cho 4 dòng G=1); khi `p = 1`, bắt buộc cả `q` và `r` đều phải bằng 1 (chỉ được thêm 1 dòng 111). Tổng cộng đúng 5 minterm!",
        miniFollowUps: [
          {
            q: "Nếu rút gọn 5 hội cơ bản này bằng luật logic (hoặc Quine-McCluskey) về dạng ngắn nhất thì được gì?",
            a: "G ≡ ¬p ∨ (q ∧ r), đúng theo luật phân phối: (¬p ∨ q) ∧ (¬p ∨ r) ≡ ¬p ∨ (q ∧ r)!",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 3: Thuật toán & Độ phức tạp",
        promptBlocks: [
          {
            type: "list",
            items: ["a) Trình bày khái niệm thuật toán, độ phức tạp thuật toán.", "b) Đánh giá độ phức tạp thuật toán sau:"],
          },
          {
            type: "code",
            title: "Code C trong Đề số 03",
            language: "c",
            code: `void algorithm(int n) {
    int *a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) a[i] = rand();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
        }
    }
    free(a);
}`,
          },
        ],
        thinkingHints: [
          "Nhận diện thuật toán: khởi tạo mảng ngẫu nhiên kích thước n rồi sắp xếp nổi bọt (Bubble Sort).",
          "Đánh giá CẢ độ phức tạp thời gian (tổng vòng for lồng nhau) VÀ độ phức tạp không gian (`malloc(n)`).",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "a) Khái niệm",
            items: [
              "Thuật toán: Dãy hữu hạn các bước rõ ràng, xác định để giải quyết một bài toán (có input, output, tính dừng, tính xác định, tính đúng đắn).",
              "Độ phức tạp thuật toán: Thước đo lượng tài nguyên cần thiết khi chạy thuật toán theo kích thước đầu vào n, gồm Độ phức tạp thời gian (số phép toán cơ bản, biểu diễn bằng Big-O) và Độ phức tạp không gian (dung lượng bộ nhớ phụ cần dùng).",
            ],
          },
          {
            type: "formula",
            title: "b) Đánh giá độ phức tạp của `algorithm(int n)`",
            lines: [
              "1. Thời gian thực hiện từng khối:",
              "• Cấp phát malloc & giải phóng free: O(1)",
              "• Vòng for đầu tiên (i = 0..n-1): T₁(n) = O(n)",
              "• Hai vòng for lồng nhau (Bubble Sort):",
              "  Số lần lặp của thân vòng j: (n-1) + (n-2) + ... + 1 = n(n - 1) / 2 = (1/2)n² - (1/2)n",
              "  Mỗi lần lặp làm tối đa 1 phép so sánh + 3 phép gán hoán đổi (O(1))",
              "  ⇒ T₂(n) = O(n²)",
              "• Theo quy tắc cộng (các khối nối tiếp): T(n) = O(1) + O(n) + O(n²) = O(n²).",
              "",
              "2. Độ phức tạp không gian (Bộ nhớ):",
              "• Cấp phát động mảng `a` gồm `n` phần tử int ⇒ S(n) = O(n).",
            ],
          },
        ],
        essenceExplanation:
          "Vòng lặp trong chạy `n - 1 - i` (giảm dần từ `n-1` về `1`) tạo thành cấp số cộng tổng bằng `n(n-1)/2`. Dù hệ số là `1/2`, theo định nghĩa Big-O bỏ hằng số và bậc thấp nên vẫn thuộc lớp `O(n²)` ở mọi trường hợp (vì không có biến cờ kiểm tra đã sắp xếp).",
        miniFollowUps: [
          {
            q: "Thuật toán trên là thuật toán gì?",
            a: "Sinh mảng ngẫu nhiên kích thước n rồi sắp xếp tăng dần bằng Sắp xếp nổi bọt (Bubble Sort).",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 8: Thuật toán Dijkstra",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Phát biểu bài toán tìm đường đi ngắn nhất. Liên hệ thực tế với bài toán tìm đường đi ngắn nhất.",
              "b) Cho đồ thị có trọng số sau đây, hãy cho biết ma trận trọng số của đồ thị và mô tả từng bước thuật toán Dijkstra tìm đường đi ngắn nhất từ đỉnh 1 đến đỉnh 5.",
            ],
          },
          { type: "graph", graph: GRAPH_DIJKSTRA_DE03 },
        ],
        thinkingHints: [
          "Lập ma trận trọng số 6×6 đối xứng (đỉnh không nối ghi ∞, đường chéo ghi 0).",
          "Chạy Dijkstra cẩn thận: đừng vội đi đường 1→3→4→5 (tổng 10) hoặc 1→3→4→6→5 (tổng 8), hãy để ý cạnh 3–2 trọng số 1!",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Bài toán: Cho đồ thị có trọng số G = (V, E, w), đỉnh nguồn s và đỉnh đích t. Tìm một đường đi từ s tới t sao cho tổng trọng số các cạnh trên đường đi là nhỏ nhất. Liên hệ thực tế: Tìm đường đi/thời gian ngắn nhất trên Google Maps/GPS; định tuyến gói tin trong mạng máy tính (giao thức OSPF); tối ưu chi phí vận chuyển logistics.",
          },
          {
            type: "matrix",
            matrix: {
              title: "b) Ma trận trọng số W[6×6]",
              headers: ["1", "2", "3", "4", "5", "6"],
              rows: [
                [0, 7, 1, "∞", "∞", "∞"],
                [7, 0, 1, 6, "∞", 2],
                [1, 1, 0, 5, "∞", "∞"],
                ["∞", 6, 5, 0, 4, 1],
                ["∞", "∞", "∞", 4, 0, 1],
                ["∞", 2, "∞", 1, 1, 0],
              ],
            },
          },
          {
            type: "table",
            title: "Bảng chạy từng bước Dijkstra từ đỉnh 1 đến đỉnh 5 [d(v), Truoc(v)]",
            table: {
              headers: ["Bước", "Đỉnh chốt", "1", "2", "3", "4", "5", "6"],
              rows: [
                ["Khởi tạo", "1 (d=0)", "[0, 1]*", "[7, 1]", "[1, 1]", "[∞, -]", "[∞, -]", "[∞, -]"],
                ["Bước 1", "3 (d=1)", "—", "[2, 3]", "[1, 1]*", "[6, 3]", "[∞, -]", "[∞, -]"],
                ["Bước 2", "2 (d=2)", "—", "[2, 3]*", "—", "[6, 3]", "[∞, -]", "[4, 2]"],
                ["Bước 3", "6 (d=4)", "—", "—", "—", "[5, 6]", "[5, 6]", "[4, 2]*"],
                ["Bước 4", "5 (d=5)", "—", "—", "—", "[5, 6]", "[5, 6]*", "— (Đạt đích 5!)"],
              ],
            },
          },
          { type: "graph", graph: GRAPH_DIJKSTRA_DE03_SOLVED },
          {
            type: "formula",
            lines: [
              "Truy vết ngược từ đỉnh 5 qua Truoc[]: 5 ← 6 ← 2 ← 3 ← 1",
              "Đường đi ngắn nhất từ 1 đến 5 là:  1 → 3 → 2 → 6 → 5",
              "Tổng độ dài ngắn nhất = 1 + 1 + 2 + 1 = 5.",
            ],
          },
        ],
        essenceExplanation:
          "Điểm hay của đồ thị này: đường đi trực tiếp `1 → 2` có trọng số tới 7, nhưng đi vòng qua 3 (`1 → 3 → 2`) chỉ mất `1 + 1 = 2`! Nhờ cập nhật nhãn `d[2]` từ 7 xuống 2 ở Bước 1, Dijkstra tự động phát hiện lộ trình vòng ngắn hơn.",
        miniFollowUps: [
          {
            q: "Ở Bước 3 có 2 đỉnh cùng nhãn nhỏ nhất bằng 5 là đỉnh 4 và đỉnh 5, chọn đỉnh 4 trước có làm đổi kết quả không?",
            a: "Không đổi! Nếu chọn 4 (d=5) trước, xét sang 5 có 5+4=9 > 5 nên không cập nhật `d[5]=5`. Bước 4 vẫn chọn đỉnh 5 (d=5) và vẫn ra đường đi 1→3→2→6→5 có độ dài 5.",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o3-f1",
        question: "Thuật toán Dijkstra ở Câu 3 có chạy đúng nếu đồ thị có cạnh trọng số ÂM không? Hãy lấy một ví dụ chứng minh.",
        whyAsked: "Câu hỏi tủ kinh điển nhất của Chủ đề 8.",
        modelAnswer: [
          {
            type: "text",
            text: "KHÔNG. Ví dụ 3 đỉnh: cạnh 1→2 có trọng số 2, cạnh 1→3 có trọng số 5, cạnh 3→2 có trọng số -4. Khi xuất phát từ 1, Dijkstra thấy d[2]=2 < d[3]=5 nên chốt cố định đỉnh 2 với kết quả 2 và KHÔNG BAO GIỜ cập nhật lại nữa. Trong khi đường đúng ngắn nhất là 1 → 3 → 2 có tổng = 5 + (-4) = 1!",
          },
        ],
      },
      {
        id: "o3-f2",
        question: "Làm thế nào cải tiến đoạn code Bubble Sort ở Câu 2 để nếu mảng đã sắp xếp sẵn thì độ phức tạp tốt nhất chỉ là O(n)?",
        whyAsked: "Kiểm tra tư duy tối ưu thuật toán.",
        modelAnswer: [
          {
            type: "text",
            text: "Thêm một biến cờ `int swapped = 0;` trước vòng lặp j. Nếu có phép hoán đổi thì gán `swapped = 1;`. Sau khi kết thúc một vòng lặp j, nếu `swapped == 0` (không có cặp nào phải đổi chỗ ⇒ mảng đã tăng dần) thì `break;` dừng ngay vòng lặp i!",
          },
        ],
      },
      {
        id: "o3-f3",
        question: "Nếu muốn tìm đường đi ngắn nhất giữa MỌI cặp đỉnh trên đồ thị Câu 3, nên dùng thuật toán nào và độ phức tạp bao nhiêu?",
        whyAsked: "Kiểm tra kiến thức về Floyd so với Dijkstra.",
        modelAnswer: [
          {
            type: "text",
            text: "Có thể dùng thuật toán Floyd (Quy hoạch động 3 vòng lặp for k, i, j) với độ phức tạp O(V³), hoặc chạy Dijkstra mở rộng lần lượt từ V đỉnh nguồn với ma trận kề cũng cho O(V³).",
          },
        ],
      },
      {
        id: "o3-f4",
        question: "Phân biệt Chuẩn tắc tuyển (DNF) và Chính tắc tuyển (Full DNF) ngay trên biểu thức G = (p→q)∧(p→r) ở Câu 1?",
        whyAsked: "Kiểm tra chắc chắn không nhầm hai khái niệm gần tên.",
        modelAnswer: [
          {
            type: "text",
            text: "Chính tắc tuyển của G phải liệt kê đủ cả 3 biến (p, q, r) ở mọi ngoặc (gồm 5 hội cơ bản). Còn Chuẩn tắc tuyển chỉ cần tuyển các hội sơ cấp bất kỳ miễn tương đương logic, ví dụ rút gọn hết mức thành `¬p ∨ (q ∧ r)` vẫn là một dạng chuẩn tắc tuyển!",
          },
        ],
      },
    ],
  },
  {
    id: "oral-04",
    examNumber: "ĐỀ SỐ 04",
    title: "Chính tắc hội • Đệ quy `sumToN(4)` • Cây khung nhỏ nhất Prim",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 1", "Chủ đề 3", "Chủ đề 9"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 1: Dạng chính tắc",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Trình bày khái niệm dạng chính tắc tuyển và chính tắc hội.",
              "b) Cho biểu thức logic G = (p → q) ∧ (p → r). Hãy cho biết dạng chính tắc hội của G.",
            ],
          },
        ],
        thinkingHints: [
          "Lập bảng chân lý 8 dòng giống Đề 03, nhưng lần này lấy các dòng có G = 0!",
          "Nhớ quy tắc lập tuyển cơ bản tại dòng G = 0: biến = 0 viết nguyên, biến = 1 viết phủ định!",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Chính tắc tuyển là tuyển (∨) các hội cơ bản đủ mặt mọi biến; Chính tắc hội là hội (∧) của các tuyển cơ bản chứa đủ mặt tất cả các biến.",
          },
          {
            type: "table",
            title: "b) Các dòng G = 0 trong bảng chân lý của G = (p → q) ∧ (p → r)",
            table: {
              headers: ["p", "q", "r", "G", "Tuyển cơ bản tương ứng (bằng 0 tại dòng đó)"],
              rows: [
                ["1", "1", "0", "0", "¬p ∨ ¬q ∨ r"],
                ["1", "0", "1", "0", "¬p ∨ q ∨ ¬r"],
                ["1", "0", "0", "0", "¬p ∨ q ∨ r"],
              ],
            },
          },
          {
            type: "formula",
            lines: [
              "5 dòng còn lại đều cho G = 1.",
              "Vậy dạng chính tắc hội (gồm 3 tuyển cơ bản) của G là:",
              "G ≡ (¬p ∨ ¬q ∨ r) ∧ (¬p ∨ q ∨ ¬r) ∧ (¬p ∨ q ∨ r)",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao dòng (p=1, q=1, r=0) lại viết thành `(¬p ∨ ¬q ∨ r)`? Vì Chính tắc hội là phép NHÂN (∧) các tuyển: chỉ cần 1 tuyển bằng 0 là toàn biểu thức bằng 0! Khi thay p=1, q=1, r=0 vào `¬p ∨ ¬q ∨ r`, ta được `0 ∨ 0 ∨ 0 = 0`, khớp chính xác với dòng G = 0!",
        miniFollowUps: [
          {
            q: "Làm sao kiểm tra nhanh mình lấy đủ số hạng tử của chính tắc tuyển và chính tắc hội chưa?",
            a: "Tổng số hạng tử của Chính tắc tuyển (5) + Chính tắc hội (3) luôn bằng 2ⁿ = 2³ = 8 dòng!",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 3: Đệ quy",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Trình bày khái niệm thuật toán đệ quy, chương trình con đệ quy.",
              "b) Cho thuật toán đệ quy sau đây, hãy cho biết kết quả thực hiện thuật toán với dữ liệu đầu vào là n = 4.",
            ],
          },
          {
            type: "code",
            title: "Code C nguyên văn trong Đề số 04",
            language: "c",
            code: `int sumToN(int n){
    if(n == 0) return 0;
    return n + sumToN(n-1);
}`,
          },
        ],
        thinkingHints: ["Trình bày theo 2 pha của Call Stack: Pha gọi sâu xuống (n=4 → 0) và Pha trả giá trị ngược lên (0 → 10)."],
        solutionBlocks: [
          {
            type: "list",
            title: "a) Khái niệm",
            items: [
              "Thuật toán đệ quy: Thuật toán giải quyết một bài toán bằng cách quy nó về bài toán cùng dạng nhưng có kích thước nhỏ hơn, cho tới trường hợp cơ sở giải trực tiếp.",
              "Chương trình con đệ quy: Hàm/thủ tục có lời gọi tới chính nó bên trong thân hàm, luôn gồm 2 bộ phận: Phần cơ sở (điều kiện dừng) và Phần đệ quy.",
            ],
          },
          {
            type: "formula",
            title: "b) Theo dõi từng bước chạy `sumToN(4)`",
            lines: [
              "Pha 1 — Gọi lồng nhau (đẩy vào Call Stack):",
              "  sumToN(4) = 4 + sumToN(3)",
              "            = 4 + (3 + sumToN(2))",
              "            = 4 + (3 + (2 + sumToN(1)))",
              "            = 4 + (3 + (2 + (1 + sumToN(0))))",
              "",
              "Pha 2 — Chạm phần cơ sở (n = 0 trả về 0) và rút ngược từ Stack:",
              "  sumToN(0) → 0",
              "  sumToN(1) → 1 + 0 = 1",
              "  sumToN(2) → 2 + 1 = 3",
              "  sumToN(3) → 3 + 3 = 6",
              "  sumToN(4) → 4 + 6 = 10",
              "",
              "Kết quả trả về cho n = 4 là: 10 (tổng 1 + 2 + 3 + 4).",
            ],
          },
        ],
        essenceExplanation:
          "Thầy cô muốn nghe bạn giải thích được 2 chiều của ngăn xếp lời gọi (Call Stack): máy tính không cộng ngay được khi gặp `4 + sumToN(3)` mà phải 'nợ lại phép cộng 4 + ...' trên Stack cho tới khi `sumToN(0)` trả về `0` rồi mới lần lượt cộng ngược trở lên!",
        miniFollowUps: [
          {
            q: "Độ phức tạp thời gian và không gian của `sumToN(n)` là bao nhiêu?",
            a: "Cả thời gian và không gian (Call Stack sâu n+1 tầng) đều là O(n).",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 9: Cây khung nhỏ nhất Prim",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Phát biểu bài toán tìm cây khung nhỏ nhất và liên hệ các bài toán thực tế với bài toán cây khung nhỏ nhất.",
              "b) Cho đồ thị có trọng số sau đây, hãy cho biết ma trận trọng số của đồ thị và mô tả từng bước thuật toán Prim tìm cây khung nhỏ nhất, với đỉnh xuất phát là đỉnh 1.",
            ],
          },
          { type: "graph", graph: GRAPH_MST_DE04_06 },
        ],
        thinkingHints: [
          "Xuất phát từ đỉnh 1: V_T = {1}. Mỗi bước chọn cạnh (u, v) nhỏ nhất với u ∈ V_T và v ∉ V_T.",
          "Cẩn thận: ĐỪNG nhầm sang cộng dồn d[u] + W[u][v] như Dijkstra — Prim chỉ lấy trực tiếp độ dài cạnh W[u][v]!",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Bài toán: Cho đồ thị vô hướng liên thông có trọng số G = (V, E, w) gồm n đỉnh. Tìm một cây khung T = (V, F) với F ⊆ E gồm n - 1 cạnh sao cho tổng trọng số các cạnh trong F là nhỏ nhất. Thực tế: Nối mạng cáp quang/máy tính, lưới điện, đường ống cấp nước, mạng giao thông nối mọi trạm với tổng chi phí xây dựng nhỏ nhất.",
          },
          { type: "matrix", matrix: WEIGHT_MATRIX_DE04_06 },
          {
            type: "table",
            title: "b) Mô tả từng bước thuật toán Prim xuất phát từ đỉnh 1",
            table: {
              headers: ["Bước", "Tập đỉnh V_T", "Các cạnh ứng viên nối V_T → V \\ V_T", "Cạnh chọn & Trọng số"],
              rows: [
                ["Khởi tạo", "{1}", "(1,4)=1, (1,2)=2, (1,5)=4", "—"],
                ["Bước 1", "{1, 4}", "Cập nhật từ 4: (4,5)=3. Các cạnh: (1,2)=2, (4,5)=3, (1,5)=4", "Chọn (1, 4), w = 1"],
                ["Bước 2", "{1, 4, 2}", "Cập nhật từ 2: (2,3)=4, (2,5)=5. Các cạnh: (4,5)=3, (1,5)=4, (2,3)=4", "Chọn (1, 2), w = 2"],
                ["Bước 3", "{1, 4, 2, 5}", "Cập nhật từ 5: (5,6)=6, (5,3)=7. Nhỏ nhất ngoài cây: (2,3)=4", "Chọn (4, 5), w = 3"],
                ["Bước 4", "{1, 4, 2, 5, 3}", "Cập nhật từ 3: (3,6)=5 (< 6). Chọn (3,6)=5", "Chọn (2, 3), w = 4"],
                ["Bước 5", "{1, 4, 2, 5, 3, 6}", "Đủ 6 đỉnh (5 cạnh = n - 1) → Kết thúc", "Chọn (3, 6), w = 5"],
              ],
            },
          },
          { type: "graph", graph: GRAPH_MST_DE04_06_SOLVED },
          {
            type: "formula",
            lines: [
              "Cây khung nhỏ nhất gồm 5 cạnh: {(1,4), (1,2), (4,5), (2,3), (3,6)}",
              "Tổng trọng số nhỏ nhất = 1 + 2 + 3 + 4 + 5 = 15.",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao Prim luôn nối thêm được đúng 1 đỉnh mới và KHÔNG BAO GIỜ tạo chu trình? Vì ở mọi bước, ta chỉ xét các cạnh có một đầu đã nằm trong V_T và đầu kia CHƯA nằm trong V_T. Nối 1 đỉnh đã có với 1 đỉnh chưa tới bao giờ cũng mở rộng cây thêm 1 nhánh mới mà không thể khép kín thành vòng!",
        miniFollowUps: [
          {
            q: "Tại Bước 2 có cạnh (1,5)=4 và (4,5)=3 cùng nối tới đỉnh 5, đỉnh 5 chọn cha nào?",
            a: "Chọn cạnh có trọng số nhỏ hơn là (4, 5) = 3! Nhớ rằng trong Prim, nhãn d[5] chỉ lưu min cạnh trực tiếp nối 5 vào V_T nên d[5] cập nhật từ 4 xuống 3.",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o4-f1",
        question: "Ở Câu 2, điều gì xảy ra nếu người dùng truyền `n = -1` vào hàm `sumToN`? Sửa thế nào?",
        whyAsked: "Thầy cô kiểm tra lỗi biên của hàm đệ quy.",
        modelAnswer: [
          {
            type: "text",
            text: "Điều kiện dừng `if (n == 0)` sẽ bị bỏ qua khi `n = -1` (gọi tiếp `-2, -3, ...` mãi mãi) gây lặp vô hạn và tràn ngăn xếp (Stack Overflow). Cách sửa: đổi điều kiện cơ sở thành `if (n <= 0) return 0;`.",
          },
        ],
      },
      {
        id: "o4-f2",
        question: "So sánh cách tính tổng `1..n` bằng đệ quy và bằng vòng lặp `for` (hoặc công thức n(n+1)/2)?",
        whyAsked: "Đánh giá hiểu biết về hiệu năng & bộ nhớ.",
        modelAnswer: [
          {
            type: "text",
            text: "Đệ quy mất O(n) thời gian và tốn O(n) bộ nhớ Call Stack. Vòng lặp `for` mất O(n) thời gian nhưng chỉ tốn O(1) bộ nhớ và không có chi phí gọi hàm. Tốt nhất về toán học là công thức `n * (n + 1) / 2` chỉ tốn O(1) thời gian và O(1) không gian!",
          },
        ],
      },
      {
        id: "o4-f3",
        question: "Nếu chạy Prim từ đỉnh xuất phát là đỉnh 6 (thay vì đỉnh 1) trên đồ thị Câu 3 thì tổng trọng số cây khung có đổi không?",
        whyAsked: "Kiểm tra hiểu tính chất bất biến của Cây khung nhỏ nhất.",
        modelAnswer: [
          {
            type: "text",
            text: "KHÔNG đổi, tổng vẫn bằng 15! Xuất phát từ đỉnh 6 chọn: (6,3)=5 → (3,2)=4 → (2,1)=2 → (1,4)=1 → (4,5)=3. Vẫn ra đúng bộ 5 cạnh đó vì mọi cạnh trọng số ở đây cho MST duy nhất.",
          },
        ],
      },
      {
        id: "o4-f4",
        question: "Mất mấy cạnh để từ đồ thị Câu 3 (6 đỉnh, 9 cạnh) tạo được một cây khung bất kỳ? Nếu thiếu 1 cạnh thì gọi là gì?",
        whyAsked: "Kiểm tra các tính chất tương đương của Cây.",
        modelAnswer: [
          {
            type: "text",
            text: "Cây khung của đồ thị 6 đỉnh luôn có đúng 6 - 1 = 5 cạnh (tức phải bỏ đi 9 - 5 = 4 cạnh). Nếu chỉ lấy 4 cạnh (ít hơn n-1) thì đồ thị chắc chắn mất liên thông và thành một Rừng gồm 2 thành phần liên thông.",
          },
        ],
      },
    ],
  },
  {
    id: "oral-05",
    examNumber: "ĐỀ SỐ 05",
    title: "Chuẩn tắc tuyển (DNF) • Quay lui nhị phân & Số nguyên tố • Đồ thị Hamilton",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 1", "Chủ đề 4", "Chủ đề 7"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 1: Chuẩn tắc tuyển",
        promptBlocks: [
          {
            type: "list",
            items: [
              "a) Trình bày khái niệm dạng chuẩn tắc tuyển và chuẩn tắc hội.",
              "b) Cho biểu thức logic G = (¬p → q) ∧ (p → r). Hãy cho biết dạng chuẩn tắc tuyển (DNF) của biểu thức G.",
            ],
          },
        ],
        thinkingHints: ["Khử phép kéo theo `→` thành `∨` trước (ra CNF giống Đề 02), sau đó dùng luật phân phối để đưa về tuyển của các hội sơ cấp!"],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Chuẩn tắc tuyển (DNF) là tuyển (∨) của các hội sơ cấp; Chuẩn tắc hội (CNF) là hội (∧) của các tuyển sơ cấp.",
          },
          {
            type: "formula",
            title: "b) Biến đổi G = (¬p → q) ∧ (p → r) về DNF",
            lines: [
              "G = (¬p → q) ∧ (p → r)",
              "  ≡ (p ∨ q) ∧ (¬p ∨ r)                       [Luật kéo theo]",
              "  ≡ (p ∧ ¬p) ∨ (p ∧ r) ∨ (q ∧ ¬p) ∨ (q ∧ r)  [Luật phân phối]",
              "  ≡ 0 ∨ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)         [p ∧ ¬p ≡ 0]",
              "  ≡ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)             [Hoặc rút gọn: (p ∧ r) ∨ (¬p ∧ q)]",
            ],
          },
        ],
        essenceExplanation:
          "Để kiểm tra dạng DNF của mình đúng chưa khi thi vấn đáp: hãy thử gán nhanh p = 1 thì `G ≡ r` (công thức (p∧r)∨(¬p∧q) cho `r ∨ 0 = r`), gán p = 0 thì `G ≡ q` (cho `0 ∨ q = q`). Khớp 100%!",
        miniFollowUps: [
          {
            q: "Hỏi ngược lại: làm sao từ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r) biết hạng tử (q ∧ r) bị thừa (rút gọn được)?",
            a: "Vì khi q = 1 và r = 1: nếu p = 1 thì (p ∧ r) đã đúng; nếu p = 0 thì (¬p ∧ q) đã đúng. Nên có hay không có (q ∧ r) giá trị chân lý không hề thay đổi (luật đồng thuận)!",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 4: Quay lui & Số nguyên tố",
        promptBlocks: [
          { type: "text", text: "a) Mô tả thuật toán quay lui." },
          {
            type: "text",
            text: "b) Chương trình sau đây liệt kê các dãy nhị phân có độ dài n bít, trong đó số bít 1 trong một dãy không lớn hơn k bít. Thêm chức năng kiểm tra xem một dãy nhị phân sinh ra có là số nguyên tố không và chỉ in các dãy thỏa mãn điều kiện đó.",
          },
          {
            type: "code",
            title: "Code C gốc trong Đề số 05",
            language: "c",
            code: `#include <stdio.h>
int n, k;
int x[100];
void backtrack(int i, int count1) {
    if (count1 > k) return;
    if (i == n) {
        for (int j = 0; j < n; j++)
            printf("%d", x[j]);
        printf("\\n");
        return;
    }
    x[i] = 0;
    backtrack(i + 1, count1);
    x[i] = 1;
    backtrack(i + 1, count1 + 1);
}`,
          },
        ],
        thinkingHints: [
          "Muốn kiểm tra dãy nhị phân `x[0..n-1]` có là số nguyên tố không, trước hết phải quy đổi xâu bit đó sang giá trị số nguyên hệ 10: `val = val * 2 + x[j]`!",
          "Sau đó viết hàm `isPrime(int val)` và đặt điều kiện `if (isPrime(val))` bao lấy khối lệnh in ở dòng 7–9.",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "a) Mô tả thuật toán quay lui: Xây dựng nghiệm theo từng vị trí `i` từ `0` đến `n-1`. Tại mỗi bước thử gán giá trị `0` hoặc `1` cho `x[i]`, cập nhật tham số `count1`, cắt nhánh ngay nếu `count1 > k`, và khi `i == n` thì kiểm tra điều kiện bổ sung trước khi xuất kết quả.",
          },
          {
            type: "code",
            title: "b) Code C hoàn chỉnh bổ sung hàm đổi hệ 10 & kiểm tra số nguyên tố",
            language: "c",
            code: `#include <stdio.h>
int n, k;
int x[100];

// 1. Hàm chuyển dãy nhị phân x[0..n-1] sang số nguyên hệ 10
int binToDec() {
    int val = 0;
    for (int j = 0; j < n; j++) {
        val = val * 2 + x[j];
    }
    return val;
}

// 2. Hàm kiểm tra số nguyên tố
int isPrime(int m) {
    if (m < 2) return 0;
    for (int d = 2; d * d <= m; d++) {
        if (m % d == 0) return 0;
    }
    return 1;
}

void backtrack(int i, int count1) {
    if (count1 > k) return;
    if (i == n) {
        int val = binToDec();
        if (isPrime(val)) { // Chỉ in khi giá trị thập phân là số nguyên tố
            for (int j = 0; j < n; j++)
                printf("%d", x[j]);
            printf(" (=%d)\\n", val);
        }
        return;
    }
    x[i] = 0;
    backtrack(i + 1, count1);
    x[i] = 1;
    backtrack(i + 1, count1 + 1);
}`,
          },
        ],
        essenceExplanation:
          "Điểm tinh tế ở bài này là: mảng `x[]` chỉ lưu các chữ số nhị phân `0/1` chứ bản thân nó chưa phải giá trị số học, nên cần quy đổi bằng công thức Horner `val = val * 2 + x[j]` (duyệt từ bit trọng số cao `x[0]` đến bit thấp `x[n-1]`). Ngoài ra lưu ý trường hợp `val = 0` hay `val = 1` KHÔNG phải số nguyên tố (`if (m < 2) return 0;`).",
        miniFollowUps: [
          {
            q: "Với n = 3, k = 2, chương trình sửa xong sẽ in ra những dãy nào?",
            a: "Các số ≤ 7 có ≤ 2 bit 1 và là nguyên tố: 010 (=2), 011 (=3), 101 (=5). (Số 7 = 111 có 3 bit 1 > k nên bị cắt nhánh!).",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 7: Đồ thị Hamilton",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày khái niệm đồ thị Hamilton.",
              "2. Cho đồ thị G gồm 5 đỉnh {1,2,3,4,5} được cho bởi ma trận kề sau, hãy vẽ đồ thị và cho biết đồ thị có phải là đồ thị Hamilton hay không? Hãy chỉ ra một chu trình Hamilton nếu G là đồ thị Hamilton.",
            ],
          },
          {
            type: "matrix",
            matrix: {
              headers: ["1", "2", "3", "4", "5"],
              rows: [
                [0, 1, 1, 0, 1],
                [1, 0, 1, 1, 0],
                [1, 1, 0, 1, 0],
                [0, 1, 1, 0, 1],
                [1, 0, 0, 1, 0],
              ],
            },
          },
        ],
        thinkingHints: [
          "Đồ thị này giống hệt Đề 02, nhưng câu hỏi lần này là HAMILTON (qua mỗi ĐỈNH đúng 1 lần) chứ không phải Euler!",
          "Kiểm tra thử vòng ngoài ngũ giác 1 - 2 - 3 - 4 - 5 - 1 xem các cạnh đó có đủ trong ma trận không!",
        ],
        solutionBlocks: [
          {
            type: "list",
            title: "1. Khái niệm đồ thị Hamilton",
            items: [
              "Đường đi Hamilton: đường đi qua TẤT CẢ các đỉnh của đồ thị, mỗi đỉnh đúng 1 lần.",
              "Chu trình Hamilton: chu trình xuất phát tại v₁, đi qua mỗi đỉnh còn lại đúng 1 lần rồi quay về v₁.",
              "Đồ thị Hamilton: đồ thị có chứa ít nhất một chu trình Hamilton.",
            ],
          },
          { type: "graph", graph: GRAPH_HAMILTON_5_SOLVED },
          {
            type: "list",
            title: "2. Kết luận & Chỉ ra chu trình Hamilton",
            items: [
              "Kiểm tra các cạnh từ ma trận: có (1,2)=1, (2,3)=1, (3,4)=1, (4,5)=1, (5,1)=1.",
              "Vậy G CÓ CHU TRÌNH HAMILTON:  1 → 2 → 3 → 4 → 5 → 1 (hay chiều ngược lại 1 → 5 → 4 → 3 → 2 → 1).",
              "Ngoài ra còn có chu trình khác như: 1 → 3 → 2 → 4 → 5 → 1.",
              "Kết luận: Đồ thị G LÀ ĐỒ THỊ HAMILTON.",
            ],
          },
        ],
        essenceExplanation:
          "Đề 02 và Đề 05 dùng CÙNG MỘT MA TRẬN KỀ 5×5 nhưng cho 2 kết quả trái ngược: nó KHÔNG phải Euler (vì có 4 đỉnh bậc lẻ), nhưng LẠI LÀ Hamilton (vì tồn tại vòng 1-2-3-4-5-1 qua đủ 5 đỉnh). Điều này chứng minh Euler và Hamilton độc lập với nhau, cái này có không suy ra cái kia!",
        miniFollowUps: [
          {
            q: "Đồ thị này có thỏa mãn Định lý Dirac (deg(v) ≥ n/2) không?",
            a: "n = 5 ⇒ n/2 = 2.5. Đỉnh 5 chỉ có bậc 2 < 2.5 nên KHÔNG thỏa mãn điều kiện Dirac! Điều đó minh họa Dirac chỉ là điều kiện ĐỦ chứ không phải điều kiện cần.",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o5-f1",
        question: "Tại sao đồ thị ở Câu 3 là đồ thị Hamilton nhưng lại KHÔNG phải đồ thị Euler? Có đồ thị nào vừa Euler vừa Hamilton không?",
        whyAsked: "Tổng hợp mối quan hệ giữa hai khái niệm trọng tâm Chủ đề 7.",
        modelAnswer: [
          {
            type: "text",
            text: "Vì Euler xét trên CẠNH (đòi hỏi mọi đỉnh bậc chẵn), còn Hamilton xét trên ĐỈNH (chỉ cần tìm được 1 vòng khép kín qua tất cả các đỉnh). Có 4 khả năng: (1) Vừa Euler vừa Hamilton: ví dụ vòng C₅ hoặc K₅; (2) Euler nhưng không Hamilton: 2 tam giác chung nhau 1 đỉnh (bậc mọi đỉnh 2 hoặc 4 đều chẵn, nhưng qua đỉnh chung 2 lần nên mất Hamilton); (3) Hamilton nhưng không Euler: chính hình Đề 05!; (4) Không cả hai: cây có từ 3 đỉnh trở lên.",
          },
        ],
      },
      {
        id: "o5-f2",
        question: "Trong Câu 2, dòng 5 `if (count1 > k) return;` mang lại lợi ích gì về mặt hiệu năng? Tại sao ở dòng 13 lại truyền `count1`, còn dòng 15 truyền `count1 + 1`?",
        whyAsked: "Kiểm tra hiểu từng dòng code C.",
        modelAnswer: [
          {
            type: "text",
            text: "Dòng 5 thực hiện Cắt nhánh sớm (pruning): khi số bit 1 đã vượt k thì toàn bộ cây con bên dưới không bao giờ hợp lệ nên dừng ngay. Dòng 13 gán `x[i] = 0` nên số bit 1 không đổi (`count1`); dòng 15 gán `x[i] = 1` nên số bit 1 tăng lên 1 (`count1 + 1`), và dùng truyền tham trị nên không cần trừ hoàn tác sau khi thoát đệ quy.",
          },
        ],
      },
      {
        id: "o5-f3",
        question: "Vì sao trong vòng lặp kiểm tra số nguyên tố chỉ cần chạy đến `d * d <= m` (tức √m) thay vì chạy đến `m - 1`?",
        whyAsked: "Câu hỏi phụ quen thuộc khi viết hàm `isPrime`.",
        modelAnswer: [
          {
            type: "text",
            text: "Nếu hợp số m = a × b với 1 < a ≤ b < m thì bắt buộc thừa số nhỏ hơn `a ≤ √m`. Do đó nếu không tìm thấy ước nào từ 2 đến ⌊√m⌋ thì chắc chắn m là số nguyên tố, giảm độ phức tạp xuống O(√m).",
          },
        ],
      },
      {
        id: "o5-f4",
        question: "Kể tên 3 điều kiện đủ kinh điển để nhận biết nhanh một đồ thị là Hamilton hoặc Nửa Hamilton?",
        whyAsked: "Kiểm tra phần lý thuyết Chủ đề 7.",
        modelAnswer: [
          {
            type: "text",
            text: "1. Định lý Dirac (n ≥ 3): Mọi đỉnh đều có deg(v) ≥ n/2 ⇒ Đồ thị Hamilton.\n2. Định lý Ore (n ≥ 3): Mọi cặp u, v không kề nhau có deg(u) + deg(v) ≥ n ⇒ Đồ thị Hamilton.\n3. Định lý Rédei: Mọi đồ thị có hướng đầy đủ (tournament) đều là Nửa Hamilton.",
          },
        ],
      },
    ],
  },
  {
    id: "oral-06",
    examNumber: "ĐỀ SỐ 06",
    title: "Suy luận logic • Đếm bộ giá trị chân lý 8 biến • So sánh Prim & Kruskal",
    durationMinutes: 60,
    summaryTags: ["Chủ đề 2", "Chủ đề 4", "Chủ đề 9"],
    questions: [
      {
        number: 1,
        points: "2 điểm",
        topicTag: "Chủ đề 2: Suy luận logic",
        promptBlocks: [
          {
            type: "text",
            text: "Sinh viên A nói: “Hôm nay trời không mưa hoặc tôi sẽ đi học, tôi không có ô hoặc tôi sẽ đi học”. Hãy cho biết từ những tiền đề trên có thể suy ra kết luận sau đây hay không?",
          },
          { type: "text", text: "Kết luận: “Nếu hôm nay trời mưa hoặc tôi có ô thì tôi sẽ đi học”." },
        ],
        thinkingHints: ["So với Đề 01, kết luận lần này đổi từ 'VÀ' sang 'HOẶC': `(p ∨ q) → r`. Hãy thử rút gọn hai tiền đề xem nó có tương đương đúng với `(p ∨ q) → r` không!"],
        solutionBlocks: [
          {
            type: "list",
            title: "Đặt biến & Biến đổi tương đương",
            items: [
              "p: “Hôm nay trời mưa” ;  q: “Tôi có ô” ;  r: “Tôi đi học”.",
              "Tiền đề P = (¬p ∨ r) ∧ (¬q ∨ r).",
              "Kết luận Q = (p ∨ q) → r.",
            ],
          },
          {
            type: "formula",
            lines: [
              "P = (¬p ∨ r) ∧ (¬q ∨ r)",
              "  ≡ (¬p ∧ ¬q) ∨ r          [Luật phân phối ngược]",
              "  ≡ ¬(p ∨ q) ∨ r           [Luật De Morgan]",
              "  ≡ (p ∨ q) → r  = Q       [Luật kéo theo]",
              "",
              "Vì P ≡ Q nên phép suy luận P → Q là HẰNG ĐÚNG! ⇒ CÓ thể suy ra được.",
            ],
          },
        ],
        essenceExplanation:
          "Điểm khác biệt rất hay giữa Đề 01 và Đề 06: Ở Đề 06, tiền đề và kết luận TƯƠNG ĐƯƠNG LOGIC hoàn toàn (`P ≡ Q`) — vừa suy xuôi được `P ⊢ Q`, vừa suy ngược được `Q ⊢ P`!",
        miniFollowUps: [
          {
            q: "Nếu hỏi kiểm tra bằng bảng giá trị chân lý (8 dòng) thì sao?",
            a: "Trên cả 8 dòng của (p, q, r), cột giá trị của P và cột giá trị của Q giống hệt nhau (chỉ = 0 khi r = 0 và có ít nhất một trong p, q bằng 1), nên P → Q bằng 1 ở tất cả 8 dòng.",
          },
        ],
      },
      {
        number: 2,
        points: "3 điểm",
        topicTag: "Chủ đề 4: Nguyên lý đếm",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày các nguyên lý đếm.",
              "2. Một biểu thức logic gồm 8 biến mệnh đề (mỗi bộ giá trị chân lý là một dãy nhị phân 8 bit). Hỏi có bao nhiêu bộ giá trị chân lý sao cho hai biến đầu KHÔNG là 00 VÀ hai biến cuối cũng KHÔNG là 11?",
            ],
          },
        ],
        thinkingHints: [
          "Dùng được cả Nguyên lý Nhân (siêu nhanh: chia 3 phần đầu-giữa-cuối) lẫn Bao hàm - Loại trừ (phần bù)!",
        ],
        solutionBlocks: [
          {
            type: "text",
            text: "1. Các nguyên lý đếm gồm: Nguyên lý Cộng (phương án rời nhau), Nguyên lý Nhân (các giai đoạn nối tiếp) và Nguyên lý Bao hàm - Loại trừ (Bù trừ).",
          },
          {
            type: "formula",
            title: "2. Đếm số bộ giá trị chân lý 8 bit (2 cách kiểm chứng chéo)",
            lines: [
              "CÁCH 1 — Nguyên lý Nhân (chia làm 3 khối độc lập):",
              "• Khối 1 (2 bit đầu a, b): có 2² = 4 cặp (00, 01, 10, 11). Loại 00 ⇒ còn 4 - 1 = 3 cách.",
              "• Khối 2 (4 bit giữa c, d, e, f): mỗi bit 2 cách tự do ⇒ 2⁴ = 16 cách.",
              "• Khối 3 (2 bit cuối g, h): có 2² = 4 cặp. Loại 11 ⇒ còn 4 - 1 = 3 cách.",
              "⇒ Tổng số bộ giá trị = 3 × 16 × 3 = 144 (bộ).",
              "",
              "CÁCH 2 — Nguyên lý Bù trừ (kiểm chứng):",
              "• Tổng số dãy 8 bit bất kỳ: |U| = 2⁸ = 256.",
              "• Số dãy bắt đầu bằng 00 (|A|): 6 bit sau tự do = 2⁶ = 64.",
              "• Số dãy kết thúc bằng 11 (|B|): 6 bit đầu tự do = 2⁶ = 64.",
              "• Số dãy vừa đầu 00 vừa cuối 11 (|A ∩ B|): 4 bit giữa tự do = 2⁴ = 16.",
              "⇒ Đáp số = 256 - (64 + 64 - 16) = 256 - 112 = 144 (bộ).",
            ],
          },
        ],
        essenceExplanation:
          "Tại sao dùng được trực tiếp Nguyên lý Nhân ở Cách 1? Vì ràng buộc ở 2 bit đầu hoàn toàn ĐỘC LẬP với ràng buộc ở 2 bit cuối (không trùng vị trí bit nào!). Nếu đề hỏi chuỗi dài 3 bit (trùng bit giữa!) thì bắt buộc phải dùng Bù trừ hoặc tách trường hợp chứ không nhân trực tiếp được.",
        miniFollowUps: [
          {
            q: "Nếu đề đổi chữ 'VÀ' thành 'HOẶC': hai biến đầu không là 00 HOẶC hai biến cuối không là 11 thì đáp án là bao nhiêu?",
            a: "Khi đó chỉ loại đúng những dãy VI PHẠM CẢ HAI điều kiện cùng lúc (tức đầu = 00 VÀ cuối = 11, có 2⁴ = 16 dãy). Đáp số: 256 - 16 = 240 bộ!",
          },
        ],
      },
      {
        number: 3,
        points: "3 điểm",
        topicTag: "Chủ đề 9: So sánh Prim & Kruskal",
        promptBlocks: [
          {
            type: "list",
            items: [
              "1. Trình bày sự giống nhau và khác nhau của thuật toán Prim và thuật toán Kruskal.",
              "2. Cho đồ thị có trọng số sau đây, hãy cho biết ma trận trọng số của đồ thị và mô tả từng bước thuật toán Kruskal tìm cây khung nhỏ nhất.",
            ],
          },
          { type: "graph", graph: GRAPH_MST_DE04_06 },
        ],
        thinkingHints: [
          "Ý 1: Nêu rõ Giống (đều tham lam, đều giải MST cho đồ thị vô hướng liên thông, dừng ở n-1 cạnh, cùng tổng trọng số) và Khác (theo cạnh vs theo đỉnh; tạo rừng vs luôn 1 cây; kiểm tra chu trình; thưa vs dày).",
          "Ý 2: Liệt kê đủ 9 cạnh sắp xếp theo trọng số TĂNG DẦN trước khi chọn từng cạnh!",
        ],
        solutionBlocks: [
          {
            type: "table",
            title: "1. So sánh Prim vs Kruskal",
            table: {
              headers: ["Khía cạnh", "Thuật toán Kruskal", "Thuật toán Prim"],
              rows: [
                ["Giống nhau", "Cùng giải bài toán Cây khung nhỏ nhất cho đồ thị vô hướng liên thông có trọng số; dùng chiến lược Tham lam; dừng khi chọn đủ n - 1 cạnh; luôn cho CÙNG tổng trọng số nhỏ nhất.", "—"],
                ["Cách tiếp cận", "Sắp xếp toàn bộ CẠNH tăng dần, nhặt cạnh nhỏ nhất không tạo chu trình.", "Xuất phát từ 1 ĐỈNH gốc, mở rộng cây V_T từng đỉnh kề nhẹ nhất."],
                ["Cấu trúc trung gian", "Trong quá trình chạy là một RỪNG nhiều cây rời nhau.", "Luôn duy trì duy nhất MỘT cây liên thông V_T."],
                ["Kiểm tra chu trình", "BẮT BUỘC kiểm tra có tạo chu trình không (DSU / BFS / DFS).", "KHÔNG cần kiểm tra (vì luôn nối 1 đỉnh trong V_T với 1 đỉnh ngoài V_T)."],
                ["Phù hợp", "ĐỒ THỊ THƯA — O(E log E)", "ĐỒ THỊ DÀY — O(V²)"],
              ],
            },
          },
          { type: "matrix", matrix: WEIGHT_MATRIX_DE04_06 },
          {
            type: "table",
            title: "2. Chạy từng bước thuật toán Kruskal (n = 6 đỉnh → cần 5 cạnh)",
            table: {
              headers: ["Thứ tự xét", "Cạnh (u, v)", "Trọng số", "Quyết định", "Giải thích"],
              rows: [
                ["1", "(1, 4)", "1", "CHỌN", "Không tạo chu trình → E_T = {(1,4)}"],
                ["2", "(1, 2)", "2", "CHỌN", "Không tạo chu trình → E_T = {(1,4), (1,2)}"],
                ["3", "(4, 5)", "3", "CHỌN", "Không tạo chu trình → E_T = {(1,4), (1,2), (4,5)}"],
                ["4", "(2, 3)", "4", "CHỌN", "Không tạo chu trình → E_T = {(1,4), (1,2), (4,5), (2,3)}"],
                ["5", "(1, 5)", "4", "LOẠI", "Đỉnh 1 và 5 đã liên thông (1–4–5) → tạo chu trình 1-4-5-1!"],
                ["6", "(2, 5)", "5", "LOẠI", "Tạo chu trình 1-2-5-4-1!"],
                ["7", "(3, 6)", "5", "CHỌN", "Đủ 5 cạnh (= n - 1) → DỪNG thuật toán!"],
              ],
            },
          },
          { type: "graph", graph: GRAPH_MST_DE04_06_SOLVED },
          {
            type: "formula",
            lines: [
              "Cây khung nhỏ nhất E_T = {(1,4), (1,2), (4,5), (2,3), (3,6)}",
              "Tổng trọng số nhỏ nhất = 1 + 2 + 3 + 4 + 5 = 15 (khớp hoàn toàn với Prim ở Đề 04!).",
            ],
          },
        ],
        essenceExplanation:
          "Điểm ăn tiền khi trình bày Kruskal trước giảng viên là: luôn liệt kê danh sách cạnh đã sắp xếp tăng dần, và chỉ ra CỤ THỂ chu trình bị phát hiện khi LOẠI bỏ cạnh `(1,5)=4` và `(2,5)=5`!",
        miniFollowUps: [
          {
            q: "Tại bước trọng số = 5 có hai cạnh bằng nhau là (2, 5)=5 và (3, 6)=5. Nếu xét (3, 6) trước (2, 5) thì kết quả có khác không?",
            a: "Không! Khi đó (3, 6) được chọn ở bước 6 là đã đủ 5 cạnh và dừng ngay luôn (không cần xét tới (2, 5)).",
          },
        ],
      },
    ],
    question4FollowUps: [
      {
        id: "o6-f1",
        question: "Trên máy tính, làm thế nào cài đặt bước 'kiểm tra cạnh (u, v) có tạo chu trình không' trong Kruskal thật nhanh?",
        whyAsked: "Kiểm tra kiến thức cài đặt thuật toán (DSU).",
        modelAnswer: [
          {
            type: "text",
            text: "Cách đơn giản dùng BFS/DFS tốn O(V) cho mỗi cạnh. Cách tối ưu chuẩn dùng cấu trúc Các tập rời nhau — Disjoint Set Union (Union-Find / DSU) với nén đường dẫn: kiểm tra `Find(u) != Find(v)` trong gần như O(1); nếu khác nhau thì `Union(u, v)` và chọn cạnh.",
          },
        ],
      },
      {
        id: "o6-f2",
        question: "Với đồ thị rất thưa (1000 đỉnh chỉ có 1200 cạnh) vs đồ thị rất dày (1000 đỉnh có 400.000 cạnh), nên chọn Prim hay Kruskal?",
        whyAsked: "Kiểm tra phần phân tích độ phức tạp của Câu 3.1.",
        modelAnswer: [
          {
            type: "text",
            text: "• Đồ thị thưa (E ≈ V): chọn Kruskal vì O(E log E) rất nhỏ, bộ nhớ lưu danh sách cạnh gọn.\n• Đồ thị dày (E ≈ V²): chọn Prim dùng ma trận trọng số O(V²) tránh tốn thời gian sắp xếp gần nửa triệu cạnh O(E log E).",
          },
        ],
      },
      {
        id: "o6-f3",
        question: "Nếu một cạnh trong đồ thị Câu 3 có trọng số ÂM (ví dụ cạnh (3, 6) sửa thành -5), Prim và Kruskal có còn chạy đúng không?",
        whyAsked: "Bẫy hay gặp: nhiều bạn nhầm từ Dijkstra sang MST!",
        modelAnswer: [
          {
            type: "text",
            text: "VẪN CHẠY ĐÚNG hoàn toàn! Khác với Dijkstra (không xử lý được cạnh âm), bài toán Cây khung nhỏ nhất luôn có đúng n - 1 cạnh không tạo chu trình (không thể đi lòng vòng qua chu trình âm vô hạn), nên cả Prim và Kruskal đều chọn đúng kể cả khi có cạnh âm.",
          },
        ],
      },
      {
        id: "o6-f4",
        question: "Ở Câu 2, tại sao biểu thức logic 8 biến lại có tổng cộng 2⁸ = 256 bộ giá trị chân lý?",
        whyAsked: "Kiểm tra liên hệ giữa Chủ đề 1 và Chủ đề 4.",
        modelAnswer: [
          {
            type: "text",
            text: "Vì mỗi biến mệnh đề độc lập có 2 lựa chọn giá trị chân lý (0 hoặc 1). Theo Nguyên lý Nhân cho 8 biến liên tiếp, ta có 2 × 2 × ... × 2 (8 lần) = 2⁸ = 256 dòng trong bảng giá trị chân lý.",
          },
        ],
      },
    ],
  },
];
