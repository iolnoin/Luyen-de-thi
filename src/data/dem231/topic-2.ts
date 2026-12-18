import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic2Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Quy tắc Modus Ponens (Khẳng định) có dạng nào sau đây?",
    payload: {
      options: [
        { id: "a", text: "Từ p → q và p, suy ra q" },
        { id: "b", text: "Từ p → q và q, suy ra p" },
        { id: "c", text: "Từ p → q và ¬p, suy ra ¬q" },
        { id: "d", text: "Từ p ∨ q và p, suy ra ¬q" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Modus Ponens: [p ∧ (p → q)] → q là hằng đúng. Các dạng (p→q, q ⊢ p) và (p→q, ¬p ⊢ ¬q) đều là NGỤY BIỆN.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Quy tắc Modus Tollens (Phủ định) có dạng nào sau đây?",
    payload: {
      options: [
        { id: "a", text: "Từ p → q và ¬q, suy ra ¬p" },
        { id: "b", text: "Từ p → q và ¬p, suy ra ¬q" },
        { id: "c", text: "Từ p → q và q, suy ra p" },
        { id: "d", text: "Từ ¬p → ¬q và q, suy ra p" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Vì p → q ≡ ¬q → ¬p, nên khi có ¬q thì suy ra ngay ¬p. Đó chính là quy tắc Modus Tollens: [(p → q) ∧ ¬q] → ¬p.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Suy luận từ hai tiền đề 'p ∨ q' và '¬p ∨ r' cho kết luận 'q ∨ r' sử dụng quy tắc nào?",
    payload: {
      options: [
        { id: "a", text: "Quy tắc phân giải (Resolution)" },
        { id: "b", text: "Quy tắc cộng (Addition)" },
        { id: "c", text: "Quy tắc rút gọn (Simplification)" },
        { id: "d", text: "Tam đoạn luận tuyển" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Quy tắc phân giải: [(p ∨ q) ∧ (¬p ∨ r)] → (q ∨ r). Nó khử cặp biến đối ngẫu p và ¬p để nối hai mệnh đề tuyển còn lại.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Suy luận nào sau đây là NGỤY BIỆN khẳng định hậu kiện (sai logic)?",
    payload: {
      options: [
        { id: "a", text: "Nếu trời mưa thì đường ướt. Đường đang ướt nên chắc chắn trời vừa mưa." },
        { id: "b", text: "Nếu trời mưa thì đường ướt. Đường không ướt nên trời không mưa." },
        { id: "c", text: "Nếu học chăm thì đỗ. An học chăm nên An đỗ." },
        { id: "d", text: "An đi xe buýt hoặc xe đạp. An không đi xe buýt nên An đi xe đạp." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Câu a có dạng [(p → q) ∧ q] → p. Khi p = 0 (trời không mưa, ví dụ xe tưới nước làm ướt đường q = 1), tiền đề đúng nhưng kết luận p sai → suy luận SAI.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt:
      "Cho tiền đề: 'Hôm nay trời không mưa hoặc tôi đi học' (¬p ∨ r) và 'Tôi không có ô hoặc tôi đi học' (¬q ∨ r). Kết luận nào ĐÚNG về mặt logic?",
    payload: {
      options: [
        { id: "a", text: "Cả 'Nếu hôm nay trời mưa và tôi có ô thì tôi đi học' lẫn 'Nếu hôm nay trời mưa hoặc tôi có ô thì tôi đi học' đều suy ra được." },
        { id: "b", text: "Không thể suy ra bất kỳ kết luận nào trong hai câu trên." },
        { id: "c", text: "Chỉ suy ra được khi dùng 'và', không suy ra được khi dùng 'hoặc'." },
        { id: "d", text: "Suy luận sai vì thiếu thông tin về xe buýt." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Áp dụng tính phân phối: (¬p ∨ r) ∧ (¬q ∨ r) ≡ (¬p ∧ ¬q) ∨ r ≡ ¬(p ∨ q) ∨ r ≡ (p ∨ q) → r (Đề thi 06). Và vì (p ∧ q) → (p ∨ q), nên (p ∧ q) → r (Đề thi 01) cũng đúng luôn!",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt:
      "Cho tiền đề của Bình: 'Nếu đăng ký tiếng Anh thì học tối' (p→q) và 'Nếu không đăng ký tiếng Anh thì không có nhiều bạn mới' (¬p→¬r). Kết luận: 'Nếu không có nhiều bạn mới thì học tối' (¬r→q). Suy luận này:",
    payload: {
      options: [
        { id: "a", text: "SAI — phản ví dụ p = 0, q = 0, r = 0 làm các tiền đề đều Đúng nhưng kết luận Sai." },
        { id: "b", text: "ĐÚNG — theo tam đoạn luận giả định." },
        { id: "c", text: "ĐÚNG — theo quy tắc Modus Tollens." },
        { id: "d", text: "ĐÚNG — theo quy tắc phân giải." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Đây là câu 2 Đề KN1 mã 64790! Tiền đề là p→q và ¬p→¬r. Khi p=0, q=0, r=0: (0→0)=1, (1→1)=1 (cả hai tiền đề đúng), nhưng kết luận ¬r→q là (1→0)=0 (Sai). Mắc lỗi khẳng định hậu kiện ¬r từ ¬p→¬r!",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Một chứng minh toán học gồm ba thành phần cấu thành nào?",
    payload: {
      options: [
        { id: "a", text: "Luận đề, Luận cứ, Luận chứng" },
        { id: "b", text: "Tiên đề, Định lý, Hệ quả" },
        { id: "c", text: "Giả thiết, Kết luận, Phản ví dụ" },
        { id: "d", text: "Bước cơ sở, Bước quy nạp, Kết luận" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Theo slide Chủ đề 2: Kết cấu chứng minh gồm Luận đề (mệnh đề cần chứng minh), Luận cứ (các mệnh đề thừa nhận làm tiên đề) và Luận chứng (các quy tắc suy luận kết nối luận cứ thành luận đề).",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Để chứng minh mệnh đề p → q bằng phương pháp PHẢN CHỨNG (Proof by Contradiction), ta thực hiện bước đầu tiên nào?",
    payload: {
      options: [
        { id: "a", text: "Giả sử p đúng và q sai (tức giả sử ¬(p → q) đúng), rồi suy ra điều vô lý (mâu thuẫn r ∧ ¬r)." },
        { id: "b", text: "Giả sử p sai rồi suy ra q sai." },
        { id: "c", text: "Giả sử q đúng rồi suy ra p đúng." },
        { id: "d", text: "Thử đúng với n = 1, n = 2 rồi kết luận." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Phản chứng: Để chứng minh mệnh đề P đúng, ta giả sử ¬P đúng (với p → q thì ¬(p → q) ≡ p ∧ ¬q) và dẫn đến một mâu thuẫn C ∧ ¬C.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Phương pháp chứng minh bằng QUY NẠP TOÁN HỌC khẳng định P(n) đúng với mọi số nguyên n ≥ n0 dựa trên hai bước nào?",
    payload: {
      options: [
        { id: "a", text: "Bước cơ sở: chứng minh P(n0) đúng; Bước quy nạp: chứng minh với mọi k ≥ n0, nếu P(k) đúng thì P(k+1) đúng." },
        { id: "b", text: "Thử P(1), P(2), P(3) thấy đúng rồi kết luận đúng với mọi n." },
        { id: "c", text: "Giả sử P(n) sai với mọi n rồi tìm phản ví dụ." },
        { id: "d", text: "Chia trường hợp n chẵn và n lẻ." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Chứng minh quy nạp tương đương quy tắc: [P(n0) ∧ ∀k≥n0 (P(k) → P(k+1))] → ∀n≥n0 P(n). Thiếu bước cơ sở hoặc bước quy nạp đều không hợp lệ.",
  },
  {
    order: 10,
    type: "MULTI_CHOICE",
    prompt: "Chọn 2 quy tắc suy luận HỢP LỆ trong các quy tắc sau:",
    payload: {
      options: [
        { id: "a", text: "Tam đoạn luận giả định: (p → q) ∧ (q → r) ⊢ (p → r)" },
        { id: "b", text: "Tam đoạn luận tuyển: (p ∨ q) ∧ ¬p ⊢ q" },
        { id: "c", text: "Phủ định tiền kiện: (p → q) ∧ ¬p ⊢ ¬q" },
        { id: "d", text: "Khẳng định hậu kiện: (p → q) ∧ q ⊢ p" },
      ],
      selectCount: 2,
    },
    answer: { correctIds: ["a", "b"] },
    explanation: "Tam đoạn luận giả định và Tam đoạn luận tuyển là hai quy tắc suy luận chuẩn; c và d là hai ngụy biện kinh điển.",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Xác định tính Đúng/Sai của các nhận định sau về quy tắc suy luận và chứng minh:",
    payload: {
      statements: [
        { id: "s1", text: "Mô hình suy luận P1, P2, ..., Pn ⊢ Q đúng khi và chỉ khi (P1 ∧ P2 ∧ ... ∧ Pn) → Q là hằng đúng." },
        { id: "s2", text: "Để bác bỏ một suy luận, ta chỉ cần chỉ ra ít nhất một bộ giá trị chân lý làm tất cả tiền đề Đúng nhưng kết luận Sai." },
        { id: "s3", text: "Chứng minh phản đảo (¬q → ¬p) giống hoàn toàn chứng minh trực tiếp (p → q) về mặt logic." },
        { id: "s4", text: "Quy nạp toán học dùng để kiểm tra độ đúng của hàm với 10 trường hợp đầu tiên là đủ." },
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
      "Thử vài giá trị hữu hạn chỉ là quy nạp không hoàn toàn (chưa chứng minh). Chứng minh quy nạp toán học đòi hỏi bước quy nạp tổng quát ∀k (P(k) → P(k+1)).",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép tên quy tắc suy luận với biểu thức logic tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: "Modus Ponens" },
        { id: "p2", text: "Modus Tollens" },
        { id: "p3", text: "Quy tắc rút gọn (Simplification)" },
        { id: "p4", text: "Quy tắc cộng (Addition)" },
      ],
      chips: [
        { id: "c1", text: "[p ∧ (p → q)] → q" },
        { id: "c2", text: "[¬q ∧ (p → q)] → ¬p" },
        { id: "c3", text: "(p ∧ q) → p" },
        { id: "c4", text: "p → (p ∨ q)" },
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
    explanation: "Đây là các quy tắc suy luận cơ bản trong Chủ đề 2.",
  },
];

export const topic2Summary: TopicSummary = {
  topicOrder: 2,
  shortTitle: "Chủ đề 2",
  title: "Suy luận và Chứng minh toán học",
  overview:
    "Kiểm tra tính hợp lệ của một suy luận dựa trên bảng chân lý hoặc 7+ quy tắc suy luận cơ bản; nhận diện ngụy biện và áp dụng 4 phương pháp chứng minh toán học.",
  sections: [
    {
      heading: "1. Khái niệm suy luận hợp lệ",
      blocks: [
        {
          type: "formula",
          label: "Điều kiện cần và đủ để suy luận đúng",
          lines: ["(P₁ ∧ P₂ ∧ ... ∧ Pₙ) → Q   là một HẰNG ĐÚNG (luôn = 1)"],
        },
        {
          type: "callout",
          tone: "essence",
          title: "Cách bác bỏ suy luận nhanh nhất",
          text: "Chỉ cần tìm được MỘT bộ giá trị chân lý sao cho TẤT CẢ tiền đề đều = 1 nhưng Kết luận Q = 0 thì suy luận lập tức SAI!",
        },
      ],
    },
    {
      heading: "2. Các quy tắc suy luận cơ bản",
      blocks: [
        {
          type: "table",
          headers: ["Tên quy tắc", "Tiền đề", "Kết luận", "Công thức hằng đúng"],
          rows: [
            ["Modus Ponens", "p,  p → q", "q", "[p ∧ (p → q)] → q"],
            ["Modus Tollens", "¬q,  p → q", "¬p", "[¬q ∧ (p → q)] → ¬p"],
            ["Tam đoạn luận giả định", "p → q,  q → r", "p → r", "[(p → q) ∧ (q → r)] → (p → r)"],
            ["Tam đoạn luận tuyển", "p ∨ q,  ¬p", "q", "[(p ∨ q) ∧ ¬p] → q"],
            ["Quy tắc cộng", "p", "p ∨ q", "p → (p ∨ q)"],
            ["Quy tắc rút gọn", "p ∧ q", "p", "(p ∧ q) → p"],
            ["Quy tắc hội", "p,  q", "p ∧ q", "(p ∧ q) → (p ∧ q)"],
            ["Quy tắc phân giải", "p ∨ q,  ¬p ∨ r", "q ∨ r", "[(p ∨ q) ∧ (¬p ∨ r)] → (q ∨ r)"],
          ],
        },
      ],
    },
    {
      heading: "3. Kết cấu chứng minh & 4 phương pháp chứng minh",
      blocks: [
        {
          type: "list",
          title: "Kết cấu chứng minh",
          items: [
            "Luận đề: Mệnh đề cần chứng minh.",
            "Luận cứ: Các tiên đề, định lý, giả thiết đã thừa nhận đúng.",
            "Luận chứng: Chuỗi quy tắc suy luận hợp lệ dẫn từ luận cứ tới luận đề.",
          ],
        },
        {
          type: "list",
          title: "4 phương pháp chứng minh",
          items: [
            "Chứng minh trực tiếp: Giả sử p đúng → dùng suy luận suy ra q đúng (hoặc dùng phản đảo ¬q → ¬p).",
            "Chứng minh phản chứng: Giả sử kết luận sai (¬Q đúng) → dẫn tới mâu thuẫn R ∧ ¬R.",
            "Phân chia trường hợp: Tách bài toán thành các trường hợp phủ kín mọi khả năng (vd: n chẵn / n lẻ) và chứng minh từng trường hợp.",
            "Quy nạp toán học: (1) Cơ sở P(n0) đúng; (2) Giả sử P(k) đúng chứng minh P(k+1) đúng → P(n) đúng ∀n ≥ n0.",
          ],
        },
      ],
    },
  ],
  oralTips: [
    "Với bài toán câu văn (như Đề 01, Đề 06, Bài KN1): bước đầu tiên LUÔN đặt rõ tên biến mệnh đề p, q, r trước khi dịch sang biểu thức logic.",
    "Cẩn thận bẫy đổi chữ trong đề: so sánh kỹ tiền đề và kết luận xem có xuất hiện mệnh đề lạ không (như Đề 64792 của Dũng có thêm 'khỏe mạnh hơn') hoặc có bị đảo chiều kéo theo không (Đề 64790 của Bình).",
  ],
};

export const topic2Flashcards: FlashcardItem[] = [
  {
    id: "fc-2-1",
    topicOrder: 2,
    category: "Khái niệm",
    front: "Khi nào một suy luận P1, P2, ..., Pn ⊢ Q được coi là ĐÚNG (hợp lệ)?",
    back: "Khi và chỉ khi biểu thức kéo theo (P1 ∧ P2 ∧ ... ∧ Pn) → Q là một HẰNG ĐÚNG.\nNghĩa là không tồn tại bất kỳ trường hợp nào mà tất cả tiền đề đều Đúng nhưng kết luận lại Sai.",
  },
  {
    id: "fc-2-2",
    topicOrder: 2,
    category: "Quy tắc suy luận",
    front: "Phân biệt Modus Ponens và Modus Tollens?",
    back: "• Modus Ponens (Khẳng định): Có (p → q) và p ⇒ suy ra q.\n• Modus Tollens (Phủ định): Có (p → q) và ¬q ⇒ suy ra ¬p.",
  },
  {
    id: "fc-2-3",
    topicOrder: 2,
    category: "Ngụy biện",
    front: "Hai lỗi ngụy biện thường gặp nhất với phép kéo theo p → q?",
    back: "1. Khẳng định hậu kiện: Có (p → q) và q rồi kết luận p (SAI!).\n2. Phủ định tiền kiện: Có (p → q) và ¬p rồi kết luận ¬q (SAI!).",
    example: "p='mưa', q='đường ướt'. Đường ướt chưa chắc do mưa; trời không mưa đường vẫn có thể ướt.",
  },
  {
    id: "fc-2-4",
    topicOrder: 2,
    category: "Quy tắc suy luận",
    front: "Tam đoạn luận giả định và Tam đoạn luận tuyển phát biểu thế nào?",
    back: "• Tam đoạn luận giả định (bắc cầu): p → q và q → r ⇒ p → r.\n• Tam đoạn luận tuyển (loại trừ): p ∨ q và ¬p ⇒ q.",
  },
  {
    id: "fc-2-5",
    topicOrder: 2,
    category: "Quy tắc suy luận",
    front: "Quy tắc Phân giải (Resolution) dùng để làm gì?",
    back: "Từ (p ∨ q) và (¬p ∨ r) suy ra (q ∨ r).\nCực kỳ hữu ích để nối 2 câu có dạng tuyển chứa cặp biến đối ngẫu p và ¬p (hay dùng trong câu văn dạng 'không A hoặc B').",
  },
  {
    id: "fc-2-6",
    topicOrder: 2,
    category: "Kết cấu chứng minh",
    front: "Nêu 3 thành phần cấu thành một phép chứng minh toán học?",
    back: "1. Luận đề: Mệnh đề cần chứng minh.\n2. Luận cứ: Tiên đề, định nghĩa, giả thiết đã biết đúng.\n3. Luận chứng: Chuỗi suy luận logic gắn kết luận cứ thành luận đề.",
  },
  {
    id: "fc-2-7",
    topicOrder: 2,
    category: "Chứng minh",
    front: "Ý tưởng cốt lõi của chứng minh PHẢN CHỨNG là gì?",
    back: "Để chứng minh p → q: giả sử p đúng VÀ q sai (¬q đúng). Dùng suy luận logic dẫn tới một điều vô lý (mâu thuẫn r ∧ ¬r). Từ đó suy ra giả sử ¬q là sai, tức q phải đúng.",
  },
  {
    id: "fc-2-8",
    topicOrder: 2,
    category: "Chứng minh",
    front: "Chứng minh PHẢN ĐẢO khác gì với PHẢN CHỨNG?",
    back: "• Phản đảo: Chứng minh ¬q → ¬p (vì tương đương logic với p → q).\n• Phản chứng: Giả sử đồng thời p ĐÚNG và q SAI để tìm ra bất kỳ mâu thuẫn nào (không nhất thiết phải là ¬p).",
  },
  {
    id: "fc-2-9",
    topicOrder: 2,
    category: "Quy nạp",
    front: "Hai bước bắt buộc trong chứng minh QUY NẠP TOÁN HỌC?",
    back: "1. Bước cơ sở: Kiểm tra mệnh đề P(n0) đúng với giá trị nhỏ nhất n0.\n2. Bước quy nạp: Giả sử P(k) đúng với k ≥ n0 (giả thiết quy nạp), chứng minh P(k+1) cũng đúng.",
  },
  {
    id: "fc-2-10",
    topicOrder: 2,
    category: "Mẹo giải đề",
    front: "Mẹo giải dạng đề: '¬p ∨ r' và '¬q ∨ r' có suy ra '(p ∧ q) → r' hoặc '(p ∨ q) → r' không?",
    back: "Gom nhân tử chung ∨ r:\n(¬p ∨ r) ∧ (¬q ∨ r) ≡ (¬p ∧ ¬q) ∨ r ≡ ¬(p ∨ q) ∨ r ≡ (p ∨ q) → r.\nVà vì nếu cả p và q cùng đúng (p ∧ q) thì (p ∨ q) càng đúng, nên (p ∧ q) → r cũng suy ra được!",
  },
];
