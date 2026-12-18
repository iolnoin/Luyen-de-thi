import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic7Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Đồ thị đầy đủ Kₙ (n đỉnh) có bao nhiêu cạnh và mỗi đỉnh có bậc bằng bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "n(n - 1) / 2 cạnh, mỗi đỉnh bậc n - 1" },
        { id: "b", text: "n(n - 1) cạnh, mỗi đỉnh bậc n" },
        { id: "c", text: "2(n - 1) cạnh, mỗi đỉnh bậc n - 1" },
        { id: "d", text: "n · 2ⁿ⁻¹ cạnh, mỗi đỉnh bậc n" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Trong đơn đồ thị đầy đủ Kₙ, mỗi đỉnh nối trực tiếp với toàn bộ n - 1 đỉnh còn lại nên bậc là n - 1. Số cạnh = n(n - 1)/2.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Đồ thị phân đôi đầy đủ K₃,₄ có bao nhiêu đỉnh và bao nhiêu cạnh?",
    payload: {
      options: [
        { id: "a", text: "7 đỉnh và 12 cạnh" },
        { id: "b", text: "7 đỉnh và 21 cạnh" },
        { id: "c", text: "12 đỉnh và 7 cạnh" },
        { id: "d", text: "7 đỉnh và 14 cạnh" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Đồ thị K_{m,n} có m + n đỉnh (ở đây 3 + 4 = 7 đỉnh) và mỗi đỉnh bên tập V1 nối với mọi đỉnh bên V2 nên có m · n = 3 × 4 = 12 cạnh.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Đồ thị lập phương Qₙ (n-cube) có đặc điểm nào sau đây?",
    payload: {
      options: [
        { id: "a", text: "2ⁿ đỉnh, mỗi đỉnh bậc n, số cạnh bằng n · 2ⁿ⁻¹" },
        { id: "b", text: "n² đỉnh, mỗi đỉnh bậc n - 1" },
        { id: "c", text: "2n đỉnh, mỗi đỉnh bậc 3" },
        { id: "d", text: "2ⁿ đỉnh, mỗi đỉnh bậc 2n" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Mỗi đỉnh của Qₙ là một xâu nhị phân độ dài n (có 2ⁿ xâu). Hai đỉnh kề nhau khi khác nhau đúng 1 bit → bậc mỗi đỉnh là n → số cạnh = (2ⁿ · n)/2 = n · 2ⁿ⁻¹.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Theo Định lý Euler (Định lý 3.4), một đồ thị vô hướng LIÊN THÔNG G là đồ thị Euler (có chu trình Euler) khi và chỉ khi nào?",
    payload: {
      options: [
        { id: "a", text: "Mọi đỉnh của G đều có bậc CHẴN." },
        { id: "b", text: "G có đúng 2 đỉnh bậc lẻ." },
        { id: "c", text: "G có ít nhất một đỉnh bậc bằng n - 1." },
        { id: "d", text: "Số cạnh của G là một số chẵn." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Đồ thị vô hướng liên thông có chu trình Euler (Đồ thị Euler) ⇔ 100% các đỉnh đều bậc chẵn. Nếu liên thông và có ĐÚNG 2 đỉnh bậc lẻ thì chỉ có Đường đi Euler (đồ thị Nửa Euler).",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt:
      "Cho đồ thị vô hướng 5 đỉnh trong Đề thi vấn đáp số 02 (dãy bậc các đỉnh là 3, 3, 3, 3, 2). Nhận định nào đúng nhất?",
    payload: {
      options: [
        { id: "a", text: "Đồ thị KHÔNG phải đồ thị Euler và cũng KHÔNG phải nửa Euler vì có tới 4 đỉnh bậc lẻ." },
        { id: "b", text: "Đồ thị là đồ thị Euler vì có đỉnh bậc 2." },
        { id: "c", text: "Đồ thị là nửa Euler vì tổng bậc bằng 14 (số chẵn)." },
        { id: "d", text: "Chỉ cần xóa đi đỉnh bậc 2 thì thành đồ thị Euler." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Các đỉnh {1, 2, 3, 4} đều có bậc 3 (bậc lẻ) — có 4 đỉnh bậc lẻ (> 2), nên không có chu trình Euler và không có đường đi Euler. Muốn biến thành đồ thị Euler cần thêm tối thiểu 2 cạnh (ghép cặp 4 đỉnh bậc lẻ, vd (1,2) và (3,4) nếu không trùng, hoặc nối gián tiếp).",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Khi thực hiện Thuật toán Fleury tìm chu trình Euler, quy tắc chọn cạnh kế tiếp quan trọng nhất cần tuân thủ là gì?",
    payload: {
      options: [
        { id: "a", text: "Không đi qua CẦU (cạnh mà xóa đi sẽ làm đồ thị còn lại bị mất liên thông), trừ khi không còn cạnh nào khác để chọn." },
        { id: "b", text: "Luôn chọn cạnh có trọng số nhỏ nhất." },
        { id: "c", text: "Luôn đi tới đỉnh có bậc lớn nhất trước." },
        { id: "d", text: "Chỉ đi qua mỗi đỉnh đúng 1 lần." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Thuật toán Fleury: xóa cạnh vừa đi qua (và xóa đỉnh cô lập nếu có), chỉ chọn cạnh cầu khi nó là lựa chọn duy nhất còn lại từ đỉnh hiện tại để tránh bị kẹt cắt đứt phần đồ thị chưa đi.",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Sự khác nhau cơ bản nhất giữa Chu trình EULER và Chu trình HAMILTON là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Chu trình Euler đi qua MỌI CẠNH đúng 1 lần (đỉnh có thể qua nhiều lần); Chu trình Hamilton đi qua MỌI ĐỈNH đúng 1 lần trừ đỉnh đầu/cuối (không bắt buộc qua hết cạnh).",
        },
        {
          id: "b",
          text: "Chu trình Euler chỉ có ở đồ thị có hướng; Hamilton chỉ có ở đồ thị vô hướng.",
        },
        {
          id: "c",
          text: "Chu trình Hamilton chỉ đi qua các đỉnh bậc chẵn.",
        },
        {
          id: "d",
          text: "Mọi đồ thị Euler đều là đồ thị Hamilton và ngược lại.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Euler = qua mỗi CẠNH đúng 1 lần. Hamilton = qua mỗi ĐỈNH đúng 1 lần (rồi quay về đỉnh xuất phát nếu là chu trình).",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Định lý Dirac (1952) cho điều kiện ĐỦ nào để đơn đồ thị vô hướng G có n ≥ 3 đỉnh là đồ thị Hamilton?",
    payload: {
      options: [
        { id: "a", text: "Mọi đỉnh v của G đều có bậc deg(v) ≥ n / 2." },
        { id: "b", text: "Mọi đỉnh v của G đều có bậc chẵn." },
        { id: "c", text: "G có ít nhất n cạnh." },
        { id: "d", text: "Mọi đỉnh v có bậc deg(v) ≥ 2." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Định lý Dirac: Nếu n ≥ 3 và deg(v) ≥ n/2 với mọi đỉnh v thì G có chu trình Hamilton. Lưu ý đây chỉ là điều kiện ĐỦ, không phải điều kiện cần (ví dụ C₅ có n=5, mỗi đỉnh bậc 2 < 2.5 nhưng vẫn là đồ thị Hamilton!).",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Định lý Ore phát biểu điều kiện đủ cho đơn đồ thị G có n ≥ 3 đỉnh là đồ thị Hamilton dựa trên:",
    payload: {
      options: [
        { id: "a", text: "Với mọi cặp đỉnh u, v KHÔNG kề nhau, luôn có deg(u) + deg(v) ≥ n." },
        { id: "b", text: "Với mọi cặp đỉnh u, v kề nhau, deg(u) + deg(v) ≤ n." },
        { id: "c", text: "Số đỉnh bậc lẻ bằng 0 hoặc 2." },
        { id: "d", text: "Đồ thị là cây khung nhỏ nhất." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Định lý Ore tổng quát hơn Dirac: ∀ u, v không kề nhau thì deg(u) + deg(v) ≥ n ⇒ G là đồ thị Hamilton.",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Đồ thị đầy đủ Kₙ (với n ≥ 3) có tính chất Euler và Hamilton như thế nào?",
    payload: {
      options: [
        { id: "a", text: "Luôn là đồ thị Hamilton với mọi n ≥ 3; nhưng chỉ là đồ thị Euler khi n là số LẺ." },
        { id: "b", text: "Luôn vừa Euler vừa Hamilton với mọi n ≥ 3." },
        { id: "c", text: "Chỉ là đồ thị Euler khi n chẵn." },
        { id: "d", text: "Không bao giờ là đồ thị Hamilton." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Trong Kₙ mọi cặp đỉnh đều nối nhau nên luôn có chu trình Hamilton ∀n ≥ 3. Mỗi đỉnh có bậc n - 1: muốn bậc chẵn thì n - 1 chẵn ⇒ n phải LẺ!",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các nhận định sau về Euler và Hamilton:",
    payload: {
      statements: [
        { id: "s1", text: "Kiểm tra một đồ thị có phải Euler hay không thực hiện được nhanh chóng trong thời gian đa thức (đếm bậc các đỉnh và kiểm tra liên thông), còn bài toán kiểm tra Hamilton là NP-đầy đủ." },
        { id: "s2", text: "Đồ thị có đỉnh bậc 1 (đỉnh treo) không thể có chu trình Hamilton." },
        { id: "s3", text: "Đồ thị bánh xe Wₙ với n đỉnh (1 tâm + vòng n-1 đỉnh) luôn có 2(n - 1) cạnh." },
        { id: "s4", text: "Nếu đồ thị không thỏa mãn điều kiện Dirac (deg(v) ≥ n/2) thì chắc chắn không phải đồ thị Hamilton." },
      ],
    },
    answer: {
      map: {
        s1: true,
        s2: true,
        s3: true,
        s4: false,
      },
    },
    explanation:
      "Dirac và Ore chỉ là điều kiện ĐỦ chứ không phải điều kiện CẦN. Ví dụ đồ thị 5 đỉnh trong Đề 05 có đỉnh bậc 2 < 5/2 nhưng vẫn có chu trình Hamilton 1-2-3-4-5-1!",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép mỗi dạng đồ thị đặc biệt với công thức số cạnh tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: "Đồ thị đầy đủ Kₙ (n đỉnh)" },
        { id: "p2", text: "Đồ thị vòng Cₙ (n ≥ 3 đỉnh)" },
        { id: "p3", text: "Đồ thị phân đôi đầy đủ Kₘ,ₙ" },
        { id: "p4", text: "Đồ thị lập phương Qₙ (2ⁿ đỉnh)" },
      ],
      chips: [
        { id: "c1", text: "n(n - 1) / 2 cạnh" },
        { id: "c2", text: "n cạnh" },
        { id: "c3", text: "m · n cạnh" },
        { id: "c4", text: "n · 2ⁿ⁻¹ cạnh" },
      ],
    },
    answer: {
      matchMap: {
        p1: "c1",
        p2: "c2",
        p3: "c3",
        p4: "c4",
      },
    },
    explanation: "Cần thuộc cả 5 dạng đồ thị đặc biệt trong slide Chủ đề 7 (cùng với Wₙ có 2(n-1) cạnh).",
  },
];

export const topic7Summary: TopicSummary = {
  topicOrder: 7,
  shortTitle: "Chủ đề 7",
  title: "Đồ thị đặc biệt • Euler & Hamilton",
  overview:
    "Nắm vững 5 dạng đồ thị đặc biệt (Kₙ, Cₙ, Wₙ, K_{m,n}, Qₙ), điều kiện cần-đủ và thuật toán Fleury cho đồ thị Euler, cùng các định lý Dirac/Ore/Rédei và quay lui cho đồ thị Hamilton.",
  sections: [
    {
      heading: "1. Năm dạng đồ thị đặc biệt",
      blocks: [
        {
          type: "table",
          headers: ["Ký hiệu", "Tên gọi", "Số đỉnh", "Số cạnh", "Bậc các đỉnh"],
          rows: [
            ["Kₙ", "Đồ thị đầy đủ", "n", "n(n - 1) / 2", "Mọi đỉnh bậc n - 1"],
            ["Cₙ (n ≥ 3)", "Đồ thị vòng", "n", "n", "Mọi đỉnh bậc 2"],
            ["Wₙ", "Đồ thị bánh xe (tâm + vòng)", "n", "2(n - 1)", "Tâm bậc n - 1; đỉnh vành bậc 3"],
            ["K_{m,n}", "Phân đôi đầy đủ", "m + n", "m · n", "Bên V₁ bậc n; bên V₂ bậc m"],
            ["Qₙ", "Lập phương n chiều", "2ⁿ", "n · 2ⁿ⁻¹", "Mọi đỉnh bậc n"],
          ],
        },
      ],
    },
    {
      heading: "2. Đồ thị Euler vs Đồ thị Hamilton",
      blocks: [
        {
          type: "table",
          headers: ["Đặc điểm", "Đồ thị Euler", "Đồ thị Hamilton"],
          rows: [
            ["Bản chất", "Chu trình/đường đi qua TẤT CẢ CẠNH, mỗi cạnh đúng 1 lần", "Chu trình/đường đi qua TẤT CẢ ĐỈNH, mỗi đỉnh đúng 1 lần"],
            ["Điều kiện cần & đủ (Vô hướng liên thông)", "Có điều kiện CẦN VÀ ĐỦ: Euler ⇔ mọi đỉnh bậc chẵn; Nửa Euler ⇔ có đúng 2 đỉnh bậc lẻ.", "CHƯA có điều kiện cần & đủ tổng quát (bài toán NP-đầy đủ)."],
            ["Các định lý chính", "Định lý 3.4 (bậc chẵn), Định lý 3.5 (đúng 2 đỉnh bậc lẻ; đồ thị có hướng: deg⁺(v) = deg⁻(v))", "ĐK ĐỦ: Dirac (deg(v) ≥ n/2); Ore (u,v không kề: deg(u)+deg(v) ≥ n); Rédei (đồ thị có hướng đầy đủ là nửa Hamilton)."],
            ["Thuật toán giải", "Thuật toán Fleury (tránh đi qua cầu trừ khi hết đường)", "Thuật toán Quay lui (Backtracking) thử tìm hoán vị đỉnh tạo chu trình."],
          ],
        },
      ],
    },
  ],
  oralTips: [
    "Khi kiểm tra Euler từ ma trận kề (Đề 02 và KN3): hãy làm tuần tự 2 điều kiện: (1) Đếm bậc từng đỉnh bằng tổng hàng; (2) Kiểm tra đồ thị có LIÊN THÔNG không. Nếu thấy có > 2 đỉnh bậc lẻ (hoặc 2 đỉnh bậc lẻ khi hỏi Đồ thị Euler), kết luận KHÔNG ngay!",
    "Ở Đề 05 (cùng ma trận Đề 02): câu 3 hỏi Hamilton. Dù không thỏa mãn Dirac (n=5, có đỉnh 5 bậc 2 < 2.5), ta vẫn chỉ ra được chu trình Hamilton bằng mắt/quay lui: 1 → 2 → 3 → 4 → 5 → 1!",
  ],
};

export const topic7Flashcards: FlashcardItem[] = [
  {
    id: "fc-7-1",
    topicOrder: 7,
    category: "Đồ thị đặc biệt",
    front: "Thông số đỉnh, cạnh và bậc của Đồ thị đầy đủ Kₙ và Đồ thị vòng Cₙ?",
    back: "• Kₙ: n đỉnh, n(n - 1)/2 cạnh, mỗi đỉnh bậc n - 1.\n• Cₙ (n ≥ 3): n đỉnh, n cạnh, mỗi đỉnh bậc 2.",
  },
  {
    id: "fc-7-2",
    topicOrder: 7,
    category: "Đồ thị đặc biệt",
    front: "Thông số của Đồ thị phân đôi đầy đủ K_{m,n} và Lập phương Qₙ?",
    back: "• K_{m,n}: m + n đỉnh, m·n cạnh.\n• Qₙ: 2ⁿ đỉnh (xâu nhị phân dài n, kề nhau khi khác 1 bit), n·2ⁿ⁻¹ cạnh, mỗi đỉnh bậc n.",
  },
  {
    id: "fc-7-3",
    topicOrder: 7,
    category: "Đồ thị Euler",
    front: "Định nghĩa Đường đi Euler, Chu trình Euler, Đồ thị Euler và Nửa Euler?",
    back: "• Đường đi Euler: Qua MỌI CẠNH đúng 1 lần.\n• Chu trình Euler: Đường đi Euler khép kín.\n• Đồ thị Euler: Có chu trình Euler.\n• Đồ thị Nửa Euler: Có đường đi Euler (nhưng không có chu trình Euler).",
  },
  {
    id: "fc-7-4",
    topicOrder: 7,
    category: "Định lý Euler",
    front: "Điều kiện cần và đủ để đồ thị VÔ HƯỚNG LIÊN THÔNG là Euler / Nửa Euler?",
    back: "• Là đồ thị Euler ⇔ MỌI đỉnh đều có bậc CHẴN.\n• Là đồ thị Nửa Euler ⇔ Có ĐÚNG 2 đỉnh bậc LẺ (đường đi Euler bắt đầu từ một đỉnh bậc lẻ này và kết thúc ở đỉnh bậc lẻ kia).",
  },
  {
    id: "fc-7-5",
    topicOrder: 7,
    category: "Euler có hướng",
    front: "Điều kiện để đồ thị CÓ HƯỚNG liên thông yếu là đồ thị Euler?",
    back: "Mọi đỉnh v đều có bán bậc ra bằng bán bậc vào: deg⁺(v) = deg⁻(v) với mọi v ∈ V.",
  },
  {
    id: "fc-7-6",
    topicOrder: 7,
    category: "Thuật toán Fleury",
    front: "Nguyên tắc 'Không qua cầu' trong Thuật toán Fleury là gì?",
    back: "Khi đi từ đỉnh hiện tại u chọn cạnh (u, v) để đi tiếp rồi xóa cạnh đó khỏi đồ thị:\nChỉ được đi qua CẠNH CẦU (cạnh mà nếu xóa đi sẽ làm đồ thị còn lại chia cắt) KHI VÀ CHỈ KHI không còn cạnh nào khác không phải cầu.",
  },
  {
    id: "fc-7-7",
    topicOrder: 7,
    category: "Đồ thị Hamilton",
    front: "Định nghĩa Đường đi Hamilton, Chu trình Hamilton?",
    back: "• Đường đi Hamilton: Đi qua TẤT CẢ CÁC ĐỈNH của đồ thị, mỗi đỉnh đúng 1 lần.\n• Chu trình Hamilton: Bắt đầu tại v₁, qua mỗi đỉnh còn lại đúng 1 lần rồi quay lại v₁.",
  },
  {
    id: "fc-7-8",
    topicOrder: 7,
    category: "Định lý Hamilton",
    front: "Phát biểu Định lý Dirac (1952) và Định lý Ore về đồ thị Hamilton?",
    back: "Với đơn đồ thị vô hướng n ≥ 3 đỉnh:\n• Dirac: Nếu mọi đỉnh có deg(v) ≥ n / 2 ⇒ Đồ thị Hamilton.\n• Ore: Nếu mọi cặp u, v KHÔNG kề nhau có deg(u) + deg(v) ≥ n ⇒ Đồ thị Hamilton.\n(Cả hai đều chỉ là điều kiện ĐỦ, không phải điều kiện cần!).",
  },
  {
    id: "fc-7-9",
    topicOrder: 7,
    category: "Định lý Rédei",
    front: "Định lý Rédei cho đồ thị có hướng phát biểu điều gì?",
    back: "Nếu G là một đồ thị CÓ HƯỚNG ĐẦY ĐỦ (giữa 2 đỉnh bất kỳ có ít nhất 1 cung nối - gọi là giải đấu / tournament) thì G luôn là đồ thị NỬA HAMILTON (luôn có đường đi Hamilton).",
  },
  {
    id: "fc-7-10",
    topicOrder: 7,
    category: "Vấn đáp",
    front: "Vì sao kiểm tra đồ thị Euler dễ (O(V+E)) còn tìm chu trình Hamilton lại khó (NP-đầy đủ)?",
    back: "Euler chỉ phụ thuộc tính chất CỤC BỘ dễ đếm là bậc của từng đỉnh (chẵn/lẻ) và tính liên thông. Hamilton đòi hỏi cấu trúc TOÀN CỤC đi qua mọi đỉnh đúng 1 lần — hiện chưa có tiêu chuẩn cần-đủ đa thức nào, thường phải dùng quay lui/nhánh cận.",
  },
];
