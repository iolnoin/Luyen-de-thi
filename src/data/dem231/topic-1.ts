import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic1Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Trong các phát biểu sau đây, phát biểu nào KHÔNG phải là một mệnh đề?",
    payload: {
      options: [
        { id: "a", text: "15 chia hết cho 5." },
        { id: "b", text: "4 là một số nguyên tố." },
        { id: "c", text: "x + 3 > 7." },
        { id: "d", text: "Hà Nội là thủ đô của Việt Nam." },
      ],
    },
    answer: { correctId: "c" },
    explanation:
      "Mệnh đề phải là một câu khẳng định có giá trị chân lý xác định (hoặc Đúng hoặc Sai). Câu 'x + 3 > 7' phụ thuộc vào biến x chưa xác định nên là hàm mệnh đề (vị từ), chưa phải mệnh đề.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Phép kéo theo p → q chỉ nhận giá trị Sai (0) trong trường hợp duy nhất nào?",
    payload: {
      options: [
        { id: "a", text: "p đúng (1) và q sai (0)" },
        { id: "b", text: "p sai (0) và q đúng (1)" },
        { id: "c", text: "Cả p và q cùng sai (0)" },
        { id: "d", text: "p và q trái dấu nhau" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "p → q ≡ ¬p ∨ q. Khi p = 1 (đúng) mà q = 0 (sai) thì ¬p ∨ q = 0 ∨ 0 = 0. Khi p = 0 thì p → q luôn đúng (1) bất kể q đúng hay sai.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Thứ tự ưu tiên từ cao xuống thấp của các phép toán logic nào sau đây là đúng?",
    payload: {
      options: [
        { id: "a", text: "¬ , ∧ , ∨ , → , ↔" },
        { id: "b", text: "∧ , ∨ , ¬ , → , ↔" },
        { id: "c", text: "→ , ↔ , ¬ , ∧ , ∨" },
        { id: "d", text: "¬ , ∨ , ∧ , ↔ , →" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Trong đại số mệnh đề, phép phủ định (¬) ưu tiên cao nhất, tiếp đến hội (∧), tuyển (∨), kéo theo (→), và thấp nhất là kéo theo hai chiều (↔). Dấu ngoặc () luôn được tính trước.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Biểu thức nào sau đây tương đương logic với phép kéo theo p → q?",
    payload: {
      options: [
        { id: "a", text: "¬p ∨ q" },
        { id: "b", text: "p ∨ ¬q" },
        { id: "c", text: "¬p ∧ q" },
        { id: "d", text: "q → p" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Luật kéo theo: p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (mệnh đề phản đảo). Lưu ý p → q KHÔNG tương đương với mệnh đề đảo q → p.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Theo luật De Morgan, biểu thức ¬(p ∧ ¬q) tương đương với biểu thức nào?",
    payload: {
      options: [
        { id: "a", text: "¬p ∨ q" },
        { id: "b", text: "¬p ∧ q" },
        { id: "c", text: "p ∨ ¬q" },
        { id: "d", text: "¬p ∨ ¬q" },
      ],
    },
    answer: { correctId: "a" },
    explanation: "Áp dụng De Morgan và phủ định kép: ¬(p ∧ ¬q) ≡ ¬p ∨ ¬(¬q) ≡ ¬p ∨ q.",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Dạng chuẩn tắc hội (CNF) của biểu thức G = (¬p → q) ∧ (p → r) là:",
    payload: {
      options: [
        { id: "a", text: "(p ∨ q) ∧ (¬p ∨ r)" },
        { id: "b", text: "(¬p ∨ q) ∧ (p ∨ r)" },
        { id: "c", text: "(p ∧ q) ∨ (¬p ∧ r)" },
        { id: "d", text: "(¬p ∧ q) ∨ (p ∧ r)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Dùng luật kéo theo: ¬p → q ≡ ¬(¬p) ∨ q ≡ p ∨ q; và p → r ≡ ¬p ∨ r. Vậy G ≡ (p ∨ q) ∧ (¬p ∨ r), đây là hội của các tuyển sơ cấp (CNF).",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt:
      "Sự khác biệt cốt lõi giữa dạng CHÍNH TẮC tuyển (Full DNF) và dạng CHUẨN TẮC tuyển (DNF) là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Ở dạng chính tắc tuyển, mỗi hội cơ bản phải có mặt ĐẦY ĐỦ tất cả các biến mệnh đề (dưới dạng khẳng định hoặc phủ định).",
        },
        {
          id: "b",
          text: "Ở dạng chính tắc tuyển chỉ dùng phép hội ∧, không dùng phép tuyển ∨.",
        },
        {
          id: "c",
          text: "Dạng chuẩn tắc tuyển luôn có nhiều hạng tử hơn dạng chính tắc tuyển.",
        },
        {
          id: "d",
          text: "Mọi biểu thức đều có dạng chính tắc tuyển nhưng không phải biểu thức nào cũng có chuẩn tắc tuyển.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Chuẩn tắc tuyển (DNF) là tuyển của các hội sơ cấp (không bắt buộc đủ mọi biến ở mỗi hạng tử). Chính tắc tuyển (Full DNF) là trường hợp đặc biệt của DNF mà mọi hội cơ bản đều chứa đủ tất cả các biến p1, p2, ..., pn.",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Biểu thức G = (p → q) ∧ (p → r) có bao nhiêu hội cơ bản trong dạng chính tắc tuyển (3 biến p, q, r)?",
    payload: {
      options: [
        { id: "a", text: "5 hội cơ bản" },
        { id: "b", text: "3 hội cơ bản" },
        { id: "c", text: "4 hội cơ bản" },
        { id: "d", text: "6 hội cơ bản" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Khi p = 0 thì cả (p→q) và (p→r) đều đúng (4 dòng bảng chân lý đều cho G = 1). Khi p = 1 thì chỉ dòng (1,1,1) cho G = 1. Tổng có 4 + 1 = 5 dòng G = 1 → Chính tắc tuyển gồm 5 hội cơ bản (ứng với 3 dòng G = 0 ở chính tắc hội).",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong phương pháp Quine-McCluskey tìm dạng tuyển chuẩn tắc tối thiểu, hai hội cơ bản có thể rút gọn (ghép cặp) với nhau khi nào?",
    payload: {
      options: [
        {
          id: "a",
          text: "Biểu diễn nhị phân của chúng ở hai nhóm liên tiếp và chỉ khác nhau đúng 1 vị trí bit.",
        },
        {
          id: "b",
          text: "Chúng có cùng số lượng bit 1 và giống nhau hoàn toàn.",
        },
        {
          id: "c",
          text: "Biểu diễn nhị phân của chúng đối lập nhau hoàn toàn ở mọi vị trí bit.",
        },
        {
          id: "d",
          text: "Số thứ tự của chúng là hai số chẵn liên tiếp.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Quine-McCluskey dựa trên luật A·x ∨ A·¬x = A. Hai tích khác nhau đúng 1 biến (một bên 0, một bên 1, các vị trí khác và dấu '-' giống hệt) ghép lại sẽ khử được biến đó (thay bằng '-').",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Phủ định của mệnh đề lượng từ ¬(∀x ∈ D, P(x)) tương đương với mệnh đề nào?",
    payload: {
      options: [
        { id: "a", text: "∃x ∈ D, ¬P(x)" },
        { id: "b", text: "∀x ∈ D, ¬P(x)" },
        { id: "c", text: "∃x ∈ D, P(x)" },
        { id: "d", text: "¬∃x ∈ D, ¬P(x)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Phủ định của 'Với mọi x đều đúng P(x)' là 'Tồn tại ít nhất một x làm P(x) sai': ¬(∀x, P(x)) ≡ ∃x, ¬P(x). Tương tự ¬(∃x, P(x)) ≡ ∀x, ¬P(x).",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các nhận định sau về đại số mệnh đề và logic vị từ:",
    payload: {
      statements: [
        { id: "s1", text: "Một hằng đúng (tautology) không có dạng chính tắc hội theo nghĩa lấy các dòng có giá trị 0." },
        { id: "s2", text: "Hai lượng từ khác loại ∀x∃y P(x,y) và ∃y∀x P(x,y) luôn tương đương logic với nhau." },
        { id: "s3", text: "Biểu thức p ∨ ¬p là một hằng đúng, còn p ∧ ¬p là một hằng sai." },
        { id: "s4", text: "Luật hấp thụ phát biểu rằng p ∨ (p ∧ q) ≡ p và p ∧ (p ∨ q) ≡ p." },
      ],
    },
    answer: {
      map: {
        s1: true,
        s2: false,
        s3: true,
        s4: true,
      },
    },
    explanation:
      "∀x∃y P(x,y) ('mỗi x có thể chọn một y riêng') nói chung KHÁC ∃y∀x P(x,y) ('tồn tại một y chung cho mọi x'). Ví dụ trên R: ∀x∃y (x+y=0) Đúng, nhưng ∃y∀x (x+y=0) Sai.",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép mỗi luật logic tương đương với công thức tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: "Luật De Morgan" },
        { id: "p2", text: "Luật phân phối tuyển trên hội" },
        { id: "p3", text: "Luật kéo theo" },
        { id: "p4", text: "Luật tương đương hai chiều" },
      ],
      chips: [
        { id: "c1", text: "¬(p ∨ q) ≡ ¬p ∧ ¬q" },
        { id: "c2", text: "p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)" },
        { id: "c3", text: "p → q ≡ ¬p ∨ q" },
        { id: "c4", text: "p ↔ q ≡ (p → q) ∧ (q → p)" },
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
    explanation: "Đây là 4 luật biến đổi được dùng nhiều nhất trong Bài Kĩ năng 1 và Đề thi vấn đáp.",
  },
];

export const topic1Summary: TopicSummary = {
  topicOrder: 1,
  shortTitle: "Chủ đề 1",
  title: "Đại số mệnh đề & Logic vị từ",
  overview:
    "Nền tảng biểu diễn tri thức bằng mệnh đề, biến đổi tương đương bằng các luật logic, đưa về dạng chuẩn tắc (CNF/DNF) và chính tắc, rút gọn bằng Quine-McCluskey, và làm việc với lượng từ ∀, ∃.",
  sections: [
    {
      heading: "1. Các phép toán mệnh đề & Thứ tự ưu tiên",
      blocks: [
        {
          type: "text",
          text: "Thứ tự ưu tiên từ cao đến thấp: Ngoặc () → Phủ định (¬) → Hội (∧) → Tuyển (∨) → Kéo theo (→) → Tương đương (↔).",
        },
        {
          type: "table",
          title: "Bảng giá trị chân lý cốt lõi (1 = Đúng, 0 = Sai)",
          table: {
            headers: ["p", "q", "¬p", "p ∧ q", "p ∨ q", "p → q", "p ↔ q"],
            rows: [
              ["1", "1", "0", "1", "1", "1", "1"],
              ["1", "0", "0", "0", "1", "0", "0"],
              ["0", "1", "1", "0", "1", "1", "0"],
              ["0", "0", "1", "0", "0", "1", "1"],
            ],
          },
        },
      ],
    },
    {
      heading: "2. Các luật logic hay dùng nhất khi giải đề",
      blocks: [
        {
          type: "formula",
          label: "Bộ luật biến đổi nhanh",
          lines: [
            "Luật kéo theo:          p → q  ≡  ¬p ∨ q  ≡  ¬q → ¬p",
            "Luật hai chiều:         p ↔ q  ≡  (p → q) ∧ (q → p)  ≡  (p ∧ q) ∨ (¬p ∧ ¬q)",
            "Luật De Morgan:         ¬(p ∧ q) ≡ ¬p ∨ ¬q   |   ¬(p ∨ q) ≡ ¬p ∧ ¬q",
            "Luật phân phối:         p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)",
            "                        p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)",
            "Luật hấp thụ:           p ∨ (p ∧ q) ≡ p   |   p ∧ (p ∨ q) ≡ p",
            "Luật phần tử bù:        p ∨ ¬p ≡ 1 (Hằng đúng)   |   p ∧ ¬p ≡ 0 (Hằng sai)",
          ],
        },
      ],
    },
    {
      heading: "3. Phân biệt Chuẩn tắc (CNF/DNF) và Chính tắc (Full CNF/DNF)",
      blocks: [
        {
          type: "table",
          headers: ["Dạng biểu thức", "Cấu trúc", "Yêu cầu số biến ở mỗi hạng tử", "Cách tìm nhanh"],
          rows: [
            [
              "Chuẩn tắc hội (CNF)",
              "Hội (∧) của các Tuyển sơ cấp (∨)",
              "Không bắt buộc đủ tất cả các biến",
              "Khử →, ↔; đẩy ¬ vào bằng De Morgan; phân phối ∨ vào ∧.",
            ],
            [
              "Chuẩn tắc tuyển (DNF)",
              "Tuyển (∨) của các Hội sơ cấp (∧)",
              "Không bắt buộc đủ tất cả các biến",
              "Khử →, ↔; đẩy ¬ vào; phân phối ∧ vào ∨.",
            ],
            [
              "Chính tắc tuyển (Full DNF)",
              "Tuyển (∨) của các Hội cơ bản",
              "BẮT BUỘC đủ mọi biến p1..pn trong mỗi hội",
              "Lấy các dòng có G = 1 (biến = 1 giữ nguyên, biến = 0 lấy phủ định) rồi tuyển (∨) lại.",
            ],
            [
              "Chính tắc hội (Full CNF)",
              "Hội (∧) của các Tuyển cơ bản",
              "BẮT BUỘC đủ mọi biến p1..pn trong mỗi tuyển",
              "Lấy các dòng có G = 0 (biến = 0 giữ nguyên, biến = 1 lấy phủ định) rồi hội (∧) lại.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Đừng nhầm quy tắc lập Chính tắc hội!",
          text: "Ở dòng G = 0: vì ta muốn tuyển cơ bản bằng 0 đúng tại dòng đó, nên biến nào mang giá trị 0 viết nguyên (x), biến nào mang giá trị 1 phải lấy phủ định (¬x)!",
        },
      ],
    },
    {
      heading: "4. Quine-McCluskey & Logic vị từ",
      blocks: [
        {
          type: "list",
          items: [
            "Quine-McCluskey: Chuyển G về chính tắc tuyển → mã hóa hội cơ bản thành xâu 0/1 → gom nhóm theo số bit 1 → ghép các cặp hai nhóm kề khác nhau đúng 1 bit thành '-' để được dạng tuyển chuẩn tắc thu gọn → lập bảng phủ tìm dạng tối thiểu.",
            "Phủ định lượng từ: ¬(∀x, P(x)) ≡ ∃x, ¬P(x) và ¬(∃x, P(x)) ≡ ∀x, ¬P(x).",
          ],
        },
      ],
    },
  ],
  oralTips: [
    "Khi thầy cô hỏi về Chính tắc vs Chuẩn tắc (Đề 02, 03, 04, 05): nhấn mạnh ngay từ khóa 'Mỗi hạng tử trong Chính tắc phải chứa ĐỦ TẤT CẢ các biến, còn Chuẩn tắc thì không bắt buộc'.",
    "Nếu quên biến đổi bằng luật logic khi tìm chính tắc, hãy lập ngay bảng chân lý 8 dòng: cực nhanh, không bao giờ sai dấu!",
  ],
};

export const topic1Flashcards: FlashcardItem[] = [
  {
    id: "fc-1-1",
    topicOrder: 1,
    category: "Khái niệm",
    front: "Mệnh đề là gì? Hàm mệnh đề khác mệnh đề ở điểm nào?",
    back: "Mệnh đề là câu khẳng định hoặc ĐÚNG hoặc SAI (không thể vừa đúng vừa sai).\nHàm mệnh đề P(x) chứa biến chưa gán giá trị, chỉ trở thành mệnh đề khi thay x bằng giá trị cụ thể hoặc gắn lượng từ ∀, ∃.",
    example: "p: '15 chia hết cho 5' (Mệnh đề Đúng). P(x): 'x² - 6x + 5 = 0' (Hàm mệnh đề).",
  },
  {
    id: "fc-1-2",
    topicOrder: 1,
    category: "Phép toán",
    front: "Bảng chân lý của p → q và tương đương logic của nó?",
    back: "p → q chỉ SAI khi p Đúng (1) và q Sai (0).\nLuật kéo theo: p → q ≡ ¬p ∨ q ≡ ¬q → ¬p (phản đảo).",
    example: "¬(p → q) ≡ p ∧ ¬q (phủ định của kéo theo).",
  },
  {
    id: "fc-1-3",
    topicOrder: 1,
    category: "Ưu tiên",
    front: "Thứ tự ưu tiên các phép toán logic khi không có dấu ngoặc?",
    back: "¬ (Phủ định) > ∧ (Hội) > ∨ (Tuyển) > → (Kéo theo) > ↔ (Tương đương).",
    example: "¬p ∧ q → r được hiểu là ((¬p) ∧ q) → r.",
  },
  {
    id: "fc-1-4",
    topicOrder: 1,
    category: "Luật logic",
    front: "Phát biểu luật De Morgan và luật phân phối?",
    back: "De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q ; ¬(p ∨ q) ≡ ¬p ∧ ¬q.\nPhân phối: p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) và p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r).",
  },
  {
    id: "fc-1-5",
    topicOrder: 1,
    category: "Chuẩn tắc",
    front: "Định nghĩa Dạng chuẩn tắc hội (CNF) và Dạng chuẩn tắc tuyển (DNF)?",
    back: "• Tuyển sơ cấp (TSC): tuyển các literal (biến hoặc phủ định biến).\n• CNF: HỘI (∧) của các Tuyển sơ cấp.\n• Hội sơ cấp (HSC): hội các literal.\n• DNF: TUYỂN (∨) của các Hội sơ cấp.",
    example: "CNF: (p ∨ q) ∧ (¬p ∨ r).  DNF: (p ∧ r) ∨ (¬p ∧ q).",
  },
  {
    id: "fc-1-6",
    topicOrder: 1,
    category: "Chính tắc",
    front: "Cách tìm Dạng CHÍNH TẮC TUYỂN (Full DNF) từ bảng chân lý?",
    back: "Chọn tất cả các dòng có kết quả G = 1.\nỞ mỗi dòng: biến = 1 viết p_i, biến = 0 viết ¬p_i rồi HỘI (∧) đủ tất cả các biến lại thành 1 hội cơ bản.\nCuối cùng TUYỂN (∨) tất cả các hội cơ bản đó.",
  },
  {
    id: "fc-1-7",
    topicOrder: 1,
    category: "Chính tắc",
    front: "Cách tìm Dạng CHÍNH TẮC HỘI (Full CNF) từ bảng chân lý?",
    back: "Chọn tất cả các dòng có kết quả G = 0.\nỞ mỗi dòng: biến = 0 viết p_i, biến = 1 viết ¬p_i (ngược với tuyển!) rồi TUYỂN (∨) đủ mọi biến thành 1 tuyển cơ bản.\nCuối cùng HỘI (∧) các tuyển cơ bản đó.",
  },
  {
    id: "fc-1-8",
    topicOrder: 1,
    category: "Hằng đúng",
    front: "Thế nào là hằng đúng, hằng sai, và biểu thức tiếp liên?",
    back: "• Hằng đúng (Tautology): Luôn = 1 ở mọi dòng bảng chân lý.\n• Hằng sai (Mâu thuẫn): Luôn = 0 ở mọi dòng.\n• Tiếp liên: Có cả dòng = 1 và dòng = 0.",
    example: "Kiểm tra hằng đúng nhanh: chỉ cần chỉ ra 1 bộ giá trị làm G = 0 để bác bỏ.",
  },
  {
    id: "fc-1-9",
    topicOrder: 1,
    category: "Quine-McCluskey",
    front: "Các bước chính của thuật toán Quine-McCluskey?",
    back: "B1: Mã hóa các hội cơ bản (G=1) thành xâu nhị phân, chia nhóm theo số bit 1 tăng dần.\nB2: Ghép các cặp ở nhóm k và k+1 khác nhau đúng 1 bit thành '-' cho đến khi không ghép được nữa → DNF thu gọn.\nB3: Lập bảng phủ chọn các nguyên nhân cốt yếu → DNF tối thiểu.",
  },
  {
    id: "fc-1-10",
    topicOrder: 1,
    category: "Logic vị từ",
    front: "Quy tắc phủ định mệnh đề có lượng từ ∀ và ∃?",
    back: "¬(∀x ∈ D, P(x)) ≡ ∃x ∈ D, ¬P(x)\n¬(∃x ∈ D, P(x)) ≡ ∀x ∈ D, ¬P(x)\nKhi đưa dấu ¬ qua lượng từ: đổi ∀ ↔ ∃ và phủ định vị từ bên trong.",
    example: "Phủ định của 'Mọi sinh viên đều thích toán' là 'Có ít nhất 1 sinh viên không thích toán'.",
  },
];
