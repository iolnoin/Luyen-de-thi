import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic5Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là sai?",
    payload: {
      options: [
        { id: "A", text: "Chất là tính quy định vốn có của sự vật" },
        { id: "B", text: "Chất tồn tại khách quan gắn liền với sự vật" },
        { id: "C", text: "Chất tồn tại khách quan bên ngoài sự vật" },
        { id: "D", text: "Không có chất thuần túy bên ngoài sự vật" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là sai?",
    payload: {
      options: [
        { id: "A", text: "Mỗi sự vật có nhiều thuộc tính" },
        { id: "B", text: "Thuộc tính của sự vật bộc lộ thông qua sự tác động giữa các sự vật" },
        { id: "C", text: "Thuộc tính của sự vật là những đặc tính vốn có của sự vật" },
        { id: "D", text: "Thuộc tính của sự vật không phải là cái vốn có của sự vật" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là đúng?",
    payload: {
      options: [
        { id: "A", text: "Chất không có tác động gì đến sự thay đổi của lượng" },
        { id: "B", text: "Phát triển của sự vật chỉ bao hàm sự thay đổi về chất" },
        { id: "C", text: "Không phải sự biến đổi về chất nào cũng là kết quả của sự biến đổi về lượng" },
        { id: "D", text: "Sự biến đổi về chất là kết quả sự biến đổi về lượng của sự vật" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong phủ định biện chứng, cái mới ra đời như thế nào so với cái cũ?",
    payload: {
      options: [
        { id: "A", text: "Giống hệt cái cũ" },
        { id: "B", text: "Luôn kém tiến bộ hơn" },
        { id: "C", text: "Hoàn toàn khác biệt, không liên quan" },
        { id: "D", text: "Có kế thừa và cải tạo những yếu tố tích cực" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, sự phát triển của sự vật, hiện tượng là kết quả của yếu tố nào?",
    payload: {
      options: [
        { id: "A", text: "Sự đồng nhất hoàn toàn giữa các mặt đối lập" },
        { id: "B", text: "Sự ổn định tuyệt đối của sự vật" },
        { id: "C", text: "Sự đấu tranh giữa các mặt đối lập" },
        { id: "D", text: "Sự loại bỏ tất cả các mâu thuẫn" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, mỗi lần phủ định diễn ra gắn liền với yếu tố nào?",
    payload: {
      options: [
        { id: "A", text: "Sự đồng thuận tuyệt đối" },
        { id: "B", text: "Sự đấu tranh giữa các mặt đối lập" },
        { id: "C", text: "Sự giữ nguyên trạng thái cũ" },
        { id: "D", text: "Sự loại bỏ tất cả yếu tố cũ" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 7,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, nguyên tắc giải quyết mâu thuẫn bằng:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Áp đặt giải pháp chủ quan" },
        { id: "B", text: "Không điều hòa mâu thuẫn" },
        { id: "C", text: "Đấu tranh giữa các mặt đối lập" },
        { id: "D", text: "Bỏ qua điều kiện khách quan" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 8,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc của sự phát triển là:",
    instruction: "Chọn 2 đáp án đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Nguồn gốc phát triển nằm ngay trong bản thân sự vật" },
        { id: "B", text: "Lực lượng siêu nhiên" },
        { id: "C", text: "Sự đấu tranh của các mặt đối lập trong bản thân sự vật" },
        { id: "D", text: "Ý thức con người" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 9,
    type: "MULTI_CHOICE",
    prompt: "Theo quy luật thống nhất và đấu tranh của các mặt đối lập, phát triển diễn ra như thế nào?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Thống nhất và đấu tranh giữa các mặt đối lập là nguồn gốc vận động và phát triển của sự vật" },
        { id: "B", text: "Phát triển chỉ xảy ra khi loại bỏ hoàn toàn một mặt đối lập" },
        { id: "C", text: "Các mặt đối lập luôn loại trừ nhau, không thể cùng tồn tại trong một sự vật" },
        { id: "D", text: "Phát triển là kết quả của sự đấu tranh và chuyển hóa giữa các mặt đối lập" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 10,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, mâu thuẫn biện chứng tồn tại khách quan vì:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vì nó nằm trong bản thân sự vật, không phụ thuộc ý muốn con người" },
        { id: "B", text: "Vì nó chỉ tồn tại trong các hiện tượng xã hội phức tạp" },
        { id: "C", text: "Vì nó xuất hiện trong mọi lĩnh vực tự nhiên, xã hội và tư duy" },
        { id: "D", text: "Vì nó được con người tạo ra để giải thích hiện tượng" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Sự tác động theo xu hướng nào thì được gọi là sự đấu tranh của các mặt đối lập?",
    payload: {
      options: [
        { id: "A", text: "Ràng buộc nhau" },
        { id: "B", text: "Đấu tranh với nhau" },
        { id: "C", text: "Nương tựa nhau" },
        { id: "D", text: "Phủ định, bài trừ nhau" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt:
      "Sự phát triển của xã hội loài người diễn ra bởi sự thay thế lẫn nhau của các hình thái kinh tế - xã hội từ thấp đến cao. Sự thay thế ấy là biểu hiện của quá trình:",
    payload: {
      options: [
        { id: "A", text: "Thống nhất và đấu tranh của các mặt đối lập" },
        { id: "B", text: "Phủ định của phủ định" },
        { id: "C", text: "Lượng đổi dẫn đến chất đổi" },
        { id: "D", text: "Nhân quả" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 13,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong xã hội chiếm hữu nô lệ, mâu thuẫn giữa giai cấp thống trị (giai cấp chủ nô) và giai cấp bị trị (giai cấp nô lệ) là biểu hiện của quy luật nào?",
    payload: {
      options: [
        { id: "A", text: "Quy luật lượng - chất" },
        { id: "B", text: "Quy luật phủ định của phủ định" },
        { id: "C", text: "Quy luật thống nhất và đấu tranh giữa các mặt đối lập" },
        { id: "D", text: "Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 14,
    type: "SINGLE_CHOICE",
    prompt: "Trong hoạt động thực tiễn, sai lầm của sự chủ quan, nóng vội là do không tôn trọng quy luật nào?",
    payload: {
      options: [
        { id: "A", text: "Quy luật mâu thuẫn" },
        { id: "B", text: "Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại" },
        { id: "C", text: "Quy luật chất - lượng" },
        { id: "D", text: "Quy luật phủ định của phủ định" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt: "Từ nội dung quy luật thống nhất và đấu tranh của các mặt đối lập, không nên nóng vội hoặc bảo thủ trong giải quyết mâu thuẫn vì:",
    payload: {
      options: [
        { id: "A", text: "Vì mâu thuẫn không quan trọng" },
        { id: "B", text: "Vì giải quyết mâu thuẫn phải căn cứ vào điều kiện chín muồi" },
        { id: "C", text: "Vì mâu thuẫn luôn tồn tại mãi mãi" },
        { id: "D", text: "Vì mâu thuẫn là hiện tượng tạm thời" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 16,
    type: "MULTI_CHOICE",
    prompt: "Từ nội dung quy luật phủ định của phủ định, kế thừa biện chứng khác với kế thừa siêu hình ở chỗ nào?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Bổ sung yếu tố hợp lý trong cái mới" },
        { id: "B", text: "Giữ nguyên mọi thứ như cũ" },
        { id: "C", text: "Loại bỏ hoàn toàn cái cũ" },
        { id: "D", text: "Giữ lại yếu tố tích cực của cái cũ" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 17,
    type: "MULTI_CHOICE",
    prompt: "Từ nội dung quy luật chuyển hóa từ những thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại, bước nhảy là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là sự tích lũy nhỏ nhặt về lượng không dẫn đến thay đổi lớn" },
        { id: "B", text: "Là bước ngoặt trong quá trình vận động, chấm dứt giai đoạn thay đổi về lượng" },
        { id: "C", text: "Là giai đoạn chuyển hóa cơ bản về chất do sự thay đổi về lượng trước đó gây ra" },
        { id: "D", text: "Là sự thay đổi liên tục không gián đoạn trong quá trình phát triển" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 18,
    type: "MULTI_CHOICE",
    prompt:
      "Từ nội dung quy luật chuyển hoá từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại, vận dụng trong hoạt động thực tiễn, cần tránh tư tưởng nào?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Bảo thủ, không dám thực hiện bước nhảy dù lượng đã đủ" },
        { id: "B", text: "Nôn nóng, muốn thay đổi chất ngay lập tức dù lượng chưa đủ" },
        { id: "C", text: "Tích cực, chủ động trong việc tạo ra bước nhảy" },
        { id: "D", text: "Linh hoạt trong việc lựa chọn điểm thay đổi" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Từ nội dung quy luật phủ định của phủ định, đặc điểm nào sau đây không phải của phủ định biện chứng?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Làm tiền đề cho sự phát triển tiếp theo" },
        { id: "B", text: "Tạo ra kết quả cuối cùng trong quá trình vận động" },
        { id: "C", text: "Phủ định sạch trơn, không kế thừa" },
        { id: "D", text: "Có kế thừa những yếu tố tích cực" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 20,
    type: "SINGLE_CHOICE",
    prompt: "Nội dung quy luật chuyển hóa từ những thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại thể hiện:",
    payload: {
      options: [
        { id: "A", text: "Mọi đối tượng đều là sự thống nhất của hai mặt đối lập chất và lượng" },
        { id: "B", text: "Chất mới ra đời sẽ không tiếp tục tác động trở lại duy trì sự thay đổi của lượng" },
        { id: "C", text: "Sự thay đổi về chất luôn diễn ra trước sự thay đổi về lượng" },
        { id: "D", text: "Chất quyết định lượng một cách tuyệt đối" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 21,
    type: "MULTI_CHOICE",
    prompt: "Mâu thuẫn biện chứng là khái niệm dùng để chỉ:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự thay đổi về chất của sự vật, hiện tượng" },
        { id: "B", text: "Sự tác động theo cách vận động, đối lập, mâu thuẫn lẫn nhau giữa các mặt đối lập" },
        { id: "C", text: "Sự liên hệ, tác động theo cách vừa thống nhất, vừa đấu tranh giữa các mặt đối lập" },
        { id: "D", text: "Sự đối lập hoàn toàn giữa các sự vật, hiện tượng" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 22,
    type: "SINGLE_CHOICE",
    prompt: "Quy luật phủ định của phủ định phản ánh đặc điểm nào của sự phát triển?",
    payload: {
      options: [
        { id: "A", text: "Sự thay đổi không kế thừa từ cái cũ" },
        { id: "B", text: "Sự vận động theo chu kỳ khép kín" },
        { id: "C", text: "Sự phát triển diễn ra một cách ngẫu nhiên" },
        { id: "D", text: "Sự phát triển đi lên theo hình xoáy ốc" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 23,
    type: "MULTI_CHOICE",
    prompt: 'Quá trình xây dựng chủ nghĩa xã hội "bỏ qua chế độ tư bản chủ nghĩa" ở Việt Nam trên cơ sở vận dụng nội dung quy luật phủ định của phủ định được hiểu như thế nào?',
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phủ định chủ nghĩa tư bản là yêu cầu của thực tiễn Việt Nam" },
        { id: "B", text: "Phủ định chủ nghĩa tư bản bằng tư duy siêu hình" },
        { id: "C", text: "Phủ định chủ nghĩa tư bản là quá trình khó khăn, phức tạp" },
        { id: "D", text: "Phủ định hoàn toàn hình thái kinh tế - xã hội tư bản chủ nghĩa" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 24,
    type: "SINGLE_CHOICE",
    prompt: 'Câu ca dao: "Một cây làm chẳng nên non; Ba cây chụm lại nên hòn núi cao" thể hiện nội dung quy luật nào của phép biện chứng duy vật?',
    payload: {
      options: [
        { id: "A", text: "Quy luật mâu thuẫn" },
        { id: "B", text: "Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại" },
        { id: "C", text: "Quy luật phủ định của phủ định" },
        { id: "D", text: "Quy luật chất - lượng" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 25,
    type: "MULTI_CHOICE",
    prompt: "Ý nghĩa phương pháp luận của quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại, thể hiện ở:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Không cần chú ý đến điều kiện chủ quan khi thực hiện bước nhảy" },
        { id: "B", text: "Phải biết tích lũy về lượng để có biến đổi về chất" },
        { id: "C", text: "Cần xác định quy mô và nhịp điệu bước nhảy một cách khách quan, khoa học" },
        { id: "D", text: "Thực hiện bước nhảy không cần điều kiện chín muồi" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 26,
    type: "SINGLE_CHOICE",
    prompt: "Lênin nói quy luật mâu thuẫn có vị trí như thế nào trong phép biện chứng duy vật?",
    payload: {
      options: [
        { id: "A", text: "Là hạt nhân của phép biện chứng duy vật, vạch ra nguồn gốc bên trong của sự vận động và phát triển" },
        { id: "B", text: "Vạch ra phương thức của sự phát triển" },
        { id: "C", text: "Vạch ra cách thức của sự phát triển" },
        { id: "D", text: "Vạch ra xu hướng của sự phát triển" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 27,
    type: "MULTI_CHOICE",
    prompt: "Thống nhất giữa các mặt đối lập là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự phát triển diễn ra không ngừng của sự vật, hiện tượng" },
        { id: "B", text: "Các mặt đối lập cần đến nhau, nương tựa vào nhau, làm tiền đề cho nhau tồn tại" },
        { id: "C", text: "Sự tác động qua lại theo hướng bài trừ, phủ định lẫn nhau" },
        { id: "D", text: "Các mặt đối lập tác động ngang nhau" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 28,
    type: "MULTI_CHOICE",
    prompt: "Yếu tố tạo thành mâu thuẫn biện chứng là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Các bộ phận, thuộc tính cùng tồn tại khách quan trong mỗi sự vật, hiện tượng" },
        { id: "B", text: "Sự thống nhất tuyệt đối giữa các mặt đối lập" },
        { id: "C", text: "Các yếu tố độc lập không liên quan đến nhau" },
        { id: "D", text: "Các mặt đối lập có khuynh hướng biến đổi trái ngược nhau" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 29,
    type: "MULTI_CHOICE",
    prompt: "Vị trí của quy luật phủ định của phủ định trong phép biện chứng duy vật?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Chỉ ra cách thức của sự phát triển" },
        { id: "B", text: "Chỉ ra khuynh hướng của sự phát triển" },
        { id: "C", text: "Chỉ ra hình thức của sự phát triển" },
        { id: "D", text: "Chỉ ra nguồn gốc của sự phát triển" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 30,
    type: "SINGLE_CHOICE",
    prompt: "Luận điểm nào sau đây là sai?",
    payload: {
      options: [
        { id: "A", text: "Hai mặt đối lập biện chứng của sự vật liên hệ với nhau tạo thành mâu thuẫn biện chứng" },
        { id: "B", text: "Không phải ghép bất kỳ hai mặt đối lập lại với nhau là được mâu thuẫn biện chứng" },
        { id: "C", text: "Các mặt đối lập liên hệ, tác động qua lại với nhau một cách khách quan" },
        { id: "D", text: "Ghép hai mặt đối lập lại với nhau là được mâu thuẫn biện chứng" },
      ],
    },
    answer: { correctId: "D" },
  },
];

