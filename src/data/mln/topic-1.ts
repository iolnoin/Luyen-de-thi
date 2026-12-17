import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic1Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Triết học ra đời từ đâu?",
    payload: {
      options: [
        { id: "A", text: "Từ thực tiễn, do nhu cầu của thực tiễn" },
        { id: "B", text: "Từ sự suy tư của con người về bản thân mình" },
        { id: "C", text: "Từ sự sáng tạo của nhà tư tưởng" },
        { id: "D", text: "Từ sự vận động của ý muốn chủ quan của con người" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 2,
    type: "MULTI_CHOICE",
    prompt: "Những điều kiện lịch sử nào sau đây là cơ sở cho sự ra đời của triết học Mác?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự phát triển của chủ nghĩa duy vật siêu hình" },
        { id: "B", text: "Phong trào giải phóng dân tộc ở các nước thuộc địa" },
        { id: "C", text: "Sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử" },
        { id: "D", text: "Sự củng cố và phát triển của phương thức sản xuất tư bản chủ nghĩa" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 3,
    type: "MULTI_CHOICE",
    prompt: "Triết học Mác - Lênin là gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là khoa học nghiên cứu về con người" },
        {
          id: "B",
          text: "Là thế giới quan và phương pháp luận khoa học, cách mạng của giai cấp công nhân, nhân dân lao động và các lực lượng xã hội tiến bộ trong nhận thức và cải tạo thế giới",
        },
        { id: "C", text: "Hệ thống quan điểm duy vật biện chứng về tự nhiên, xã hội và tư duy" },
        { id: "D", text: "Là khoa học nghiên cứu những quy luật chung nhất của tự nhiên" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Các hình thức của chủ nghĩa duy tâm là:",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy tâm chất phác và chủ nghĩa duy tâm siêu hình" },
        { id: "B", text: "Chủ nghĩa duy tâm biện chứng và chủ nghĩa duy tâm khách quan" },
        { id: "C", text: "Chủ nghĩa duy tâm siêu hình và chủ nghĩa duy tâm biện chứng" },
        { id: "D", text: "Chủ nghĩa duy tâm khách quan và chủ nghĩa duy tâm chủ quan" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt:
      "Những phát minh của khoa học tự nhiên nửa đầu thế kỷ XIX đã cung cấp cơ sở tri thức khoa học cho sự phát triển của cái gì?",
    payload: {
      options: [
        { id: "A", text: "Phát triển phương pháp tư duy siêu hình" },
        {
          id: "B",
          text: "Phát triển tư duy biện chứng thoát khỏi tính tự phát thời kỳ cổ đại và thoát khỏi cái vỏ thần bí của phép biện chứng duy tâm",
        },
        { id: "C", text: "Phát triển phép biện chứng tự phát" },
        { id: "D", text: "Phát triển tinh thần bí của phép biện chứng duy vật" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt:
      "Biểu hiện nào sau đây phản ánh đúng bản chất của cuộc cách mạng khoa học và công nghệ hiện đại?",
    payload: {
      options: [
        { id: "A", text: "Cơ sở lý luận cho các phát minh khoa học" },
        { id: "B", text: "Tăng trưởng dân số nhanh chóng" },
        { id: "C", text: "Cải biến về chất các lực lượng sản xuất trên cơ sở tri thức khoa học" },
        { id: "D", text: "Phát triển mạnh mẽ của ngành nông nghiệp, công nghiệp" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Trong sự phát triển của xã hội hiện đại, triết học Mác - Lênin đóng vai trò gì?",
    payload: {
      options: [
        { id: "A", text: "Hợp thức hóa mọi hình thức hợp tác quốc tế" },
        { id: "B", text: "Không thúc đẩy hợp tác giữa các quốc gia" },
        { id: "C", text: "Phân tích xu hướng phát triển của xã hội hiện đại dưới góc nhìn khoa học và cách mạng" },
        { id: "D", text: "Bảo vệ lợi ích của chủ nghĩa tư bản" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt:
      "Triết học Mác - Lênin nói chung có giá trị định hướng quan trọng cho con người trong nhận thức và hoạt động thực tiễn của mình vì:",
    payload: {
      options: [
        { id: "A", text: "Kết hợp chặt chẽ tri thức triết học và tri thức khoa học chuyên ngành" },
        {
          id: "B",
          text: "Giúp con người thấy trước được phương hướng vận động chung của đối tượng, tránh được những lầm lạc hay mò mẫm",
        },
        {
          id: "C",
          text: "Tri thức thực tiễn (trong đó có sự hiểu biết tình hình thực tiễn và trình độ tay nghề) là yếu tố duy nhất quyết định thành công",
        },
        { id: "D", text: "Triết học Mác - Lênin luôn đúng trong nhận thức và hoạt động thực tiễn" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 9,
    type: "MULTI_CHOICE",
    prompt: "Việc vận dụng sai lệch triết học Mác - Lênin dẫn đến hậu quả nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Làm cho tư tưởng trở nên giáo điều, xơ cứng" },
        { id: "B", text: "Một trong những nguyên nhân của sự khủng hoảng của chủ nghĩa xã hội thế giới" },
        { id: "C", text: "Tăng cường mọi hình thức hợp tác quốc tế" },
        { id: "D", text: "Phát triển nhanh chóng nền kinh tế" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Mối quan hệ giữa triết học Mác-Lênin và cách mạng khoa học công nghệ được thể hiện như thế nào?",
    payload: {
      options: [
        { id: "A", text: "Cách mạng khoa học công nghệ làm triết học Mác-Lênin trở nên lạc hậu" },
        { id: "B", text: "Triết học Mác-Lênin là sản phẩm của cách mạng khoa học công nghệ" },
        { id: "C", text: "Triết học Mác-Lênin là cơ sở lý luận - phương pháp luận cho các phát minh khoa học" },
        { id: "D", text: "Triết học Mác-Lênin là cơ sở lý luận truyền bá tri thức khoa học" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt:
      "Yếu tố nào là cơ sở để Đảng Cộng sản Việt Nam vận dụng xây dựng công cuộc đổi mới toàn diện xã hội theo định hướng xã hội chủ nghĩa?",
    payload: {
      options: [
        { id: "A", text: "Kinh nghiệm cá nhân của lãnh đạo và các mô hình kinh tế phương Tây" },
        { id: "B", text: "Cơ sở lý luận khoa học, trong đó hạt nhân là phép biện chứng duy vật của triết học Mác - Lênin" },
        { id: "C", text: "Chỉ cần phương pháp luận của triết học Mác - Lênin" },
        { id: "D", text: "Chỉ cần thế giới quan của triết học Mác - Lênin" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 12,
    type: "MULTI_CHOICE",
    prompt: "Công cuộc đổi mới toàn diện xã hội theo định hướng xã hội chủ nghĩa ở Việt Nam là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Triết học Mác - Lênin là cơ sở thế giới quan để phân tích xu hướng vận động, phát triển của xã hội hiện đại" },
        { id: "B", text: "Thế giới quan triết học Mác - Lênin đã giúp Đảng Cộng sản Việt Nam nhìn nhận con đường đi lên chủ nghĩa xã hội" },
        { id: "C", text: "Giúp cho con người khi bắt tay vào nghiên cứu và hoạt động cải biến sự vật" },
        { id: "D", text: "Được mở đường bằng đổi mới tư duy lý luận" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 13,
    type: "MULTI_CHOICE",
    prompt: "Điều kiện kinh tế - xã hội cho sự ra đời của triết học Mác – Lênin?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất cho sự ra đời triết học Mác" },
        { id: "B", text: "Sự củng cố và phát triển của phương thức sản xuất tư bản chủ nghĩa" },
        { id: "C", text: "Thực tiễn cách mạng của giai cấp tư sản" },
        { id: "D", text: "Giai cấp tư sản ra đời và trở thành lực lượng chính trị độc lập" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 14,
    type: "MULTI_CHOICE",
    prompt: "Triết học ra đời trong điều kiện nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Xã hội phân chia thành giai cấp và xuất hiện tầng lớp lao động trí óc" },
        { id: "B", text: "Xuất hiện tầng lớp lao động trí óc" },
        { id: "C", text: "Xã hội phân chia thành giai cấp" },
        { id: "D", text: "Tư duy của con người đạt trình độ tư duy khái quát cao" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt: "Triết học ra đời sớm nhất ở đâu?",
    payload: {
      options: [
        { id: "A", text: "Ấn Độ, Trung Quốc, Hy Lạp" },
        { id: "B", text: "Ai Cập, Hy Lạp, Ấn Độ" },
        { id: "C", text: "Ấn Độ, Châu Phi, Nga" },
        { id: "D", text: "Ai Cập, Ấn Độ, Trung Quốc" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 16,
    type: "MULTI_CHOICE",
    prompt: "Thực chất và ý nghĩa cuộc cách mạng trong triết học do C.Mác và Ph.Ăngghen thực hiện là khắc phục:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Mở rộng quan điểm duy vật siêu hình" },
        { id: "B", text: "Tính chất duy tâm, thần bí của chủ nghĩa duy vật cũ" },
        { id: "C", text: "Tính chất trực quan, siêu hình của phép biện chứng duy tâm" },
        { id: "D", text: "Kế thừa tư duy nhân loại" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 17,
    type: "SINGLE_CHOICE",
    prompt: "Hình ảnh “Ông Bụt” trong các câu truyện cổ tích Việt Nam thể hiện thế giới quan nào trong triết học?",
    payload: {
      options: [
        { id: "A", text: "Thế giới quan thần thoại" },
        { id: "B", text: "Thế giới quan cổ đại" },
        { id: "C", text: "Thế giới quan duy tâm" },
        { id: "D", text: "Thế giới quan thần thánh" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 18,
    type: "MULTI_CHOICE",
    prompt:
      "Triết học Mác-Lênin là cơ sở lý luận khoa học của sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa ở Việt Nam vì:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là học thuyết duy nhất về phát triển xã hội" },
        { id: "B", text: "Dựa trên cơ sở lý luận khoa học, trong đó hạt nhân là phép biện chứng duy vật" },
        { id: "C", text: "Góp phần tìm được lời giải đáp về con đường đi lên chủ nghĩa xã hội ở Việt Nam" },
        { id: "D", text: "Được các nhà lãnh đạo ưa chuộng" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 19,
    type: "SINGLE_CHOICE",
    prompt: "Triết học Mác - Lênin có vai trò quan trọng trong việc phân tích các vấn đề xã hội hiện đại vì:",
    payload: {
      options: [
        { id: "A", text: "Triết học Mác - Lênin làm nền tảng tư tưởng cho sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa" },
        { id: "B", text: "Kết hợp chặt chẽ tri thức triết học và tri thức khoa học chuyên ngành" },
        { id: "C", text: "Vì cải biến về chất các lực lượng sản xuất trên cơ sở tri thức khoa học" },
        { id: "D", text: "Vì triết học Mác - Lênin phản ánh đúng bản chất của các hiện tượng xã hội và quy luật vận động của chúng" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 20,
    type: "SINGLE_CHOICE",
    prompt: "Một trong những hạn chế trong việc vận dụng triết học Mác - Lênin trước đây là:",
    payload: {
      options: [
        { id: "A", text: "Vận dụng triết học Mác - Lênin để đánh giá cục diện thế giới, các mối quan hệ quốc tế" },
        { id: "B", text: "Áp dụng một cách máy móc, giáo điều" },
        { id: "C", text: "Kết hợp lý luận với thực tiễn" },
        { id: "D", text: "Luôn bổ sung, phát triển tư duy lý luận theo tình hình mới" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 21,
    type: "MULTI_CHOICE",
    prompt: "Khẳng định nào sau đây là sai?",
    instruction: "Chọn 2 đáp án trả lời sai",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Theo quan điểm của triết học Mác: triết học thay thế được các khoa học cụ thể" },
        { id: "B", text: "Theo quan điểm của triết học Mác: sự phát triển của triết học quan hệ chặt chẽ với sự phát triển của khoa học tự nhiên" },
        { id: "C", text: "Triết học Mác cho triết học là khoa học của mọi khoa học" },
        { id: "D", text: "Triết học Mác có sự thống nhất giữa phương pháp biện chứng và thế giới quan duy vật" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 22,
    type: "SINGLE_CHOICE",
    prompt: "Đối tượng nghiên cứu của triết học là gì?",
    payload: {
      options: [
        { id: "A", text: "Những quy luật vận động của tự nhiên, xã hội" },
        { id: "B", text: "Những quy luật vận động, phát triển của tự nhiên, xã hội và tư duy" },
        { id: "C", text: "Những quy luật hình thành của xã hội và tư duy" },
        { id: "D", text: "Những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 23,
    type: "SINGLE_CHOICE",
    prompt: "Vai trò của triết học Mác-Lênin trong bối cảnh toàn cầu hóa là gì?",
    payload: {
      options: [
        { id: "A", text: "Là cơ sở phân tích xu hướng vận động, phát triển của toàn cầu hóa và xã hội hiện đại" },
        { id: "B", text: "Là công cụ bảo vệ nền văn hóa ngoại lai" },
        { id: "C", text: "Là công cụ đấu tranh chống lại toàn cầu hóa" },
        { id: "D", text: "Là hình thức thúc đẩy toàn cầu hóa" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 24,
    type: "SINGLE_CHOICE",
    prompt: "Vai trò của triết học Mác - Lênin trong cuộc cách mạng khoa học và công nghệ hiện đại?",
    payload: {
      options: [
        { id: "A", text: "Đề cao triết học, hạ thấp khoa học" },
        { id: "B", text: "Đề cao các khoa học, hạ thấp triết học" },
        { id: "C", text: "Là công cụ đấu tranh giai cấp" },
        { id: "D", text: "Là cơ sở lý luận - phương pháp luận cho các phát minh khoa học" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 25,
    type: "MULTI_CHOICE",
    prompt: "Chức năng của triết học Mác – Lênin là gì? Chọn câu trả lời đúng.",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Chức năng thế giới quan" },
        { id: "B", text: "Chức năng phương pháp luận" },
        { id: "C", text: "Chức năng khoa học của các khoa học" },
        { id: "D", text: "Chức năng làm cầu nối cho các khoa học" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 26,
    type: "SINGLE_CHOICE",
    prompt: "Khẳng định nào sau đây về triết học Mác - Lênin là sai?",
    payload: {
      options: [
        { id: "A", text: "Triết học Mác - Lênin là sự kết hợp phép biện chứng của Hêghen và chủ nghĩa duy vật của Phôi-o-bắc" },
        { id: "B", text: "Triết học Mác - Lênin là chủ nghĩa duy vật biện chứng" },
        { id: "C", text: "Triết học Mác - Lênin kế thừa và cải tạo Phép biện chứng của Hêghen trên cơ sở duy vật" },
        { id: "D", text: "Triết học Mác - Lênin có sự thống nhất giữa phương pháp biện chứng và thế giới quan duy vật" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 27,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra khẳng định nào Đúng, khẳng định nào Sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi nhận định",
    payload: {
      statements: [
        {
          id: "1",
          text: "Việc nhận thức và vận dụng lý luận Mác - Lênin một cách giáo điều, xơ cứng không ảnh hưởng đến sự phát triển của chủ nghĩa xã hội thế giới.",
        },
        {
          id: "2",
          text: "Nhận thức và vận dụng triết học Mác - Lênin một cách máy móc, thiếu sáng tạo không phải là nguyên nhân dẫn đến khủng hoảng trong chủ nghĩa xã hội thế giới.",
        },
        {
          id: "3",
          text: "Triết học Mác - Lênin giúp định hướng phát triển xã hội trong điều kiện cuộc cách mạng khoa học và công nghệ hiện đại.",
        },
        {
          id: "4",
          text: "Khẳng định vai trò của triết học Mác - Lênin làm nền tảng tư tưởng cho sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa là:",
        },
      ],
    },
    answer: { map: { "1": false, "2": false, "3": true, "4": true } },
  },
  {
    order: 28,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra những phát biểu nào Đúng, phát biểu nào Sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        {
          id: "1",
          text: "Khẳng định triết học Mác khắc phục tính chất trực quan, siêu hình của chủ nghĩa duy vật cũ và khắc phục tính chất duy tâm, thần bí của phép biện chứng duy tâm là:",
        },
        {
          id: "2",
          text: "Khẳng định triết học Mác có sự thống nhất giữa phương pháp biện chứng và thế giới quan duy vật là:",
        },
        {
          id: "3",
          text: "Khẳng định C.Mác và Ph.Ăngghen đã vận dụng và mở rộng quan điểm duy vật biện chứng vào nghiên cứu lịch sử xã hội là:",
        },
        {
          id: "4",
          text: "Khẳng định triết học Mác là sự kết hợp phép biện chứng của Hêghen và chủ nghĩa duy vật của Phơi-o-bắc là:",
        },
      ],
    },
    answer: { map: { "1": true, "2": true, "3": true, "4": false } },
  },
  {
    order: 29,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả các nội dung liệt kê dưới đây vào cột tương ứng:",
    instruction: "Chọn nội dung đúng cho mỗi cột (có các phương án gây nhiễu)",
    payload: {
      columns: [
        { id: "col1", title: "1) Chức năng thế giới quan là:" },
        { id: "col2", title: "2) Chức năng phương pháp luận là:" },
      ],
      chips: [
        { id: "c1", text: "Định hướng cho con người nhận thức" },
        { id: "c2", text: "Giúp con người phát triển tư duy khoa học" },
        { id: "d1", text: "Hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng" },
        { id: "d2", text: "Thế giới quan thông thường" },
        { id: "d3", text: "Bản thân triết học là thế giới quan" },
        { id: "d4", text: "Thế giới quan kinh nghiệm" },
        { id: "d5", text: "Thế giới quan tôn giáo" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1"],
        col2: ["c2"],
      },
    },
  },
  {
    order: 30,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả các nội dung liệt kê dưới đây vào các cột tương ứng:",
    payload: {
      columns: [
        { id: "col1", title: "1) Triết học Mác - Lênin là cơ sở lý luận khoa học:" },
        { id: "col2", title: "2) Triết học Mác - Lênin là thế giới quan, phương pháp luận khoa học và cách mạng:" },
      ],
      chips: [
        { id: "c1", text: "Của công cuộc xây dựng chủ nghĩa xã hội trên thế giới" },
        { id: "c2", text: "Sự nghiệp đổi mới theo định hướng xã hội chủ nghĩa ở Việt Nam" },
        { id: "c3", text: "Cho con người trong nhận thức và thực tiễn" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1", "c2"],
        col2: ["c3"],
      },
    },
  },
];

