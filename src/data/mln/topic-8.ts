import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic8Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Cách viết nào sau đây là đúng:",
    payload: {
      options: [
        { id: "A", text: "Hình thái kinh tế của xã hội" },
        { id: "B", text: "Hình thái xã hội" },
        { id: "C", text: "Hình thái kinh tế — xã hội" },
        { id: "D", text: "Hình thái kinh tế, xã hội" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Nhân tố quyết định xu hướng phát triển của các hình thái kinh tế - xã hội là:",
    payload: {
      options: [
        { id: "A", text: "Ý thức của giai cấp nắm quyền lực nhà nước" },
        { id: "B", text: "Điều kiện khách quan và chủ quan của mỗi xã hội" },
        { id: "C", text: "Quy luật khách quan" },
        { id: "D", text: "Ý chí của nhân dân" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Đâu là nhận định SAI về ý thức xã hội?",
    payload: {
      options: [
        { id: "A", text: "Ý thức xã hội có thể vượt trước tồn tại xã hội." },
        { id: "B", text: "Ý thức xã hội có tính độc lập tương đối đối với tồn tại xã hội." },
        { id: "C", text: "Ý thức xã hội luôn lạc hậu hơn tồn tại xã hội." },
        { id: "D", text: "Ý thức xã hội có thể tác động trở lại tồn tại xã hội." },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt:
      "Sau khi học xong lý thuyết về hình thái kinh tế – xã hội do C. Mác đề xướng, em hãy cho biết lý thuyết hình thái kinh tế - xã hội đã khắc phục được những hạn chế cơ bản nào trong các quan niệm về xã hội đã từng có trước đây?",
    payload: {
      options: [
        { id: "A", text: "Quan niệm duy tâm và tôn giáo" },
        { id: "B", text: "Quan niệm trừu tượng, duy vật tầm thường và phi lịch sử" },
        { id: "C", text: "Quan niệm duy tâm khách quan và tôn giáo, huyền thoại" },
        { id: "D", text: "Quan niệm siêu hình và duy tâm, tôn giáo" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật lịch sử, yếu tố cơ bản nhất tạo thành điều kiện sinh hoạt vật chất của xã hội là các yếu tố thuộc về:",
    payload: {
      options: [
        { id: "A", text: "Phương thức sản xuất ra của cải vật chất" },
        { id: "B", text: "Không có yếu tố nào là cơ bản nhất mà tùy thuộc các điều kiện lịch sử cụ thể khác nhau" },
        { id: "C", text: "Điều kiện dân cư" },
        { id: "D", text: "Điều kiện tự nhiên" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Mối quan hệ giữa ý thức xã hội và ý thức cá nhân là biểu thị của mối quan hệ:",
    payload: {
      options: [
        { id: "A", text: "Nội dung và hình thức" },
        { id: "B", text: "Bản chất và hiện tượng" },
        { id: "C", text: "Cái chung và cái riêng" },
        { id: "D", text: "Cái chung và cái đơn nhất" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: 'Quá trình "lịch sử – tự nhiên" của sự phát triển các hình thái kinh tế – xã hội là quá trình phát triển theo:',
    payload: {
      options: [
        { id: "A", text: "Ý niệm tuyệt đối" },
        { id: "B", text: "Ý muốn chủ quan của con người" },
        { id: "C", text: "Quy luật tự nhiên" },
        { id: "D", text: "Quy luật khách quan của xã hội" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Trong các hình thái ý thức xã hội sau, hình thái ý thức xã hội nào tác động đến kinh tế một cách trực tiếp:",
    payload: {
      options: [
        { id: "A", text: "Ý thức đạo đức" },
        { id: "B", text: "Ý thức pháp quyền" },
        { id: "C", text: "Ý thức chính trị" },
        { id: "D", text: "Ý thức thẩm mỹ" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Ý thức xã hội gồm các hình thái ý thức cơ bản nào sau đây?",
    payload: {
      options: [
        { id: "A", text: "Ý thức chính trị, ý thức pháp quyền, ý thức đạo đức, ý thức thẩm mỹ, ý thức tôn giáo, ý thức khoa học, ý thức triết học." },
        { id: "B", text: "Ý thức chính trị, ý thức pháp quyền, ý thức văn hóa, ý thức môi trường, ý thức tôn giáo, ý thức khoa học, ý thức triết học." },
        { id: "C", text: "Ý thức chính trị, ý thức pháp quyền, ý thức đạo đức, ý thức dân tộc, ý thức tôn giáo, ý thức khoa học, ý thức triết học." },
        { id: "D", text: "Ý thức chính trị, ý thức pháp quyền, ý thức đạo đức, ý thức văn hóa, ý thức tôn giáo, ý thức khoa học, ý thức triết học." },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt:
      "C. Mác dự báo tri thức trở thành lực lượng sản xuất trực tiếp hiện nay đang được thực tiễn của cuộc cách mạng chuyển đổi số, thời đại trí tuệ nhân tạo xác nhận tính đúng đắn. Điều này thể hiện:",
    payload: {
      options: [
        { id: "A", text: "Ý thức xã hội thường lạc hậu hơn tồn tại xã hội" },
        { id: "B", text: "Ý thức xã hội có tính kế thừa tồn tại xã hội" },
        { id: "C", text: "Ý thức xã hội có thể vượt trước tồn tại xã hội" },
        { id: "D", text: "Ý thức xã hội tác động trở lại tồn tại xã hội" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Lựa chọn phương án đúng theo quan điểm triết học Mác - Lênin về đặc điểm tâm lý xã hội:",
    payload: {
      options: [
        { id: "A", text: "Tâm lý xã hội là sự phản ánh gián tiếp có tính tự phát thường ghi lại những mặt bề ngoài tồn tại xã hội." },
        { id: "B", text: "Tâm lý xã hội mang tính phong phú và phức tạp, nhưng không tuân theo các quy luật tâm lý." },
        { id: "C", text: "Tâm lý xã hội không có vai trò quan trọng trong ý thức xã hội." },
        { id: "D", text: "Tâm lý xã hội là sự phản ánh một cách trực tiếp và tự phát những điều kiện sinh hoạt hàng ngày của con người, nên nó chỉ ghi lại những gì dễ thấy, những gì nằm trên bề mặt của tồn tại xã hội" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt: "Lý luận hình thái kinh tế - xã hội là cơ sở khoa học để:",
    payload: {
      options: [
        { id: "A", text: "Giải thích đầy đủ mọi hiện tượng xã hội." },
        { id: "B", text: "Xác lập phương pháp luận khoa học chung nhất để giải thích các hiện tượng xã hội." },
        { id: "C", text: 'Xác lập phương pháp luận chung ở tầm "duy nhất khoa học" cho mọi quá trình nghiên cứu.' },
        { id: "D", text: "Giải thích chính xác và đầy đủ mọi hiện tượng xã hội" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 13,
    type: "SINGLE_CHOICE",
    prompt: "Theo C.Mác, về đại thể, quá trình phát triển tuần tự của xã hội loài người đã lần lượt trải qua các phương thức sản xuất:",
    payload: {
      options: [
        { id: "A", text: "Nguyên thủy, Á châu, cổ đại, phong kiến và tư sản hiện đại" },
        { id: "B", text: "Á châu, cổ đại, phong kiến và tư sản hiện đại" },
        { id: "C", text: "Nô lệ, phong kiến, tư sản và xã hội chủ nghĩa" },
        { id: "D", text: "Cộng sản nguyên thủy, chiếm hữu nô lệ, phong kiến, tư sản chủ nghĩa và cộng sản chủ nghĩa" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 14,
    type: "MULTI_CHOICE",
    prompt: "Khái niệm ý thức xã hội dùng để chỉ:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Được nảy sinh từ tồn tại xã hội và phản ánh tồn tại xã hội trong những giai đoạn nhất định" },
        { id: "B", text: "Phương diện sinh hoạt vật chất của xã hội" },
        { id: "C", text: "Những đặc trưng về tâm lý, tính cách của một cộng đồng dân tộc" },
        { id: "D", text: "Phương diện sinh hoạt tinh thần của đời sống xã hội" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 15,
    type: "MULTI_CHOICE",
    prompt: "Các yếu tố cấu thành tồn tại xã hội bao gồm:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phương thức sản xuất" },
        { id: "B", text: "Điều kiện tự nhiên - hoàn cảnh địa lý" },
        { id: "C", text: "Lực lượng sản xuất" },
        { id: "D", text: "Kiến trúc thượng tầng" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 16,
    type: "MULTI_CHOICE",
    prompt: "Các tính chất nào sau đây biểu hiện tính độc lập tương đối của ý thức xã hội",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tính lệ thuộc" },
        { id: "B", text: "Tính lạc hậu" },
        { id: "C", text: "Tính tích cực sáng tạo" },
        { id: "D", text: "Tính kế thừa" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 17,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm triết học của Mác - Lênin, lựa chọn phương án đúng về đặc điểm hệ tư tưởng.",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        {
          id: "A",
          text: "Hệ tư tưởng là hệ thống những quan điểm, hệ thống hóa, khái quát hóa các kinh nghiệm xã hội để hình thành nên những quan điểm, những tư tưởng về chính trị, pháp luật, triết học, đạo đức",
        },
        { id: "B", text: "Tất cả hệ tư tưởng đều là hệ tư tưởng khoa học" },
        { id: "C", text: "Hệ tư tưởng không ảnh hưởng đến sự phát triển của khoa học. Hệ tư tưởng ra đời trực tiếp từ tâm lý xã hội, là sự cô đọng của tâm lý xã hội" },
        { id: "D", text: "Hệ tư tưởng là giai đoạn phát triển cao hơn của ý thức xã hội, là sự nhận thức lý luận về tồn tại xã hội." },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 18,
    type: "MULTI_CHOICE",
    prompt: "Lựa chọn 2 đáp án để hoàn thiện định nghĩa về kiến trúc thượng tầng là?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Hệ tư tưởng của giai cấp thống trị" },
        { id: "B", text: "Toàn bộ những thiết chế xã hội tương ứng" },
        { id: "C", text: "Toàn bộ những quan điểm chính trị, pháp quyền, đạo đức, triết học, tôn giáo" },
        { id: "D", text: "Toàn bộ những quan điểm của xã hội" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Đặc điểm của ý thức xã hội thông thường",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phản ánh trực tiếp đời sống hàng ngày" },
        { id: "B", text: "Có tính chỉnh thể, hệ thống" },
        { id: "C", text: "Rất phong phú sinh động" },
        { id: "D", text: "Phản ánh gián tiếp hiện thực và rất phong phú sinh động" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 20,
    type: "MULTI_CHOICE",
    prompt: "Thực chất của việc bỏ qua giai đoạn phát triển tư bản chủ nghĩa ở nước ta là gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Bỏ qua các giai đoạn phát triển tuần tự như các nước tư bản chủ nghĩa Tây Âu" },
        { id: "B", text: "Bỏ qua lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa" },
        { id: "C", text: "Bỏ qua sự thống trị của cơ sở hạ tầng và kiến trúc thượng tầng tư bản chủ nghĩa" },
        { id: "D", text: "Bỏ qua toàn bộ hệ thống kinh tế tư bản chủ nghĩa" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 21,
    type: "MULTI_CHOICE",
    prompt: "Trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam hiện nay, vẫn tồn tại tư tưởng trọng nam khinh nữ - tư tưởng đặc trưng của thời kỳ phong kiến. Điều này là do:",
    instruction: "Chọn hai đáp án trả lời",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Do sự tác động lẫn nhau của các hình thái ý thức xã hội" },
        { id: "B", text: "Do sức mạnh của thói quen, tập quán, truyền thống" },
        { id: "C", text: "Do điều kiện tồn tại xã hội phát triển quá nhanh" },
        { id: "D", text: "Do tính bảo thủ của hình thái ý thức đạo đức" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 22,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật lịch sử, nguyên nhân tính lạc hậu của ý thức xã hội?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Do ý thức xã hội có tính kế thừa" },
        { id: "B", text: "Do ý thức xã hội không phản ánh kịp sự phát triển của cuộc sống" },
        { id: "C", text: "Do ý thức xã hội phản ánh trực tiếp tồn tại xã hội" },
        { id: "D", text: "Do ý thức của tâm lý xã hội" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 23,
    type: "MULTI_CHOICE",
    prompt: "Mỗi hình thái kinh tế - xã hội đều được cấu thành từ các nhân tố",
    instruction: "Chọn 2 phương án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Lực lượng sản xuất" },
        { id: "B", text: "Phương thức sản xuất" },
        { id: "C", text: "Quan hệ kinh tế" },
        { id: "D", text: "Kiến trúc thượng tầng." },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 24,
    type: "MULTI_CHOICE",
    prompt: "Muốn nhận thức và cải tạo xã hội cũ, xây dựng xã hội mới phải tác động vào những yếu tố nào?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Quan hệ xã hội" },
        { id: "B", text: "Tồn tại xã hội" },
        { id: "C", text: "Kiến trúc thượng tầng" },
        { id: "D", text: "Phương thức sản xuất" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 25,
    type: "MULTI_CHOICE",
    prompt: "Lựa chọn phương án SAI về vai trò của tồn tại xã hội trong quan hệ biện chứng với ý thức xã hội theo quan điểm của chủ nghĩa Mác - Lênin:",
    instruction: "Chọn 2 phương án trả lời SAI",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tồn tại xã hội có vai trò quyết định đối với các hình thái ý thức xã hội một cách đơn giản, trực tiếp, không qua các khâu trung gian." },
        { id: "B", text: "Ý thức xã hội không phụ thuộc một cách thụ động vào tồn tại xã hội." },
        { id: "C", text: "Tồn tại xã hội quyết định ý thức xã hội." },
        { id: "D", text: "Khi tồn tại xã hội đã thay đổi thì toàn bộ các yếu tố cấu thành ý thức xã hội biến đổi ngay lập tức." },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 26,
    type: "MULTI_CHOICE",
    prompt: 'C. Mác viết: "Tôi coi sự phát triển của những hình thái kinh tế — xã hội là một quá trình lịch sử — tự nhiên", theo nghĩa:',
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự phát triển của các hình thái kinh tế — xã hội ngoài tuân theo ý chí của lãnh tụ" },
        { id: "B", text: "Sự phát triển của các hình thái kinh tế — xã hội tuân theo các quy luật chung" },
        { id: "C", text: "Sự phát triển của các hình thái kinh tế — xã hội tuân theo quy luật khách quan của xã hội" },
        { id: "D", text: "Sự phát triển của các hình thái kinh tế — xã hội cũng giống như sự phát triển của tự nhiên không phụ thuộc vào ý muốn chủ quan của con người" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 27,
    type: "MULTI_CHOICE",
    prompt: "Nguồn gốc kinh tế của sự vận động và phát triển của hình thái kinh tế - xã hội?",
    instruction: "Chọn 3 phán đoán trả lời sai",
    payload: {
      selectCount: 3,
      options: [
        { id: "A", text: "Sự tăng lên không ngừng của năng suất lao động" },
        { id: "B", text: "Mâu thuẫn giai cấp trong xã hội có giai cấp" },
        { id: "C", text: "Mâu thuẫn giữa lực lượng sản xuất với quan hệ sản xuất" },
        { id: "D", text: "Ý muốn của các vĩ nhân, lãnh tụ" },
      ],
    },
    answer: { correctIds: ["A", "B", "D"] },
  },
  {
    order: 28,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào chỗ trống:",
    payload: {
      textBefore:
        '"Hình thái kinh tế - xã hội là một phạm trù của chủ nghĩa duy vật lịch sử dùng để chỉ xã hội ở từng giai đoạn lịch sử nhất định, với một kiểu ',
      textAfter:
        ' đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của lực lượng sản xuất, và với một kiểu kiến trúc thượng tầng tương ứng được xây dựng trên những quan hệ sản xuất đó"',
      chips: [
        { id: "c1", text: "Quan hệ sản xuất" },
        { id: "d1", text: "Lực lượng sản xuất" },
        { id: "d2", text: "Cơ sở hạ tầng" },
        { id: "d3", text: "Phương thức sản xuất" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 29,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào chỗ trống trong câu sau:",
    payload: {
      textBefore:
        "Đoạn văn: Quá trình lịch sử - tự nhiên của sự phát triển xã hội chẳng những diễn ra bằng con đường ",
      textAfter:
        " mà còn bao hàm cả sự bỏ qua trong những điều kiện lịch sử nhất định, hoặc một vài hình thái kinh tế - xã hội nhất định",
      chips: [
        { id: "c1", text: "Phát triển tuần tự" },
        { id: "d1", text: "Phát triển từ từ" },
        { id: "d2", text: "Phát triển nhảy vọt" },
        { id: "d3", text: "Phát triển" },
        { id: "d4", text: "Phát triển rút ngắn" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 30,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào chỗ trống để hoàn thiện khẳng định sau của Mác:",
    payload: {
      textBefore: "“Sự phát triển của các hình thái kinh tế - xã hội là một quá trình ",
      textAfter: " ”.",
      chips: [
        { id: "c1", text: "Lịch sử - tự nhiên" },
        { id: "d1", text: "Lịch sử tất yếu theo quy luật" },
        { id: "d2", text: "Lịch sử của các nước châu Âu" },
        { id: "d3", text: "Lịch sử của các dân tộc" },
        { id: "d4", text: "Lịch sử khách quan" },
        { id: "d5", text: "Lịch sử đi lên" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
];

