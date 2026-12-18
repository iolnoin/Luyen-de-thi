import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic3Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Thuật toán là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Một dãy hữu hạn các bước, mỗi bước mô tả chính xác các phép toán hoặc hành động cần thực hiện để giải quyết một vấn đề.",
        },
        {
          id: "b",
          text: "Một đoạn mã nguồn viết bằng ngôn ngữ C để biên dịch thành file thực thi.",
        },
        {
          id: "c",
          text: "Một dãy vô hạn các câu lệnh lặp đi lặp lại không cần điều kiện dừng.",
        },
        {
          id: "d",
          text: "Một sơ đồ cơ sở dữ liệu quan hệ giữa các thực thể.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Định nghĩa chuẩn trong slide Chủ đề 3: Thuật toán là dãy hữu hạn các bước rõ ràng, xác định để giải quyết bài toán (có input, cho ra output và phải dừng sau hữu hạn bước).",
  },
  {
    order: 2,
    type: "MULTI_CHOICE",
    prompt: "Chọn 3 đặc trưng cơ bản của một thuật toán:",
    payload: {
      options: [
        { id: "a", text: "Tính dừng (hữu hạn bước)" },
        { id: "b", text: "Tính xác định (rõ ràng, không mơ hồ ở mỗi bước)" },
        { id: "c", text: "Tính đúng đắn (với mọi input hợp lệ phải ra output đúng)" },
        { id: "d", text: "Bắt buộc phải viết bằng ngôn ngữ lập trình C/C++" },
      ],
      selectCount: 3,
    },
    answer: { correctIds: ["a", "b", "c"] },
    explanation:
      "Thuật toán độc lập với ngôn ngữ lập trình (có thể biểu diễn bằng ngôn ngữ tự nhiên, sơ đồ khối hoặc mã giả). Các đặc trưng gồm: Đầu vào (Input), Đầu ra (Output), Tính xác định, Tính dừng (hữu hạn), Tính hiệu quả/đúng đắn.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Theo quy tắc bỏ hằng số và đánh giá Big-O, hàm thời gian T(n) = 5n³ + 20n² + 100n + 50 có độ phức tạp là:",
    payload: {
      options: [
        { id: "a", text: "O(n³)" },
        { id: "b", text: "O(5n³)" },
        { id: "c", text: "O(n⁶)" },
        { id: "d", text: "O(n²)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Áp dụng quy tắc cộng O(f(n) + g(n)) = O(max(f(n), g(n))) và quy tắc bỏ hằng số O(C·f(n)) = O(f(n)), bậc cao nhất là n³ nên T(n) = O(n³).",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt:
      "Xét đoạn mã sắp xếp nổi bọt (Bubble Sort) trong Đề thi số 03: hai vòng lặp lồng nhau 'for(i=0; i<n-1; i++)' và 'for(j=0; j<n-1-i; j++)'. Độ phức tạp thời gian của thuật toán là:",
    payload: {
      options: [
        { id: "a", text: "O(n²)" },
        { id: "b", text: "O(n log n)" },
        { id: "c", text: "O(n)" },
        { id: "d", text: "O(2ⁿ)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Tổng số lần thực hiện phép so sánh là (n-1) + (n-2) + ... + 1 = n(n-1)/2 = (n² - n)/2, thuộc lớp O(n²). Ngoài ra cấp phát mảng int *a kích thước n nên độ phức tạp không gian là O(n).",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Một chương trình gồm hai khối lệnh thực hiện NỐI TIẾP nhau, khối 1 có T1(n) = O(n²) và khối 2 có T2(n) = O(n log n). Độ phức tạp chung của chương trình là:",
    payload: {
      options: [
        { id: "a", text: "O(n²)" },
        { id: "b", text: "O(n³ log n)" },
        { id: "c", text: "O(n log n)" },
        { id: "d", text: "O(n² log n)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Theo quy tắc cộng (khối lệnh tuần tự): T(n) = O(max(f(n), g(n))). Vì n² tăng nhanh hơn n log n khi n lớn nên T(n) = O(n²). Quy tắc nhân chỉ dùng cho vòng lặp lồng nhau.",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Trong cấu trúc của một chương trình con đệ quy, hai thành phần BẮT BUỘC phải có là gì?",
    payload: {
      options: [
        { id: "a", text: "Phần cơ sở (điều kiện dừng) và Phần đệ quy (bước gọi lại chính nó tiến về phần cơ sở)" },
        { id: "b", text: "Vòng lặp for và biến đếm toàn cục" },
        { id: "c", text: "Hàng đợi Queue và ngăn xếp tự tạo" },
        { id: "d", text: "Tham số con trỏ và cấp phát động malloc" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu thiếu phần cơ sở (base case) hoặc lời gọi đệ quy không tiến gần đến phần cơ sở, chương trình sẽ gọi vô hạn dẫn đến tràn ngăn xếp (Stack Overflow).",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Cho hàm đệ quy trong Đề thi số 04: `int sumToN(int n){ if(n == 0) return 0; return n + sumToN(n-1); }`. Giá trị trả về của `sumToN(4)` là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "10" },
        { id: "b", text: "24" },
        { id: "c", text: "6" },
        { id: "d", text: "4" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "sumToN(4) = 4 + sumToN(3) = 4 + 3 + sumToN(2) = 4 + 3 + 2 + sumToN(1) = 4 + 3 + 2 + 1 + sumToN(0) = 4 + 3 + 2 + 1 + 0 = 10.",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Bài toán Tháp Hà Nội với n đĩa yêu cầu số lần chuyển đĩa tối thiểu là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "2ⁿ - 1" },
        { id: "b", text: "n² - 1" },
        { id: "c", text: "n!" },
        { id: "d", text: "2ⁿ" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Hệ thức truy hồi: H(1) = 1, H(n) = 2·H(n-1) + 1. Giải ra H(n) = 2ⁿ - 1 bước (độ phức tạp hàm mũ O(2ⁿ)).",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Với dãy Fibonacci định nghĩa bởi F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2), giá trị F(6) bằng bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "8" },
        { id: "b", text: "5" },
        { id: "c", text: "13" },
        { id: "d", text: "6" },
      ],
    },
    answer: { correctId: "a" },
    explanation: "F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8.",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Nếu viết hàm tính Fibonacci trực tiếp bằng đệ quy F(n) = F(n-1) + F(n-2) mà không lưu kết quả trung gian (memoization), nhược điểm lớn nhất là gì?",
    payload: {
      options: [
        { id: "a", text: "Tính lặp lại rất nhiều lần cùng một giá trị con, dẫn tới độ phức tạp hàm mũ O(φⁿ) ≈ O(2ⁿ)." },
        { id: "b", text: "Cho kết quả sai với n chẵn." },
        { id: "c", text: "Chỉ chạy được khi n là số nguyên tố." },
        { id: "d", text: "Có độ phức tạp O(log n) nên khó cài đặt." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Cây gọi đệ quy của Fibonacci tính lại F(n-2), F(n-3)... theo cấp số nhân. Dùng quy hoạch động hoặc vòng lặp sẽ giảm xuống O(n).",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các nhận định về thuật toán và độ phức tạp:",
    payload: {
      statements: [
        { id: "s1", text: "Thứ tự tăng dần các lớp độ phức tạp: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)." },
        { id: "s2", text: "Nếu hàm sumToN(int n) nhận n = -1 với điều kiện dừng chỉ là if(n == 0) thì sẽ chạy vô hạn dẫn đến tràn Stack." },
        { id: "s3", text: "Đoạn vòng lặp 'for(i = 1; i <= n; i *= 2)' có độ phức tạp là O(n)." },
        { id: "s4", text: "Đệ quy luôn chạy nhanh hơn và tốn ít bộ nhớ hơn vòng lặp trong mọi bài toán." },
      ],
    },
    answer: {
      map: {
        s1: true,
        s2: true,
        s3: false,
        s4: false,
      },
    },
    explanation:
      "Vòng lặp nhân đôi biến chạy i *= 2 chỉ lặp ⌊log2(n)⌋ + 1 lần nên có độ phức tạp O(log n). Đệ quy tốn thêm bộ nhớ Call Stack cho mỗi lần gọi hàm nên thường tốn RAM hơn vòng lặp.",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép phương pháp thiết kế thuật toán với đặc trưng chính của nó:",
    payload: {
      prompts: [
        { id: "p1", text: "Chia để trị (Divide & Conquer)" },
        { id: "p2", text: "Tham lam (Greedy)" },
        { id: "p3", text: "Quy hoạch động (Dynamic Programming)" },
        { id: "p4", text: "Quay lui (Backtracking)" },
      ],
      chips: [
        { id: "c1", text: "Chia bài toán lớn thành các bài toán con cùng dạng, giải độc lập rồi gộp kết quả" },
        { id: "c2", text: "Tại mỗi bước luôn chọn phương án có lợi nhất trước mắt, không quay lại sửa" },
        { id: "c3", text: "Lưu lại kết quả bài toán con gối nhau để tránh tính lặp" },
        { id: "c4", text: "Thử lần lượt từng khả năng, nếu không hợp lệ thì lùi lại bước trước thử nhánh khác" },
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
    explanation: "Đây là 4 phương pháp thiết kế thuật toán kinh điển được giới thiệu ở Chủ đề 3.",
  },
];

export const topic3Summary: TopicSummary = {
  topicOrder: 3,
  shortTitle: "Chủ đề 3",
  title: "Thuật toán, Độ phức tạp & Đệ quy",
  overview:
    "Hiểu bản chất thuật toán, 3 cách biểu diễn (ngôn ngữ tự nhiên, sơ đồ khối, mã giả), 5 phương pháp thiết kế, quy tắc tính độ phức tạp Big-O và cơ chế ngăn xếp gọi hàm trong đệ quy.",
  sections: [
    {
      heading: "1. Thuật toán & 5 đặc trưng cơ bản",
      blocks: [
        {
          type: "list",
          items: [
            "Đầu vào (Input): 0 hoặc nhiều giá trị được xác định trước.",
            "Đầu ra (Output): Ít nhất 1 kết quả liên hệ với đầu vào.",
            "Tính xác định (Definiteness): Mỗi bước phải rõ ràng, không hiểu nước đôi.",
            "Tính dừng (Finiteness): Phải kết thúc sau một số hữu hạn bước.",
            "Tính hiệu quả & đúng đắn: Cho kết quả đúng với mọi bộ input hợp lệ.",
          ],
        },
      ],
    },
    {
      heading: "2. Quy tắc đánh giá độ phức tạp Big-O",
      blocks: [
        {
          type: "formula",
          label: "3 quy tắc cốt lõi khi đếm số phép toán",
          lines: [
            "1. Bỏ hằng số:    T(n) = O(C · f(n))  ⇒  O(f(n))",
            "2. Quy tắc cộng:   T₁(n) = O(f(n)), T₂(n) = O(g(n)) nối tiếp  ⇒  O(max(f(n), g(n)))",
            "3. Quy tắc nhân:   Khối O(g(n)) nằm TRONG vòng lặp O(f(n))  ⇒  O(f(n) · g(n))",
          ],
        },
        {
          type: "table",
          title: "Thứ tự tăng độ phức tạp (nhanh → chậm)",
          table: {
            headers: ["Ký hiệu", "Tên gọi", "Ví dụ điển hình"],
            rows: [
              ["O(1)", "Hằng số", "Gán biến, truy cập phần tử mảng a[i]"],
              ["O(log n)", "Logarit", "Tìm kiếm nhị phân, vòng lặp i *= 2"],
              ["O(n)", "Tuyến tính", "Duyệt mảng 1 vòng lặp, sumToN(n)"],
              ["O(n log n)", "Tuyến tính - Logarit", "Merge Sort, Quick Sort (trung bình), Kruskal"],
              ["O(n²)", "Bình phương", "Bubble Sort (2 vòng lồng nhau), Floyd? (Floyd là n³)"],
              ["O(n³)", "Lập phương", "Nhân hai ma trận chuẩn, thuật toán Floyd"],
              ["O(2ⁿ), O(n!)", "Hàm mũ, Giai thừa", "Tháp Hà Nội, sinh tập con / hoán vị"],
            ],
          },
        },
      ],
    },
    {
      heading: "3. Thuật toán đệ quy & Call Stack",
      blocks: [
        {
          type: "text",
          text: "Mỗi chương trình con đệ quy gồm 2 phần: (1) Phần cơ sở (Base case) để dừng đệ quy; (2) Phần đệ quy gọi lại chính nó với tham số nhỏ hơn tiến dần về phần cơ sở.",
        },
        {
          type: "code",
          title: "Ví dụ Đề 04: Theo dõi Call Stack sumToN(4)",
          language: "c",
          code: `int sumToN(int n) {
    if (n == 0) return 0;      // Phần cơ sở
    return n + sumToN(n - 1);  // Phần đệ quy
}
// Gọi: sumToN(4) -> 4 + sumToN(3) -> ... -> 4 + 3 + 2 + 1 + 0 = 10`,
        },
      ],
    },
  ],
  oralTips: [
    "Khi thầy cô hỏi về độ phức tạp thời gian vs không gian (Đề 03): nhớ đánh giá cả hai! Trong Đề 03, hàm cấp phát `malloc(n * sizeof(int))` nên không gian là O(n), còn 2 vòng for lồng nhau nên thời gian là O(n²).",
    "Với hàm đệ quy `if (n == 0)` ở Đề 04: thầy cô hay hỏi 'Nếu truyền n âm thì sao?' — trả lời ngay là bị đệ quy vô hạn gây Stack Overflow; sửa bằng `if (n <= 0)`.",
  ],
};

export const topic3Flashcards: FlashcardItem[] = [
  {
    id: "fc-3-1",
    topicOrder: 3,
    category: "Khái niệm",
    front: "Kể tên 5 đặc trưng cơ bản của thuật toán?",
    back: "1. Đầu vào (Input)\n2. Đầu ra (Output)\n3. Tính xác định (rõ ràng)\n4. Tính dừng (hữu hạn bước)\n5. Tính đúng đắn / hiệu quả.",
  },
  {
    id: "fc-3-2",
    topicOrder: 3,
    category: "Biểu diễn",
    front: "Có mấy cách biểu diễn thuật toán phổ biến?",
    back: "3 cách chính:\n1. Ngôn ngữ tự nhiên (liệt kê từng bước).\n2. Sơ đồ khối (Flowchart - hình oval, chữ nhật, thoi).\n3. Mã giả (Pseudocode - gần ngôn ngữ lập trình).",
  },
  {
    id: "fc-3-3",
    topicOrder: 3,
    category: "Độ phức tạp",
    front: "Các yếu tố ảnh hưởng tới thời gian chạy thực tế vs đánh giá lý thuyết?",
    back: "Thực tế phụ thuộc: kích thước dữ liệu n, phần cứng, ngôn ngữ/trình biên dịch.\nĐể đánh giá độc lập phần cứng, ta dùng tiệm cận Big-O theo kích thước dữ liệu n.",
  },
  {
    id: "fc-3-4",
    topicOrder: 3,
    category: "Quy tắc Big-O",
    front: "Phát biểu 3 quy tắc tính Big-O: Bỏ hằng số, Cộng, Nhân?",
    back: "• Bỏ hằng số: O(C·f(n)) = O(f(n)).\n• Cộng (tuần tự): O(f(n)) + O(g(n)) = O(max(f(n), g(n))).\n• Nhân (lồng nhau): O(f(n)) lồng O(g(n)) = O(f(n)·g(n)).",
  },
  {
    id: "fc-3-5",
    topicOrder: 3,
    category: "Đánh giá code",
    front: "Vì sao tổng 1 + 2 + ... + (n - 1) có độ phức tạp O(n²)?",
    back: "Vì 1 + 2 + ... + (n - 1) = n(n - 1)/2 = (1/2)n² - (1/2)n.\nBỏ hạng tử bậc thấp (-1/2 n) và hằng số (1/2) ⇒ O(n²).",
    example: "Gặp trực tiếp trong đoạn code Bubble Sort của Đề 03.",
  },
  {
    id: "fc-3-6",
    topicOrder: 3,
    category: "Độ phức tạp",
    front: "Phân biệt Độ phức tạp thời gian và Độ phức tạp không gian?",
    back: "• Thời gian (Time Complexity): Số lượng phép toán cơ bản thực hiện theo n.\n• Không gian (Space Complexity): Lượng bộ nhớ phụ thêm (mảng phụ, biến, Call Stack) cần cấp phát theo n.",
  },
  {
    id: "fc-3-7",
    topicOrder: 3,
    category: "Đệ quy",
    front: "Định nghĩa đệ quy và chương trình con đệ quy?",
    back: "• Định nghĩa đệ quy: Dùng ngay khái niệm X để định nghĩa X (vd: n! = n·(n-1)!).\n• Chương trình con đệ quy: Hàm có lời gọi tới chính nó bên trong thân hàm.",
  },
  {
    id: "fc-3-8",
    topicOrder: 3,
    category: "Đệ quy",
    front: "Hai bộ phận bắt buộc của một hàm đệ quy là gì?",
    back: "1. Phần cơ sở (Base case): Điều kiện dừng trả về giá trị trực tiếp.\n2. Phần đệ quy: Gọi lại chính hàm với bài toán nhỏ hơn tiến về phần cơ sở.",
  },
  {
    id: "fc-3-9",
    topicOrder: 3,
    category: "Tháp Hà Nội",
    front: "Công thức số bước chuyển n đĩa trong bài toán Tháp Hà Nội?",
    back: "H(n) = 2·H(n - 1) + 1 với H(1) = 1.\nCông thức tổng quát: H(n) = 2ⁿ - 1 bước (O(2ⁿ)).",
    example: "Với n = 3 đĩa cần 2³ - 1 = 7 bước chuyển.",
  },
  {
    id: "fc-3-10",
    topicOrder: 3,
    category: "Vấn đáp",
    front: "Ưu nhược điểm của đệ quy so với vòng lặp?",
    back: "• Ưu điểm: Code ngắn gọn, tự nhiên cho các cấu trúc cây/đồ thị/chia để trị (DFS, Quay lui, Tháp Hà Nội).\n• Nhược điểm: Tốn bộ nhớ Call Stack (O(độ sâu)) và chậm hơn do chi phí gọi hàm; có nguy cơ tràn Stack nếu n quá lớn.",
  },
];
