import type { GraphNode, WrittenSkillGroup } from "./types";

const PENTAGON_NODES: GraphNode[] = [
  { id: "1", label: "1", x: 180, y: 34 },
  { id: "2", label: "2", x: 318, y: 112 },
  { id: "3", label: "3", x: 266, y: 226 },
  { id: "4", label: "4", x: 94, y: 226 },
  { id: "5", label: "5", x: 42, y: 112 },
];

const BFS_DFS_COMPARISON_TABLE = {
  headers: ["Tiêu chí", "BFS (Duyệt theo chiều rộng)", "DFS (Duyệt theo chiều sâu)"],
  rows: [
    ["Cấu trúc dữ liệu", "Hàng đợi Queue (FIFO - vào trước ra trước)", "Ngăn xếp Stack (LIFO - vào sau ra trước) hoặc Đệ quy"],
    ["Thứ tự thăm đỉnh", "Lan tỏa theo từng lớp mức khoảng cách từ nguồn s", "Đi sâu hết mức theo 1 nhánh rồi mới quay lui"],
    ["Tìm đường ngắn nhất", "TÌM ĐƯỢC trên đồ thị không trọng số (ít cạnh nhất)", "KHÔNG đảm bảo đường đi ít cạnh nhất"],
    ["Độ phức tạp", "O(|V| + |E|) với DS kề; O(|V|²) với Ma trận kề", "O(|V| + |E|) với DS kề; O(|V|²) với Ma trận kề"],
    ["Ứng dụng chính", "Đường đi ngắn nhất không trọng số, lan truyền mạng", "Phát hiện chu trình, thành phần liên thông mạnh, sắp xếp Topo"],
  ],
};

const GEN_BACKTRACK_SUMMARY = [
  {
    type: "list" as const,
    title: "1. Phương pháp Sinh (Generation)",
    items: [
      "Nguyên tắc: Xác định thứ tự toàn phần trên tập các cấu hình (biết cấu hình đầu tiên và cấu hình cuối cùng). Lặp: in cấu hình hiện tại rồi dùng quy tắc sinh ra cấu hình kế tiếp cho tới khi chạm cấu hình cuối.",
      "Ưu điểm: Cài đặt bằng vòng lặp, không tốn Call Stack. Hạn chế: Khó cắt nhánh khi điều kiện ràng buộc phức tạp.",
    ],
  },
  {
    type: "list" as const,
    title: "2. Thuật toán Quay lui (Backtracking)",
    items: [
      "Nguyên tắc: Biểu diễn nghiệm dưới dạng bộ (x₁, x₂, ..., xₙ). Ở bước i, thử lần lượt các giá trị hợp lệ cho x[i] rồi gọi đệ quy sang i+1; khi đủ độ dài thì kiểm tra/in nghiệm. Nếu hết nhánh hoặc không hợp lệ thì lùi lại (backtrack) khôi phục trạng thái và thử giá trị khác.",
      "Ưu điểm: Kết hợp điều kiện cắt nhánh (branching/pruning) cực hiệu quả để tránh sinh các cấu hình vi phạm.",
    ],
  },
];

