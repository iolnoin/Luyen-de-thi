import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic9Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Định nghĩa chính xác của một CÂY (Tree) trong lý thuyết đồ thị là gì?",
    payload: {
      options: [
        { id: "a", text: "Một đồ thị vô hướng LIÊN THÔNG và KHÔNG CHỨA CHU TRÌNH." },
        { id: "b", text: "Một đồ thị vô hướng bất kỳ không chứa chu trình (kể cả không liên thông)." },
        { id: "c", text: "Một đồ thị có hướng đầy đủ." },
        { id: "d", text: "Mọi đồ thị có số cạnh bằng số đỉnh." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu không chứa chu trình nhưng không liên thông thì gọi là RỪNG (Forest). Cây bắt buộc phải vừa liên thông vừa không có chu trình.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Một cây T có n đỉnh (n ≥ 1) luôn có chính xác bao nhiêu cạnh?",
    payload: {
      options: [
        { id: "a", text: "n - 1 cạnh" },
        { id: "b", text: "n cạnh" },
        { id: "c", text: "n + 1 cạnh" },
        { id: "d", text: "n(n - 1) / 2 cạnh" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Tính chất tương đương của cây n đỉnh: (1) Liên thông và không chu trình; (2) Không chu trình và có n-1 cạnh; (3) Liên thông và có n-1 cạnh.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Cho đồ thị vô hướng liên thông G = (V, E) có n đỉnh và m cạnh. Cây khung T = (V, F) của G là gì?",
    payload: {
      options: [
        { id: "a", text: "Một đồ thị con chứa TẤT CẢ n đỉnh của G, sử dụng n - 1 cạnh thuộc E tạo thành một cây." },
        { id: "b", text: "Một chu trình đi qua tất cả các đỉnh của G." },
        { id: "c", text: "Một đồ thị con chỉ chứa một nửa số đỉnh của G." },
        { id: "d", text: "Một tập hợp các cạnh song song nối giữa hai đỉnh." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Cây khung (Spanning Tree) giữ nguyên toàn bộ tập đỉnh V của G, chỉ giữ lại F ⊆ E (đúng |V|-1 cạnh) sao cho F liên thông và không chu trình.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Thuật toán Kruskal xây dựng cây khung nhỏ nhất theo nguyên tắc nào?",
    payload: {
      options: [
        {
          id: "a",
          text: "Sắp xếp toàn bộ cạnh theo trọng số TĂNG DẦN, lần lượt xét từng cạnh; nếu thêm cạnh vào tập E_T KHÔNG tạo chu trình thì chọn, dừng khi đủ n - 1 cạnh.",
        },
        {
          id: "b",
          text: "Xuất phát từ 1 đỉnh gốc, mỗi bước chọn cạnh nhỏ nhất nối đỉnh đã có trong cây với đỉnh ngoài cây.",
        },
        {
          id: "c",
          text: "Xóa dần các cạnh nhỏ nhất cho tới khi đồ thị mất liên thông.",
        },
        {
          id: "d",
          text: "Cộng dồn độ dài đường đi từ đỉnh 1 bằng công thức d[u] + W[u][v].",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Kruskal là thuật toán tham lam theo CẠNH (ưu tiên cạnh nhẹ nhất toàn đồ thị miễn không tạo chu trình). Đáp án b là mô tả thuật toán Prim.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Trong thuật toán Prim, tại mỗi bước ta luôn chọn cạnh e = (u, v) thỏa mãn điều kiện nào?",
    payload: {
      options: [
        {
          id: "a",
          text: "Một đầu thuộc tập đỉnh cây V_T, đầu kia thuộc V \\ V_T (chưa vào cây) và có trọng số NHỎ NHẤT.",
        },
        { id: "b", text: "Cả hai đầu u và v đều đã thuộc V_T." },
        { id: "c", text: "Cạnh nối từ đỉnh nguồn đến v có tổng đường đi d[u] + W[u][v] nhỏ nhất." },
        { id: "d", text: "Cạnh có trọng số lớn nhất trong các cạnh còn lại." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Vì luôn chọn cạnh nối 1 đỉnh TRONG cây với 1 đỉnh NGOÀI cây, nên thuật toán Prim tự động KHÔNG BAO GIỜ tạo thành chu trình!",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt:
      "Cho đồ thị 6 đỉnh trong Đề thi vấn đáp số 04 & số 06 (các cạnh: (1,4)=1, (1,2)=2, (4,5)=3, (2,3)=4, (1,5)=4, (3,6)=5, (2,5)=5, (5,6)=6, (3,5)=7). Tổng trọng số của Cây khung nhỏ nhất là bao nhiêu?",
    payload: {
      options: [
        { id: "a", text: "15 (gồm 5 cạnh: (1,4)=1, (1,2)=2, (4,5)=3, (2,3)=4, (3,6)=5)" },
        { id: "b", text: "16" },
        { id: "c", text: "14" },
        { id: "d", text: "19" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "1 + 2 + 3 + 4 + 5 = 15. Cạnh (1,5)=4 bị loại vì nối với 1-4-5 tạo chu trình; cạnh (2,5)=5 bị loại vì 1-2-5-4-1 tạo chu trình!",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Trong các phát biểu so sánh giữa thuật toán Prim và thuật toán Kruskal (Đề thi vấn đáp số 06), phát biểu nào ĐÚNG?",
    payload: {
      options: [
        {
          id: "a",
          text: "Kruskal phù hợp cho đồ thị THƯA (ít cạnh, O(E log E)), còn Prim với ma trận kề phù hợp cho đồ thị DÀY (nhiều cạnh, O(V²)).",
        },
        { id: "b", text: "Prim luôn cho cây khung có tổng trọng số nhỏ hơn Kruskal." },
        { id: "c", text: "Kruskal chỉ chạy được trên đồ thị có hướng." },
        { id: "d", text: "Cả Prim và Kruskal đều có thể tạo ra cây khung có n cạnh." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Cả Prim và Kruskal đều tìm ra Cây khung nhỏ nhất với CÙNG tổng trọng số tối ưu! Khác biệt là cách triển khai: Kruskal mở rộng theo cạnh (rừng hợp nhất → dễ bị tạo chu trình nếu không kiểm tra), còn Prim mở rộng từ 1 gốc duy nhất.",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Khi mô phỏng Kruskal trên một đồ thị có cạnh trọng số bằng nhau, điều gì có thể xảy ra?",
    payload: {
      options: [
        {
          id: "a",
          text: "Đồ thị có thể có NHIỀU cây khung nhỏ nhất khác nhau về tập cạnh, nhưng TỔNG TRỌNG SỐ nhỏ nhất của chúng luôn BẰNG NHAU.",
        },
        { id: "b", text: "Thuật toán Kruskal bị lặp vô hạn." },
        { id: "c", text: "Prim tìm được tổng trọng số khác với Kruskal." },
        { id: "d", text: "Số cạnh của cây khung nhỏ nhất thay đổi thành n." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu tất cả các cạnh có trọng số ĐÔI MỘT KHÁC NHAU thì cây khung nhỏ nhất là DUY NHẤT. Nếu có các cạnh bằng nhau thì có thể có nhiều MST nhưng giá trị tổng trọng số tối ưu luôn duy nhất.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Để kiểm tra nhanh xem việc thêm cạnh (u, v) trong thuật toán Kruskal có tạo thành chu trình hay không (Câu 4 Đề 06), cấu trúc dữ liệu nào hiệu quả nhất?",
    payload: {
      options: [
        { id: "a", text: "Cấu trúc Các tập rời nhau — Disjoint Set Union (Union-Find / DSU)" },
        { id: "b", text: "Hàng đợi (Queue)" },
        { id: "c", text: "Ngăn xếp (Stack)" },
        { id: "d", text: "Mảng băm một chiều" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Mỗi thành phần liên thông của cây đang xây là một tập hợp; hai đỉnh u, v cùng tập (Find(u) == Find(v)) nghĩa là đã thông với nhau từ trước ⇒ thêm cạnh (u,v) chắc chắn tạo chu trình!",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Một đồ thị vô hướng không liên thông gồm 10 đỉnh và 2 thành phần liên thông. Rừng khung của đồ thị này có bao nhiêu cạnh?",
    payload: {
      options: [
        { id: "a", text: "8 cạnh" },
        { id: "b", text: "9 cạnh" },
        { id: "c", text: "10 cạnh" },
        { id: "d", text: "7 cạnh" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Một rừng gồm n đỉnh và k cây (k thành phần liên thông) luôn có chính xác n - k cạnh. Với n = 10, k = 2 ⇒ 10 - 2 = 8 cạnh.",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các tính chất của Cây T có n đỉnh (slide Chủ đề 9):",
    payload: {
      statements: [
        { id: "s1", text: "Mỗi cạnh của cây T đều là một CẦU (nếu bỏ bất kỳ cạnh nào thì T mất tính liên thông)." },
        { id: "s2", text: "Giữa hai đỉnh bất kỳ của cây T luôn có ĐÚNG MỘT đường đi đơn nối chúng." },
        { id: "s3", text: "Khi thêm một cạnh bất kỳ nối 2 đỉnh của cây T, ta sẽ tạo ra ĐÚNG MỘT chu trình duy nhất." },
        { id: "s4", text: "Thay đổi đỉnh xuất phát của thuật toán Prim sẽ làm thay đổi tổng trọng số nhỏ nhất của cây khung tìm được." },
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
      "Đổi đỉnh xuất phát trong Prim có thể chọn ra cấu trúc cạnh khác nếu có nhiều cạnh bằng trọng số nhau, nhưng TỔNG TRỌNG SỐ của cây khung nhỏ nhất luôn không đổi!",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Phân biệt rõ Dijkstra và Prim — hai thuật toán hay bị nhầm với nhau khi chạy tay:",
    payload: {
      prompts: [
        { id: "p1", text: "Mục tiêu của Dijkstra" },
        { id: "p2", text: "Mục tiêu của Prim" },
        { id: "p3", text: "Giá trị mảng d[v] trong Dijkstra" },
        { id: "p4", text: "Giá trị mảng d[v] trong Prim" },
      ],
      chips: [
        { id: "c1", text: "Tìm đường đi ngắn nhất từ nguồn s tới đích" },
        { id: "c2", text: "Tìm cây khung nối TẤT CẢ đỉnh với tổng trọng số nhỏ nhất" },
        { id: "c3", text: "Tổng khoảng cách cộng dồn từ nguồn: d[u] + W[u][v]" },
        { id: "c4", text: "Trọng số của CẠNH ĐƠN ngắn nhất nối v vào cây V_T: W[u][v]" },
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
    explanation: "Đây là bẫy phổ biến nhất khi đi thi: nhớ Prim chỉ so sánh W[u][v], KHÔNG cộng dồn d[u]!",
  },
];

export const topic9Summary: TopicSummary = {
  topicOrder: 9,
  shortTitle: "Chủ đề 9",
  title: "Cây & Bài toán Cây khung nhỏ nhất (Kruskal & Prim)",
  overview:
    "Hiểu 6 tính chất tương đương của cây, định nghĩa cây khung (Spanning Tree) và nắm chắc hai thuật toán tham lam tìm cây khung nhỏ nhất: Kruskal & Prim.",
  sections: [
    {
      heading: "1. Cây & 6 tính chất tương đương (T có n đỉnh)",
      blocks: [
        {
          type: "list",
          items: [
            "1. T là một cây (đồ thị vô hướng liên thông, không chứa chu trình).",
            "2. T không chứa chu trình và có đúng n - 1 cạnh.",
            "3. T liên thông và có đúng n - 1 cạnh.",
            "4. T liên thông và MỌI cạnh của T đều là CẦU.",
            "5. Giữa hai đỉnh bất kỳ của T có ĐÚNG MỘT đường đi đơn.",
            "6. T không chứa chu trình, nhưng nếu thêm 1 cạnh nối 2 đỉnh bất kỳ sẽ tạo thành đúng 1 chu trình.",
          ],
        },
      ],
    },
    {
      heading: "2. So sánh Kruskal vs Prim (Trọng tâm Đề 06)",
      blocks: [
        {
          type: "table",
          headers: ["Tiêu chí", "Thuật toán Kruskal", "Thuật toán Prim"],
          rows: [
            ["Điểm giống nhau", "Đều dùng cho đồ thị vô hướng liên thông có trọng số; đều áp dụng nguyên tắc Tham lam; đều dừng khi đủ n - 1 cạnh và cho cùng tổng trọng số nhỏ nhất.", "—"],
            ["Đối tượng xét", "Xét theo CẠNH toàn cục (sắp xếp tất cả cạnh tăng dần)", "Xét theo ĐỈNH, mở rộng dần từ 1 đỉnh xuất phát s"],
            ["Cây trung gian", "Có thể là một RỪNG gồm nhiều cây rời nhau trước khi hợp nhất", "Luôn duy trì MỘT cây liên thông duy nhất V_T phát triển dần"],
            ["Kiểm tra chu trình", "Phải kiểm tra không tạo chu trình (DSU / BFS / DFS)", "Không cần kiểm tra chu trình (vì nối 1 đỉnh trong V_T với 1 đỉnh ngoài V_T)"],
            ["Độ phức tạp & Ứng dụng", "O(E log E) — Hợp với ĐỒ THỊ THƯA (dùng Danh sách cạnh)", "O(V²) (hoặc O(E log V) dùng Heap) — Hợp với ĐỒ THỊ DÀY (Ma trận trọng số)"],
          ],
        },
        {
          type: "callout",
          tone: "essence",
          title: "Phân biệt Prim vs Dijkstra trong 5 giây",
          text: "Cập nhật mảng d[v]:\n• Dijkstra: if (d[u] + W[u][v] < d[v]) d[v] = d[u] + W[u][v]\n• Prim:     if (W[u][v] < d[v])        d[v] = W[u][v]  (chỉ lấy cạnh nối trực tiếp vào cây V_T!).",
        },
      ],
    },
  ],
  oralTips: [
    "Khi chạy tay Kruskal (Đề 06): NHỚ liệt kê bước sắp xếp danh sách cạnh tăng dần trước, và ghi rõ lý do vì sao BỎ QUA cạnh nào đó (ví dụ: 'Xét cạnh (1,5) = 4: tạo chu trình 1-4-5-1 ⇒ Loại!').",
    "Khi thầy cô hỏi ứng dụng thực tế (Đề 04): Nối mạng cáp quang, hệ thống cấp nước, lưới điện, đường ống dẫn dầu nối mọi điểm với tổng chiều dài/chi phí lắp đặt thấp nhất.",
  ],
};

export const topic9Flashcards: FlashcardItem[] = [
  {
    id: "fc-9-1",
    topicOrder: 9,
    category: "Khái niệm",
    front: "Định nghĩa Cây (Tree) và Rừng (Forest) trong lý thuyết đồ thị?",
    back: "• Cây: Đồ thị vô hướng LIÊN THÔNG và KHÔNG chứa chu trình.\n• Rừng: Đồ thị vô hướng không chứa chu trình (tập hợp gồm 1 hoặc nhiều cây rời nhau).",
  },
  {
    id: "fc-9-2",
    topicOrder: 9,
    category: "Tính chất cây",
    front: "Một cây có n đỉnh thì có bao nhiêu cạnh? Nếu có 100 cạnh thì có bao nhiêu đỉnh?",
    back: "• Cây n đỉnh luôn có đúng n - 1 cạnh.\n• Nếu cây có 100 cạnh ⇒ có 101 đỉnh.",
  },
  {
    id: "fc-9-3",
    topicOrder: 9,
    category: "Cây khung",
    front: "Định nghĩa Cây khung (Spanning Tree) và Bài toán Cây khung nhỏ nhất (MST)?",
    back: "• Cây khung của đồ thị liên thông G = (V, E) là cây T = (V, F) với F ⊆ E đi qua đủ tất cả n đỉnh (gồm n - 1 cạnh).\n• Bài toán MST: Trong số mọi cây khung của đồ thị có trọng số G, tìm cây khung có TỔNG TRỌNG SỐ các cạnh nhỏ nhất.",
  },
  {
    id: "fc-9-4",
    topicOrder: 9,
    category: "Ứng dụng",
    front: "Nêu 3 bài toán thực tế dẫn về Bài toán Cây khung nhỏ nhất (Đề 04)?",
    back: "1. Thiết kế mạng máy tính / cáp quang nối tất cả các tòa nhà với tổng chi phí dây ít nhất.\n2. Xây dựng mạng lưới điện, đường ống cấp nước/khí đốt.\n3. Quy hoạch hệ thống đường bộ kết nối toàn bộ các thành phố.",
  },
  {
    id: "fc-9-5",
    topicOrder: 9,
    category: "Kruskal",
    front: "Mô tả 3 bước chính của Thuật toán Kruskal?",
    back: "B1: Sắp xếp tất cả các cạnh của G theo trọng số TĂNG DẦN.\nB2: Khởi tạo E_T = ∅.\nB3: Duyệt lần lượt từng cạnh e trong danh sách đã sắp; nếu thêm e vào E_T KHÔNG tạo thành chu trình thì kết nạp e vào E_T. Dừng khi |E_T| = n - 1.",
  },
  {
    id: "fc-9-6",
    topicOrder: 9,
    category: "Prim",
    front: "Mô tả từng bước Thuật toán Prim từ đỉnh xuất phát s?",
    back: "B1: Khởi tạo tập đỉnh cây V_T = {s}, tập cạnh E_T = ∅.\nB2: Chọn cạnh (u, v) có trọng số NHỎ NHẤT sao cho u ∈ V_T và v ∉ V_T.\nB3: Thêm v vào V_T, thêm (u, v) vào E_T.\nB4: Lặp lại B2-B3 cho tới khi |V_T| = n (đủ n - 1 cạnh).",
  },
  {
    id: "fc-9-7",
    topicOrder: 9,
    category: "So sánh",
    front: "Điểm GIỐNG NHAU giữa Prim và Kruskal (Đề 06)?",
    back: "• Đều giải bài toán Cây khung nhỏ nhất trên đồ thị vô hướng liên thông có trọng số.\n• Đều dùng tư tưởng Tham lam (Greedy).\n• Đều chọn đủ n - 1 cạnh và luôn cho CÙNG một giá trị tổng trọng số tối ưu.",
  },
  {
    id: "fc-9-8",
    topicOrder: 9,
    category: "So sánh",
    front: "Điểm KHÁC NHAU giữa Prim và Kruskal (Đề 06)?",
    back: "• Kruskal chọn theo CẠNH nhỏ nhất toàn cục (tạo rừng rồi nhập lại) → phải kiểm tra chu trình; tối ưu cho đồ thị THƯA O(E log E).\n• Prim mở rộng từ 1 ĐỈNH gốc (luôn là 1 cây liên thông) → không cần kiểm tra chu trình; tối ưu cho đồ thị DÀY O(V²).",
  },
  {
    id: "fc-9-9",
    topicOrder: 9,
    category: "Vấn đáp",
    front: "Trong Kruskal, nếu bỏ qua bước kiểm tra chu trình thì chuyện gì xảy ra?",
    back: "Sẽ chọn nhầm các cạnh nối 2 đỉnh đã liên thông với nhau, tạo ra chu trình và không phải là Cây khung nữa (hoặc dừng sớm ở n-1 cạnh nhưng bỏ sót các đỉnh ở thành phần khác!).",
  },
  {
    id: "fc-9-10",
    topicOrder: 9,
    category: "Vấn đáp",
    front: "Khi nào đồ thị có Cây khung nhỏ nhất là DUY NHẤT?",
    back: "Nếu tất cả các cạnh của đồ thị liên thông G đều có trọng số ĐÔI MỘT KHÁC NHAU thì cây khung nhỏ nhất là duy nhất.",
  },
];
