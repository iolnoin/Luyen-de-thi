import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic2Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "MULTI_CHOICE",
    prompt:
      "Theo V.I. Lênin, ngoài thuộc tính tồn tại khách quan thì vật chất dưới những dạng tồn tại cụ thể của nó là cái có thể:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Gây nên cảm giác ở con người" },
        { id: "B", text: "Tồn tại trong cảm giác của con người" },
        { id: "C", text: "Tồn tại không lệ thuộc vào cảm giác" },
        { id: "D", text: "Tồn tại trong ý thức của con người" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Theo chủ nghĩa duy vật biện chứng, thuộc tính cơ bản, phổ biến nhất của mọi dạng vật chất là:",
    payload: {
      options: [
        { id: "A", text: "Vừa tồn tại khách quan, vừa tồn tại chủ quan" },
        { id: "B", text: "Tồn tại" },
        { id: "C", text: "Tồn tại khách quan" },
        { id: "D", text: "Tồn tại chủ quan" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 3,
    type: "MULTI_CHOICE",
    prompt: "Giá trị định nghĩa vật chất của V.I. Lênin trong bối cảnh khoa học hiện đại:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vẫn giữ nguyên giá trị khoa học và triết học" },
        { id: "B", text: "Đã trở nên không còn phù hợp với các phát hiện khoa học mới" },
        { id: "C", text: "Được củng cố thêm bởi những thành tựu của khoa học tự nhiên và xã hội hiện đại" },
        { id: "D", text: "Chỉ có giá trị trong phạm vi triết học mà không có ý nghĩa đối với khoa học thực nghiệm" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Theo chủ nghĩa duy vật biện chứng, hình thức vận động xã hội cao nhất là?",
    payload: {
      options: [
        { id: "A", text: "Là vận động của các hiện tượng kinh tế" },
        { id: "B", text: "Là vận động của các hệ tư tưởng trong lịch sử" },
        { id: "C", text: "Là vận động của lực lượng sản xuất" },
        { id: "D", text: "Là vận động của các hình thái kinh tế - xã hội" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Định nghĩa về vật chất của Lênin được nêu trong tác phẩm nào?",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" },
        { id: "B", text: "Biện chứng của tự nhiên" },
        { id: "C", text: "Nhà nước và cách mạng" },
        { id: "D", text: "Bút ký triết học" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Theo V.I.Lênin những phát minh của khoa học tự nhiên cuối thế kỷ XIX đầu thế kỷ XX đã làm tiêu tan cái gì?",
    payload: {
      options: [
        { id: "A", text: "Tiêu tan dạng tồn tại cụ thể của vật chất" },
        { id: "B", text: "Ý thức tiêu tan" },
        { id: "C", text: "Tiêu tan vật chất nói chung" },
        { id: "D", text: "Tiêu tan giới hạn hiểu biết trước đây về vật chất" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 7,
    type: "SINGLE_CHOICE",
    prompt: "Đặc điểm chung của quan niệm duy vật về vật chất ở thời kỳ cổ đại là gì?",
    payload: {
      options: [
        { id: "A", text: "Đồng nhất vật chất nói chung với nguyên tử" },
        { id: "B", text: "Đồng nhất vật chất nói chung với một dạng cụ thể hữu hình, cảm tính của vật chất" },
        { id: "C", text: "Đồng nhất vật chất với khối lượng" },
        { id: "D", text: "Đồng nhất vật chất với ý thức" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt:
      "Định nghĩa vật chất của V.I. Lênin đã góp phần như thế nào trong việc thống nhất hai bộ phận của triết học Mác - Lênin?",
    payload: {
      options: [
        { id: "A", text: "Góp phần hợp nhất chủ nghĩa duy vật với chủ nghĩa duy tâm" },
        { id: "B", text: "Làm rõ mối liên hệ giữa phép biện chứng và chủ nghĩa duy vật lịch sử" },
        { id: "C", text: "Thống nhất chủ nghĩa duy vật biện chứng với chủ nghĩa duy vật lịch sử thành một hệ thống lý luận" },
        { id: "D", text: "Phân tách rõ ràng giữa tự nhiên và xã hội trong nghiên cứu triết học" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Điều khẳng định nào sau đây là sai?",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy vật biện chứng cho rằng động vật bậc cao chưa có ý thức" },
        { id: "B", text: "Chủ nghĩa duy vật biện chứng cho rằng động vật bậc cao cũng có ý thức" },
        { id: "C", text: "Chủ nghĩa duy vật biện chứng cho rằng chỉ có con người mới có ý thức" },
        { id: "D", text: "Chủ nghĩa duy vật đều cho ý thức là sự phản ánh hiện thực khách quan vào óc con người" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Chọn câu trả lời đúng theo quan điểm duy vật biện chứng:",
    payload: {
      options: [
        { id: "A", text: "Ý thức có nguồn gốc từ mọi dạng vật chất giống như gan tiết ra mật" },
        { id: "B", text: "Ý thức của con người là hiện tượng bẩm sinh" },
        { id: "C", text: "Ý thức con người hình thành từ lao động sản xuất vật chất" },
        { id: "D", text: "Ý thức, tinh thần vốn của con người đã bị trừu tượng hóa, tách khỏi con người hiện thực thành một lực lượng thần bí" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc của ý thức là:",
    payload: {
      options: [
        { id: "A", text: "Nguồn gốc tự nhiên và nguồn gốc xã hội" },
        { id: "B", text: "Nguồn gốc kinh tế và nguồn gốc văn hóa" },
        { id: "C", text: "Nguồn gốc xã hội và nguồn gốc kinh tế" },
        { id: "D", text: "Nguồn gốc tự nhiên và nguồn gốc nhận thức" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt: "Trường phái triết học nào coi ý thức là hình ảnh chủ quan về thế giới khách quan?",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy vật biện chứng" },
        { id: "B", text: "Chủ nghĩa duy vật siêu hình" },
        { id: "C", text: "Chủ nghĩa duy tâm chủ quan" },
        { id: "D", text: "Chủ nghĩa duy tâm khách quan" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 13,
    type: "MULTI_CHOICE",
    prompt: "Điều khẳng định nào sau đây là sai?",
    instruction: "Câu trả lời lựa chọn 2 đáp án sai",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Chủ nghĩa duy vật biện chứng cho rằng động vật bậc cao chưa có ý thức" },
        { id: "B", text: "Chủ nghĩa duy vật biện chứng cho rằng động vật bậc cao cũng có ý thức" },
        { id: "C", text: "Chủ nghĩa duy vật biện chứng cho rằng chỉ có con người mới có ý thức" },
        { id: "D", text: "Chủ nghĩa duy vật đều cho ý thức có nguồn gốc xã hội và nguồn gốc kinh tế" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 14,
    type: "MULTI_CHOICE",
    prompt: "Yếu tố nào sau đây là đặc trưng riêng của ý thức con người mà trí tuệ nhân tạo không có?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Khả năng xử lý số liệu nhanh chóng" },
        { id: "B", text: "Phản ánh năng động, sáng tạo hiện thực khách quan thông qua hoạt động nhận thức và thực tiễn" },
        { id: "C", text: "Khả năng lưu trữ thông tin lâu dài" },
        { id: "D", text: "Là sự phản ánh hiện thực khách quan vào bộ óc con người nhưng có sự sáng tạo, cải biến của chủ thể nhận thức." },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 15,
    type: "MULTI_CHOICE",
    prompt: "Khẳng định nào sau đây là SAI về tình hình triết học và khoa học đầu thế kỷ XX?",
    instruction: "Câu trả lời lựa chọn 2 đáp án sai",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Nhiều nhà khoa học đã trượt từ chủ nghĩa duy vật máy móc sang chủ nghĩa tương đối rồi rơi vào chủ nghĩa duy tâm" },
        { id: "B", text: "Những phát hiện mới về nguyên tử đã chứng minh tính đúng đắn của chủ nghĩa duy tâm" },
        { id: "C", text: "Chủ nghĩa duy vật siêu hình đã đủ khả năng giải thích các phát hiện mới của khoa học tự nhiên" },
        { id: "D", text: "Cuộc khủng hoảng trong vật lý học là minh chứng cho sự sụp đổ của chủ nghĩa duy vật nói chung" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 16,
    type: "MULTI_CHOICE",
    prompt: "Định nghĩa vật chất của V.I. Lênin trong bối cảnh khoa học hiện đại:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vẫn giữ nguyên giá trị khoa học và triết học" },
        { id: "B", text: "Đã trở nên không còn phù hợp với các phát hiện khoa học mới" },
        { id: "C", text: "Chỉ có giá trị trong phạm vi triết học mà không có ý nghĩa đối với khoa học thực nghiệm" },
        { id: "D", text: "Được củng cố thêm bởi những thành tựu của khoa học tự nhiên và xã hội hiện đại" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 17,
    type: "MULTI_CHOICE",
    prompt: "Theo chủ nghĩa duy vật biện chứng: Các yếu tố cơ bản, trực tiếp tạo thành nguồn gốc xã hội của ý thức là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Lao động" },
        { id: "B", text: "Ngôn ngữ" },
        { id: "C", text: "Tri thức và ý chí" },
        { id: "D", text: "Kinh tế và văn hóa" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 18,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, quá trình hình thành ý thức là quá trình nào?",
    payload: {
      options: [
        { id: "A", text: "Tiếp thu sự tác động của thế giới bên ngoài" },
        { id: "B", text: "Sáng tạo thuần tuý trong tư duy con người" },
        { id: "C", text: "Hoạt động chủ động cải tạo thế giới và phản ánh sáng tạo thế giới" },
        { id: "D", text: "Ý thức là sự phản ánh hiện thực khách quan vào bộ óc con người" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 19,
    type: "SINGLE_CHOICE",
    prompt: "Đâu là quan điểm của chủ nghĩa duy vật biện chứng về bản chất của ý thức?",
    payload: {
      options: [
        { id: "A", text: "Ý thức là sự phản ánh hiện thực khách quan vào bộ óc con người" },
        { id: "B", text: "Ý thức là sự phản ánh sáng tạo hiện thực khách quan vào bộ óc con người" },
        { id: "C", text: "Ý thức là năng lực của mọi dạng vật chất" },
        { id: "D", text: "Ý thức là hình ảnh phản chiếu về thế giới khách quan" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 20,
    type: "MULTI_CHOICE",
    prompt:
      "Hiện tượng phóng xạ mà khoa học tự nhiên phát hiện ra trong cuộc cách mạng trong khoa học tự nhiên cuối thế kỷ XIX, đầu thế kỷ XX chứng minh điều gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Nguyên tử là điện tử" },
        { id: "B", text: "Nguyên tử là bất biến" },
        { id: "C", text: "Cái bị tiêu tan không phải “vật chất tiêu tan”" },
        { id: "D", text: "Dấu hiệu của một cuộc cách mạng trong khoa học tự nhiên" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 21,
    type: "SINGLE_CHOICE",
    prompt: 'Luận điểm cho: "tồn tại tức là được cảm giác" là của ai và thuộc lập trường triết học nào?',
    payload: {
      options: [
        { id: "A", text: "Của Hêghen, thuộc lập trường của chủ nghĩa duy tâm khách quan" },
        { id: "B", text: "Của Béc-cơ-li, thuộc lập trường chủ nghĩa duy tâm chủ quan" },
        { id: "C", text: "Của Pla-tôn, thuộc lập trường chủ nghĩa duy tâm khách quan" },
        { id: "D", text: "Của A-ri-xtốt, thuộc lập trường chủ nghĩa duy vật" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 22,
    type: "MULTI_CHOICE",
    prompt: 'Bộ phim hoạt hình "Dế mèn: Cuộc phiêu lưu tới xóm lầy lội" là sự phản ánh:',
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là kết quả của việc tái hiện một cách trung thực hiện thực khách quan vào bộ óc con người." },
        { id: "B", text: "Là sự phản ánh hiện thực khách quan vào bộ óc con người nhưng có sự sáng tạo, cải biến của chủ thể nhận thức." },
        { id: "C", text: "Là quá trình phản ánh năng động, sáng tạo hiện thực khách quan thông qua hoạt động nhận thức và thực tiễn." },
        { id: "D", text: "Là hình ảnh phản chiếu trực tiếp thế giới khách quan lên ý thức con người như một tấm gương." },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 23,
    type: "SINGLE_CHOICE",
    prompt: "Trong lĩnh vực xã hội, vật chất được hiểu theo nghĩa nào theo định nghĩa của V.I. Lênin?",
    payload: {
      options: [
        { id: "A", text: "Là các yếu tố tinh thần như tư tưởng, tôn giáo và văn hóa" },
        { id: "B", text: "Là các điều kiện sinh hoạt vật chất và các quan hệ vật chất xã hội" },
        { id: "C", text: "Là những chính sách do nhà nước ban hành" },
        { id: "D", text: "Là ý thức và hoạt động có mục đích của con người" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 24,
    type: "MULTI_CHOICE",
    prompt: "Luận điểm nào sau đây là của chủ nghĩa duy vật biện chứng về nguồn gốc của ý thức?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Có não người, có sự tác động của thế giới vào não người là có sự hình thành và phát triển ý thức" },
        { id: "B", text: "Không cần sự tác động của thế giới vật chất vào não người vẫn hình thành được ý thức" },
        { id: "C", text: "Có não người, có sự tác động của thế giới bên ngoài vẫn chưa đủ điều kiện để hình thành và phát triển ý thức" },
        { id: "D", text: "Nguồn gốc tự nhiên là điều kiện cần, còn nguồn gốc xã hội là điều kiện đủ để hình thành ý thức" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 25,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các nội dung đã liệt kê dưới đây vào cột tương ứng:",
    instruction: "Ghép đáp án đúng vào từng dòng (có các phương án gây nhiễu)",
    payload: {
      prompts: [
        { id: "p1", text: "Trong nguồn gốc xã hội của ý thức, ngôn ngữ là hệ thống tín hiệu gì?" },
        { id: "p2", text: "Vật chất là một phạm trù triết học dùng để chỉ:" },
      ],
      chips: [
        { id: "c1", text: "Tín hiệu vật chất mang nội dung ý thức" },
        { id: "c2", text: "Thực tại khách quan" },
        { id: "d1", text: "Xã hội loài người" },
        { id: "d2", text: "Tín hiệu truyền thông tin" },
        { id: "d3", text: "Thế giới khách quan" },
        { id: "d4", text: "Giới tự nhiên" },
        { id: "d5", text: "Tín hiệu ý thức" },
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
    order: 26,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các đáp án khớp với các phát biểu từ 1-4 vế trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "Nhà triết học nào coi lửa là thực thể đầu tiên của thế giới và đó là lập trường triết học nào?" },
        { id: "p2", text: "Nhà triết học nào coi nước là thực thể đầu tiên của thế giới và đó là lập trường triết học nào?" },
        { id: "p3", text: "Nhà triết học nào coi nguyên tử là thực thể đầu tiên của thế giới và đó là lập trường triết học nào?" },
        { id: "p4", text: "Nhà triết học nào coi không khí là thực thể đầu tiên của thế giới và đó là lập trường triết học nào?" },
      ],
      chips: [
        { id: "c1", text: "Hê-ra-clít - chủ nghĩa duy vật tự phát" },
        { id: "c2", text: "Talet - chủ nghĩa duy vật tự phát." },
        { id: "c3", text: "Đê-mô-crít - chủ nghĩa duy vật tự phát." },
        { id: "c4", text: "Ana-ximen - chủ nghĩa duy vật tự phát." },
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
    order: 27,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả nội dung đã liệt kê dưới đây vào cột tương ứng:",
    instruction: "Chọn nội dung đúng cho mỗi cột (có các phương án gây nhiễu)",
    payload: {
      columns: [
        { id: "col1", title: "1) Theo quan điểm của chủ nghĩa duy vật biện chứng, tính sáng tạo của ý thức thể hiện:" },
        { id: "col2", title: "2) Theo quan điểm của chủ nghĩa duy vật biện chứng, ý thức có thể tạo ra:" },
      ],
      chips: [
        { id: "c1", text: "Biến các đối tượng vật chất được phản ánh thành hình ảnh tinh thần trong đầu óc con người" },
        { id: "c2", text: "Khả năng tiếp nhận và xử lý thông tin" },
        { id: "c3", text: "Tri thức mới, sự vật mới dựa trên hiện thực khách quan đã có" },
        { id: "d1", text: "Là hình ảnh phản chiếu về thế giới khách quan" },
        { id: "d2", text: "Là năng lực của mọi dạng vật chất" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1", "c2"],
        col2: ["c3"],
      },
    },
  },
  {
    order: 28,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các nội dung đã liệt kê dưới đây vào cột tương ứng:",
    instruction: "Chọn đáp án đúng cho mỗi dòng (có các phương án gây nhiễu)",
    payload: {
      prompts: [
        { id: "p1", text: "Theo quan điểm duy vật biện chứng, nguồn gốc tự nhiên của ý thức:" },
        { id: "p2", text: "Theo quan điểm duy vật biện chứng, nguồn gốc xã hội của ý thức:" },
      ],
      chips: [
        { id: "c1", text: "Thế giới khách quan và bộ óc người" },
        { id: "c2", text: "Lao động và ngôn ngữ" },
        { id: "d1", text: "Hệ thần kinh" },
        { id: "d2", text: "Giác quan" },
        { id: "d3", text: "Công cụ lao động" },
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
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu nào đúng, phát biểu nào sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Bản chất của ý thức theo quan điểm của chủ nghĩa duy vật biện chứng là sự phản ánh sáng tạo hiện thực khách quan vào bộ óc con người." },
        { id: "2", text: "Bản chất của ý thức theo quan điểm của chủ nghĩa duy vật biện chứng là sự phản ánh hiện thực khách quan vào bộ óc con người." },
        { id: "3", text: "Bản chất của ý thức là năng lực của mọi dạng vật chất." },
        { id: "4", text: "Bản chất của ý thức là hình ảnh phản chiếu về thế giới khách quan." },
      ],
    },
    answer: { map: { "1": true, "2": false, "3": false, "4": false } },
  },
];