export const dem231WrittenSkillGroups: WrittenSkillGroup[] = [
  {
    order: 1,
    title: "Bài Kĩ Năng 1 Thực Hành",
    subtitle: "Đại số mệnh đề (CNF/DNF/Hằng đúng) & Suy luận logic",
    topicScope: "Chủ đề 1 & Chủ đề 2",
    durationMinutes: 50,
    exams: [
      {
        id: "kn1-64789",
        skillOrder: 1,
        examCode: "64789",
        title: "Đề thực hành số 64789",
        durationMinutes: 50,
        topicScope: "Chủ đề 1 – 2",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "formula", lines: ["Cho biểu thức logic:  G = (¬p → q) ∧ (¬p ∨ r)"] },
              {
                type: "list",
                items: [
                  "a) Hãy sử dụng các luật logic để biến đổi biểu thức G về dạng chuẩn tắc hội (CNF).",
                  "b) Hãy sử dụng các luật logic để biến đổi biểu thức G về dạng chuẩn tắc tuyển (DNF).",
                  "c) G có phải là hằng đúng hay không?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Biến đổi G về dạng chuẩn tắc hội (CNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "G = (¬p → q) ∧ (¬p ∨ r)",
                      "  ≡ (¬(¬p) ∨ q) ∧ (¬p ∨ r)     [Luật kéo theo: A → B ≡ ¬A ∨ B]",
                      "  ≡ (p ∨ q) ∧ (¬p ∨ r)          [Luật phủ định kép]",
                    ],
                  },
                  { type: "text", text: "Đây là hội của các tuyển sơ cấp → đã ở dạng chuẩn tắc hội (CNF)." },
                ],
              },
              {
                label: "Ý b) Biến đổi G về dạng chuẩn tắc tuyển (DNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Từ CNF: G ≡ (p ∨ q) ∧ (¬p ∨ r)",
                      "  ≡ (p ∧ ¬p) ∨ (p ∧ r) ∨ (q ∧ ¬p) ∨ (q ∧ r)   [Luật phân phối]",
                      "  ≡ 0 ∨ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)          [Luật phần tử bù: p ∧ ¬p ≡ 0]",
                      "  ≡ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)              [Hoặc rút gọn theo phân giải thành: (p ∧ r) ∨ (¬p ∧ q)]",
                    ],
                  },
                  {
                    type: "text",
                    text: "Cả `(p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)` và `(p ∧ r) ∨ (¬p ∧ q)` đều là dạng chuẩn tắc tuyển (DNF) tương đương (vì khi q=1, r=1 thì hoặc p=1 cho p∧r=1, hoặc p=0 cho ¬p∧q=1).",
                  },
                ],
              },
              {
                label: "Ý c) G có phải là hằng đúng không?",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG. Với bộ giá trị p = 0, q = 0, r = 0: G = (1 → 0) ∧ (1 ∨ 0) = 0 ∧ 1 = 0 (hoặc nhìn thẳng vào CNF: để G = 0 chỉ cần p ∨ q = 0, tức p = 0, q = 0). Vậy G không phải hằng đúng.",
                  },
                ],
              },
            ],
            commonMistakes: [
              "Nhầm dấu khi khử `¬p → q`: phải là `¬(¬p) ∨ q ≡ p ∨ q`, nhiều bạn viết nhầm thành `¬p ∨ q`.",
              "Khi kết luận không hằng đúng: phải chỉ rõ ÍT NHẤT MỘT bộ giá trị `(p, q, r)` làm `G = 0`, tránh chỉ nói suông.",
            ],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Trong một buổi sinh hoạt lớp, bạn An phát biểu: “Nếu tháng tới tôi tham gia buổi seminar thì tôi sẽ phải chuẩn bị bài thuyết trình. Ngoài ra, nếu tôi không tham gia buổi seminar thì tôi sẽ đi thăm ICTU.”",
              },
              {
                type: "text",
                text: "Kết luận: “Tháng tới, nếu An không đi thăm ICTU thì An sẽ phải chuẩn bị bài thuyết trình.” Hỏi từ các tiền đề trên có suy ra được kết luận không?",
              },
            ],
            subParts: [
              {
                label: "Đặt biến mệnh đề & Mô hình hóa",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Đặt p: “Tháng tới An tham gia buổi seminar”.",
                      "Đặt q: “An phải chuẩn bị bài thuyết trình”.",
                      "Đặt r: “An đi thăm ICTU”.",
                    ],
                  },
                  {
                    type: "formula",
                    lines: ["Tiền đề 1 (P₁): p → q", "Tiền đề 2 (P₂): ¬p → r", "Kết luận (Q):  ¬r → q"],
                  },
                ],
              },
              {
                label: "Chứng minh bằng Quy tắc suy luận",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Bước 1: Từ P₂: `¬p → r`, áp dụng tương đương phản đảo (`A → B ≡ ¬B → ¬A`) ta có: `¬r → ¬(¬p)`, tức `¬r → p`.",
                      "Bước 2: Kết hợp `¬r → p` với P₁ (`p → q`) theo Quy tắc Tam đoạn luận giả định (Hypothetical Syllogism): suy ra `¬r → q`.",
                      "Kết luận: CÓ thể suy ra kết luận hợp lệ từ các tiền đề đã cho.",
                    ],
                  },
                ],
              },
            ],
            commonMistakes: [
              "Viết nhầm phản đảo của `¬p → r` thành `r → p` (đúng phải là `¬r → p`).",
            ],
          },
        ],
      },
      {
        id: "kn1-64790",
        skillOrder: 1,
        examCode: "64790",
        title: "Đề thực hành số 64790",
        durationMinutes: 50,
        topicScope: "Chủ đề 1 – 2",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "formula", lines: ["Cho biểu thức logic:  G = (p ∨ q) ∧ (¬p ∨ r)"] },
              {
                type: "list",
                items: [
                  "a) Biến đổi G về dạng chuẩn tắc hội (CNF).",
                  "b) Biến đổi G về dạng chuẩn tắc tuyển (DNF).",
                  "c) G có phải là hằng đúng hay không?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Dạng chuẩn tắc hội (CNF)",
                solution: [
                  {
                    type: "text",
                    text: "Biểu thức `G = (p ∨ q) ∧ (¬p ∨ r)` vốn đã là hội của hai tuyển sơ cấp `(p ∨ q)` và `(¬p ∨ r)`, nên G ĐÃ Ở DẠNG chuẩn tắc hội (CNF).",
                  },
                ],
              },
              {
                label: "Ý b) Biến đổi về dạng chuẩn tắc tuyển (DNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "G = (p ∨ q) ∧ (¬p ∨ r)",
                      "  ≡ (p ∧ ¬p) ∨ (p ∧ r) ∨ (q ∧ ¬p) ∨ (q ∧ r)",
                      "  ≡ (p ∧ r) ∨ (¬p ∧ q) ∨ (q ∧ r)",
                      "  ≡ (p ∧ r) ∨ (¬p ∧ q)   [Rút gọn hằng tử đồng thuận (q ∧ r)]",
                    ],
                  },
                ],
              },
              {
                label: "Ý c) Kiểm tra hằng đúng",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG phải hằng đúng. Thử p = 0, q = 0, r = 1 ⇒ G = (0 ∨ 0) ∧ (1 ∨ 1) = 0 ∧ 1 = 0.",
                  },
                ],
              },
            ],
            commonMistakes: ["Lúng túng khi thấy đề bài đã cho sẵn dạng CNF ở ý a — cứ khẳng định rõ cấu trúc hội của các tuyển sơ cấp."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Bạn Bình chia sẻ: “Nếu tôi đăng ký khóa học tiếng Anh thì tôi sẽ phải học thêm vào buổi tối. Ngoài ra, nếu tôi không đăng ký khóa học tiếng Anh thì tôi sẽ không có nhiều bạn mới.”",
              },
              {
                type: "text",
                text: "Kết luận: “Nếu Bình không có nhiều bạn mới thì Bình sẽ phải học thêm vào buổi tối.” Hỏi có suy ra được không?",
              },
            ],
            subParts: [
              {
                label: "Mô hình hóa & Kiểm tra tính đúng đắn",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Đặt p: “Bình đăng ký khóa học tiếng Anh”.",
                      "Đặt q: “Bình phải học thêm vào buổi tối”.",
                      "Đặt r: “Bình có nhiều bạn mới” (⇒ ¬r: “Bình không có nhiều bạn mới”).",
                    ],
                  },
                  {
                    type: "formula",
                    lines: ["P₁: p → q", "P₂: ¬p → ¬r", "Kết luận Q: ¬r → q"],
                  },
                  {
                    type: "callout",
                    tone: "warning",
                    title: "Cẩn thận: Suy luận này KHÔNG hợp lệ!",
                    text: "Với bộ giá trị p = 0, q = 0, r = 0 (tức Bình KHÔNG đăng ký tiếng Anh, KHÔNG học tối, và KHÔNG có nhiều bạn mới):\n• P₁ = (0 → 0) = 1 (Đúng)\n• P₂ = (1 → 1) = 1 (Đúng)\n• Kết luận Q = (¬0 → 0) = (1 → 0) = 0 (SAI!).\nLý do bản chất: Từ `¬p → ¬r` và `¬r`, KHÔNG thể suy ra `¬p` (đây là ngụy biện khẳng định hậu kiện). Thực tế Bình không học tối vẫn hợp cả hai câu bạn ấy nói!",
                  },
                ],
              },
            ],
            commonMistakes: [
              "Rất nhiều bạn đọc lướt rồi tưởng giống câu bạn An và kết luận ĐÚNG! Chú ý ở đề Bình là `¬p → ¬r` chứ không phải `¬p → r`.",
            ],
          },
        ],
      },
      {
        id: "kn1-64791",
        skillOrder: 1,
        examCode: "64791",
        title: "Đề thực hành số 64791",
        durationMinutes: 50,
        topicScope: "Chủ đề 1 – 2",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "formula", lines: ["Cho biểu thức logic:  G = (p → q) ∧ (q → r)"] },
              {
                type: "list",
                items: [
                  "a) Biến đổi G về dạng chuẩn tắc hội (CNF).",
                  "b) Biến đổi G về dạng chuẩn tắc tuyển (DNF).",
                  "c) G có phải là hằng đúng hay không?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Biến đổi về chuẩn tắc hội (CNF)",
                solution: [
                  {
                    type: "formula",
                    lines: ["G = (p → q) ∧ (q → r)", "  ≡ (¬p ∨ q) ∧ (¬q ∨ r)   [Luật kéo theo]"],
                  },
                ],
              },
              {
                label: "Ý b) Biến đổi về chuẩn tắc tuyển (DNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "G ≡ (¬p ∨ q) ∧ (¬q ∨ r)",
                      "  ≡ (¬p ∧ ¬q) ∨ (¬p ∧ r) ∨ (q ∧ ¬q) ∨ (q ∧ r)",
                      "  ≡ (¬p ∧ ¬q) ∨ (¬p ∧ r) ∨ (q ∧ r)",
                      "  ≡ (¬p ∧ ¬q) ∨ (q ∧ r)   [Rút gọn hằng tử (¬p ∧ r)]",
                    ],
                  },
                ],
              },
              {
                label: "Ý c) Kiểm tra hằng đúng",
                solution: [{ type: "text", text: "KHÔNG. Với p = 1, q = 0, r = 0 ⇒ (1 → 0) ∧ (0 → 0) = 0 ∧ 1 = 0." }],
              },
            ],
            commonMistakes: ["Quên bỏ hạng tử `q ∧ ¬q ≡ 0` khi nhân phân phối."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Bạn Chi nói: “Nếu tôi đi thực tập thì tôi sẽ tích lũy được kinh nghiệm. Nếu tôi không đi thực tập thì tôi sẽ học thêm một ngoại ngữ mới. Tôi chắc chắn hoặc sẽ tích lũy được kinh nghiệm, hoặc sẽ học thêm một ngoại ngữ mới.”",
              },
              { type: "text", text: "Kết luận: “Nếu Chi không học thêm ngoại ngữ mới thì Chi đã đi thực tập.”" },
            ],
            subParts: [
              {
                label: "Mô hình hóa & Chứng minh",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Đặt p: “Chi đi thực tập”; q: “Chi tích lũy được kinh nghiệm”; r: “Chi học thêm ngoại ngữ mới”.",
                      "Tiền đề: P₁: p → q ;  P₂: ¬p → r ;  P₃: q ∨ r.",
                      "Kết luận Q: ¬r → p.",
                    ],
                  },
                  {
                    type: "text",
                    text: "CÓ suy ra được! Chỉ cần dùng P₂ (`¬p → r`), lấy mệnh đề phản đảo thu được ngay `¬r → ¬(¬p) ≡ ¬r → p` (hoặc lập bảng chân lý 8 dòng: khi ¬r đúng tức r = 0, từ P₂ bắt buộc ¬p = 0 tức p = 1).",
                  },
                ],
              },
            ],
            commonMistakes: ["Không nhận ra tiền đề P₂ bản chất đã tương đương sẵn với kết luận nhờ phản đảo."],
          },
        ],
      },
      {
        id: "kn1-64792",
        skillOrder: 1,
        examCode: "64792",
        title: "Đề thực hành số 64792",
        durationMinutes: 50,
        topicScope: "Chủ đề 1 – 2",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "formula", lines: ["Cho biểu thức logic:  G = ¬(p ↔ q) ∨ r"] },
              {
                type: "list",
                items: [
                  "a) Biến đổi G về dạng chuẩn tắc hội (CNF).",
                  "b) Biến đổi G về dạng chuẩn tắc tuyển (DNF).",
                  "c) G có phải là hằng đúng hay không?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Biến đổi về chuẩn tắc hội (CNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Ta có: p ↔ q ≡ (p → q) ∧ (q → p) ≡ (¬p ∨ q) ∧ (¬q ∨ p)",
                      "Phủ định bằng De Morgan:",
                      "  ¬(p ↔ q) ≡ ¬(¬p ∨ q) ∨ ¬(¬q ∨ p) ≡ (p ∧ ¬q) ∨ (q ∧ ¬p)",
                      "Phân phối để đưa ¬(p↔q) về CNF trước:",
                      "  (p ∧ ¬q) ∨ (q ∧ ¬p) ≡ (p ∨ q) ∧ (p ∨ ¬p) ∧ (¬q ∨ q) ∧ (¬q ∨ ¬p)",
                      "                      ≡ (p ∨ q) ∧ (¬p ∨ ¬q)",
                      "Kết hợp ∨ r bằng luật phân phối:",
                      "  G ≡ [(p ∨ q) ∧ (¬p ∨ ¬q)] ∨ r ≡ (p ∨ q ∨ r) ∧ (¬p ∨ ¬q ∨ r)",
                    ],
                  },
                ],
              },
              {
                label: "Ý b) Biến đổi về chuẩn tắc tuyển (DNF)",
                solution: [
                  {
                    type: "formula",
                    lines: ["G = ¬(p ↔ q) ∨ r ≡ (p ∧ ¬q) ∨ (¬p ∧ q) ∨ r"],
                  },
                  { type: "text", text: "Đây là tuyển của 3 hội sơ cấp `(p ∧ ¬q)`, `(¬p ∧ q)` và `r` (DNF)." },
                ],
              },
              {
                label: "Ý c) Kiểm tra hằng đúng",
                solution: [{ type: "text", text: "KHÔNG. Với p = 1, q = 1, r = 0 ⇒ ¬(1 ↔ 1) ∨ 0 = ¬1 ∨ 0 = 0." }],
              },
            ],
            commonMistakes: [
              "Viết sai `¬(p ↔ q)` thành `¬p ↔ ¬q` (chú ý `¬p ↔ ¬q` thực chất BẰNG `p ↔ q`, không phải phủ định của nó! Phủ định của tương đương là phép XOR: `(p ∧ ¬q) ∨ (¬p ∧ q)`).",
            ],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Bạn Dũng nói: “Nếu tôi tham gia giải bóng đá thì tôi sẽ luyện tập hằng ngày. Nếu tôi không tham gia giải bóng đá thì tôi sẽ có thêm thời gian cho câu lạc bộ âm nhạc. Tôi chắc chắn sẽ hoặc luyện tập hằng ngày, hoặc có thêm thời gian cho câu lạc bộ âm nhạc.”",
              },
              { type: "text", text: "Kết luận: “Nếu Dũng không có thêm thời gian cho câu lạc bộ âm nhạc thì Dũng sẽ khỏe mạnh hơn.”" },
            ],
            subParts: [
              {
                label: "Phân tích & Phản ví dụ",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Đặt p: “Dũng tham gia giải bóng đá”; q: “Dũng luyện tập hằng ngày”; r: “Dũng có thêm thời gian cho CLB âm nhạc”.",
                      "Đặt s: “Dũng sẽ khỏe mạnh hơn” — mệnh đề MỚI hoàn toàn chưa từng xuất hiện trong các tiền đề!",
                      "Tiền đề: P₁: p → q ;  P₂: ¬p → r ;  P₃: q ∨ r. Kết luận Q: ¬r → s.",
                    ],
                  },
                  {
                    type: "text",
                    text: "Kết luận: KHÔNG thể suy ra được về mặt logic thuần túy! Phản ví dụ: chọn p = 1, q = 1, r = 0, s = 0. Khi đó P₁ = 1, P₂ = 1, P₃ = 1 (cả 3 tiền đề đúng), nhưng kết luận ¬r → s = 1 → 0 = 0 (SAI). (Luyện tập hằng ngày không tự động suy ra được mệnh đề logic 'khỏe mạnh hơn' nếu không có tiền đề bắc cầu q → s).",
                  },
                ],
              },
            ],
            commonMistakes: ["Tự suy diễn theo nghĩa đời thường ('tập hằng ngày thì khỏe mạnh hơn') thay vì xét đúng tiền đề logic trong bài."],
          },
        ],
      },
      {
        id: "kn1-64793",
        skillOrder: 1,
        examCode: "64793",
        title: "Đề thực hành số 64793",
        durationMinutes: 50,
        topicScope: "Chủ đề 1 – 2",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "formula", lines: ["Cho biểu thức logic:  G = (p ∨ ¬q) ∧ (¬p ∨ r)"] },
              {
                type: "list",
                items: [
                  "a) Biến đổi G về dạng chuẩn tắc hội (CNF).",
                  "b) Biến đổi G về dạng chuẩn tắc tuyển (DNF).",
                  "c) G có phải là hằng đúng hay không?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Dạng chuẩn tắc hội (CNF)",
                solution: [
                  { type: "text", text: "`G = (p ∨ ¬q) ∧ (¬p ∨ r)` đã là hội của hai tuyển sơ cấp nên đã ở dạng CNF." },
                ],
              },
              {
                label: "Ý b) Biến đổi về chuẩn tắc tuyển (DNF)",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "G = (p ∨ ¬q) ∧ (¬p ∨ r)",
                      "  ≡ (p ∧ ¬p) ∨ (p ∧ r) ∨ (¬q ∧ ¬p) ∨ (¬q ∧ r)",
                      "  ≡ (p ∧ r) ∨ (¬p ∧ ¬q) ∨ (¬q ∧ r)",
                      "  ≡ (p ∧ r) ∨ (¬p ∧ ¬q)",
                    ],
                  },
                ],
              },
              {
                label: "Ý c) Kiểm tra hằng đúng",
                solution: [{ type: "text", text: "KHÔNG. Với p = 1, q = 1, r = 0 ⇒ G = (1 ∨ 0) ∧ (0 ∨ 0) = 0." }],
              },
            ],
            commonMistakes: ["Quên dấu phủ định của `q` khi phân phối."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Bạn Lan nói: “Nếu tôi tham gia nhóm nghiên cứu khoa học thì tôi sẽ học được kỹ năng trình bày. Nếu tôi không tham gia nhóm nghiên cứu khoa học thì tôi sẽ dành nhiều thời gian ở thư viện. Tôi chắc chắn sẽ hoặc học được kỹ năng trình bày, hoặc dành nhiều thời gian ở thư viện.”",
              },
              { type: "text", text: "Kết luận: “Nếu Lan không dành nhiều thời gian ở thư viện thì Lan sẽ học được kỹ năng trình bày.”" },
            ],
            subParts: [
              {
                label: "Mô hình hóa & Chứng minh",
                solution: [
                  {
                    type: "list",
                    items: [
                      "Đặt p: “Lan tham gia nhóm NCKH”; q: “Lan học được kỹ năng trình bày”; r: “Lan dành nhiều thời gian ở thư viện”.",
                      "Tiền đề: P₁: p → q ;  P₂: ¬p → r ;  P₃: q ∨ r. Kết luận Q: ¬r → q.",
                      "Chứng minh: Từ P₂ (`¬p → r`) lấy phản đảo được `¬r → p`. Kết hợp P₁ (`p → q`) theo Tam đoạn luận giả định suy ra `¬r → q` (Hoặc từ P₃ `q ∨ r` và giả thiết `¬r`, dùng Tam đoạn luận tuyển cũng ra `q`). Kết luận: CÓ suy ra được.",
                    ],
                  },
                ],
              },
            ],
            commonMistakes: ["Chứng minh rất gọn bằng cả hai cách: dùng P₁ & P₂ hoặc dùng P₃ với phép suy diễn có điều kiện."],
          },
        ],
      },
    ],
  },
  {
    order: 2,
    title: "Bài Kĩ Năng 2 Thực Hành",
    subtitle: "Nguyên lý đếm (Bao hàm - Loại trừ) & Sinh / Quay lui",
    topicScope: "Chủ đề 4",
    durationMinutes: 50,
    exams: [
      {
        id: "kn2-64809",
        skillOrder: 2,
        examCode: "64809",
        title: "Đề thực hành số 64809",
        durationMinutes: 50,
        topicScope: "Chủ đề 4",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Trong lớp gồm 120 sinh viên, có 70 sinh viên theo học môn Python, 60 sinh viên theo học môn Java, và 30 sinh viên theo học cả hai môn.",
              },
              {
                type: "list",
                items: [
                  "a) Xác định số sinh viên học ít nhất một trong hai môn trên.",
                  "b) Tính số sinh viên chỉ học đúng một trong hai môn.",
                  "c) Xác định số sinh viên không học môn nào trong hai môn đã nêu.",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Số SV học ít nhất một trong hai môn",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Gọi P = tập SV học Python (|P| = 70), J = tập SV học Java (|J| = 60), |P ∩ J| = 30.",
                      "|P ∪ J| = |P| + |J| - |P ∩ J| = 70 + 60 - 30 = 100 sinh viên.",
                    ],
                  },
                ],
              },
              {
                label: "Ý b) Số SV chỉ học đúng một trong hai môn",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Chỉ Python = |P| - |P ∩ J| = 70 - 30 = 40.",
                      "Chỉ Java   = |J| - |P ∩ J| = 60 - 30 = 30.",
                      "Tổng chỉ học đúng 1 môn = 40 + 30 = 70 sinh viên (hoặc |P ∪ J| - |P ∩ J| = 100 - 30 = 70).",
                    ],
                  },
                ],
              },
              {
                label: "Ý c) Số SV không học môn nào",
                solution: [
                  {
                    type: "formula",
                    lines: ["Số SV không học môn nào = 120 - |P ∪ J| = 120 - 100 = 20 sinh viên."],
                  },
                ],
              },
            ],
            commonMistakes: ["Ở ý b), nhiều bạn quên trừ hai lần phần giao hoặc viết nhầm thành `100 - 0`."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Trình bày phương pháp sinh và thuật toán quay lui.",
                  "b) Thiết kế thuật toán quay lui liệt kê các tập con của {1, 2, ..., n} không chứa hai số liên tiếp. Ví dụ: n = 4 cho 8 tập hợp: {}, {1}, {2}, {3}, {4}, {1,3}, {1,4}, {2,4}.",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Trình bày phương pháp sinh & thuật toán quay lui",
                solution: GEN_BACKTRACK_SUMMARY,
              },
              {
                label: "Ý b) Thuật toán quay lui liệt kê tập con không chứa 2 số liên tiếp",
                solution: [
                  {
                    type: "text",
                    text: "Ý tưởng: Dùng mảng nhị phân x[1..n] (x[i] = 1 nếu chọn số i) hoặc chọn trực tiếp chỉ số tăng dần với bước nhảy tối thiểu +2. Dưới đây là cách dùng mảng lưu các phần tử đã chọn (cho đúng thứ tự chuẩn ví dụ):",
                  },
                  {
                    type: "code",
                    title: "C — Quay lui liệt kê tập con không chứa 2 số liên tiếp",
                    language: "c",
                    code: `#include <stdio.h>
int n, a[100]; // a[0..k-1] lưu tập con hiện tại

void inTap(int k) {
    printf("{");
    for (int i = 0; i < k; i++) {
        printf("%d%s", a[i], (i < k - 1) ? "," : "");
    }
    printf("}\\n");
}

void backtrack(int start, int k) {
    inTap(k); // Mọi tiền tố hiện tại đều là tập con hợp lệ (kể cả {})
    for (int v = start; v <= n; v++) {
        a[k] = v;
        backtrack(v + 2, k + 1); // Nhảy v + 2 để tránh v + 1 (liên tiếp)
    }
}

int main() {
    n = 4;
    backtrack(1, 0);
    return 0;
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên không in tập rỗng `{}` hoặc quên nhảy `v + 2` khiến sinh ra `{1,2}`, `{2,3}`."],
          },
        ],
      },
      {
        id: "kn2-64810",
        skillOrder: 2,
        examCode: "64810",
        title: "Đề thực hành số 64810",
        durationMinutes: 50,
        topicScope: "Chủ đề 4",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "text",
                text: "Trong một lớp gồm 100 sinh viên, số người biết các ngôn ngữ: C++: 60, Python: 50, Java: 40; 25 biết C++ & Python, 20 biết C++ & Java, 15 biết Python & Java, và 10 biết cả ba.",
              },
              {
                type: "list",
                items: [
                  "a) Hỏi có bao nhiêu sinh viên biết ít nhất một ngôn ngữ trong ba ngôn ngữ trên?",
                  "b) Hỏi có bao nhiêu sinh viên biết chính xác hai trong ba ngôn ngữ?",
                  "c) Hỏi có bao nhiêu sinh viên chỉ biết một trong ba ngôn ngữ?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Biết ít nhất một ngôn ngữ",
                solution: [
                  {
                    type: "formula",
                    lines: ["|C ∪ P ∪ J| = 60 + 50 + 40 - (25 + 20 + 15) + 10 = 150 - 60 + 10 = 100 sinh viên."],
                  },
                ],
              },
              {
                label: "Ý b) Biết CHÍNH XÁC hai trong ba ngôn ngữ",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Biết C++ & Python (không Java) = 25 - 10 = 15",
                      "Biết C++ & Java (không Python) = 20 - 10 = 10",
                      "Biết Python & Java (không C++) = 15 - 10 = 5",
                      "Tổng biết đúng 2 ngôn ngữ = 15 + 10 + 5 = 30 sinh viên.",
                    ],
                  },
                ],
              },
              {
                label: "Ý c) Chỉ biết MỘT trong ba ngôn ngữ",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "Chỉ 1 ngôn ngữ = |C ∪ P ∪ J| - (Đúng 2 môn) - (Cả 3 môn)",
                      "               = 100 - 30 - 10 = 60 sinh viên.",
                      "(Kiểm tra từng môn: Chỉ C++ = 60-15-10-10 = 25; Chỉ Py = 50-15-5-10 = 20; Chỉ Java = 40-10-5-10 = 15 ⇒ 25+20+15 = 60).",
                    ],
                  },
                ],
              },
            ],
            commonMistakes: ["Ở ý b), quên trừ đi 10 bạn biết cả ba ngôn ngữ (lấy luôn 25 + 20 + 15 = 60 là sai!)."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Trình bày phương pháp sinh và thuật toán quay lui.",
                  "b) Thiết kế thuật toán sinh các tập con S từ tập A = {1, 2, ..., n} sao cho tổng các phần tử trong S chia hết cho 10.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) Phương pháp sinh & Thuật toán quay lui", solution: GEN_BACKTRACK_SUMMARY },
              {
                label: "Ý b) Sinh tập con có tổng chia hết cho 10",
                solution: [
                  {
                    type: "text",
                    text: "Dùng phương pháp sinh xâu nhị phân độ dài n (x[i] = 1 ứng với chọn phần tử i, bắt đầu từ 00...0 đến 11...1). Với mỗi cấu hình sinh ra, tính tổng các phần tử có x[i] = 1; nếu tổng > 0 (tập khác rỗng, hoặc chấp nhận cả rỗng nếu tổng = 0) và `sum % 10 == 0` thì in ra.",
                  },
                  {
                    type: "code",
                    title: "C — Phương pháp sinh tập con tổng chia hết cho 10",
                    language: "c",
                    code: `#include <stdio.h>
int n, x[30];

int sinhKeTiep() {
    int i = n;
    while (i >= 1 && x[i] == 1) { x[i] = 0; i--; }
    if (i == 0) return 0; // Đã tới cấu hình cuối 11..1
    x[i] = 1;
    return 1;
}

int main() {
    n = 5;
    for (int i = 1; i <= n; i++) x[i] = 0;
    do {
        int sum = 0;
        for (int i = 1; i <= n; i++) if (x[i] == 1) sum += i;
        if (sum > 0 && sum % 10 == 0) {
            printf("{ ");
            for (int i = 1; i <= n; i++) if (x[i] == 1) printf("%d ", i);
            printf("}\\n");
        }
    } while (sinhKeTiep());
    return 0;
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Lưu ý đề yêu cầu 'thuật toán sinh', nên ưu tiên viết vòng lặp `sinhKeTiep` xâu nhị phân rồi kiểm tra `sum % 10 == 0`."],
          },
        ],
      },
      {
        id: "kn2-64811",
        skillOrder: 2,
        examCode: "64811",
        title: "Đề thực hành số 64811",
        durationMinutes: 50,
        topicScope: "Chủ đề 4",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho tập S = {1; 2; ...; 1000}, tập A = {2; 3; 5}." },
              {
                type: "list",
                items: [
                  "a) Có bao nhiêu số trong S chia hết cho ít nhất một trong các số thuộc A?",
                  "b) Có bao nhiêu số trong S chia hết cho tất cả các số trong A?",
                  "c) Có bao nhiêu số trong S không chia hết cho bất cứ số nào trong A?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Chia hết cho ít nhất một số trong {2, 3, 5}",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "|A₂| = ⌊1000/2⌋ = 500 ;   |A₃| = ⌊1000/3⌋ = 333 ;   |A₅| = ⌊1000/5⌋ = 200",
                      "|A₂∩A₃| = ⌊1000/6⌋ = 166 ; |A₂∩A₅| = ⌊1000/10⌋ = 100 ; |A₃∩A₅| = ⌊1000/15⌋ = 66",
                      "|A₂∩A₃∩A₅| = ⌊1000/30⌋ = 33",
                      "|A₂ ∪ A₃ ∪ A₅| = (500 + 333 + 200) - (166 + 100 + 66) + 33 = 1033 - 332 + 33 = 734 số.",
                    ],
                  },
                ],
              },
              {
                label: "Ý b) Chia hết cho TẤT CẢ {2, 3, 5}",
                solution: [{ type: "formula", lines: ["Chia hết cho BCNN(2, 3, 5) = 30:  ⌊1000 / 30⌋ = 33 số."] }],
              },
              {
                label: "Ý c) KHÔNG chia hết cho số nào trong {2, 3, 5}",
                solution: [{ type: "formula", lines: ["1000 - |A₂ ∪ A₃ ∪ A₅| = 1000 - 734 = 266 số."] }],
              },
            ],
            commonMistakes: ["Quên dấu `+ |A₂∩A₃∩A₅|` ở cuối công thức Bao hàm - Loại trừ."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Trình bày phương pháp sinh và thuật toán quay lui.",
                  "b) Thiết kế thuật toán liệt kê tất cả các dãy nhị phân độ dài n có đúng k bit 1.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) Phương pháp sinh & Thuật toán quay lui", solution: GEN_BACKTRACK_SUMMARY },
              {
                label: "Ý b) Thuật toán quay lui liệt kê dãy nhị phân độ dài n có đúng k bit 1",
                solution: [
                  {
                    type: "code",
                    title: "C — Quay lui sinh dãy nhị phân n bit có đúng k bit 1 (kèm cắt nhánh)",
                    language: "c",
                    code: `#include <stdio.h>
int n, k, x[100];

void Try(int i, int count1) {
    if (count1 > k) return;                    // Quá k bit 1 -> cắt nhánh
    if (count1 + (n - i) < k) return;          // Số bit còn lại không đủ -> cắt nhánh
    if (i == n) {
        if (count1 == k) {
            for (int j = 0; j < n; j++) printf("%d", x[j]);
            printf("\\n");
        }
        return;
    }
    x[i] = 0; Try(i + 1, count1);
    x[i] = 1; Try(i + 1, count1 + 1);
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["So với Đề 05 (`count1 <= k`), đề 64811 yêu cầu ĐÚNG `k` bit 1 (`count1 == k`)."],
          },
        ],
      },
      {
        id: "kn2-64812",
        skillOrder: 2,
        examCode: "64812",
        title: "Đề thực hành số 64812",
        durationMinutes: 50,
        topicScope: "Chủ đề 4",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho tập S = {1; 2; ...; 2000}, tập A = {3; 5; 7}." },
              {
                type: "list",
                items: [
                  "a) Có bao nhiêu số trong S chia hết cho ít nhất một số thuộc A?",
                  "b) Có bao nhiêu số trong S chia hết cho tất cả các số trong A?",
                  "c) Có bao nhiêu số trong S không chia hết cho bất cứ số nào trong A?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Chia hết cho ít nhất một số trong {3, 5, 7}",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "|A₃| = ⌊2000/3⌋ = 666 ;   |A₅| = ⌊2000/5⌋ = 400 ;   |A₇| = ⌊2000/7⌋ = 285",
                      "|A₃∩A₅| = ⌊2000/15⌋ = 133 ; |A₃∩A₇| = ⌊2000/21⌋ = 95 ; |A₅∩A₇| = ⌊2000/35⌋ = 57",
                      "|A₃∩A₅∩A₇| = ⌊2000/105⌋ = 19",
                      "|A₃ ∪ A₅ ∪ A₇| = (666 + 400 + 285) - (133 + 95 + 57) + 19 = 1351 - 285 + 19 = 1085 số.",
                    ],
                  },
                ],
              },
              {
                label: "Ý b) Chia hết cho tất cả {3, 5, 7}",
                solution: [{ type: "formula", lines: ["BCNN(3, 5, 7) = 105 ⇒ ⌊2000 / 105⌋ = 19 số."] }],
              },
              {
                label: "Ý c) Không chia hết cho số nào trong {3, 5, 7}",
                solution: [{ type: "formula", lines: ["2000 - 1085 = 915 số."] }],
              },
            ],
            commonMistakes: ["Đọc nhầm cận trên `2000` thành `1000` do thói quen."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Trình bày phương pháp sinh và thuật toán quay lui.",
                  "b) Cho tập A = {a₁, a₂, ..., aₙ}. Thiết kế thuật toán quay lui liệt kê tất cả các tập con của A sao cho tổng các phần tử trong tập con là số nguyên tố.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) Phương pháp sinh & Thuật toán quay lui", solution: GEN_BACKTRACK_SUMMARY },
              {
                label: "Ý b) Quay lui liệt kê tập con của A có tổng là số nguyên tố",
                solution: [
                  {
                    type: "code",
                    title: "C — Quay lui kiểm tra tổng tập con là số nguyên tố",
                    language: "c",
                    code: `#include <stdio.h>
int n, A[50], x[50], current_sum = 0;

int isPrime(int m) {
    if (m < 2) return 0;
    for (int d = 2; d * d <= m; d++)
        if (m % d == 0) return 0;
    return 1;
}

void Backtrack(int i) {
    if (i == n) {
        if (isPrime(current_sum)) {
            printf("{ ");
            for (int j = 0; j < n; j++) if (x[j]) printf("%d ", A[j]);
            printf("} (sum=%d)\\n", current_sum);
        }
        return;
    }
    x[i] = 1; current_sum += A[i];
    Backtrack(i + 1);
    current_sum -= A[i]; // Hoàn tác trước khi sang nhánh không chọn

    x[i] = 0;
    Backtrack(i + 1);
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên kiểm tra `m < 2` trong hàm `isPrime` (khi tập rỗng có `current_sum = 0` hoặc tập `{1}` có tổng `1`)."],
          },
        ],
      },
      {
        id: "kn2-64813",
        skillOrder: 2,
        examCode: "64813",
        title: "Đề thực hành số 64813",
        durationMinutes: 50,
        topicScope: "Chủ đề 4",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho tập S = {1; 2; ...; 1000}, tập A = {3; 4; 7}." },
              {
                type: "list",
                items: [
                  "a) Có bao nhiêu số trong S chia hết cho ít nhất một số thuộc A?",
                  "b) Có bao nhiêu số trong S chia hết cho tất cả các số trong A?",
                  "c) Có bao nhiêu số trong S không chia hết cho bất cứ số nào trong A?",
                ],
              },
            ],
            subParts: [
              {
                label: "Ý a) Chia hết cho ít nhất một số trong {3, 4, 7}",
                solution: [
                  {
                    type: "formula",
                    lines: [
                      "|A₃| = ⌊1000/3⌋ = 333 ;   |A₄| = ⌊1000/4⌋ = 250 ;   |A₇| = ⌊1000/7⌋ = 142",
                      "|A₃∩A₄| = ⌊1000/12⌋ = 83 ; |A₃∩A₇| = ⌊1000/21⌋ = 47 ; |A₄∩A₇| = ⌊1000/28⌋ = 35",
                      "|A₃∩A₄∩A₇| = ⌊1000/84⌋ = 11",
                      "|A₃ ∪ A₄ ∪ A₇| = (333 + 250 + 142) - (83 + 47 + 35) + 11 = 725 - 165 + 11 = 571 số.",
                    ],
                  },
                ],
              },
              {
                label: "Ý b) Chia hết cho tất cả {3, 4, 7}",
                solution: [{ type: "formula", lines: ["BCNN(3, 4, 7) = 84 ⇒ ⌊1000 / 84⌋ = 11 số."] }],
              },
              {
                label: "Ý c) Không chia hết cho số nào trong {3, 4, 7}",
                solution: [{ type: "formula", lines: ["1000 - 571 = 429 số."] }],
              },
            ],
            commonMistakes: ["Chia nhầm `1000 / 84` hoặc cộng sai các phần giao."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Trình bày phương pháp sinh và thuật toán quay lui.",
                  "b) Cho tập A = {a₁, a₂, ..., aₙ} và hai số nguyên L, R. Thiết kế thuật toán quay lui để liệt kê các tập con sao cho tổng phần tử nằm trong khoảng (L, R).",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) Phương pháp sinh & Thuật toán quay lui", solution: GEN_BACKTRACK_SUMMARY },
              {
                label: "Ý b) Quay lui liệt kê tập con có tổng nằm trong khoảng (L, R)",
                solution: [
                  {
                    type: "code",
                    title: "C — Quay lui liệt kê tập con tổng thuộc (L, R)",
                    language: "c",
                    code: `#include <stdio.h>
int n, L, R, A[50], x[50], current_sum = 0;

void Backtrack(int i) {
    // Nếu các phần tử A[i] đều > 0 có thể cắt nhánh: if (current_sum >= R) return;
    if (i == n) {
        if (current_sum > L && current_sum < R) {
            printf("{ ");
            for (int j = 0; j < n; j++) if (x[j]) printf("%d ", A[j]);
            printf("} (sum=%d)\\n", current_sum);
        }
        return;
    }
    x[i] = 1; current_sum += A[i];
    Backtrack(i + 1);
    current_sum -= A[i];

    x[i] = 0;
    Backtrack(i + 1);
}`,
                  },
                  {
                    type: "callout",
                    tone: "tip",
                    title: "Lưu ý dấu ngoặc khoảng (L, R) và số âm",
                    text: "Đề ghi khoảng mở `(L, R)` nên kiểm tra `current_sum > L && current_sum < R` (nếu là đoạn `[L, R]` thì dùng `>=` và `<=`). Nếu bài toán cho trước mảng toàn số dương thì mới được cắt nhánh `current_sum >= R`, còn mảng tổng quát có thể âm thì KHÔNG cắt nhánh sớm!",
                  },
                ],
              },
            ],
            commonMistakes: ["Cắt nhánh `if (current_sum >= R) return;` khi đề không giả thiết `A[i] > 0` sẽ làm sót nghiệm nếu có phần tử âm."],
          },
        ],
      },
    ],
  },
  {
    order: 3,
    title: "Bài Kĩ Năng 3 Thực Hành",
    subtitle: "So sánh & Thiết kế BFS/DFS và Kiểm tra Đồ thị Euler từ Ma trận kề",
    topicScope: "Chủ đề 6 & Chủ đề 7",
    durationMinutes: 50,
    exams: [
      {
        id: "kn3-64829",
        skillOrder: 3,
        examCode: "64829",
        title: "Đề thực hành số 64829",
        durationMinutes: 50,
        topicScope: "Chủ đề 6 – 7",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Hãy so sánh thuật toán duyệt đồ thị theo chiều rộng (BFS) và thuật toán duyệt đồ thị theo chiều sâu (DFS).",
                  "b) Thiết kế thuật toán BFS để xác định tất cả các đỉnh có thể đi đến được từ đỉnh xuất phát s trong đồ thị vô hướng.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) So sánh BFS và DFS", solution: [{ type: "table", table: BFS_DFS_COMPARISON_TABLE }] },
              {
                label: "Ý b) Thiết kế BFS tìm các đỉnh đi đến được từ s",
                solution: [
                  {
                    type: "code",
                    title: "Mã giả / C — BFS liệt kê mọi đỉnh đi đến được từ s",
                    language: "c",
                    code: `void BFS_Reachable(int s, int n, int A[][100]) {
    int visited[100] = {0}, q[100], front = 0, rear = 0;
    visited[s] = 1;
    q[rear++] = s;

    while (front < rear) {
        int u = q[front++];
        printf("%d ", u); // Đỉnh u đi đến được từ s
        for (int v = 1; v <= n; v++) {
            if (A[u][v] == 1 && !visited[v]) {
                visited[v] = 1;
                q[rear++] = v;
            }
        }
    }
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên đánh dấu `visited[v] = 1` ngay khi đẩy vào hàng đợi khiến một đỉnh bị đẩy nhiều lần."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho ma trận lân cận kề biểu diễn đồ thị G với tập đỉnh {1, 2, 3, 4, 5}:" },
              {
                type: "matrix",
                matrix: {
                  headers: ["1", "2", "3", "4", "5"],
                  rows: [
                    [0, 1, 1, 0, 1],
                    [1, 0, 1, 1, 0],
                    [1, 1, 0, 0, 1],
                    [0, 1, 0, 0, 1],
                    [1, 0, 1, 1, 0],
                  ],
                },
              },
              {
                type: "list",
                items: ["a) Tính bậc của từng đỉnh trong đồ thị.", "b) Đồ thị đã cho có phải đồ thị Euler không? Tại sao?"],
              },
            ],
            subParts: [
              {
                label: "Ý a) Bậc từng đỉnh & Vẽ đồ thị minh họa",
                solution: [
                  {
                    type: "list",
                    items: [
                      "deg(1) = 0 + 1 + 1 + 0 + 1 = 3 (kề {2, 3, 5})",
                      "deg(2) = 1 + 0 + 1 + 1 + 0 = 3 (kề {1, 3, 4})",
                      "deg(3) = 1 + 1 + 0 + 0 + 1 = 3 (kề {1, 2, 5})",
                      "deg(4) = 0 + 1 + 0 + 0 + 1 = 2 (kề {2, 5})",
                      "deg(5) = 1 + 0 + 1 + 1 + 0 = 3 (kề {1, 3, 4})",
                    ],
                  },
                  {
                    type: "graph",
                    graph: {
                      title: "Đồ thị G (mã đề 64829) — 4 đỉnh bậc lẻ {1, 2, 3, 5}",
                      width: 360,
                      height: 260,
                      nodes: PENTAGON_NODES,
                      edges: [
                        { from: "1", to: "2" },
                        { from: "1", to: "3" },
                        { from: "1", to: "5" },
                        { from: "2", to: "3" },
                        { from: "2", to: "4" },
                        { from: "3", to: "5" },
                        { from: "4", to: "5" },
                      ],
                    },
                  },
                ],
              },
              {
                label: "Ý b) Đồ thị có phải đồ thị Euler không? Tại sao?",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG phải đồ thị Euler. Lý do: Theo định lý Euler, đồ thị vô hướng liên thông là đồ thị Euler khi và chỉ khi MỌI đỉnh đều có bậc CHẴN. Ở đây đồ thị có tới 4 đỉnh bậc lẻ là {1, 2, 3, 5} (cũng không phải nửa Euler).",
                  },
                ],
              },
            ],
            commonMistakes: ["Đếm nhầm tổng hàng hoặc không nêu rõ định lý 'mọi đỉnh phải bậc chẵn'."],
          },
        ],
      },
      {
        id: "kn3-64830",
        skillOrder: 3,
        examCode: "64830",
        title: "Đề thực hành số 64830",
        durationMinutes: 50,
        topicScope: "Chủ đề 6 – 7",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Hãy so sánh thuật toán BFS và thuật toán DFS.",
                  "b) Cho đồ thị vô hướng có thể không liên thông. Thiết kế thuật toán BFS để đếm số thành phần liên thông.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) So sánh BFS và DFS", solution: [{ type: "table", table: BFS_DFS_COMPARISON_TABLE }] },
              {
                label: "Ý b) Thuật toán BFS đếm số thành phần liên thông",
                solution: [
                  {
                    type: "code",
                    title: "C — BFS đếm số thành phần liên thông",
                    language: "c",
                    code: `int countComponents(int n, int A[][100]) {
    int visited[100] = {0}, count = 0;
    for (int s = 1; s <= n; s++) {
        if (!visited[s]) {
            count++; // Phát hiện thêm 1 thành phần liên thông mới
            int q[100], front = 0, rear = 0;
            visited[s] = 1;
            q[rear++] = s;
            while (front < rear) {
                int u = q[front++];
                for (int v = 1; v <= n; v++) {
                    if (A[u][v] && !visited[v]) {
                        visited[v] = 1;
                        q[rear++] = v;
                    }
                }
            }
        }
    }
    return count;
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Chỉ gọi `BFS(1)` một lần mà quên vòng `for s = 1..n` nên bỏ sót các thành phần không nối với đỉnh 1."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho ma trận kề của đồ thị G trên {1, 2, 3, 4, 5}:" },
              {
                type: "matrix",
                matrix: {
                  headers: ["1", "2", "3", "4", "5"],
                  rows: [
                    [0, 1, 0, 1, 0],
                    [1, 0, 1, 0, 1],
                    [0, 1, 0, 1, 0],
                    [1, 0, 1, 0, 1],
                    [0, 1, 0, 1, 0],
                  ],
                },
              },
              {
                type: "list",
                items: ["a) Tính bậc của từng đỉnh trong đồ thị.", "b) Đồ thị đã cho có phải đồ thị Euler không? Tại sao?"],
              },
            ],
            subParts: [
              {
                label: "Ý a) Bậc từng đỉnh & Hình vẽ đồ thị",
                solution: [
                  {
                    type: "list",
                    items: [
                      "deg(1) = 2 (kề {2, 4})",
                      "deg(2) = 3 (kề {1, 3, 5})",
                      "deg(3) = 2 (kề {2, 4})",
                      "deg(4) = 3 (kề {1, 3, 5})",
                      "deg(5) = 2 (kề {2, 4})",
                    ],
                  },
                  {
                    type: "graph",
                    graph: {
                      title: "Đồ thị G (mã đề 64830) — Có đúng 2 đỉnh bậc lẻ {2, 4}",
                      width: 360,
                      height: 260,
                      nodes: PENTAGON_NODES,
                      edges: [
                        { from: "1", to: "2" },
                        { from: "1", to: "4" },
                        { from: "2", to: "3" },
                        { from: "2", to: "5" },
                        { from: "3", to: "4" },
                        { from: "4", to: "5" },
                      ],
                    },
                  },
                ],
              },
              {
                label: "Ý b) Có phải đồ thị Euler không?",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG phải đồ thị Euler (vì còn 2 đỉnh bậc lẻ là đỉnh 2 và đỉnh 4, bậc bằng 3). Lưu ý: Vì G liên thông và có ĐÚNG 2 đỉnh bậc lẻ {2, 4}, nên G là ĐỒ THỊ NỬA EULER (có đường đi Euler nối từ 2 đến 4 hoặc ngược lại).",
                  },
                ],
              },
            ],
            commonMistakes: ["Thấy đúng 2 đỉnh bậc lẻ rồi kết luận nhầm là 'Đồ thị Euler' — có 2 đỉnh bậc lẻ chỉ là Nửa Euler, KHÔNG có chu trình Euler!"],
          },
        ],
      },
      {
        id: "kn3-64831",
        skillOrder: 3,
        examCode: "64831",
        title: "Đề thực hành số 64831",
        durationMinutes: 50,
        topicScope: "Chủ đề 6 – 7",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Hãy so sánh thuật toán BFS và thuật toán DFS.",
                  "b) Cho đồ thị vô hướng có n đỉnh và m cạnh. Thiết kế thuật toán BFS để kiểm tra xem đồ thị có liên thông hay không.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) So sánh BFS và DFS", solution: [{ type: "table", table: BFS_DFS_COMPARISON_TABLE }] },
              {
                label: "Ý b) Thuật toán BFS kiểm tra tính liên thông",
                solution: [
                  {
                    type: "text",
                    text: "Chạy `BFS(1)` và đếm số đỉnh `dem` đã thăm được. Đồ thị liên thông khi và chỉ khi `dem == n` (hoặc kiểm tra mọi `visited[i] == 1` với `i = 1..n`).",
                  },
                  {
                    type: "code",
                    title: "C — BFS kiểm tra liên thông",
                    language: "c",
                    code: `int isConnected(int n, int A[][100]) {
    int visited[100] = {0}, q[100], front = 0, rear = 0, dem = 0;
    visited[1] = 1; q[rear++] = 1;
    while (front < rear) {
        int u = q[front++];
        dem++;
        for (int v = 1; v <= n; v++) {
            if (A[u][v] && !visited[v]) {
                visited[v] = 1; q[rear++] = v;
            }
        }
    }
    return dem == n; // 1 nếu liên thông, 0 nếu không
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên xử lý trường hợp `n = 0` hoặc nhầm điều kiện `dem == n` thành `dem == m`."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho ma trận kề của đồ thị G trên {1, 2, 3, 4, 5}:" },
              {
                type: "matrix",
                matrix: {
                  headers: ["1", "2", "3", "4", "5"],
                  rows: [
                    [0, 1, 1, 1, 0],
                    [1, 0, 1, 0, 1],
                    [1, 1, 0, 1, 0],
                    [1, 0, 1, 0, 1],
                    [0, 1, 0, 1, 0],
                  ],
                },
              },
              {
                type: "list",
                items: ["a) Tính bậc của từng đỉnh.", "b) Đồ thị đã cho có phải đồ thị Euler không? Tại sao?"],
              },
            ],
            subParts: [
              {
                label: "Ý a) Bậc từng đỉnh & Đồ thị minh họa",
                solution: [
                  {
                    type: "list",
                    items: [
                      "deg(1) = 3 (kề {2, 3, 4})",
                      "deg(2) = 3 (kề {1, 3, 5})",
                      "deg(3) = 3 (kề {1, 2, 4})",
                      "deg(4) = 3 (kề {1, 3, 5})",
                      "deg(5) = 2 (kề {2, 4})",
                    ],
                  },
                  {
                    type: "graph",
                    graph: {
                      title: "Đồ thị G (mã đề 64831) — 4 đỉnh bậc lẻ {1, 2, 3, 4}",
                      width: 360,
                      height: 260,
                      nodes: PENTAGON_NODES,
                      edges: [
                        { from: "1", to: "2" },
                        { from: "1", to: "3" },
                        { from: "1", to: "4" },
                        { from: "2", to: "3" },
                        { from: "2", to: "5" },
                        { from: "3", to: "4" },
                        { from: "4", to: "5" },
                      ],
                    },
                  },
                ],
              },
              {
                label: "Ý b) Đồ thị có phải đồ thị Euler không?",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG phải đồ thị Euler vì có 4 đỉnh bậc lẻ {1, 2, 3, 4} (vi phạm điều kiện mọi đỉnh có bậc chẵn).",
                  },
                ],
              },
            ],
            commonMistakes: ["Đếm thiếu cạnh trong ma trận."],
          },
        ],
      },
      {
        id: "kn3-64832",
        skillOrder: 3,
        examCode: "64832",
        title: "Đề thực hành số 64832",
        durationMinutes: 50,
        topicScope: "Chủ đề 6 – 7",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Hãy so sánh thuật toán BFS và thuật toán DFS.",
                  "b) Cho đồ thị không có trọng số. Hãy thiết kế thuật toán BFS để tìm đường đi ngắn nhất (theo số cạnh) giữa hai đỉnh s và t.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) So sánh BFS và DFS", solution: [{ type: "table", table: BFS_DFS_COMPARISON_TABLE }] },
              {
                label: "Ý b) BFS tìm đường đi ngắn nhất từ s đến t",
                solution: [
                  {
                    type: "code",
                    title: "C — BFS + mảng parent[] truy vết đường đi ngắn nhất s → t",
                    language: "c",
                    code: `void BFS_ShortestPath(int s, int t, int n, int A[][100]) {
    int visited[100] = {0}, parent[100], dist[100];
    for (int i = 1; i <= n; i++) { parent[i] = -1; dist[i] = -1; }
    int q[100], front = 0, rear = 0;

    visited[s] = 1; dist[s] = 0; q[rear++] = s;
    while (front < rear) {
        int u = q[front++];
        if (u == t) break; // Dừng sớm khi tới đích t
        for (int v = 1; v <= n; v++) {
            if (A[u][v] && !visited[v]) {
                visited[v] = 1;
                parent[v] = u;
                dist[v] = dist[u] + 1;
                q[rear++] = v;
            }
        }
    }
    if (!visited[t]) printf("Khong co duong di\\n");
    else {
        printf("Do dai (so canh): %d\\n", dist[t]);
        // Truy vet nguoc qua parent[t] ve s
    }
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên lưu mảng `parent[]` để truy vết đường đi."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho ma trận kề của đồ thị G trên {1, 2, 3, 4, 5}:" },
              {
                type: "matrix",
                matrix: {
                  headers: ["1", "2", "3", "4", "5"],
                  rows: [
                    [0, 1, 0, 1, 1],
                    [1, 0, 1, 1, 0],
                    [0, 1, 0, 1, 1],
                    [1, 1, 1, 0, 0],
                    [1, 0, 1, 0, 0],
                  ],
                },
              },
              {
                type: "list",
                items: ["a) Tính bậc của từng đỉnh.", "b) Đồ thị đã cho có phải đồ thị Euler không? Tại sao?"],
              },
            ],
            subParts: [
              {
                label: "Ý a) Bậc từng đỉnh & Đồ thị minh họa",
                solution: [
                  {
                    type: "list",
                    items: [
                      "deg(1) = 3 (kề {2, 4, 5})",
                      "deg(2) = 3 (kề {1, 3, 4})",
                      "deg(3) = 3 (kề {2, 4, 5})",
                      "deg(4) = 3 (kề {1, 2, 3})",
                      "deg(5) = 2 (kề {1, 3})",
                    ],
                  },
                  {
                    type: "graph",
                    graph: {
                      title: "Đồ thị G (mã đề 64832) — 4 đỉnh bậc lẻ {1, 2, 3, 4}",
                      width: 360,
                      height: 260,
                      nodes: PENTAGON_NODES,
                      edges: [
                        { from: "1", to: "2" },
                        { from: "1", to: "4" },
                        { from: "1", to: "5" },
                        { from: "2", to: "3" },
                        { from: "2", to: "4" },
                        { from: "3", to: "4" },
                        { from: "3", to: "5" },
                      ],
                    },
                  },
                ],
              },
              {
                label: "Ý b) Có phải đồ thị Euler không?",
                solution: [{ type: "text", text: "KHÔNG phải đồ thị Euler vì có 4 đỉnh bậc lẻ {1, 2, 3, 4}." }],
              },
            ],
            commonMistakes: ["Cộng nhầm hàng 5 hoặc hàng 4."],
          },
        ],
      },
      {
        id: "kn3-64833",
        skillOrder: 3,
        examCode: "64833",
        title: "Đề thực hành số 64833",
        durationMinutes: 50,
        topicScope: "Chủ đề 6 – 7",
        questions: [
          {
            number: 1,
            points: "5.0 điểm",
            promptBlocks: [
              {
                type: "list",
                items: [
                  "a) Hãy so sánh thuật toán BFS và thuật toán DFS.",
                  "b) Thiết kế thuật toán BFS để in ra đường đi ngắn nhất từ s đến mọi đỉnh còn lại.",
                ],
              },
            ],
            subParts: [
              { label: "Ý a) So sánh BFS và DFS", solution: [{ type: "table", table: BFS_DFS_COMPARISON_TABLE }] },
              {
                label: "Ý b) BFS in đường đi ngắn nhất từ s đến mọi đỉnh còn lại",
                solution: [
                  {
                    type: "code",
                    title: "C — BFS chạy hết đồ thị và in đường đi tới từng đỉnh t ≠ s",
                    language: "c",
                    code: `void printPath(int s, int t, int parent[]) {
    if (t == s) { printf("%d", s); return; }
    if (parent[t] == -1) { printf("Khong co duong"); return; }
    printPath(s, parent[t], parent);
    printf(" -> %d", t);
}

void BFS_AllPaths(int s, int n, int A[][100]) {
    int visited[100] = {0}, parent[100];
    for (int i = 1; i <= n; i++) parent[i] = -1;
    int q[100], front = 0, rear = 0;

    visited[s] = 1; q[rear++] = s;
    while (front < rear) {
        int u = q[front++];
        for (int v = 1; v <= n; v++) {
            if (A[u][v] && !visited[v]) {
                visited[v] = 1; parent[v] = u; q[rear++] = v;
            }
        }
    }
    for (int t = 1; t <= n; t++) {
        if (t != s) {
            printf("Tu %d den %d: ", s, t);
            printPath(s, t, parent);
            printf("\\n");
        }
    }
}`,
                  },
                ],
              },
            ],
            commonMistakes: ["Quên xử lý trường hợp đỉnh t không liên thông với s (`parent[t] == -1`)."],
          },
          {
            number: 2,
            points: "5.0 điểm",
            promptBlocks: [
              { type: "text", text: "Cho ma trận kề của đồ thị G trên {1, 2, 3, 4, 5}:" },
              {
                type: "matrix",
                matrix: {
                  headers: ["1", "2", "3", "4", "5"],
                  rows: [
                    [0, 1, 1, 0, 0],
                    [1, 0, 1, 1, 0],
                    [1, 1, 0, 0, 1],
                    [0, 1, 0, 0, 1],
                    [0, 0, 1, 1, 0],
                  ],
                },
              },
              {
                type: "list",
                items: ["a) Tính bậc của từng đỉnh.", "b) Đồ thị đã cho có phải đồ thị Euler không? Tại sao?"],
              },
            ],
            subParts: [
              {
                label: "Ý a) Bậc từng đỉnh & Đồ thị minh họa",
                solution: [
                  {
                    type: "list",
                    items: [
                      "deg(1) = 2 (kề {2, 3})",
                      "deg(2) = 3 (kề {1, 3, 4})",
                      "deg(3) = 3 (kề {1, 2, 5})",
                      "deg(4) = 2 (kề {2, 5})",
                      "deg(5) = 2 (kề {3, 4})",
                    ],
                  },
                  {
                    type: "graph",
                    graph: {
                      title: "Đồ thị G (mã đề 64833) — Đúng 2 đỉnh bậc lẻ {2, 3}",
                      width: 360,
                      height: 260,
                      nodes: PENTAGON_NODES,
                      edges: [
                        { from: "1", to: "2" },
                        { from: "1", to: "3" },
                        { from: "2", to: "3" },
                        { from: "2", to: "4" },
                        { from: "3", to: "5" },
                        { from: "4", to: "5" },
                      ],
                    },
                  },
                ],
              },
              {
                label: "Ý b) Có phải đồ thị Euler không?",
                solution: [
                  {
                    type: "text",
                    text: "KHÔNG phải đồ thị Euler vì có 2 đỉnh bậc lẻ {2, 3} (nhưng vì G liên thông và có đúng 2 đỉnh bậc lẻ nên G là ĐỒ THỊ NỬA EULER, có đường đi Euler bắt đầu ở 2 và kết thúc ở 3).",
                  },
                ],
              },
            ],
            commonMistakes: ["Nhầm lẫn Nửa Euler (có đường đi Euler) với Đồ thị Euler (phải có chu trình Euler khép kín)."],
          },
        ],
      },
    ],
  },
];
