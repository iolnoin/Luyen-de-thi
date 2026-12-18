import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic4Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Khi nào ta áp dụng Nguyên lý CỘNG thay vì Nguyên lý NHÂN trong bài toán đếm?",
    payload: {
      options: [
        { id: "a", text: "Khi công việc được hoàn thành bằng việc CHỌN 1 trong các phương án độc lập (rời nhau) chứ không phải qua nhiều giai đoạn nối tiếp." },
        { id: "b", text: "Khi công việc bắt buộc phải thực hiện lần lượt cả giai đoạn 1 rồi đến giai đoạn 2." },
        { id: "c", text: "Khi cần đếm số hoán vị của n phần tử phân biệt." },
        { id: "d", text: "Khi hai tập hợp phương án giao nhau khác rỗng nhưng ta không trừ phần giao." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nguyên lý cộng dùng cho các phương án thay thế nhau ('hoặc cách 1, hoặc cách 2'). Nguyên lý nhân dùng cho các bước liên tiếp nhau ('làm bước 1 VÀ bước 2').",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Trong một lớp có 120 sinh viên, 70 học Python, 60 học Java và 30 học cả hai môn (KN2 mã 64809). Số sinh viên KHÔNG học môn nào trong hai môn là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "20 sinh viên" },
        { id: "b", text: "100 sinh viên" },
        { id: "c", text: "30 sinh viên" },
        { id: "d", text: "10 sinh viên" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Theo Bao hàm - Loại trừ: |P ∪ J| = 70 + 60 - 30 = 100 sinh viên học ít nhất 1 môn. Vậy số sinh viên không học môn nào = 120 - 100 = 20.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Cho tập X = {1, 2, ..., 1000}. Có bao nhiêu số trong X KHÔNG chia hết cho bất cứ số nào trong {2, 5, 9} (Đề thi vấn đáp số 01)?",
    payload: {
      options: [
        { id: "a", text: "355" },
        { id: "b", text: "645" },
        { id: "c", text: "400" },
        { id: "d", text: "266" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Đặt A2, A5, A9 là các số chia hết cho 2, 5, 9 (đôi một nguyên tố cùng nhau). |A2|=500, |A5|=200, |A9|=111; |A2∩A5|=⌊1000/10⌋=100, |A2∩A9|=⌊1000/18⌋=55, |A5∩A9|=⌊1000/45⌋=22; |A2∩A5∩A9|=⌊1000/90⌋=11. Số chia hết ít nhất một số = (500+200+111) - (100+55+22) + 11 = 645. Vậy số không chia hết = 1000 - 645 = 355.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Khi áp dụng Nguyên lý Bao hàm - Loại trừ cho các số chia hết cho 3, 4 và 7 trong {1..1000}, bội chung nhỏ nhất của (3, 4) là 12. Nếu muốn tìm số chia hết cho cả 4 và 6 trong {1..1000}, ta phải chia 1000 cho số nào?",
    payload: {
      options: [
        { id: "a", text: "BCNN(4, 6) = 12 (lấy phần nguyên ⌊1000/12⌋ = 83)" },
        { id: "b", text: "Tích 4 × 6 = 24" },
        { id: "c", text: "ƯCLN(4, 6) = 2" },
        { id: "d", text: "Tổng 4 + 6 = 10" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Một số vừa chia hết cho a vừa chia hết cho b khi và chỉ khi nó chia hết cho BCNN(a, b)! Nếu a, b nguyên tố cùng nhau thì BCNN(a, b) = a·b, nhưng nếu không nguyên tố cùng nhau (như 4 và 6) thì phải dùng BCNN(4, 6) = 12.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Một dãy nhị phân 8 bit có bao nhiêu dãy thỏa mãn: 2 bit đầu KHÔNG là 00 VÀ 2 bit cuối KHÔNG là 11 (Đề thi vấn đáp số 06)?",
    payload: {
      options: [
        { id: "a", text: "144 dãy" },
        { id: "b", text: "256 dãy" },
        { id: "c", text: "192 dãy" },
        { id: "d", text: "128 dãy" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Cách 1 (Nguyên lý nhân): 2 bit đầu ≠ 00 có 4 - 1 = 3 cách; 4 bit giữa tự do có 2⁴ = 16 cách; 2 bit cuối ≠ 11 có 4 - 1 = 3 cách → 3 × 16 × 3 = 144. Cách 2 (Bao hàm loại trừ): 2⁸ - 2⁶ - 2⁶ + 2⁴ = 256 - 64 - 64 + 16 = 144.",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Trong một lớp 100 sinh viên: 60 biết C++, 50 biết Python, 40 biết Java; 25 biết C++ & Py, 20 biết C++ & Java, 15 biết Py & Java; 10 biết cả ba (KN2 mã 64810). Hỏi có bao nhiêu sinh viên biết CHÍNH XÁC HAI trong ba ngôn ngữ?",
    payload: {
      options: [
        { id: "a", text: "30 sinh viên" },
        { id: "b", text: "60 sinh viên" },
        { id: "c", text: "50 sinh viên" },
        { id: "d", text: "40 sinh viên" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Biết ĐÚNG 2 ngôn ngữ (tức KHÔNG tính người biết cả 3): (25 - 10) + (20 - 10) + (15 - 10) = 15 + 10 + 5 = 30 sinh viên.",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Điều kiện để áp dụng được PHƯƠNG PHÁP SINH (Generation) giải bài toán liệt kê là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Có thể xác định một thứ tự toàn phần trên tập các cấu hình (biết cấu hình đầu, cấu hình cuối và quy tắc tìm cấu hình kế tiếp).",
        },
        {
          id: "b",
          text: "Bài toán phải có cấu trúc đồ thị có hướng không chu trình.",
        },
        {
          id: "c",
          text: "Các phần tử đầu vào bắt buộc phải là số nguyên tố.",
        },
        {
          id: "d",
          text: "Chỉ dùng được khi giải bằng hàm đệ quy.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Phương pháp sinh hoạt động theo vòng lặp từ cấu hình đầu tiên, mỗi bước sinh cấu hình kế tiếp theo thứ tự từ điển cho đến khi chạm cấu hình cuối cùng.",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Trong phương pháp sinh xâu nhị phân độ dài n, quy tắc tìm xâu kế tiếp của xâu hiện tại là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Tìm bit 0 đầu tiên tính từ phải sang trái (vị trí i), đổi bit i thành 1 và đặt tất cả các bit từ i+1 đến n thành 0.",
        },
        {
          id: "b",
          text: "Đổi bit đầu tiên bên trái từ 0 thành 1 rồi đảo ngược toàn bộ xâu.",
        },
        {
          id: "c",
          text: "Tìm bit 1 đầu tiên tính từ trái sang phải và đổi thành 0.",
        },
        {
          id: "d",
          text: "Hoán đổi hai bit cuối cùng của xâu.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Đây chính là phép cộng 1 nhị phân: quét từ phải sang gặp bit 1 thì biến thành 0, gặp bit 0 đầu tiên thì đổi thành 1 và dừng.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong thuật toán quay lui liệt kê tập con có tổng bằng S (Đề thi số 02), dòng lệnh `current_sum -= A[i];` ngay sau lời gọi đệ quy `Backtrack(i + 1, n);` có tác dụng gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Hoàn tác (khôi phục lại tổng hiện tại như trước khi chọn A[i]) để thử nhánh không chọn A[i] một cách chính xác.",
        },
        {
          id: "b",
          text: "Xóa vĩnh viễn phần tử A[i] khỏi mảng đầu vào.",
        },
        {
          id: "c",
          text: "Kiểm tra điều kiện dừng đệ quy.",
        },
        {
          id: "d",
          text: "Tính tổng các phần tử còn lại chưa xét.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "current_sum là biến toàn cục dùng chung xuyên suốt các lời gọi đệ quy. Sau khi nhánh x[i] = 1 (có chọn A[i]) kết thúc, ta BẮT BUỘC trừ đi A[i] trước khi chuyển sang nhánh x[i] = 0 (không chọn A[i]).",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong chương trình quay lui sinh dãy nhị phân độ dài n có số bit 1 không quá k (Đề thi số 05), câu lệnh `if (count1 > k) return;` đặt ở đầu hàm `backtrack` có ý nghĩa gì?",
    payload: {
      options: [
        { id: "a", text: "Cắt nhánh sớm (pruning): loại bỏ ngay nhánh đang mở rộng khi biết chắc không thể hợp lệ mà không cần đi tới lá." },
        { id: "b", text: "In ra màn hình tất cả các dãy có nhiều hơn k bit 1." },
        { id: "c", text: "Khởi tạo lại biến đếm count1 về 0." },
        { id: "d", text: "Sắp xếp các bit theo thứ tự tăng dần." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Vì số bit 1 chỉ có thể giữ nguyên hoặc tăng thêm khi gán x[i]=0 hoặc x[i]=1, nếu count1 đã > k thì toàn bộ cây con phía dưới chắc chắn vi phạm, cắt nhánh sớm giúp giảm thời gian chạy đáng kể.",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá Đúng/Sai của các khẳng định về bài toán đếm và liệt kê:",
    payload: {
      statements: [
        { id: "s1", text: "Số tập con của một tập có n phần tử (kể cả tập rỗng) là 2ⁿ." },
        { id: "s2", text: "Chỉnh hợp lặp chập k của n phần tử khác với tổ hợp ở chỗ chỉnh hợp có xét thứ tự và được phép lặp lại: nᵏ." },
        { id: "s3", text: "Nguyên lý Bao hàm - Loại trừ cho 3 tập: |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C|." },
        { id: "s4", text: "Trong bài toán liệt kê tập con của {1,2,3,4} không chứa 2 số liên tiếp (KN2 64809), khi chọn số i rồi thì chỉ số kế tiếp được phép chọn ít nhất phải là i + 1 (liên tiếp)." },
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
      "Để không chứa 2 số liên tiếp, nếu đã chọn phần tử x[k-1], phần tử tiếp theo ít nhất phải lớn hơn x[k-1] từ 2 đơn vị trở lên (hoặc trong vector nhị phân: nếu x[i-1] == 1 thì x[i] bắt buộc = 0).",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép công thức đếm với đúng tên khái niệm tổ hợp:",
    payload: {
      prompts: [
        { id: "p1", text: "Hoán vị của n phần tử phân biệt (Pₙ)" },
        { id: "p2", text: "Chỉnh hợp không lặp chập k của n (Aₙᵏ)" },
        { id: "p3", text: "Tổ hợp chập k của n (Cₙᵏ)" },
        { id: "p4", text: "Chỉnh hợp lặp chập k của n" },
      ],
      chips: [
        { id: "c1", text: "n!" },
        { id: "c2", text: "n! / (n - k)!" },
        { id: "c3", text: "n! / [k! · (n - k)!]" },
        { id: "c4", text: "nᵏ" },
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
    explanation: "Ghi nhớ: Chỉnh hợp CÓ thứ tự, Tổ hợp KHÔNG xét thứ tự.",
  },
];

export const topic4Summary: TopicSummary = {
  topicOrder: 4,
  shortTitle: "Chủ đề 4",
  title: "Bài toán đếm & Bài toán liệt kê",
  overview:
    "Nắm chắc các nguyên lý đếm (Cộng, Nhân, Bù trừ / Bao hàm - Loại trừ), các cấu hình tổ hợp cơ bản và hai thuật toán liệt kê cốt lõi là Phương pháp Sinh & Thuật toán Quay lui.",
  sections: [
    {
      heading: "1. Các nguyên lý đếm & Công thức Bao hàm - Loại trừ",
      blocks: [
        {
          type: "list",
          items: [
            "Nguyên lý cộng: Việc thực hiện bởi phương án 1 (m cách) HOẶC phương án 2 (n cách), hai phương án rời nhau ⇒ m + n cách.",
            "Nguyên lý nhân: Việc gồm 2 giai đoạn nối tiếp, bước 1 (m cách) VÀ bước 2 (n cách) ⇒ m · n cách.",
            "Nguyên lý bù trừ (2 tập): |A ∪ B| = |A| + |B| - |A ∩ B|.",
            "Bao hàm - Loại trừ (3 tập): |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C|.",
            "Đếm bội số trong {1..N}: Số lượng số chia hết cho d là ⌊N / d⌋. Chia hết cho cả a và b là ⌊N / BCNN(a, b)⌋.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Phân biệt trong Bài KN2 (64810)",
          text: "• Ít nhất 1 môn: |A ∪ B ∪ C|\n• Không môn nào: N - |A ∪ B ∪ C|\n• Cả 3 môn: |A ∩ B ∩ C|\n• CHÍNH XÁC 2 môn: (|A∩B| - |A∩B∩C|) + (|B∩C| - |A∩B∩C|) + (|A∩C| - |A∩B∩C|)\n• CHỈ 1 môn: |A ∪ B ∪ C| - (số đúng 2 môn) - (số cả 3 môn).",
        },
      ],
    },
    {
      heading: "2. Phương pháp Sinh vs Thuật toán Quay lui",
      blocks: [
        {
          type: "table",
          headers: ["Tiêu chí", "Phương pháp Sinh (Generation)", "Thuật toán Quay lui (Backtracking)"],
          rows: [
            ["Cơ chế", "Dùng vòng lặp từ cấu hình đầu → cấu hình kế tiếp → cấu hình cuối", "Dùng đệ quy xây dựng từng thành phần x[i] (thử → chọn → gọi tiếp → hoàn tác)"],
            ["Điều kiện áp dụng", "Phải xác định được thứ tự toàn phần trên các cấu hình", "Biểu diễn được nghiệm dạng bộ (x₁, x₂, ..., xₙ)"],
            ["Cắt nhánh", "Khó cắt nhánh trước, thường sinh hết rồi lọc", "Rất mạnh trong cắt nhánh (vd: current_sum + A[i] <= S hoặc count1 > k)"],
            ["Bộ nhớ", "O(n) lặp tại chỗ", "O(n) + bộ nhớ Call Stack độ sâu n"],
          ],
        },
        {
          type: "code",
          title: "Khung thuật toán Quay lui chuẩn",
          language: "c",
          code: `void Try(int i) {
    for (int v : TapGiaTriHopLeCho_xi) {
        x[i] = v;
        // Cập nhật trạng thái (vd: current_sum += ...)
        if (i == n - 1) xuat_nghiem();
        else Try(i + 1);
        // Hoàn tác trạng thái (vd: current_sum -= ...) nếu dùng biến dùng chung
    }
}`,
        },
      ],
    },
  ],
  oralTips: [
    "Khi mô tả thuật toán quay lui (Đề 02, Đề 05): luôn nói đủ 3 bước: (1) Xét các giá trị ứng cử viên cho vị trí i; (2) Nếu thỏa điều kiện ràng buộc thì gán x[i] và đệ quy sang i+1 (tới đủ độ dài thì ghi nhận nghiệm); (3) Quay lui/khôi phục trạng thái để thử giá trị khác.",
    "Với bài đếm dãy bit (Đề 06), trình bày cả Nguyên lý nhân (3 × 16 × 3 = 144) lẫn Bao hàm - Loại trừ sẽ gây ấn tượng rất mạnh khi vấn đáp!",
  ],
};

export const topic4Flashcards: FlashcardItem[] = [
  {
    id: "fc-4-1",
    topicOrder: 4,
    category: "Nguyên lý đếm",
    front: "Phát biểu Nguyên lý Cộng và Nguyên lý Nhân?",
    back: "• Cộng: Công việc chia làm k phương án ĐỘC LẬP (rời nhau), phương án i có n_i cách → Tổng = n₁ + n₂ + ... + nₖ.\n• Nhân: Công việc gồm k GIAI ĐOẠN NỐI TIẾP, bước i có n_i cách → Tổng = n₁ × n₂ × ... × nₖ.",
  },
  {
    id: "fc-4-2",
    topicOrder: 4,
    category: "Nguyên lý đếm",
    front: "Công thức Bao hàm - Loại trừ cho 2 tập và 3 tập?",
    back: "• 2 tập: |A ∪ B| = |A| + |B| - |A ∩ B|\n• 3 tập: |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |B∩C| - |A∩C| + |A∩B∩C|.",
  },
  {
    id: "fc-4-3",
    topicOrder: 4,
    category: "Đếm bội số",
    front: "Trong {1, 2, ..., N}, đếm số phần tử chia hết cho d và chia hết cho cả a, b như thế nào?",
    back: "• Chia hết cho d: ⌊N / d⌋ (chia lấy phần nguyên).\n• Chia hết cho CẢ a và b: ⌊N / BCNN(a, b)⌋.\nLưu ý dùng BCNN(a, b), ví dụ BCNN(3, 4) = 12, BCNN(4, 6) = 12.",
  },
  {
    id: "fc-4-4",
    topicOrder: 4,
    category: "Tổ hợp",
    front: "Phân biệt công thức Hoán vị, Chỉnh hợp và Tổ hợp?",
    back: "• Hoán vị n phần tử: Pₙ = n!\n• Chỉnh hợp không lặp (CÓ thứ tự): Aₙᵏ = n! / (n - k)!\n• Tổ hợp (KHÔNG thứ tự): Cₙᵏ = n! / [k!(n - k)!]\n• Chỉnh hợp lặp: nᵏ.",
  },
  {
    id: "fc-4-5",
    topicOrder: 4,
    category: "Biểu đồ Venn",
    front: "Công thức tính số phần tử thuộc ĐÚNG 2 tập và CHỈ 1 tập trong bài toán 3 tập A, B, C?",
    back: "• Đúng 2 tập: (|A∩B| + |B∩C| + |A∩C|) - 3·|A∩B∩C|\n• Chỉ 1 tập: |A∪B∪C| - (Đúng 2 tập) - |A∩B∩C|\n= |A| + |B| + |C| - 2(|A∩B| + |B∩C| + |A∩C|) + 3|A∩B∩C|.",
  },
  {
    id: "fc-4-6",
    topicOrder: 4,
    category: "Phương pháp sinh",
    front: "3 yếu tố cần thiết của Phương pháp Sinh?",
    back: "1. Xác định thứ tự toàn phần trên tập cấu hình.\n2. Chỉ ra cấu hình đầu tiên và cấu hình cuối cùng.\n3. Xây dựng quy tắc biến đổi cấu hình hiện tại thành cấu hình kế tiếp ngay sau nó.",
  },
  {
    id: "fc-4-7",
    topicOrder: 4,
    category: "Phương pháp sinh",
    front: "Thuật toán sinh hoán vị kế tiếp của {1..n} theo thứ tự từ điển?",
    back: "B1: Tìm từ phải sang chỉ số i lớn nhất sao cho a[i] < a[i+1] (nếu không có → cấu hình cuối).\nB2: Tìm từ phải sang phần tử a[k] > a[i] đầu tiên, hoán đổi a[i] ↔ a[k].\nB3: Đảo ngược (lật) đoạn từ i+1 đến n.",
  },
  {
    id: "fc-4-8",
    topicOrder: 4,
    category: "Quay lui",
    front: "Tư tưởng cốt lõi của Thuật toán Quay lui (Backtracking)?",
    back: "Tìm nghiệm từng bước dưới dạng (x₁, x₂, ..., xₙ). Tại bước i, thử lần lượt các giá trị hợp lệ cho x_i rồi đệ quy sang i+1. Nếu nhánh đi vào ngõ cụt hoặc đã duyệt xong, lùi (backtrack) về bước trước, khôi phục trạng thái và thử giá trị tiếp theo.",
  },
  {
    id: "fc-4-9",
    topicOrder: 4,
    category: "Code Đề 02",
    front: "Vai trò 3 mặt của biến `current_sum` trong code Quay lui tìm tập con tổng S?",
    back: "1. Lưu tổng tức thời của các phần tử đã chọn (O(1) kiểm tra, không cần lặp cộng lại).\n2. Cắt nhánh sớm bằng điều kiện `current_sum + A[i] <= S` (khi A[i] > 0).\n3. Sau khi đệ quy nhánh chọn A[i], phải `current_sum -= A[i]` để trả lại tổng sạch cho nhánh không chọn A[i].",
  },
  {
    id: "fc-4-10",
    topicOrder: 4,
    category: "Code Đề 05",
    front: "Chức năng kiểm tra số nguyên tố của dãy nhị phân trong Đề 05 cần làm hai bước gì?",
    back: "1. Quy đổi mảng bit x[0..n-1] sang số nguyên thập phân: `val = val * 2 + x[j]`.\n2. Viết hàm `isPrime(val)`: trả false nếu val < 2; kiểm tra chia hết từ 2 đến √val; chỉ in dãy khi `isPrime(val)` trả về true.",
  },
];
