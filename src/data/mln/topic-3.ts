import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic3Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "MULTI_CHOICE",
    prompt: "Quan điểm của chủ nghĩa duy vật siêu hình về mối quan hệ giữa vật chất và ý thức?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tuyệt đối hoá yếu tố vật chất" },
        { id: "B", text: "Vật chất và ý thức tồn tại song song" },
        { id: "C", text: "Vật chất sinh ra ý thức, phủ nhận tính độc lập tương đối của ý thức" },
        { id: "D", text: "Ý thức quyết định vật chất" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt:
      "Theo triết học Mác - Lênin, trong nhận thức và hoạt động thực tiễn, mọi chủ trương, đường lối, kế hoạch, mục tiêu đều phải xuất phát từ:",
    payload: {
      options: [
        { id: "A", text: "Kinh nghiệm lịch sử" },
        { id: "B", text: "Lý thuyết trừu tượng" },
        { id: "C", text: "Ý muốn chủ quan" },
        { id: "D", text: "Thực tế khách quan" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Nguyên tắc phương pháp luận nào sau đây không đúng trong mối quan hệ giữa vật chất và ý thức?",
    payload: {
      options: [
        { id: "A", text: "Phát huy tính năng động, sáng tạo của con người" },
        { id: "B", text: "Xuất phát từ thực tế khách quan" },
        { id: "C", text: "Kết hợp hài hòa lợi ích cá nhân và tập thể" },
        { id: "D", text: "Hành động theo ý chí, cảm tính" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Để tránh rơi vào chủ nghĩa duy tâm, cần làm gì?",
    payload: {
      options: [
        { id: "A", text: "Tập trung vào suy nghĩ cá nhân" },
        { id: "B", text: "Dựa vào điều kiện vật chất thực tế, tôn trọng quy luật khách quan" },
        { id: "C", text: "Coi trọng lý thuyết hơn thực hành" },
        { id: "D", text: "Tin tưởng tuyệt đối vào ý thức" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Nếu chỉ tôn trọng tính khách quan mà không phát huy tính năng động chủ quan sẽ dẫn đến:",
    payload: {
      options: [
        { id: "A", text: "Tiến bộ xã hội nhanh chóng" },
        { id: "B", text: "Tư duy máy móc, thụ động, trì trệ" },
        { id: "C", text: "Đổi mới mạnh mẽ" },
        { id: "D", text: "Sáng tạo đột phá" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Để vận dụng giải quyết đúng đắn mối quan hệ giữa vật chất và ý thức, chúng ta phải biết kết hợp hài hòa:",
    payload: {
      options: [
        { id: "A", text: "Giữa vật chất và ý thức" },
        { id: "B", text: "Giữa chủ quan và khách quan" },
        { id: "C", text: "Giữa lý luận và thực tiễn" },
        { id: "D", text: "Giữa lợi ích cá nhân, lợi ích tập thể, lợi ích xã hội" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, ý thức có thể làm biến đổi hoàn cảnh vật chất vì:",
    payload: {
      options: [
        { id: "A", text: "Vì ý thức chỉ đạo hoạt động thực tiễn của con người" },
        { id: "B", text: "Vì ý thức là lực lượng vật chất" },
        { id: "C", text: "Vì ý thức là vật chất" },
        { id: "D", text: "Vì ý thức tồn tại độc lập với vật chất" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt:
      "Theo quan điểm duy vật biện chứng, ý thức thường thay đổi chậm hơn so với sự biến đổi của thế giới vật chất vì:",
    payload: {
      options: [
        { id: "A", text: "Vì ý thức không có tính ổn định" },
        { id: "B", text: "Vì ý thức có tính độc lập tương đối, có đời sống riêng" },
        { id: "C", text: "Vì con người không muốn thay đổi ý thức" },
        { id: "D", text: "Vì vật chất không quyết định ý thức" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, ý thức tác động trở lại vật chất có nghĩa là:",
    payload: {
      options: [
        { id: "A", text: "Ý thức có thể làm biến đổi những điều kiện, hoàn cảnh vật chất thông qua hoạt động thực tiễn" },
        { id: "B", text: "Ý thức quyết định vật chất" },
        { id: "C", text: "Ý thức và vật chất không liên quan đến nhau" },
        { id: "D", text: "Ý thức tạo ra vật chất" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Tại sao xã hội càng phát triển thì vai trò của ý thức ngày càng to lớn?",
    payload: {
      options: [
        { id: "A", text: "Vì trong thời đại thông tin, kinh tế tri thức, tri thức khoa học đã trở thành lực lượng sản xuất trực tiếp" },
        { id: "B", text: "Vì trình độ giáo dục ngày càng cao" },
        { id: "C", text: "Vì con người ngày càng thông minh hơn" },
        { id: "D", text: "Vì con người ngày càng ít phụ thuộc vào tự nhiên" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Khía cạnh nào dưới đây không thuộc vai trò quyết định của vật chất đối với ý thức?",
    payload: {
      options: [
        { id: "A", text: "Vật chất quyết định màu sắc của ý thức" },
        { id: "B", text: "Vật chất quyết định nội dung của ý thức" },
        { id: "C", text: "Vật chất quyết định sự vận động, phát triển của ý thức" },
        { id: "D", text: "Vật chất quyết định nguồn gốc của ý thức" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt:
      'Khẳng định "vật chất sinh ra, cho nên lẽ tất nhiên, ý thức - một thuộc tính của bộ phận con người - cũng do giới tự nhiên, vật chất sinh ra" thể hiện vai trò quyết định của vật chất ở khía cạnh nào?',
    payload: {
      options: [
        { id: "A", text: "Vật chất quyết định nguồn gốc của ý thức" },
        { id: "B", text: "Vật chất quyết định bản chất của ý thức" },
        { id: "C", text: "Vật chất quyết định sự vận động, phát triển của ý thức" },
        { id: "D", text: "Vật chất quyết định nội dung của ý thứ" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 13,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm triết học Mác - Lênin, mối quan hệ giữa vật chất và ý thức là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vật chất và ý thức tồn tại song song" },
        { id: "B", text: "Ý thức có tính độc lập tương đối, tác động tích cực trở lại vật chất" },
        { id: "C", text: "Vật chất quyết định ý thức" },
        { id: "D", text: "Ý thức quyết định vật chất" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 14,
    type: "MULTI_CHOICE",
    prompt:
      "Vận dụng mối quan hệ giữa vật chất và ý thức theo quan điểm của triết học Mác - Lênin, muốn đạt hiệu quả trong hoạt động thực tiễn, cần:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Hành động theo ý chí chủ quan" },
        { id: "B", text: "Phát huy tính năng động, sáng tạo của con người thông qua hoạt động thực tiễn" },
        { id: "C", text: "Dựa vào niềm tin tôn giáo" },
        { id: "D", text: "Xuất phát từ thực tế khách quan" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt: "Theo triết học Mác - Lênin, ý thức là sự phản ánh thế giới vật chất vào trong đầu óc con người là:",
    payload: {
      options: [
        { id: "A", text: 'Phản ánh máy móc như "soi gương"' },
        { id: "B", text: "Chỉ ghi nhận những gì đang tồn tại" },
        { id: "C", text: "Bắt chước hoàn toàn hiện thực" },
        { id: "D", text: "Phản ánh có chọn lọc, phân tích, tổng hợp và dự báo" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 16,
    type: "SINGLE_CHOICE",
    prompt: 'Theo quan điểm duy vật biện chứng, việc con người tạo ra "thiên nhiên thứ hai" là nhờ:',
    payload: {
      options: [
        { id: "A", text: "Di sản văn hóa dân tộc" },
        { id: "B", text: "Sự phát triển của khoa học tự nhiên" },
        { id: "C", text: "Các hiện tượng siêu nhiên" },
        { id: "D", text: "Ý thức và hoạt động thực tiễn của con người" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 17,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, điều gì xảy ra khi ý thức phản ánh đúng hiện thực?",
    payload: {
      options: [
        { id: "A", text: "Góp phần cải tạo hiện thực" },
        { id: "B", text: "Gây tổn thất cho thực tiễn" },
        { id: "C", text: "Làm chậm tiến bộ xã hội" },
        { id: "D", text: "Làm sai lệch hiện thực" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 18,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, tính độc lập tương đối của ý thức có nghĩa là:",
    payload: {
      options: [
        { id: "A", text: "Ý thức có đời sống riêng, có quy luật vận động riêng, không lệ thuộc máy móc vào vật chất" },
        { id: "B", text: "Ý thức luôn phản ánh chính xác vật chất" },
        { id: "C", text: "Ý thức hoàn toàn độc lập với vật chất" },
        { id: "D", text: "Ý thức không thể tác động trở lại vật chất" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Ý thức quyết định thành công hay thất bại của hoạt động con người như thế nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Ý thức không ảnh hưởng đến kết quả hoạt động" },
        { id: "B", text: "Ý thức đúng sẽ dẫn đến thành công, ý thức sai sẽ dẫn đến thất bại" },
        { id: "C", text: "Khi phản ánh đúng hiện thực, ý thức có thể dự báo, tiên đoán một cách chính xác cho hiện thực" },
        { id: "D", text: "Ý thức luôn dẫn đến thành công" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 20,
    type: "MULTI_CHOICE",
    prompt:
      'Từ mối quan hệ giữa vật chất và ý thức, hãy chọn 2 đáp án trả lời đúng cho nội dung đoạn thơ sau:\n\n"Không gian được trí óc\nĐế quốc tù ta, ta chẳng tù\nTa còn bộ óc, ta không lo\nGiam người khóa cả chân tay lại\nChẳng thể ngăn ta nghĩ tự do"\n(Không gian được trí óc - Xuân Thủy)',
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vai trò của vật chất với ý thức" },
        { id: "B", text: "Vật chất quyết định màu sắc của ý thức" },
        { id: "C", text: "Vật chất quyết định nội dung của ý thức" },
        { id: "D", text: "Ý thức có tính độc lập tương đối, tác động trở lại vật chất" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 21,
    type: "MULTI_CHOICE",
    prompt: "Theo triết học Mác - Lênin, nguyên tắc phương pháp luận rút ra từ mối quan hệ giữa vật chất và ý thức là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tôn trọng tính khách quan" },
        { id: "B", text: "Tách biệt giữa tính khách quan và tính chủ quan" },
        { id: "C", text: "Phát huy tính năng động chủ quan" },
        { id: "D", text: "Tôn trọng tính khách quan là chính" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 22,
    type: "SINGLE_CHOICE",
    prompt: 'Khẳng định "Vật chất thay đổi thì sớm hay muộn, ý thức cũng phải thay đổi theo" là nội dung:',
    payload: {
      options: [
        { id: "A", text: "Vật chất quyết định màu sắc của ý thức" },
        { id: "B", text: "Vật chất quyết định nội dung của ý thức" },
        { id: "C", text: "Vật chất quyết định sự vận động, phát triển của ý thức" },
        { id: "D", text: "Vật chất quyết định nguồn gốc của ý thức" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 23,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, vai trò của bộ óc con người trong mối quan hệ giữa vật chất và ý thức là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Ý thức tồn tại phụ thuộc vào hoạt động thần kinh của bộ não trong quá trình phản ánh hiện thực khách quan" },
        { id: "B", text: "Là ý thức tinh thần sinh ra thế giới vật chất" },
        { id: "C", text: "Không liên quan đến ý thức, ý thức của con người đã bị trừu tượng hóa" },
        { id: "D", text: "Là một dạng vật chất có tổ chức cao nhất, là cơ quan phản ánh để hình thành ý thức" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 24,
    type: "MULTI_CHOICE",
    prompt: 'Nguyên tắc phương pháp luận "tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan" có ý nghĩa gì?',
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phát huy tính năng động chủ quan" },
        { id: "B", text: "Tôn trọng tính khách quan" },
        { id: "C", text: "Chỉ cần phát huy tính năng động chủ quan" },
        { id: "D", text: "Chỉ cần xuất phát từ hiện thực khách quan" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 25,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, vật chất quyết định nguồn gốc của ý thức vì:",
    payload: {
      options: [
        { id: "A", text: "Ý thức có trước vật chất" },
        { id: "B", text: "Ý thức là sản phẩm của vật chất" },
        { id: "C", text: "Vật chất là thuộc tính của ý thức" },
        { id: "D", text: "Sự vận động của thế giới vật chất là yếu tố quyết định sự ra đời của cái vật chất" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 26,
    type: "MULTI_CHOICE",
    prompt:
      "Theo quan điểm của chủ nghĩa duy vật biện chứng, tính độc lập tương đối của ý thức thể hiện rõ nhất ở điểm nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Được sinh ra trực tiếp từ vật chất" },
        { id: "B", text: "Luôn sát với hiện thực" },
        { id: "C", text: "Có quy luật vận động riêng, không lệ thuộc một cách máy móc vào vật chất" },
        { id: "D", text: "Có tính độc lập tương đối, tác động trở lại thế giới vật chất" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 27,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu nào đúng, phát biểu nào sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Ý thức có thể tồn tại mà không cần có sự phản ánh hiện thực khách quan thông qua bộ não." },
        { id: "2", text: "Ý thức là thuộc tính của con người nhưng hoàn toàn tách rời khỏi thế giới vật chất và không bị chi phối bởi nó." },
        { id: "3", text: "Ý thức - một thuộc tính của bộ phận con người - cũng do giới tự nhiên, vật chất sinh ra." },
        { id: "4", text: "Con người là kết quả của quá trình tiến hóa tự nhiên, do giới tự nhiên sinh ra nên ý thức cũng do vật chất sinh ra." },
      ],
    },
    answer: { map: { "1": false, "2": false, "3": true, "4": true } },
  },
  {
    order: 28,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các nội dung dưới đây vào ô tương ứng:",
    payload: {
      prompts: [
        { id: "p1", text: 'Dân gian có câu: "Ngọc kia chuốt mãi cũng tròn/Sắt kia mài mãi cũng nên kim", theo quan điểm duy vật biện chứng, đó là nội dung:' },
        { id: "p2", text: 'Dân gian có câu: "Có thực mới vực được đạo", theo quan điểm duy vật biện chứng, đó là nội dung:' },
      ],
      chips: [
        { id: "c1", text: "Ý thức có tính độc lập tương đối, tác động trở lại vật chất" },
        { id: "c2", text: "Vai trò của vật chất với ý thức" },
      ],
    },
    answer: {
      matchMap: {
        p1: "c1",
        p2: "c2",
      },
    },
  },
  {
    order: 29,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các nội dung khớp với các nội dung từ 1 - 4 trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "Quan điểm nào coi ý thức, tinh thần vốn của con người đã bị trừu tượng hóa, tách khỏi con người hiện thực thành một lực lượng thần bí?" },
        { id: "p2", text: "Quan điểm nào tuyệt đối hoá yếu tố vật chất, chỉ nhấn mạnh một chiều vai trò của vật chất sinh ra ý thức?" },
        { id: "p3", text: "Quan điểm nào cho rằng ý thức có tính độc lập tương đối và tác động trở lại vật chất?" },
        { id: "p4", text: "Quan điểm nào phủ nhận tính khách quan, cường điệu vai trò của nhân tố chủ quan, duy ý chí?" },
      ],
      chips: [
        { id: "c1", text: "Chủ nghĩa duy tâm khách quan" },
        { id: "c2", text: "Chủ nghĩa duy vật siêu hình" },
        { id: "c3", text: "Chủ nghĩa duy vật biện chứng" },
        { id: "c4", text: "Chủ nghĩa duy tâm chủ quan" },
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
  },
  {
    order: 30,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả các nội dung liệt kê dưới đây vào các cột tương ứng:",
    payload: {
      columns: [
        { id: "col1", title: "1) Theo quan điểm của chủ nghĩa duy vật biện chứng, ý thức có tính độc lập tương đối và tác động trở lại vật chất là:" },
        { id: "col2", title: "2) Theo quan điểm của chủ nghĩa duy vật biện chứng, mối quan hệ giữa vật chất và ý thức là:" },
      ],
      chips: [
        { id: "c1", text: "Ý thức là sự phản ánh thế giới vật chất vào trong đầu óc con người" },
        { id: "c2", text: "Vật chất quyết định ý thức, còn ý thức tác động tích cực trở lại vật chất" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1"],
        col2: ["c2"],
      },
    },
  },
];

