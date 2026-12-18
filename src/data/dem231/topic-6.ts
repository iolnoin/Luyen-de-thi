import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic6Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Sự khác biệt giữa Đơn đồ thị, Đa đồ thị và Giả đồ thị là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Đơn đồ thị không có cạnh song song và không có khuyên; Đa đồ thị có cạnh song song (không khuyên); Giả đồ thị có thể có cả cạnh song song và khuyên.",
        },
        {
          id: "b",
          text: "Đơn đồ thị là đồ thị chỉ có 1 đỉnh; Đa đồ thị có nhiều đỉnh.",
        },
        {
          id: "c",
          text: "Đơn đồ thị là đồ thị vô hướng; Đa đồ thị là đồ thị có hướng.",
        },
        {
          id: "d",
          text: "Đơn đồ thị không có trọng số; Giả đồ thị bắt buộc có trọng số âm.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Theo định nghĩa slide Chủ đề 6: Khuyên (cạnh nối 1 đỉnh với chính nó) chỉ được phép ở Giả đồ thị; cạnh bội/song song xuất hiện từ Đa đồ thị.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Theo Định lý về bậc trong đồ thị vô hướng G = (V, E) (bắt tay - Handshaking Lemma), tổng bậc của tất cả các đỉnh bằng bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "2|E| (bằng 2 lần số cạnh)" },
        { id: "b", text: "|E| (bằng số cạnh)" },
        { id: "c", text: "|V| · (|V| - 1)" },
        { id: "d", text: "|E| / 2" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Mỗi cạnh e = (u, v) đóng góp 1 vào deg(u) và 1 vào deg(v) (khuyên đóng góp 2 bậc). Do đó ∑ deg(v) = 2|E|. Hệ quả trực tiếp: Số đỉnh bậc lẻ luôn là số CHẴN.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Một đơn đồ thị vô hướng có 5 đỉnh với các bậc lần lượt là 3, 3, 3, 2, 3 (như Bài KN3 mã 64829). Đồ thị này có bao nhiêu cạnh?",
    payload: {
      options: [
        { id: "a", text: "7 cạnh" },
        { id: "b", text: "14 cạnh" },
        { id: "c", text: "6 cạnh" },
        { id: "d", text: "8 cạnh" },
      ],
    },
    answer: { correctId: "a" },
    explanation: "Tổng bậc = 3 + 3 + 3 + 2 + 3 = 14. Số cạnh |E| = 14 / 2 = 7 cạnh.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Trong một đồ thị vô hướng, có thể tồn tại đồ thị với dãy bậc gồm 3 đỉnh bậc lẻ hay không?",
    payload: {
      options: [
        { id: "a", text: "Không thể, vì số đỉnh bậc lẻ trong mọi đồ thị vô hướng luôn là một số chẵn." },
        { id: "b", text: "Có thể, miễn là đồ thị không liên thông." },
        { id: "c", text: "Có thể, nếu đồ thị có khuyên." },
        { id: "d", text: "Có thể, khi số cạnh là số lẻ." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Vì tổng bậc = 2|E| (số chẵn), mà tổng các đỉnh bậc chẵn luôn chẵn, nên tổng bậc của các đỉnh bậc lẻ phải chẵn ⇒ số đỉnh bậc lẻ bắt buộc phải là số CHẴN.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Đồ thị có hướng G được gọi là LIÊN THÔNG MẠNH khi nào?",
    payload: {
      options: [
        { id: "a", text: "Giữa mọi cặp đỉnh (u, v) bất kỳ đều có đường đi có hướng từ u đến v VÀ từ v đến u." },
        { id: "b", text: "Khi bỏ mũi tên đi thành đồ thị vô hướng thì nó liên thông." },
        { id: "c", text: "Mọi đỉnh đều có bán bậc ra bằng 0." },
        { id: "d", text: "Đồ thị không chứa bất kỳ chu trình nào." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu bỏ hướng mà liên thông thì là Liên thông YẾU. Liên thông MẠNH đòi hỏi mọi cặp đỉnh đều đi tới được nhau theo đúng chiều mũi tên.",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Cách biểu diễn đồ thị bằng Ma trận kề (kích thước n × n) tiêu tốn bộ nhớ bao nhiêu ô nhớ?",
    payload: {
      options: [
        { id: "a", text: "O(n²)" },
        { id: "b", text: "O(n + m)" },
        { id: "c", text: "O(m)" },
        { id: "d", text: "O(n)" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Ma trận kề cần n² ô nhớ kể cả khi đồ thị rất thưa (ít cạnh). Danh sách kề chỉ tốn O(|V| + |E|) nên tối ưu bộ nhớ cho đồ thị thưa.",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Nếu đồ thị G có n đỉnh và m cạnh được biểu diễn bằng Danh sách kề (Adjacency List), khi nào nên ưu tiên dùng nó thay cho Ma trận kề?",
    payload: {
      options: [
        { id: "a", text: "Khi đồ thị thưa (m << n²), vì duyệt các đỉnh kề và bộ nhớ chỉ tốn O(n + m)." },
        { id: "b", text: "Khi cần kiểm tra nhanh trong O(1) xem hai đỉnh u, v có cạnh nối trực tiếp hay không." },
        { id: "c", text: "Khi n ≤ 5 và đồ thị đầy đủ." },
        { id: "d", text: "Khi đồ thị không có đỉnh cô lập." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Ma trận kề kiểm tra cạnh (u,v) trong O(1) nhưng tốn O(n²) bộ nhớ và O(n) để duyệt hàng kề. Danh sách kề tốn O(n+m) bộ nhớ, rất tối ưu cho BFS/DFS trên đồ thị lớn và thưa.",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Hai thuật toán duyệt đồ thị BFS (chiều rộng) và DFS (chiều sâu) sử dụng cấu trúc dữ liệu phụ trợ tương ứng nào?",
    payload: {
      options: [
        { id: "a", text: "BFS dùng Hàng đợi (Queue - FIFO); DFS dùng Ngăn xếp (Stack - LIFO) hoặc Đệ quy." },
        { id: "b", text: "BFS dùng Ngăn xếp (Stack); DFS dùng Hàng đợi (Queue)." },
        { id: "c", text: "Cả hai đều bắt buộc dùng Hàng đợi ưu tiên (Heap)." },
        { id: "d", text: "Cả hai đều chỉ dùng mảng 1 chiều không cần danh sách kề." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "BFS mở rộng theo từng lớp khoảng cách gần → xa bằng Queue (FIFO). DFS đi sâu hết một nhánh rồi quay lui bằng Stack (LIFO) hoặc Call Stack của đệ quy.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Trong đồ thị KHÔNG có trọng số (hoặc mọi cạnh có trọng số bằng 1), thuật toán nào đảm bảo tìm được đường đi có ÍT CẠNH NHẤT (ngắn nhất) từ s tới t (KN3 mã 64832)?",
    payload: {
      options: [
        { id: "a", text: "Thuật toán duyệt theo chiều rộng (BFS)" },
        { id: "b", text: "Thuật toán duyệt theo chiều sâu (DFS)" },
        { id: "c", text: "Thuật toán Kruskal" },
        { id: "d", text: "Thuật toán Fleury" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "BFS thăm các đỉnh theo thứ tự tăng dần số cạnh từ đỉnh xuất phát s (lớp 0, lớp 1, lớp 2...), nên đỉnh t được thăm lần đầu tiên chắc chắn đi qua số cạnh ít nhất.",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt:
      "Cho đồ thị gồm 8 đỉnh (Đề thi vấn đáp số 01): đỉnh 1 kề {2, 3, 4}; 2 kề {1, 5}; 3 kề {1, 6}; 4 kề {1, 7}; 5 kề {2, 8}; 6 kề {3, 8}; 7 kề {4, 8}; 8 kề {5, 6, 7}. Khi duyệt DFS từ đỉnh 1 (ưu tiên đỉnh chỉ số nhỏ trước bằng đệ quy), thứ tự duyệt là:",
    payload: {
      options: [
        { id: "a", text: "1 → 2 → 5 → 8 → 6 → 3 → 7 → 4" },
        { id: "b", text: "1 → 2 → 3 → 4 → 5 → 6 → 7 → 8" },
        { id: "c", text: "1 → 4 → 7 → 8 → 6 → 3 → 5 → 2" },
        { id: "d", text: "1 → 3 → 6 → 8 → 5 → 2 → 7 → 4" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "DFS đi sâu: 1 → 2 → 5 → 8. Tại 8 xét {5(đã thăm), 6, 7} → sang 6 → 3 (hết đường, lùi về 8) → sang 7 → 4. Thứ tự BFS mới là 1, 2, 3, 4, 5, 6, 7, 8!",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các nhận định sau về đồ thị:",
    payload: {
      statements: [
        { id: "s1", text: "Trong đồ thị có hướng, tổng bán bậc ra của tất cả các đỉnh luôn bằng tổng bán bậc vào và bằng số cung |E|." },
        { id: "s2", text: "Ma trận kề của đơn đồ thị vô hướng luôn là ma trận đối xứng qua đường chéo chính và đường chéo chính toàn số 0." },
        { id: "s3", text: "Độ phức tạp thời gian của BFS và DFS khi dùng Danh sách kề là O(|V| + |E|)." },
        { id: "s4", text: "Độ phức tạp thời gian của BFS và DFS khi dùng Ma trận kề là O(|V|)." },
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
      "Khi dùng Ma trận kề, ở mỗi đỉnh ta phải quét cả hàng gồm |V| cột để tìm đỉnh kề, do đó BFS/DFS tốn O(|V|²), không phải O(|V|).",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép 4 cách biểu diễn đồ thị với đặc điểm tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: "Ma trận kề A[n×n]" },
        { id: "p2", text: "Ma trận liên thuộc M[n×m]" },
        { id: "p3", text: "Danh sách cạnh (cung)" },
        { id: "p4", text: "Danh sách lân cận kề" },
      ],
      chips: [
        { id: "c1", text: "A[i][j] = 1 nếu có cạnh nối i và j, = 0 nếu không" },
        { id: "c2", text: "Dòng ứng với đỉnh, cột ứng với cạnh; lưu quan hệ đỉnh thuộc cạnh" },
        { id: "c3", text: "Mỗi dòng lưu cặp (u, v) hoặc (u, v, w) của một cạnh; rất hợp Kruskal" },
        { id: "c4", text: "Mỗi đỉnh v lưu danh sách các đỉnh kề trực tiếp với v; tối ưu cho BFS/DFS" },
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
    explanation: "4 trong 5 biểu diễn kinh điển của đồ thị (biểu diễn thứ 5 là Ma trận trọng số).",
  },
];

export const topic6Summary: TopicSummary = {
  topicOrder: 6,
  shortTitle: "Chủ đề 6",
  title: "Mô hình đồ thị, Biểu diễn & Duyệt BFS/DFS",
  overview:
    "Phân loại đồ thị (đơn/đa/giả, vô hướng/có hướng), 3 định lý cơ bản về bậc, tính liên thông, 5 cách biểu diễn đồ thị và hai thuật toán duyệt đồ thị BFS (chiều rộng) và DFS (chiều sâu).",
  sections: [
    {
      heading: "1. Ba định lý cơ bản về Bậc & Tính liên thông",
      blocks: [
        {
          type: "formula",
          label: "3 định lý cần nhớ lòng khi thi Vấn đáp & KN3",
          lines: [
            "Định lý 1 (Vô hướng):  ∑ deg(v) = 2|E|",
            "Định lý 2 (Có hướng):  ∑ deg⁺(v) = ∑ deg⁻(v) = |E|",
            "Định lý 3 (Vô hướng):  Số đỉnh bậc lẻ luôn là một SỐ CHẴN.",
          ],
        },
        {
          type: "list",
          items: [
            "Liên thông (vô hướng): Mọi cặp đỉnh đều có đường đi nối nhau. Số thành phần liên thông = số lần gọi BFS/DFS mới từ các đỉnh chưa thăm.",
            "Có hướng: Liên thông MẠNH (mọi cặp đi qua lại được theo chiều mũi tên) vs Liên thông YẾU (đồ thị nền vô hướng liên thông).",
          ],
        },
      ],
    },
    {
      heading: "2. 5 cách biểu diễn đồ thị",
      blocks: [
        {
          type: "list",
          items: [
            "1. Ma trận kề (A[n][n]): Kiểm tra (u,v) trong O(1), tốn O(n²) bộ nhớ. Tổng dòng u trên đơn đồ thị vô hướng = bậc của đỉnh u.",
            "2. Ma trận trọng số (W[n][n]): W[i][j] = trọng số cạnh (hoặc +∞ nếu không nối, 0 trên đường chéo). Dùng cho Dijkstra, Prim, Floyd.",
            "3. Ma trận liên thuộc (n đỉnh × m cạnh): Vô hướng điền 1; Có hướng điền +1 (đỉnh đầu) và -1 (đỉnh cuối).",
            "4. Danh sách cạnh (E dòng (u, v, w)): Nhỏ gọn O(m), thuận tiện sắp xếp cạnh trong thuật toán Kruskal.",
            "5. Danh sách kề (Adj[u]): Tốn O(n + m), nhanh nhất để chạy BFS/DFS.",
          ],
        },
      ],
    },
    {
      heading: "3. So sánh BFS vs DFS (Câu 1 trọng tâm của cả 5 đề KN3)",
      blocks: [
        {
          type: "table",
          headers: ["Tiêu chí", "BFS (Chiều rộng)", "DFS (Chiều sâu)"],
          rows: [
            ["Cấu trúc dữ liệu", "Hàng đợi Queue (FIFO)", "Ngăn xếp Stack (LIFO) hoặc Đệ quy"],
            ["Thứ tự thăm", "Từng lớp theo khoảng cách gần → xa khỏi đỉnh nguồn", "Đi sâu hết một nhánh tới ngõ cụt rồi quay lui"],
            ["Tìm đường ngắn nhất", "TÌM ĐƯỢC trên đồ thị KHÔNG trọng số (ít cạnh nhất)", "Không đảm bảo ngắn nhất"],
            ["Độ phức tạp", "O(|V| + |E|) với DS kề  |  O(|V|²) với Ma trận kề", "O(|V| + |E|) với DS kề  |  O(|V|²) với Ma trận kề"],
            ["Ứng dụng nổi bật", "Đường ngắn nhất không trọng số, lan truyền mức, kiểm tra hai phía", "Phát hiện chu trình, sắp xếp Topo, thành phần liên thông mạnh, giải mê cung"],
          ],
        },
      ],
    },
  ],
  oralTips: [
    "Khi đọc ma trận kề trên đề (KN3, Đề 02, Đề 05): để kiểm tra mình vẽ đồ thị có thiếu cạnh nào không, hãy CỘNG các số trên từng hàng lại — đó chính là bậc của đỉnh đó!",
    "Lưu ý khi chạy tay DFS (Đề 01): hãy nói rõ với thầy cô quy ước chọn đỉnh kề tiếp theo (ví dụ ưu tiên đỉnh số nhỏ trước bằng đệ quy hoặc Stack), vì thứ tự đẩy vào Stack sẽ làm đổi thứ tự rút ra nếu không nói rõ!",
  ],
};

export const topic6Flashcards: FlashcardItem[] = [
  {
    id: "fc-6-1",
    topicOrder: 6,
    category: "Phân loại",
    front: "Phân biệt Đơn đồ thị, Đa đồ thị và Giả đồ thị?",
    back: "• Đơn đồ thị: Không có cạnh song song, không có khuyên.\n• Đa đồ thị: Cho phép cạnh song song (≥ 2 cạnh cùng nối 2 đỉnh), không khuyên.\n• Giả đồ thị: Cho phép cả cạnh song song và khuyên.",
  },
  {
    id: "fc-6-2",
    topicOrder: 6,
    category: "Định lý bậc",
    front: "3 định lý cơ bản về bậc của đỉnh trong đồ thị?",
    back: "1. Vô hướng: ∑ deg(v) = 2|E|.\n2. Có hướng: ∑ deg⁺(v) = ∑ deg⁻(v) = |E|.\n3. Hệ quả: Trong mọi đồ thị vô hướng, số đỉnh bậc LẺ luôn là SỐ CHẴN.",
  },
  {
    id: "fc-6-3",
    topicOrder: 6,
    category: "Liên thông",
    front: "Phân biệt Liên thông mạnh và Liên thông yếu ở đồ thị có hướng?",
    back: "• Liên thông mạnh: Mọi cặp đỉnh (u, v) đều có đường đi có hướng từ u → v VÀ v → u.\n• Liên thông yếu: Nếu bỏ hướng mũi tên đi (thành vô hướng) thì đồ thị liên thông.",
  },
  {
    id: "fc-6-4",
    topicOrder: 6,
    category: "Biểu diễn",
    front: "Kể tên 5 phương pháp biểu diễn đồ thị trên máy tính?",
    back: "1. Ma trận kề.\n2. Ma trận trọng số.\n3. Ma trận liên thuộc (đỉnh × cạnh).\n4. Danh sách cạnh (cung).\n5. Danh sách lân cận kề.",
  },
  {
    id: "fc-6-5",
    topicOrder: 6,
    category: "Ma trận kề",
    front: "Làm sao tính nhanh bậc đỉnh v và số cạnh |E| từ ma trận kề đơn đồ thị vô hướng?",
    back: "• Tổng các phần tử trên HÀNG i (hoặc cột i) = bậc của đỉnh i.\n• Tổng tất cả phần tử trong toàn ma trận chia đôi = số cạnh |E|.",
  },
  {
    id: "fc-6-6",
    topicOrder: 6,
    category: "BFS",
    front: "Nguyên lý hoạt động và cấu trúc dữ liệu của BFS?",
    back: "Dùng Hàng đợi (Queue - FIFO). Đưa đỉnh s vào queue, đánh dấu đã thăm. Lặp: lấy u ra, lần lượt đưa các đỉnh kề v chưa thăm của u vào cuối queue và đánh dấu ngay lúc đưa vào (tránh đẩy trùng).",
  },
  {
    id: "fc-6-7",
    topicOrder: 6,
    category: "DFS",
    front: "Nguyên lý hoạt động và cấu trúc dữ liệu của DFS?",
    back: "Dùng Ngăn xếp (Stack - LIFO) hoặc Đệ quy. Từ đỉnh u, thăm ngay một đỉnh kề v chưa thăm và đi sâu tiếp từ v; chỉ khi nào hết đường đi tiếp mới quay lui lại chọn nhánh khác.",
  },
  {
    id: "fc-6-8",
    topicOrder: 6,
    category: "So sánh",
    front: "Khi nào dùng BFS tốt hơn DFS và ngược lại?",
    back: "• Dùng BFS khi: Tìm đường đi ngắn nhất (ít cạnh nhất) trên đồ thị KHÔNG trọng số.\n• Dùng DFS khi: Kiểm tra chu trình, tìm thành phần liên thông mạnh, sắp xếp Topo, giải mê cung/quay lui.",
  },
  {
    id: "fc-6-9",
    topicOrder: 6,
    category: "Ứng dụng BFS",
    front: "Cách dùng BFS để đếm số thành phần liên thông (KN3 64830)?",
    back: "Khởi tạo count = 0 và mảng visited[] = false.\nDuyệt v từ 1 đến n: nếu !visited[v] thì tăng count++ và gọi BFS(v) để đánh dấu toàn bộ thành phần liên thông chứa v.\nKết quả: count (đồ thị liên thông ⇔ count == 1).",
  },
  {
    id: "fc-6-10",
    topicOrder: 6,
    category: "Ứng dụng BFS",
    front: "Cách truy vết đường đi ngắn nhất từ s đến t bằng BFS (KN3 64832)?",
    back: "Tạo mảng parent[v] = -1. Khi từ u đẩy đỉnh kề v chưa thăm vào Queue, gán parent[v] = u.\nKhi BFS xong, nếu !visited[t] thì không có đường đi; ngược lại đi ngược t → parent[t] → ... → s rồi đảo ngược lại.",
  },
];
