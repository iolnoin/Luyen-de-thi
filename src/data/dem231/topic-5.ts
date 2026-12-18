import type { QuestionSeedInput } from "@/lib/exam/types";
import type { FlashcardItem, TopicSummary } from "./types";

export const topic5Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Bài toán tồn tại trong toán rời rạc nhằm trả lời câu hỏi dạng nào?",
    payload: {
      options: [
        { id: "a", text: "Có tồn tại hay không ít nhất một cấu hình tổ hợp thỏa mãn tính chất T cho trước?" },
        { id: "b", text: "Tìm chính xác số lượng tất cả các cấu hình thỏa mãn tính chất T." },
        { id: "c", text: "Tìm cấu hình có giá trị hàm mục tiêu lớn nhất hoặc nhỏ nhất." },
        { id: "d", text: "Đánh giá thời gian chạy của một chương trình C." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Bài toán tồn tại chỉ cần trả lời CÓ/KHÔNG tồn tại cấu hình thỏa T (ví dụ: có xếp được lịch thi không trùng giờ/phòng hay không?). Còn tìm số lượng là bài toán đếm, tìm cấu hình tốt nhất là bài toán tối ưu.",
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Theo Nguyên lý Dirichlet (nguyên lý lồng chim bồ câu) cơ bản: nếu đặt N đồ vật vào k hộp và N > k, thì ta chắc chắn điều gì?",
    payload: {
      options: [
        { id: "a", text: "Có ít nhất một hộp chứa từ 2 đồ vật trở lên." },
        { id: "b", text: "Mọi hộp đều chứa đúng 2 đồ vật." },
        { id: "c", text: "Không có hộp nào bị bỏ trống." },
        { id: "d", text: "Có ít nhất một hộp chứa tất cả N đồ vật." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu có k+1 hoặc nhiều hơn đồ vật đặt vào k hộp thì ít nhất 1 hộp chứa ≥ 2 đồ vật. Lưu ý: nguyên lý KHÔNG đòi hỏi mọi hộp phải khác rỗng.",
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Trong một lớp có 50 sinh viên (slide Chủ đề 5), theo nguyên lý Dirichlet tổng quát, có ít nhất bao nhiêu sinh viên có cùng tháng sinh?",
    payload: {
      options: [
        { id: "a", text: "5 sinh viên" },
        { id: "b", text: "4 sinh viên" },
        { id: "c", text: "6 sinh viên" },
        { id: "d", text: "12 sinh viên" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Có N = 50 sinh viên (vật) và k = 12 tháng (hộp). Theo Dirichlet tổng quát: ⌈50 / 12⌉ = ⌈4.16⌉ = 5 sinh viên.",
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Trong một nhóm bất kỳ có tối thiểu bao nhiêu người để chắc chắn có ít nhất 3 người sinh cùng một ngày trong tuần (Thứ Hai..Chủ Nhật)?",
    payload: {
      options: [
        { id: "a", text: "15 người" },
        { id: "b", text: "14 người" },
        { id: "c", text: "21 người" },
        { id: "d", text: "10 người" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Có k = 7 hộp (7 thứ trong tuần). Để chắc chắn có 1 hộp đạt ≥ 3 người, trường hợp xấu nhất là mỗi hộp có tối đa 2 người → 7 × 2 = 14 người. Chỉ cần thêm 1 người nữa: N = 7 × (3 - 1) + 1 = 15 người.",
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Trong slide Chủ đề 5, bài toán 'Cho 7 đoạn thẳng có độ dài > 10 và < 100, chứng minh luôn tìm được 3 đoạn ghép thành một tam giác' được chứng minh bằng phương pháp nào?",
    payload: {
      options: [
        { id: "a", text: "Phản chứng (sắp tăng dần a₁ ≤ ... ≤ a₇, giả sử không có bộ 3 nào tạo tam giác suy ra a₇ > 100, vô lý)" },
        { id: "b", text: "Quy nạp toán học" },
        { id: "c", text: "Thuật toán tham lam" },
        { id: "d", text: "Thuật toán nhánh cận" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nếu không có 3 đoạn nào lập thành tam giác thì a₃ ≥ a₁ + a₂ > 10 + 10 = 20; a₄ ≥ a₂ + a₃ > 30; a₅ > 50; a₆ > 80; a₇ ≥ a₅ + a₆ > 130 > 100 (mâu thuẫn giả thiết!).",
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Bài toán lịch sử nổi tiếng '36 sĩ quan' do nhà toán học nào đề xuất (và được chứng minh vô nghiệm với n = 6, chỉ giải được với n = 10 và mọi n = 4k + 2, k > 1)?",
    payload: {
      options: [
        { id: "a", text: "Leonhard Euler (bài toán hai hình vuông Latin trực giao cấp 6)" },
        { id: "b", text: "Edsger Dijkstra" },
        { id: "c", text: "William Rowan Hamilton" },
        { id: "d", text: "Arthur Cayley" },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Euler đặt ra bài toán 36 sĩ quan (6 binh chủng × 6 cấp bậc xếp vào bảng 6×6 sao cho mỗi hàng/cột đủ 6 binh chủng và 6 cấp bậc). Tarry (1900) chứng minh vô nghiệm với n=6.",
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Trong bài toán Người du lịch (TSP - Traveling Salesman Problem), người du lịch cần tìm gì?",
    payload: {
      options: [
        { id: "a", text: "Chu trình đi qua TẤT CẢ n thành phố, mỗi thành phố đúng 1 lần rồi quay về nơi xuất phát với tổng chi phí NHỎ NHẤT." },
        { id: "b", text: "Đường đi đi qua TẤT CẢ các con đường, mỗi đường đúng 1 lần." },
        { id: "c", text: "Cây khung nối tất cả các thành phố với tổng chi phí nhỏ nhất (không cần quay về theo vòng)." },
        { id: "d", text: "Đường đi ngắn nhất chỉ giữa thành phố đầu và thành phố cuối." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "TSP thực chất là tìm Chu trình Hamilton có tổng trọng số nhỏ nhất trên đồ thị đầy đủ có trọng số!",
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Bài toán Cái túi 0-1 (Knapsack): Có túi tải trọng tối đa b và n đồ vật có trọng lượng aᵢ, giá trị cᵢ (mỗi vật chỉ chọn hoặc không chọn). Mục tiêu tối ưu là:",
    payload: {
      options: [
        { id: "a", text: "Cực đại hóa ∑ cᵢ·xᵢ với điều kiện ∑ aᵢ·xᵢ ≤ b và xᵢ ∈ {0, 1}." },
        { id: "b", text: "Cực tiểu hóa ∑ aᵢ·xᵢ với điều kiện ∑ cᵢ·xᵢ ≤ b." },
        { id: "c", text: "Chọn tất cả các đồ vật sao cho trọng lượng đúng bằng 0." },
        { id: "d", text: "Cực đại hóa số lượng đồ vật bất kể giá trị cᵢ." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Biến xᵢ = 1 nếu chọn vật i, xᵢ = 0 nếu không chọn. Hàm mục tiêu max ∑ cᵢxᵢ dưới ràng buộc tổng khối lượng không vượt quá sức chứa b.",
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Điểm cải tiến cốt lõi của Thuật toán NHÁNH CẬN (Branch and Bound) so với vét cạn/quay lui thông thường là gì?",
    payload: {
      options: [
        {
          id: "a",
          text: "Tính cận (bound) cho nhánh đang mở rộng; nếu cận đó còn kém hơn kỷ lục tối ưu hiện có f* thì cắt bỏ ngay toàn bộ nhánh mà vẫn đảm bảo không bỏ sót nghiệm tối ưu.",
        },
        {
          id: "b",
          text: "Chỉ chọn ngẫu nhiên 10 phương án rồi lấy phương án tốt nhất nên có thể mất nghiệm tối ưu.",
        },
        {
          id: "c",
          text: "Luôn chạy trong thời gian tuyến tính O(n) với mọi bài toán NP-khó.",
        },
        {
          id: "d",
          text: "Không cần xét điều kiện ràng buộc của bài toán.",
        },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Nhánh cận là tìm kiếm có cắt tỉa dựa vào hàm đánh giá cận (cận dưới cho bài toán min như TSP, cận trên cho bài toán max như Cái túi). Khác với Tham lam, Nhánh cận LUÔN tìm được nghiệm tối ưu toàn cục.",
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Hạn chế chính của phương pháp THAM LAM (Greedy) khi giải bài toán cái túi 0-1 hoặc TSP là gì?",
    payload: {
      options: [
        { id: "a", text: "Chọn phương án tốt cục bộ ở mỗi bước nên không phải lúc nào cũng đảm bảo tìm được nghiệm tối ưu toàn cục." },
        { id: "b", text: "Độ phức tạp luôn cao hơn vét cạn." },
        { id: "c", text: "Không thể viết được bằng vòng lặp." },
        { id: "d", text: "Không xử lý được đồ thị có trọng số dương." },
      ],
    },
    answer: { correctId: "a" },
    explanation:
      "Tham lam rất nhanh nhưng chỉ ra tối ưu toàn cục ở một số bài toán đặc thù (như MST Prim/Kruskal, Dijkstra cạnh không âm, Cái túi phân số). Với Cái túi 0-1 hay TSP, tham lam thường cho kết quả xấp xỉ, có thể không tối ưu.",
  },
  {
    order: 11,
    type: "TRUE_FALSE",
    prompt: "Đánh giá tính Đúng/Sai của các nhận định sau về bài toán tồn tại và tối ưu:",
    payload: {
      statements: [
        { id: "s1", text: "Nguyên lý Dirichlet tổng quát phát biểu: Nếu đặt N vật vào k hộp thì có ít nhất một hộp chứa không ít hơn ⌈N / k⌉ vật." },
        { id: "s2", text: "Thuật toán Vét cạn luôn tìm được nghiệm tối ưu nhưng chỉ khả thi khi không gian nghiệm nhỏ." },
        { id: "s3", text: "Đối với bài toán tìm giá trị LỚN NHẤT (max), nhánh cận dùng Cận trên g: cắt nhánh nếu g ≤ f* (kỷ lục hiện tại)." },
        { id: "s4", text: "Bài toán cái túi 0-1 luôn cho nghiệm tối ưu nếu ta cứ chọn đồ vật theo thứ tự giá trị trên khối lượng (cᵢ / aᵢ) giảm dần." },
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
      "Ví dụ phản chứng Tham lam Cái túi 0-1: túi chứa 10kg. Vật 1 (6kg, giá 60 → tỉ lệ 10), Vật 2 (5kg, giá 45 → tỉ lệ 9), Vật 3 (5kg, giá 45 → tỉ lệ 9). Tham lam chọn Vật 1 (được 60), nhưng tối ưu là chọn Vật 2 + Vật 3 (10kg, được 90).",
  },
  {
    order: 12,
    type: "DRAG_MATCH",
    prompt: "Ghép mỗi bài toán / khái niệm với phương pháp hoặc đặc điểm tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: "Nguyên lý Dirichlet" },
        { id: "p2", text: "Bài toán Người du lịch (TSP)" },
        { id: "p3", text: "Thuật toán Nhánh cận" },
        { id: "p4", text: "Bài toán Cái túi 0-1" },
      ],
      chips: [
        { id: "c1", text: "Chứng minh tồn tại dựa trên N vật và k hộp: ⌈N/k⌉" },
        { id: "c2", text: "Tìm chu trình Hamilton có tổng chi phí nhỏ nhất" },
        { id: "c3", text: "Quay lui kết hợp ước lượng cận để cắt nhánh kém hơn kỷ lục f*" },
        { id: "c4", text: "Tối đa hóa tổng giá trị không vượt quá sức chứa b" },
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
    explanation: "Tóm gọn 4 trọng tâm của Chủ đề 5.",
  },
];

export const topic5Summary: TopicSummary = {
  topicOrder: 5,
  shortTitle: "Chủ đề 5",
  title: "Bài toán tồn tại & Bài toán tối ưu",
  overview:
    "Hiểu mô hình bài toán tồn tại (phản chứng, nguyên lý Dirichlet tổng quát) và mô hình bài toán tối ưu tổ hợp (Vét cạn, Tham lam, Nhánh cận qua TSP và Cái túi 0-1).",
  sections: [
    {
      heading: "1. Bài toán tồn tại & Nguyên lý Dirichlet",
      blocks: [
        {
          type: "formula",
          label: "Nguyên lý lồng chim bồ câu (Dirichlet)",
          lines: [
            "Cơ bản:     N > k  ⇒  có ít nhất 1 hộp chứa ≥ 2 vật.",
            "Tổng quát:  Đặt N vật vào k hộp ⇒ có ít nhất 1 hộp chứa ≥ ⌈N / k⌉ vật.",
            "Tìm N tối thiểu để có ≥ m vật cùng hộp:   N_min = k · (m - 1) + 1",
          ],
        },
        {
          type: "text",
          text: "Bên cạnh Dirichlet, phương pháp Phản chứng rất hiệu quả để chứng minh tồn tại (như bài toán 7 đoạn thẳng độ dài ∈ (10, 100) luôn ghép được tam giác).",
        },
      ],
    },
    {
      heading: "2. Bài toán tối ưu tổ hợp",
      blocks: [
        {
          type: "table",
          headers: ["Phương pháp", "Ý tưởng", "Độ chính xác", "Nhận xét"],
          rows: [
            ["Vét cạn (Brute Force)", "Liệt kê hết mọi cấu hình hợp lệ rồi chọn cấu hình tốt nhất", "Luôn tối ưu", "Chỉ dùng được khi kích thước bài toán nhỏ (O(2ⁿ), O(n!))"],
            ["Tham lam (Greedy)", "Chọn lựa chọn tốt nhất ngay tại bước hiện tại, không quay lui", "Không chắc tối ưu (trừ bài toán có tính chất tham lam)", "Rất nhanh, dễ cài, hay dùng tìm nghiệm xấp xỉ"],
            ["Nhánh cận (Branch & Bound)", "Quay lui + tính cận ước lượng g; cắt bỏ nếu g không thể vượt kỷ lục f*", "Luôn tối ưu", "Cải thiện mạnh tốc độ so với vét cạn nhờ tỉa nhánh"],
          ],
        },
        {
          type: "list",
          title: "Hai bài toán kinh điển",
          items: [
            "Bài toán Người du lịch (TSP): Tìm chu trình qua đúng n thành phố (mỗi thành phố 1 lần, quay về điểm đầu) sao cho tổng chi phí nhỏ nhất.",
            "Bài toán Cái túi 0-1: Cho tải trọng túi b, vật i có nặng aᵢ và giá trị cᵢ. Chọn xᵢ ∈ {0, 1} sao cho ∑ aᵢxᵢ ≤ b và ∑ cᵢxᵢ lớn nhất.",
          ],
        },
      ],
    },
  ],
  oralTips: [
    "Khi giải bài Dirichlet, phải chỉ rõ đâu là 'Đồ vật (N)' và đâu là 'Hộp (k)' trước khi áp dụng công thức ⌈N / k⌉.",
    "Nếu được hỏi phân biệt Tham lam và Nhánh cận: Tham lam đi 1 mạch không quay đầu (nhanh nhưng có thể kẹt tối ưu cục bộ), còn Nhánh cận vẫn xét toàn không gian nghiệm nhưng dùng cận để cắt thông minh nên chắc chắn ra tối ưu toàn cục.",
  ],
};

export const topic5Flashcards: FlashcardItem[] = [
  {
    id: "fc-5-1",
    topicOrder: 5,
    category: "Tồn tại",
    front: "Phân biệt Bài toán tồn tại, Bài toán đếm và Bài toán tối ưu?",
    back: "• Tồn tại: Có ít nhất 1 cấu hình thỏa tính chất T không?\n• Đếm: Có BAO NHIÊU cấu hình thỏa tính chất T?\n• Tối ưu: Trong các cấu hình thỏa T, cấu hình nào cho hàm mục tiêu TỐT NHẤT (min/max)?",
  },
  {
    id: "fc-5-2",
    topicOrder: 5,
    category: "Dirichlet",
    front: "Phát biểu Nguyên lý Dirichlet cơ bản và tổng quát?",
    back: "• Cơ bản: Đặt k+1 (hoặc nhiều hơn) vật vào k hộp ⇒ có ít nhất 1 hộp chứa ≥ 2 vật.\n• Tổng quát: Đặt N vật vào k hộp ⇒ có ít nhất 1 hộp chứa ≥ ⌈N / k⌉ vật.",
    example: "50 SV vào 12 tháng sinh ⇒ có ít nhất ⌈50/12⌉ = 5 SV sinh cùng tháng.",
  },
  {
    id: "fc-5-3",
    topicOrder: 5,
    category: "Dirichlet",
    front: "Công thức tìm số vật N TỐI THIỂU để chắc chắn có ít nhất m vật nằm chung 1 hộp (biết có k hộp)?",
    back: "N_min = k · (m - 1) + 1.\n(Trường hợp xấu nhất rải đều mỗi hộp đúng m - 1 vật = k(m - 1), chỉ cần thêm 1 vật chắc chắn tạo thành hộp có m vật).",
  },
  {
    id: "fc-5-4",
    topicOrder: 5,
    category: "Phản chứng",
    front: "Cách chứng minh tồn tại bài toán 7 đoạn thẳng ∈ (10, 100) luôn có 3 đoạn tạo tam giác?",
    back: "Sắp a₁ ≤ a₂ ≤ ... ≤ a₇. Giả sử phản chứng không có 3 đoạn nào tạo tam giác (tức a_i ≥ a_{i-1} + a_{i-2}). Suy ra a₃ > 20, a₄ > 30, a₅ > 50, a₆ > 80, a₇ > 130 > 100 (Vô lý).",
  },
  {
    id: "fc-5-5",
    topicOrder: 5,
    category: "Lịch sử",
    front: "Bài toán 36 sĩ quan là gì và kết luận về nó?",
    back: "Euler đề xuất: xếp 36 sĩ quan (6 binh chủng × 6 cấp bậc) vào lưới 6×6 sao cho mỗi hàng và mỗi cột có đủ cả 6 binh chủng và 6 cấp bậc. Kết luận: Vô nghiệm với n = 6 (chỉ có nghiệm cho n ≠ 2, 6; giải được với n = 10, 4k+2 với k > 1).",
  },
  {
    id: "fc-5-6",
    topicOrder: 5,
    category: "Tối ưu",
    front: "Mô hình toán học của Bài toán Người du lịch (TSP)?",
    back: "Cho đồ thị đầy đủ có trọng số C[i, j]. Tìm hoán vị (x₁, x₂, ..., xₙ) của {1..n} sao cho tổng C[x₁, x₂] + ... + C[xₙ₋₁, xₙ] + C[xₙ, x₁] là NHỎ NHẤT.",
  },
  {
    id: "fc-5-7",
    topicOrder: 5,
    category: "Tối ưu",
    front: "Mô hình toán học của Bài toán Cái túi 0-1 (Knapsack)?",
    back: "Tìm vector x = (x₁, ..., xₙ) với xᵢ ∈ {0, 1} sao cho:\n• Hàm mục tiêu: max ∑ cᵢ·xᵢ\n• Ràng buộc: ∑ aᵢ·xᵢ ≤ b (b là tải trọng tối đa).",
  },
  {
    id: "fc-5-8",
    topicOrder: 5,
    category: "Nhánh cận",
    front: "Cơ chế hoạt động của Thuật toán Nhánh cận (Branch and Bound)?",
    back: "1. Duy trì kỷ lục tốt nhất hiện có f*.\n2. Ở mỗi nút cây tìm kiếm, tính hàm cận ước lượng g (tốt nhất có thể đạt được nếu đi tiếp nhánh này).\n3. Nếu g kém hơn hoặc bằng f* → CẮT NHÁNH (không xét cây con nữa).",
  },
  {
    id: "fc-5-9",
    topicOrder: 5,
    category: "Nhánh cận",
    front: "Điều kiện cắt nhánh khác nhau thế nào giữa bài toán Min (TSP) và Max (Cái túi)?",
    back: "• Bài toán Min (tìm nhỏ nhất): Tính CẬN DƯỚI g; cắt nếu g ≥ f*.\n• Bài toán Max (tìm lớn nhất): Tính CẬN TRÊN g; cắt nếu g ≤ f*.",
  },
  {
    id: "fc-5-10",
    topicOrder: 5,
    category: "Tham lam",
    front: "Vì sao thuật toán Tham lam không phải lúc nào cũng giải đúng Cái túi 0-1?",
    back: "Vì không thể cắt lẻ đồ vật (xᵢ ∈ {0, 1}). Vật có đơn giá cao nhất cᵢ/aᵢ có thể chiếm chỗ lớn khiến phần dung lượng dư bị lãng phí, tổng giá trị thua cách kết hợp các vật khác lấp đầy túi.",
  },
];
