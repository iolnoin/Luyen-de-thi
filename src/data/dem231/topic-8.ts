import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic8Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Thuật toán Dijkstra giải quyết bài toán nào trên đồ thị có trọng số?",
    payload: {
      options: [
        { id: "a", text: "Tìm đường đi ngắn nhất từ MỘT đỉnh nguồn đến một đỉnh đích hoặc đến tất cả các đỉnh còn lại (với trọng số KHÔNG ÂM)." },
        { id: "b", text: "Tìm đường đi ngắn nhất giữa MỌI cặp đỉnh kể cả khi có cạnh âm." },
        { id: "c", text: "Tìm cây khung nhỏ nhất của đồ thị vô hướng." },
        { id: "d", text: "Tìm chu trình Euler trong đồ thị có trọng số." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Dijkstra là thuật toán tìm đường đi ngắn nhất từ 1 nguồn (Single-Source Shortest Path) yêu cầu mọi trọng số cạnh w(u, v) ≥ 0.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Vì sao thuật toán Dijkstra KHÔNG áp dụng đúng cho đồ thị có cạnh trọng số ÂM?",
    payload: {
      options: [
        {
          id: "a",
          text: "Vì Dijkstra cố định (chốt) nhãn đỉnh có d[u] nhỏ nhất ngay khi chọn với giả định đường đi qua các bước sau chỉ làm tăng hoặc giữ nguyên tổng độ dài; cạnh âm phá vỡ tính chất tham lam này.",
        },
        { id: "b", text: "Vì ma trận trọng số không thể lưu được số âm." },
        { id: "c", text: "Vì độ phức tạp sẽ tăng lên O(2ⁿ)." },
        { id: "d", text: "Vì hàng đợi chỉ chứa được số nguyên dương." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Ví dụ phản chứng kinh điển: 1→2 trọng số 2, 1→3 trọng số 5, 3→2 trọng số -4. Dijkstra chọn đỉnh 2 trước với d[2] = 2 và chốt vĩnh viễn, bỏ lỡ đường 1→3→2 có tổng = 5 + (-4) = 1 < 2!",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong Đề thi vấn đáp số 03 (6 đỉnh, cạnh (1,3)=1, (3,2)=1, (2,6)=2, (6,5)=1, (1,2)=7, (3,4)=5, (2,4)=6, (4,6)=1, (4,5)=4), đường đi ngắn nhất từ đỉnh 1 đến đỉnh 5 theo Dijkstra là:",
    payload: {
      options: [
        { id: "a", text: "1 → 3 → 2 → 6 → 5 với tổng độ dài bằng 5" },
        { id: "b", text: "1 → 3 → 4 → 5 với tổng độ dài bằng 10" },
        { id: "c", text: "1 → 3 → 4 → 6 → 5 với tổng độ dài bằng 8" },
        { id: "d", text: "1 → 2 → 6 → 5 với tổng độ dài bằng 10" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Lần lượt cố định: 1 (0) → 3 (1, từ 1) → 2 (2, từ 3 vì 1+1=2 < 7) → 6 (4, từ 2 vì 2+2=4) → 5 (5, từ 6 vì 4+1=5). Đường đi: 1 → 3 → 2 → 6 → 5 có độ dài 1 + 1 + 2 + 1 = 5.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Trong bước cập nhật nhãn (Relaxation) của Dijkstra từ đỉnh vừa cố định u sang đỉnh kề v chưa cố định, công thức nào đúng?",
    payload: {
      options: [
        { id: "a", text: "Nếu d[u] + W[u][v] < d[v] thì gán d[v] = d[u] + W[u][v] và Truoc[v] = u" },
        { id: "b", text: "Nếu W[u][v] < d[v] thì gán d[v] = W[u][v]" },
        { id: "c", text: "Nếu d[u] + W[u][v] > d[v] thì gán d[v] = d[u] + W[u][v]" },
        { id: "d", text: "Luôn gán d[v] = d[u] + 1" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Lưu ý phân biệt giữa Dijkstra và Prim: Dijkstra cộng dồn đường đi từ nguồn `d[u] + W[u][v]`, còn Prim chỉ so sánh trọng số cạnh nối trực tiếp `W[u][v]`!",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Thuật toán Floyd (Floyd-Warshall) dùng để giải quyết bài toán nào?",
    payload: {
      options: [
        { id: "a", text: "Tìm đường đi ngắn nhất giữa MỌI CẶP ĐỈNH (All-Pairs Shortest Paths) trên đồ thị n đỉnh." },
        { id: "b", text: "Tìm cây khung nhỏ nhất trên đồ thị thưa." },
        { id: "c", text: "Tìm đường đi dài nhất qua mọi đỉnh." },
        { id: "d", text: "Chỉ tìm đường đi từ đỉnh 1 đến đỉnh n." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Floyd tính đồng thời ma trận khoảng cách ngắn nhất A[n×n] và ma trận vết P[n×n] cho mọi cặp đỉnh (i, j) chỉ bằng 3 vòng lặp for lồng nhau.",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Độ phức tạp thời gian và không gian của thuật toán Floyd trên đồ thị n đỉnh là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "Thời gian O(n³), Không gian O(n²)" },
        { id: "b", text: "Thời gian O(n²), Không gian O(n)" },
        { id: "c", text: "Thời gian O(n log n), Không gian O(n²)" },
        { id: "d", text: "Thời gian O(2ⁿ), Không gian O(n³)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Floyd sử dụng 3 vòng lặp for k (đỉnh trung gian), i, j từ 1 đến n ⇒ O(n³) thời gian và lưu 2 ma trận A[n×n], P[n×n] ⇒ O(n²) không gian.",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Công thức truy hồi quy hoạch động ở bước thứ k (xét k làm đỉnh trung gian) trong thuật toán Floyd là:",
    payload: {
      options: [
        { id: "a", text: "A[i][j] = min(A[i][j], A[i][k] + A[k][j])" },
        { id: "b", text: "A[i][j] = min(A[i][j], A[i][k] * A[k][j])" },
        { id: "c", text: "A[i][j] = max(A[i][j], A[i][k] + A[k][j])" },
        { id: "d", text: "A[i][j] = A[i][k] + A[k][j]" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Ý nghĩa: Đường đi ngắn nhất từ i đến j chỉ dùng các đỉnh trung gian thuộc {1..k} hoặc không đi qua k (giữ A[i][j]), hoặc đi từ i → k rồi từ k → j (A[i][k] + A[k][j]).",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Thuật toán Floyd xử lý đồ thị có cạnh trọng số ÂM và CHU TRÌNH ÂM như thế nào?",
    payload: {
      options: [
        {
          id: "a",
          text: "Chạy ĐÚNG với cạnh trọng số âm miễn là KHÔNG có chu trình âm; nếu có chu trình âm thì kết quả sẽ thấy phần tử trên đường chéo chính A[i][i] < 0.",
        },
        { id: "b", text: "Không thể chạy được nếu có bất kỳ cạnh âm nào." },
        { id: "c", text: "Tìm được đường đi ngắn nhất ngay cả khi có chu trình âm." },
        { id: "d", text: "Luôn gán A[i][i] = +∞ khi gặp chu trình âm." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Khi đồ thị có chu trình âm, độ dài đường đi ngắn nhất không xác định (càng đi vòng càng tiến tới -∞). Floyd phát hiện chu trình âm rất gọn qua điều kiện tồn tại i sao cho A[i][i] < 0 sau khi kết thúc.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Trong phiên bản chuẩn của Dijkstra dùng ma trận trọng số kề (không dùng Heap), độ phức tạp thời gian là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "O(V²)" },
        { id: "b", text: "O(V³)" },
        { id: "c", text: "O(V log V)" },
        { id: "d", text: "O(V)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Có V bước lặp; mỗi bước quét qua V đỉnh để chọn min d[u] và quét V cột cập nhật nhãn → O(V²). Nếu cài bằng Binary Heap + Danh sách kề thì đạt O((V + E) log V).",
  },
  {
    order: 10,
    type: "MULTI_CHOICE",
    prompt: "Chọn 2 ứng dụng thực tế tiêu biểu của bài toán tìm đường đi ngắn nhất trên đồ thị (slide Chủ đề 8 & Đề 03):",
    payload: {
      options: [
        { id: "a", text: "Dẫn đường GPS & bản đồ (Google Maps: tìm tuyến nhanh nhất/ngắn nhất giữa hai địa điểm)" },
        { id: "b", text: "Định tuyến gói tin trên mạng máy tính / Internet (giao thức OSPF)" },
        { id: "c", text: "Tối ưu hóa chi phí nối dây cáp quang phủ toàn thành phố với tổng độ dài nhỏ nhất (không tạo vòng)" },
        { id: "d", text: "Kiểm tra một biểu thức logic có phải hằng đúng hay không" },
      ],
      selectCount: 2,
    },
    answer: { correctIds: ["a", "b"] },
    explanation: "Nối cáp quang phủ toàn bộ các trạm với tổng chi phí nhỏ nhất là bài toán Cây khung nhỏ nhất (Chủ đề 9), không phải đường đi ngắn nhất.",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá Đúng/Sai của các nhận định sau về Dijkstra và Floyd:",
    payload: {
      statements: [
        { id: "s1", text: "Thuật toán Dijkstra cơ bản dừng ngay khi đỉnh đích t được chọn cố định nhãn; còn Dijkstra mở rộng tiếp tục cho đến khi tìm được đường ngắn nhất tới mọi đỉnh còn lại." },
        { id: "s2", text: "Trong vòng lặp của thuật toán Floyd, vòng lặp biến k (đỉnh trung gian) PHẢI nằm ngoài cùng, trước hai vòng lặp i và j." },
        { id: "s3", text: "Chu trình âm là chu trình có tổng trọng số các cạnh nhỏ hơn 0." },
        { id: "s4", text: "Nếu đồ thị không có cạnh âm thì chạy Floyd luôn nhanh hơn chạy Dijkstra." },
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
      "Nếu chỉ tìm đường từ 1 nguồn s (hoặc giữa 1 cặp s-t), Dijkstra O(V²) nhanh hơn Floyd O(V³). Floyd chỉ hợp khi cần tìm khoảng cách giữa MỌI cặp đỉnh trên đồ thị vừa/nhỏ (thường V ≤ 400).",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép thuật toán với đặc điểm nhận dạng đúng:",
    payload: {
      prompts: [
        { id: "p1", text: "Dijkstra" },
        { id: "p2", text: "Floyd (Floyd-Warshall)" },
        { id: "p3", text: "BFS trên đồ thị" },
      ],
      chips: [
        { id: "c1", text: "1 nguồn → đích/mọi đỉnh, trọng số không âm, O(V²)" },
        { id: "c2", text: "Mọi cặp đỉnh, dùng quy hoạch động 3 vòng for O(V³), phát hiện chu trình âm" },
        { id: "c3", text: "Tìm đường ít cạnh nhất trên đồ thị KHÔNG trọng số, O(V + E)" },
      ],
    },
    answer: {
      matchMap: {
        p1: "c1",
        p2: "c2",
        p3: "c3",
      },
    },
    explanation: "Nắm rõ 3 thuật toán này giúp trả lời trôi chảy mọi câu hỏi phụ của thầy cô về đường đi ngắn nhất!",
  },
];

export const topic8Summary: TopicSummary = {
  topicOrder: 8,
  shortTitle: "Chủ đề 8",
  title: "Bài toán tìm đường đi ngắn nhất (Dijkstra & Floyd)",
  overview:
    "Phát biểu bài toán và liên hệ thực tế (GPS, định tuyến mạng OSPF, logistics); thành thạo từng bước thuật toán Dijkstra (trọng số không âm) và thuật toán Floyd (mọi cặp đỉnh, phát hiện chu trình âm).",
  sections: [
    {
      heading: "1. Thuật toán Dijkstra",
      blocks: [
        {
          type: "list",
          title: "Quy trình 4 bước chạy tay",
          items: [
            "Khởi tạo: d[s] = 0, mọi v ≠ s lấy d[v] = W[s][v] (hoặc +∞ nếu không kề), Truoc[v] = s. Đánh dấu s cố định.",
            "Chọn đỉnh: Trong các đỉnh CHƯA cố định, chọn đỉnh u có giá trị d[u] nhỏ nhất.",
            "Cố định u: Nếu u là đích t (ở Dijkstra cơ bản) hoặc hết đỉnh nối được → DỪNG.",
            "Cập nhật nhãn (Relaxation): Với mỗi v chưa cố định kề u, nếu d[u] + W[u][v] < d[v] thì cập nhật d[v] = d[u] + W[u][v] và Truoc[v] = u.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Câu hỏi tủ vấn đáp: Tại sao Dijkstra sai với cạnh âm?",
          text: "Vì Dijkstra dùng chiến lược Tham lam: giả định rằng một khi đã chọn d[u] nhỏ nhất hiện tại thì không thể có đường đi vòng nào qua các đỉnh chưa chốt mà ngắn hơn nữa (do cộng thêm cạnh ≥ 0 sẽ làm tổng không giảm). Nếu có cạnh trọng số ÂM, đi vòng qua đỉnh xa rồi đi cạnh âm có thể làm tổng NHỎ HƠN d[u] đã chốt!",
        },
      ],
    },
    {
      heading: "2. Thuật toán Floyd (Mọi cặp đỉnh)",
      blocks: [
        {
          type: "code",
          title: "Mã giả thuật toán Floyd - O(n³)",
          language: "c",
          code: `// Khởi tạo A[i][j] = W[i][j], P[i][j] = j (hoặc 0)
for (int k = 1; k <= n; k++)
  for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j++)
      if (A[i][k] + A[k][j] < A[i][j]) {
          A[i][j] = A[i][k] + A[k][j];
          P[i][j] = P[i][k]; // lưu vết trung gian
      }`,
        },
        {
          type: "text",
          text: "Floyd xử lý được cạnh âm nếu không có chu trình âm. Nếu sau khi chạy có A[i][i] < 0 thì đồ thị tồn tại chu trình âm (không có đường đi ngắn nhất hữu hạn).",
        },
      ],
    },
  ],
  oralTips: [
    "Khi lập bảng chạy tay Dijkstra (Đề 03): luôn trình bày đủ 2 thông tin trong mỗi ô là (d[v], Truoc[v]) — ví dụ (2, 3) nghĩa là khoảng cách 2 và đi từ đỉnh 3 — và gạch chân/tô đậm đỉnh vừa được cố định ở mỗi bước!",
    "Nhớ chuẩn bị sẵn ví dụ phản chứng 3 đỉnh (1→2=2, 1→3=5, 3→2=-4) để trả lời gọn gàng nếu thầy cô hỏi về cạnh âm ở Câu 4!",
  ],
};

export const topic8Flashcards: FlashcardItem[] = [
  {
    id: "fc-8-1",
    topicOrder: 8,
    category: "Khái niệm",
    front: "Phát biểu bài toán tìm đường đi ngắn nhất và nêu 3 ứng dụng thực tế?",
    back: "Cho đồ thị có trọng số G = (V, E, w), tìm đường đi từ s tới t có tổng trọng số các cạnh nhỏ nhất.\nỨng dụng: (1) Dẫn đường GPS/Google Maps; (2) Định tuyến gói tin mạng OSPF; (3) Tối ưu chi phí vận tải/logistics.",
  },
  {
    id: "fc-8-2",
    topicOrder: 8,
    category: "Dijkstra",
    front: "Ý nghĩa của hai mảng `d[v]` và `Truoc[v]` trong thuật toán Dijkstra?",
    back: "• d[v]: Độ dài đường đi ngắn nhất tạm thời (hoặc đã cố định) từ đỉnh nguồn s đến v.\n• Truoc[v]: Đỉnh liền trước v trên đường đi ngắn nhất đó, dùng để truy vết ngược đường đi từ đích về nguồn.",
  },
  {
    id: "fc-8-3",
    topicOrder: 8,
    category: "Dijkstra",
    front: "Công thức cập nhật nhãn (Relaxation) trong Dijkstra?",
    back: "Khi chọn được đỉnh u cố định mới, xét các đỉnh kề v chưa cố định:\nNếu d[u] + W[u][v] < d[v] thì:\n  d[v] = d[u] + W[u][v]\n  Truoc[v] = u.",
  },
  {
    id: "fc-8-4",
    topicOrder: 8,
    category: "Dijkstra",
    front: "Dijkstra có áp dụng được cho đồ thị có cạnh trọng số âm không? Vì sao?",
    back: "KHÔNG. Vì Dijkstra chốt vĩnh viễn đỉnh u nhỏ nhất ở mỗi bước với giả định đường đi qua các đỉnh chưa chốt chỉ có thể dài thêm (trọng số ≥ 0). Cạnh âm cho phép đi vòng xa rồi giảm độ dài lại, làm nhãn đã chốt bị sai.",
    example: "1→2 (2), 1→3 (5), 3→2 (-4). Dijkstra chốt d[2]=2, bỏ qua 1→3→2 = 1.",
  },
  {
    id: "fc-8-5",
    topicOrder: 8,
    category: "Dijkstra mở rộng",
    front: "Dijkstra cơ bản khác gì với Dijkstra mở rộng?",
    back: "• Cơ bản: Tìm đường đi ngắn nhất từ nguồn s đến MỘT đích t (dừng ngay khi t được cố định).\n• Mở rộng: Tiếp tục lặp cho đến khi cố định toàn bộ các đỉnh liên thông với s để tìm đường ngắn nhất tới TẤT CẢ các đỉnh còn lại.",
  },
  {
    id: "fc-8-6",
    topicOrder: 8,
    category: "Floyd",
    front: "Thuật toán Floyd giải bài toán gì và dùng tư tưởng thiết kế nào?",
    back: "Giải bài toán tìm đường đi ngắn nhất giữa MỌI CẶP ĐỈNH (All-Pairs).\nSử dụng phương pháp Quy hoạch động (Dynamic Programming): xét lần lượt k = 1..n làm đỉnh trung gian cho phép đi qua.",
  },
  {
    id: "fc-8-7",
    topicOrder: 8,
    category: "Floyd",
    front: "Thứ tự 3 vòng lặp trong Floyd là gì và có được đổi k vào trong không?",
    back: "Bắt buộc: `for k` ở NGOÀI CÙNG, rồi đến `for i`, `for j`.\nKhông được đổi k vào trong vì giá trị ở bước k phụ thuộc vào ma trận đã cập nhật hoàn chỉnh qua tập đỉnh trung gian {1..k-1}.",
  },
  {
    id: "fc-8-8",
    topicOrder: 8,
    category: "Floyd",
    front: "Thuật toán Floyd có chạy được trên đồ thị có chu trình âm không? Làm sao nhận biết?",
    back: "KHÔNG tìm được đường đi ngắn nhất đúng vì chu trình âm làm tổng giảm vô hạn (-∞).\nCách nhận biết: Sau khi kết thúc thuật toán, kiểm tra đường chéo chính: nếu tồn tại đỉnh i mà A[i][i] < 0 ⇒ đồ thị có chu trình âm.",
  },
  {
    id: "fc-8-9",
    topicOrder: 8,
    category: "Độ phức tạp",
    front: "So sánh độ phức tạp của Dijkstra (ma trận kề) và Floyd trên đồ thị n đỉnh?",
    back: "• Dijkstra: O(n²) cho 1 nguồn (nếu chạy từ mọi đỉnh thì n · O(n²) = O(n³)).\n• Floyd: O(n³) cho mọi cặp đỉnh (code ngắn gọn, hằng số nhỏ).",
  },
  {
    id: "fc-8-10",
    topicOrder: 8,
    category: "Vấn đáp",
    front: "Khi vẽ ma trận trọng số của ĐỒ THỊ VÔ HƯỚNG có trọng số (Đề 03), cần lưu ý gì?",
    back: "• Đường chéo chính W[i][i] = 0.\n• Nếu không có cạnh nối (i, j) ghi ∞.\n• Ma trận ĐỐI XỨNG qua đường chéo chính: W[i][j] = W[j][i].",
  },
];
