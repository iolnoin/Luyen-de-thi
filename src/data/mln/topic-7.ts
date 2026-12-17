import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic7Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Khi xuất hiện mâu thuẫn gay gắt giữa lực lượng sản xuất và quan hệ sản xuất thì:",
    payload: {
      options: [
        { id: "A", text: "Quan hệ sản xuất sẽ tự động thay đổi cho phù hợp với lực lượng sản xuất" },
        { id: "B", text: "Quan hệ sản xuất được thay đổi thông qua những cuộc cải cách và các cuộc cách mạng xã hội" },
        { id: "C", text: "Quan hệ sản xuất không thể thay đổi được vì nó được bảo vệ bằng quyền lực nhà nước" },
        { id: "D", text: "Lực lượng sản xuất phải tự điều chỉnh cho phù hợp với quan hệ sản xuất" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 2,
    type: "MULTI_CHOICE",
    prompt: "Khi cơ sở hạ tầng thay đổi, kiến trúc thượng tầng cũng sẽ thay đổi theo. Yếu tố nào của kiến trúc thượng tầng thay đổi chậm hơn",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Văn hóa, nghệ thuật" },
        { id: "B", text: "Đạo đức" },
        { id: "C", text: "Nhà nước" },
        { id: "D", text: "Tôn giáo" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Khi cơ sở hạ tầng thay đổi, kiến trúc thượng tầng cũng sẽ thay đổi theo. Yếu tố nào của kiến trúc thượng tầng thay đổi nhanh nhất:",
    payload: {
      options: [
        { id: "A", text: "Triết học" },
        { id: "B", text: "Văn hóa, nghệ thuật" },
        { id: "C", text: "Tôn giáo, đạo đức" },
        { id: "D", text: "Nhà nước" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 4,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật lịch sử, khái niệm kiến trúc thượng tầng là khái niệm dùng để chỉ:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Toàn bộ thiết chế chính trị – xã hội tương ứng" },
        { id: "B", text: "Toàn bộ hệ thống kết cấu các hình thái ý thức xã hội" },
        { id: "C", text: "Toàn bộ thiết chế chính trị của xã hội" },
        { id: "D", text: "Toàn bộ thiết chế chính trị và pháp luật của xã hội" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật lịch sử, quan hệ cơ bản nhất, quyết định mọi quan hệ khác của xã hội là:",
    payload: {
      options: [
        { id: "A", text: "Quan hệ tôn giáo." },
        { id: "B", text: "Quan hệ kinh tế" },
        { id: "C", text: "Quan hệ quyền lực nhà nước." },
        { id: "D", text: "Quan hệ văn hóa" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt:
      "Theo quan điểm của chủ nghĩa duy vật lịch sử, quan hệ cơ bản nhất trong hệ thống quan hệ sản xuất là mối quan hệ giữa người với người về:",
    payload: {
      options: [
        { id: "A", text: "Sở hữu về công cụ lao động" },
        { id: "B", text: "Sở hữu" },
        { id: "C", text: "Sở hữu về tư liệu sản xuất" },
        { id: "D", text: "Sở hữu về trí tuệ" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm duy vật lịch sử, nguồn gốc, động lực cơ bản nhất của mọi quá trình phát triển xã hội là:",
    payload: {
      options: [
        { id: "A", text: "Sự phát triển của khoa học và công nghệ" },
        { id: "B", text: "Sự phát triển của khoa học" },
        { id: "C", text: "Sự vận động của mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất" },
        { id: "D", text: "Sự đấu tranh của các giai cấp trong xã hội" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Khái niệm quan hệ sản xuất dùng để chỉ:",
    payload: {
      options: [
        { id: "A", text: "Mối quan hệ kinh tế trong quá trình sản xuất và tái sản xuất của xã hội" },
        { id: "B", text: "Mối quan hệ giữa con người với con người trong quá trình lao động" },
        { id: "C", text: "Mối quan hệ giữa con người và giới tự nhiên" },
        { id: "D", text: "Mối quan hệ giữa con người và con người" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Yếu tố cách mạng nhất trong lực lượng sản xuất?",
    payload: {
      options: [
        { id: "A", text: "Công cụ lao động" },
        { id: "B", text: "Quan hệ sở hữu tư liệu sản xuất" },
        { id: "C", text: "Phương tiện lao động" },
        { id: "D", text: "Người lao động" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Các quan hệ sản xuất của cơ sở hạ tầng hình thành nên:",
    payload: {
      options: [
        { id: "A", text: "Quan điểm văn hóa, nghệ thuật" },
        { id: "B", text: "Quan điểm chính trị" },
        { id: "C", text: "Cơ cấu kinh tế" },
        { id: "D", text: "Ý thức đạo đức" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 11,
    type: "MULTI_CHOICE",
    prompt: "Những phạm trù nào sau đây thuộc về khái niệm lực lượng sản xuất?",
    instruction: "Chọn 3 đáp án trả lời đúng",
    payload: {
      selectCount: 3,
      options: [
        { id: "A", text: "Phương tiện lao động" },
        { id: "B", text: "Tư liệu sản xuất" },
        { id: "C", text: "Phương thức sản xuất" },
        { id: "D", text: "Người lao động" },
      ],
    },
    answer: { correctIds: ["A", "B", "D"] },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt: "Mối quan hệ giữa lực lượng sản xuất và quan hệ sản xuất là mối quan hệ:",
    payload: {
      options: [
        { id: "A", text: "Luôn luôn đối lập loại trừ nhau" },
        { id: "B", text: "Thống nhất và đấu tranh của các mặt đối lập" },
        { id: "C", text: "Luôn luôn thống nhất với nhau" },
        { id: "D", text: "Có lúc hoàn toàn đối lập nhau, có khi hoàn toàn thống nhất với nhau" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 13,
    type: "SINGLE_CHOICE",
    prompt: "Trong kiến trúc thượng tầng của xã hội có giai cấp, yếu tố cơ bản nhất, có tác động trực tiếp và mạnh mẽ nhất tới cơ sở hạ tầng của xã hội là yếu tố:",
    payload: {
      options: [
        { id: "A", text: "Tổ chức chính đảng" },
        { id: "B", text: "Tổ chức tôn giáo" },
        { id: "C", text: "Tổ chức nhà nước" },
        { id: "D", text: "Các tổ chức văn hóa – xã hội" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 14,
    type: "SINGLE_CHOICE",
    prompt:
      "Trong nền sản xuất hàng hóa, khuynh hướng của quá trình sản xuất là không ngừng biến đổi phát triển. Dựa vào kiến thức về chủ nghĩa duy vật lịch sử, em hãy cho biết sự biến đổi đó bắt đầu từ:",
    payload: {
      options: [
        { id: "A", text: "Sự phát triển của khoa học kỹ thuật" },
        { id: "B", text: "Sự biến đổi, phát triển của lực lượng sản xuất" },
        { id: "C", text: "Sự biến đổi, phát triển của cách thức sản xuất" },
        { id: "D", text: "Sự biến đổi, phát triển của kỹ thuật sản xuất" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt: "Thực chất của quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng:",
    payload: {
      options: [
        { id: "A", text: "Quan hệ giữa tồn tại xã hội với ý thức xã hội" },
        { id: "B", text: "Quan hệ giữa đời sống vật chất và đời sống tinh thần của xã hội" },
        { id: "C", text: "Quan hệ giữa vật chất và tinh thần" },
        { id: "D", text: "Quan hệ giữa kinh tế và chính trị" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 16,
    type: "SINGLE_CHOICE",
    prompt: "Cơ sở hạ tầng của Việt Nam trong thời kỳ quá độ đi lên xây dựng chủ nghĩa xã hội được xác định là:",
    payload: {
      options: [
        { id: "A", text: "Nền sản xuất được công nghiệp hóa, hiện đại hóa ở trình độ tiên tiến" },
        { id: "B", text: "Hệ thống điện - đường - trường - trạm hiện đại, rộng khắp cả nước." },
        { id: "C", text: "Nền kinh tế hàng hóa nhiều thành phần theo định hướng xã hội chủ nghĩa." },
        { id: "D", text: "Nền kinh tế thị trường." },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 17,
    type: "SINGLE_CHOICE",
    prompt: "Sự tác động của kiến trúc thượng tầng đối với cơ sở hạ tầng là sự tác động:",
    payload: {
      options: [
        { id: "A", text: "Tiêu cực là cơ bản còn đôi khi theo chiều hướng tích cực." },
        { id: "B", text: "Luôn luôn diễn ra theo chiều hướng tích cực." },
        { id: "C", text: "Luôn luôn diễn ra theo chiều hướng tiêu cực." },
        { id: "D", text: "Có thể diễn ra theo chiều hướng tích cực hoặc tiêu cực." },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 18,
    type: "MULTI_CHOICE",
    prompt: "Vai trò của kiến trúc thượng tầng đối với sự phát triển của cơ sở hạ tầng là gì?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Kiến trúc thượng tầng định hướng, tổ chức, xây dựng chế độ kinh tế của kiến trúc thượng tầng" },
        { id: "B", text: "Kiến trúc thượng tầng sản sinh ra cơ sở hạ tầng mới" },
        { id: "C", text: "Kiến trúc thượng tầng đảm bảo sự thống trị về kinh tế của các giai cấp trong xã hội" },
        { id: "D", text: "Kiến trúc thượng tầng ngăn chặn cơ sở hạ tầng mới, đấu tranh xóa bỏ tàn dư cơ sở hạ tầng cũ" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Dựa vào kiến thức đã học về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng, hãy cho biết khẳng định nào chưa chính xác trong các khẳng định sau:",
    instruction: "Chọn 2 đáp án trả lời",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Cơ sở hạ tầng thay đổi kéo theo sự thay đổi của kiến trúc thượng tầng." },
        { id: "B", text: "Kiến trúc thượng tầng không có sự ảnh hưởng đến sự phát triển của cơ sở hạ tầng." },
        { id: "C", text: "Khi cơ sở hạ tầng thay đổi, ngay lập tức mọi bộ phận của kiến trúc thượng tầng thay đổi theo." },
        { id: "D", text: "Kiến trúc thượng tầng có tính độc lập tương đối so với cơ sở hạ tầng." },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 20,
    type: "MULTI_CHOICE",
    prompt:
      "Sau khi nghiên cứu nội dung quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất, để phát triển nền kinh tế Việt Nam cần:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phải bắt đầu từ phát triển quan hệ sản xuất, trước hết là xác lập quan hệ sở hữu về tư liệu sản xuất, sau đó phát triển lực lượng sản xuất phù hợp." },
        { id: "B", text: "Phải bắt đầu từ phát triển quan hệ sản xuất, trước hết là xác lập quan hệ tổ chức quản lý sản xuất, sau đó phát triển lực lượng sản xuất phù hợp." },
        { id: "C", text: "Phải bắt đầu từ phát triển lực lượng sản xuất, trước hết là phát triển nguồn lực người lao động." },
        { id: "D", text: "Phải bắt đầu từ phát triển lực lượng sản xuất, đặc biệt chú trọng phát triển công cụ lao động." },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 21,
    type: "DRAG_FILL",
    prompt: "Kéo thả nội dung vào ô tương ứng:",
    payload: {
      textBefore: "Mác viết: “Cái cối xay quay bằng tay đưa lại cho xã hội có ",
      textAfter: ", cái cối xay chạy bằng hơi nước đưa lại cho xã hội có nhà tư bản công nghiệp”",
      chips: [
        { id: "c1", text: "Lãnh chúa" },
        { id: "d1", text: "Giai cấp công nhân" },
        { id: "d2", text: "Giai cấp vô sản" },
        { id: "d3", text: "Nhà tư bản nông nghiệp" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 22,
    type: "DRAG_FILL",
    prompt: "Kéo thả nội dung vào ô tương ứng:",
    payload: {
      textBefore: "Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì mà là ở chỗ chúng sản xuất bằng cách nào, với những ",
      textAfter: " nào",
      chips: [
        { id: "c1", text: "Tư liệu lao động" },
        { id: "d1", text: "Công cụ lao động" },
        { id: "d2", text: "Người lao động" },
        { id: "d3", text: "Tư liệu sản xuất" },
        { id: "d4", text: "Quan hệ sở hữu" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 23,
    type: "DRAG_FILL",
    prompt: "Kéo thả nội dung vào ô tương ứng:",
    payload: {
      textBefore: "Lực lượng sản xuất vận động, phát triển không ngừng sẽ mâu thuẫn với tính ",
      textAfter: " tương đối của quan hệ sản xuất.",
      chips: [
        { id: "c1", text: "đứng im" },
        { id: "d1", text: "Tương đối" },
        { id: "d2", text: "Tuyệt đối" },
        { id: "d3", text: "Vận động" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 24,
    type: "DRAG_FILL",
    prompt: "Kéo thả vào chỗ trống:",
    payload: {
      textBefore: "Chủ nghĩa duy vật lịch sử khẳng định rằng: “Cơ sở hạ tầng là toàn bộ những ",
      textAfter: " hợp thành cơ cấu kinh tế của xã hội trong một giai đoạn lịch sử nhất định”.",
      chips: [
        { id: "c1", text: "quan hệ sản xuất" },
        { id: "d1", text: "Nhà nước" },
        { id: "d2", text: "Giáo dục" },
        { id: "d3", text: "Đạo đức" },
        { id: "d4", text: "Lực lượng sản xuất" },
        { id: "d5", text: "Tôn giáo" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 25,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng để hoàn thiện câu nói của Ăngghen dưới đây:",
    payload: {
      textBefore: "“Sự phát triển của chính trị, pháp luật, triết học, tôn giáo, văn học, nghệ thuật, v.v. đều dựa trên cơ sở ",
      textAfter: ". Nhưng tất cả chúng cũng có ảnh hưởng lẫn nhau và ảnh hưởng đến cơ sở kinh tế”",
      chips: [
        { id: "c1", text: "Sự phát triển kinh tế" },
        { id: "d1", text: "Sự phát triển của văn hóa" },
        { id: "d2", text: "Sự phát triển của tổ chức nhà nước" },
        { id: "d3", text: "Sự phát triển của xã hội" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 26,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào chỗ trống:",
    payload: {
      textBefore: "Cơ sở kinh tế thay đổi thì toàn bộ cái ",
      textAfter: " đồ sộ cũng bị đảo lộn ít nhiều nhanh chóng”",
      chips: [
        { id: "c1", text: "kiến trúc thượng tầng" },
        { id: "d1", text: "Quan hệ sản xuất" },
        { id: "d2", text: "Lịch sử nhân loại" },
        { id: "d3", text: "Lịch sử của các dân tộc" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 27,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các định nghĩa sau khớp với các khái niệm từ 1-4 vế trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "Người lao động" },
        { id: "p2", text: "Tư liệu lao động" },
        { id: "p3", text: 'Yếu tố "động" nhất trong lực lượng sản xuất là:' },
        { id: "p4", text: "Ngày nay, yếu tố trở thành lực lượng sản xuất trực tiếp là:" },
      ],
      chips: [
        { id: "c1", text: "Tri thức" },
        { id: "c2", text: "Phương tiện lao động" },
        { id: "c3", text: "Công cụ lao động" },
        { id: "c4", text: "Khoa học công nghệ" },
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
    order: 28,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các định nghĩa sau khớp với các khái niệm từ 1-4 vế trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "Công cụ lao động:" },
        { id: "p2", text: "Tư liệu sản xuất:" },
        { id: "p3", text: "Đối tượng lao động:" },
        { id: "p4", text: "Lực lượng sản xuất:" },
      ],
      chips: [
        { id: "c1", text: "Là những phương tiện vật chất mà con người trực tiếp sử dụng để tác động vào đối tượng lao động." },
        { id: "c2", text: "Là điều kiện vật chất cần thiết để tổ chức sản xuất." },
        { id: "c3", text: "Là những yếu tố vật chất của sản xuất mà con người dùng tư liệu lao động tác động lên." },
        { id: "c4", text: "Là sự thể hiện năng lực thực tiễn cơ bản nhất - năng lực hoạt động sản xuất vật chất của con người." },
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
    order: 29,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các định nghĩa sau khớp với các khái niệm từ 1-3 vế trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "Quan hệ về tổ chức và quản lý sản xuất:" },
        { id: "p2", text: "Quan hệ sở hữu về tư liệu sản xuất:" },
        { id: "p3", text: "Quan hệ về phân phối sản phẩm lao động:" },
      ],
      chips: [
        { id: "c1", text: "Có vai trò quyết định trực tiếp đến quy mô, tốc độ, hiệu quả của nền sản xuất" },
        { id: "c2", text: "Quy định địa vị kinh tế - xã hội của các tập đoàn người trong sản xuất" },
        { id: "c3", text: "Kích thích trực tiếp lợi ích con người; thúc đẩy tốc độ, nhịp điệu sản xuất" },
      ],
    },
    answer: {
      matchMap: {
        p1: "c1",
        p2: "c2",
        p3: "c3",
      },
    },
  },
  {
    order: 30,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả các phạm trù được liệt kê dưới đây vào các cột tương ứng:",
    payload: {
      columns: [
        { id: "col1", title: "1) Cơ sở hạ tầng" },
        { id: "col2", title: "2) Quan hệ sản xuất" },
      ],
      chips: [
        { id: "c1", text: "Quan hệ sản xuất mầm mống" },
        { id: "c2", text: "Quan hệ sản xuất thống trị" },
        { id: "c3", text: "Quan hệ sản xuất tàn dư" },
        { id: "c4", text: "Quan hệ sở hữu tư liệu sản xuất" },
        { id: "c5", text: "Quan hệ tổ chức và quản lý sản xuất" },
        { id: "c6", text: "Quan hệ phân phối sản phẩm" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1", "c2", "c3"],
        col2: ["c4", "c5", "c6"],
      },
    },
  },
];

