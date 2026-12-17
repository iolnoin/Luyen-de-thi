import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic6Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "MULTI_CHOICE",
    prompt: "Phản ánh tích cực, sáng tạo thế giới vật chất vào bộ óc của con người là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Quá trình có phát triển, bổ sung và hoàn thiện" },
        { id: "B", text: "Quá trình phức tạp, làm nảy sinh và giải quyết mâu thuẫn" },
        { id: "C", text: "Quá trình máy móc đơn giản, thụ động và nhất thời" },
        { id: "D", text: "Quá trình diễn ra ở mọi sự vật, hiện tượng" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt: "Theo chủ nghĩa duy vật biện chứng, nguồn gốc của nhận thức là:",
    payload: {
      options: [
        { id: "A", text: "Thế giới khách quan" },
        { id: "B", text: "Thế giới ý niệm" },
        { id: "C", text: "Bản thân con người" },
        { id: "D", text: "Thế giới vật chất và ý niệm tuyệt đối" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 3,
    type: "SINGLE_CHOICE",
    prompt: "Trong nhận thức lý tính, hình thức nào là cao nhất?",
    payload: {
      options: [
        { id: "A", text: "Phán đoán" },
        { id: "B", text: "Suy lý" },
        { id: "C", text: "Khái niệm" },
        { id: "D", text: "Trí giác" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 4,
    type: "MULTI_CHOICE",
    prompt: "Tri giác là hình thức nhận thức nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phản ánh thuộc tính riêng lẻ của sự vật" },
        { id: "B", text: "Phản ánh sự vật trong trạng thái tĩnh" },
        { id: "C", text: "Phản ánh một cách tổng hợp các thuộc tính của sự vật" },
        { id: "D", text: "Phản ánh trực tiếp sự vật qua các giác quan con người" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Tri giác khác với cảm giác ở điểm nào?",
    payload: {
      options: [
        { id: "A", text: "Là hình ảnh trừu tượng của sự vật" },
        { id: "B", text: "Tổng hợp của nhiều cảm giác, phản ánh sự vật trọn vẹn hơn" },
        { id: "C", text: "Không phản ánh sự vật" },
        { id: "D", text: "Không liên quan đến giác quan" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 6,
    type: "MULTI_CHOICE",
    prompt: "Hình thức của tư duy trừu tượng là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Khái niệm" },
        { id: "B", text: "Tri giác" },
        { id: "C", text: "Biểu tượng" },
        { id: "D", text: "Suy lý" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 7,
    type: "MULTI_CHOICE",
    prompt: "Trong quá trình nhận thức, thực tiễn có vai trò gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là giai đoạn cuối cùng và không lặp lại" },
        { id: "B", text: "Không liên quan đến lý tính" },
        { id: "C", text: "Là cơ sở của nhận thức" },
        { id: "D", text: "Là động lực, mục đích và tiêu chuẩn kiểm tra chân lý" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 8,
    type: "MULTI_CHOICE",
    prompt: "Vì sao nhận thức lý tính có thể xa rời hiện thực?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vì chỉ dựa vào cảm giác" },
        { id: "B", text: "Vì phản ánh gián tiếp và khái quát" },
        { id: "C", text: "Vì có thể tách rời thực tiễn" },
        { id: "D", text: "Vì không dựa vào giác quan" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 9,
    type: "MULTI_CHOICE",
    prompt: "Mối quan hệ giữa nhận thức cảm tính và lý tính là gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Thống nhất với nhau" },
        { id: "B", text: "Bổ sung cho nhau" },
        { id: "C", text: "Cái này thay thế cái kia" },
        { id: "D", text: "Đối lập nhau hoàn toàn" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Vì sao nhận thức lý tính cần gắn liền với thực tiễn?",
    payload: {
      options: [
        { id: "A", text: "Vì thực tiễn là mục đích duy nhất của nhận thức" },
        { id: "B", text: "Vì thực tiễn tạo ra mọi hình thức nhận thức" },
        { id: "C", text: "Vì nhận thức lý tính không thể tồn tại độc lập" },
        { id: "D", text: "Vì lý tính có nguy cơ xa rời hiện thực nếu không được kiểm tra bởi thực tiễn" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Trong con đường biện chứng của sự nhận thức chân lý, ba yếu tố nào sau đây là các giai đoạn chính?",
    payload: {
      options: [
        { id: "A", text: "Trực quan sinh động – Tư duy trừu tượng – Thực tiễn" },
        { id: "B", text: "Cảm giác – Tri giác – Biểu tượng" },
        { id: "C", text: "Trực giác – Lý trí – Trải nghiệm" },
        { id: "D", text: "Khái niệm – Phán đoán – Suy lý" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt: "Nếu tuyệt đối hóa vai trò của nhận thức cảm tính và phủ nhận vai trò của nhận thức lý tính, sẽ dẫn đến quan điểm nào?",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa thực chứng" },
        { id: "B", text: "Chủ nghĩa duy lý" },
        { id: "C", text: "Chủ nghĩa kinh nghiệm" },
        { id: "D", text: "Chủ nghĩa duy cảm" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 13,
    type: "MULTI_CHOICE",
    prompt: "Nhận định nào sau đây đúng về vai trò của nhận thức lý tính đối với nhận thức cảm tính?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Giúp con người nhận thức bản chất của sự vật" },
        { id: "B", text: "Là hình thức cảm tính gián tiếp của sự vật" },
        { id: "C", text: "Là khâu trung gian giữa cảm giác và biểu tượng" },
        { id: "D", text: "Giúp con người nhận thức sâu sắc hơn về sự vật" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 14,
    type: "SINGLE_CHOICE",
    prompt: "Nhận định nào sau đây thể hiện đúng mối quan hệ giữa nhận thức và thực tiễn?",
    payload: {
      options: [
        { id: "A", text: "Thực tiễn kiểm nghiệm, hoàn thiện và thúc đẩy nhận thức phát triển sâu sắc hơn" },
        { id: "B", text: "Nhận thức không cần kiểm nghiệm thực tiễn nếu đã được tư duy lý tính chứng minh" },
        { id: "C", text: "Nhận thức càng phát triển thì vai trò của thực tiễn càng giảm" },
        { id: "D", text: "Thực tiễn và nhận thức là hai quá trình hoàn toàn độc lập" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 15,
    type: "MULTI_CHOICE",
    prompt: "Hình thức của nhận thức cảm tính gồm:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Khái niệm" },
        { id: "B", text: "Phán đoán" },
        { id: "C", text: "Biểu tượng" },
        { id: "D", text: "Cảm giác" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 16,
    type: "SINGLE_CHOICE",
    prompt: "Khái niệm là hình thức nhận thức nào?",
    payload: {
      options: [
        { id: "A", text: "Nhận thức thông thường" },
        { id: "B", text: "Nhận thức cảm tính" },
        { id: "C", text: "Nhận thức lý tính" },
        { id: "D", text: "Nhận thức kinh nghiệm" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 17,
    type: "MULTI_CHOICE",
    prompt: "Theo chủ nghĩa duy vật biện chứng, nhận thức là một quá trình như thế nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phức tạp và luôn phát triển" },
        { id: "B", text: "Đơn giản và ngừng phát triển" },
        { id: "C", text: "Đơn giản và bất biến" },
        { id: "D", text: "Diễn ra theo đường xoáy ốc" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 18,
    type: "SINGLE_CHOICE",
    prompt: "Cảm giác là hình thức đầu tiên của quá trình nhận thức nào?",
    payload: {
      options: [
        { id: "A", text: "Nhận thức lý tính" },
        { id: "B", text: "Nhận thức cảm tính" },
        { id: "C", text: "Nhận thức kinh nghiệm" },
        { id: "D", text: "Nhận thức khoa học" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 19,
    type: "SINGLE_CHOICE",
    prompt: "Giai đoạn đầu tiên trong quá trình nhận thức là gì?",
    payload: {
      options: [
        { id: "A", text: "Tư duy trừu tượng" },
        { id: "B", text: "Thực tiễn" },
        { id: "C", text: "Nhận thức cảm tính" },
        { id: "D", text: "Nhận thức lý tính" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 20,
    type: "MULTI_CHOICE",
    prompt: "Phán đoán là hình thức nào của tư duy trừu tượng?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Phản ánh khái quát sự vật" },
        { id: "B", text: "Phản ánh cảm tính sự vật" },
        { id: "C", text: "Phản ánh gián tiếp sự vật" },
        { id: "D", text: "Phản ánh trực tiếp sự vật" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 21,
    type: "SINGLE_CHOICE",
    prompt: "Trong quá trình nhận thức, hình thức nào sau đây xuất hiện trước?",
    payload: {
      options: [
        { id: "A", text: "Khái niệm" },
        { id: "B", text: "Phán đoán" },
        { id: "C", text: "Cảm giác" },
        { id: "D", text: "Suy lý" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 22,
    type: "SINGLE_CHOICE",
    prompt: "Nhận thức được chia thành mấy loại chính theo lý luận nhận thức của chủ nghĩa duy vật biện chứng?",
    payload: {
      options: [
        { id: "A", text: "5 loại" },
        { id: "B", text: "2 loại" },
        { id: "C", text: "3 loại" },
        { id: "D", text: "4 loại" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 23,
    type: "MULTI_CHOICE",
    prompt: "Đặc điểm nào dưới đây không phải là của hoạt động thực tiễn?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Mang tính khái quát - lý tính" },
        { id: "B", text: "Nhằm cải tạo tự nhiên và xã hội" },
        { id: "C", text: "Mang tính lịch sử - xã hội" },
        { id: "D", text: "Là hoạt động tư duy trừu tượng" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 24,
    type: "SINGLE_CHOICE",
    prompt: 'Nguồn gốc "duy nhất và cuối cùng" của nhận thức theo triết học Mác - Lênin là gì?',
    payload: {
      options: [
        { id: "A", text: "Khoa học" },
        { id: "B", text: "Thế giới khách quan" },
        { id: "C", text: "Ý thức con người" },
        { id: "D", text: "Tri giác của con người" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 25,
    type: "MULTI_CHOICE",
    prompt: "Nguyên tắc xây dựng lý luận nhận thức của chủ nghĩa duy vật biện chứng là:",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Ý thức con người có vai trò quyết định và chi phối thế giới khách quan" },
        { id: "B", text: "Cảm giác, tri giác, ý thức nói chung là hình ảnh của thế giới khách quan" },
        { id: "C", text: "Thừa nhận sự vật khách quan tồn tại bên ngoài và độc lập với ý thức con người" },
        { id: "D", text: "Con người nhận thức được bề ngoài sinh động của sự vật hiện tượng, không nhận thức được bản chất của chúng" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 26,
    type: "MULTI_CHOICE",
    prompt: "Khách thể của nhận thức là gì?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Hiện thực khách quan" },
        { id: "B", text: "Thế giới vật chất" },
        { id: "C", text: "Tư tưởng của con người" },
        { id: "D", text: "Tri giác của con người" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 27,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, kết quả của nhận thức kinh nghiệm là gì?",
    payload: {
      options: [
        { id: "A", text: "Tri thức thực nghiệm khoa học hoặc tri thức khái quát bản chất sự vật" },
        { id: "B", text: "Những tri thức kinh nghiệm thông thường hoặc tri thức thực nghiệm khoa học" },
        { id: "C", text: "Những tri thức kinh nghiệm thông thường hoặc tri thức mang tính quy luật" },
        { id: "D", text: "Những tri thức kinh nghiệm thông thường hoặc tri thức khái quát bản chất sự vật" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 28,
    type: "SINGLE_CHOICE",
    prompt: "Thực tiễn không bao gồm dạng hoạt động nào sau đây?",
    payload: {
      options: [
        { id: "A", text: "Hoạt động thực nghiệm khoa học" },
        { id: "B", text: "Hoạt động sản xuất vật chất" },
        { id: "C", text: "Hoạt động tư duy lý tính" },
        { id: "D", text: "Hoạt động chính trị xã hội" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 29,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu đúng/sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Thực tiễn là cơ sở của nhận thức" },
        { id: "2", text: "Thực tiễn là tiêu chuẩn của chân lý" },
        { id: "3", text: "Thực tiễn là mục đích của nhận thức" },
        { id: "4", text: "Thực tiễn là một loại nhận thức độc lập" },
      ],
    },
    answer: { map: { "1": true, "2": true, "3": true, "4": false } },
  },
  {
    order: 30,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu đúng/sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Nếu nhiều người cùng có chung một trải nghiệm thì điều đó chắc chắn đúng" },
        { id: "2", text: "Nhận thức kinh nghiệm là nền tảng ban đầu cho quá trình hình thành tri thức của con người" },
        { id: "3", text: "Nhận thức kinh nghiệm luôn đúng vì nó dựa trên những gì ta đã trải qua" },
        { id: "4", text: "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức kinh nghiệm là nhận thức dựa trên sự quan sát trực tiếp các sự vật, hiện tượng hay các thí nghiệm, thực nghiệm khoa học" },
      ],
    },
    answer: { map: { "1": false, "2": true, "3": false, "4": true } },
  },
];

