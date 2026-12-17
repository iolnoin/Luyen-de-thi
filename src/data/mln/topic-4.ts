import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic4Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt:
      "Thêm cụm từ vào chỗ trống của câu sau để được một luận điểm của chủ nghĩa duy vật biện chứng: Quan hệ giữa phạm trù triết học và phạm trù của các khoa học cụ thể là quan hệ giữa (1)... và (2)....",
    payload: {
      options: [
        { id: "A", text: "1- cái riêng, 2- cái chung." },
        { id: "B", text: "1- cái chung, 2- cái riêng." },
        { id: "C", text: "1- cái chung, 2- cái chung." },
        { id: "D", text: "1- cái riêng, 2- cái riêng." },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 2,
    type: "SINGLE_CHOICE",
    prompt:
      'Điền cụm từ thích hợp vào chỗ trống của câu sau để được khái niệm ngẫu nhiên: "Ngẫu nhiên là phạm trù triết học dùng để chỉ (1)..., do nguyên nhân, (2)... quy định nên có thể xuất hiện, có thể không xuất hiện; có thể xuất hiện thế này hoặc có thể xuất hiện thế khác".',
    payload: {
      options: [
        { id: "A", text: "1- nguyên nhân, 2- hoàn cảnh bên ngoài" },
        { id: "B", text: "1- mối liên hệ bên ngoài, 2- mối liên hệ bên trong" },
        { id: "C", text: "1- mối liên hệ bên ngoài, 2- mối liên hệ ngẫu nhiên" },
        { id: "D", text: "1- mối liên hệ không bản chất, 2- Hoàn cảnh bên ngoài" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 3,
    type: "MULTI_CHOICE",
    prompt:
      'Điền cụm từ thích hợp vào chỗ trống để hoàn thành chính xác niệm "liên hệ" trong triết học: Liên hệ là phạm trù triết học chỉ ... giữa các sự vật, hiện tượng hay giữa các mặt của một hiện tượng trong thế giới.',
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự quy định" },
        { id: "B", text: "Sự ràng buộc" },
        { id: "C", text: "Sự tác động qua lại, sự chuyển hoá lẫn nhau" },
        { id: "D", text: "Sự di chuyển" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 4,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, mối liên hệ là gì?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Là sự ảnh hưởng qua lại của các yếu tố, bộ phận trong sự vật và giữa các sự vật, hiện tượng" },
        { id: "B", text: "Là sự tác động lẫn nhau, chi phối, chuyển hoá lẫn nhau một cách khách quan, phổ biến, nhiều vẻ giữa các mặt, quá trình của sự vật, hiện tượng hoặc giữa các sự vật, hiện tượng" },
        { id: "C", text: "Là sự tác động lẫn nhau, có tính khách quan, phổ biến, nhiều vẻ, không thể chuyển hóa cho nhau" },
        { id: "D", text: "Là sự thừa nhận rằng giữa các mặt của sự vật, hiện tượng và giữa các sự vật với nhau trong thực tế khách quan không có mối liên hệ nào cả" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, luận điểm nào sau đây là đúng?",
    payload: {
      options: [
        { id: "A", text: "Ngẫu nhiên và tất yếu đều có nguyên nhân" },
        { id: "B", text: "Những hiện tượng nhận thức được nguyên nhân đều trở thành cái tất yếu." },
        { id: "C", text: "Những hiện tượng chưa nhận thức được nguyên nhân là cái ngẫu nhiên." },
        { id: "D", text: "Chỉ có cái tất yếu mới có nguyên nhân." },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 6,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, vì sao khi cải tạo sự vật, ta cần căn cứ vào bản chất?",
    payload: {
      options: [
        { id: "A", text: "Vì bản chất không quan trọng bằng hiện tượng" },
        { id: "B", text: "Vì bản chất là yếu tố bề ngoài" },
        { id: "C", text: "Vì bản chất dễ thay đổi" },
        { id: "D", text: "Vì bản chất quy định sự phát triển của sự vật" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 7,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, đối với sự vận động và phát triển của sự vật, các mối liên hệ:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Đều có vai trò như nhau" },
        { id: "B", text: "Có thể chuyển hóa lẫn nhau" },
        { id: "C", text: "Không thể thay đổi" },
        { id: "D", text: "Có vai trò và vị trí khác nhau" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 8,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, sự phát triển có những đặc điểm:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Chỉ là sự tăng, giảm về lượng" },
        { id: "B", text: "Phát triển bao hàm cả trong nó những quanh co phức tạp nhất định" },
        { id: "C", text: "Diễn ra theo đường xoáy ốc" },
        { id: "D", text: "Phát triển chỉ là tăng, giảm đơn thuần về lượng, mà không có sự biến đổi về chất" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 9,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, tính khách quan của sự phát triển được thể hiện ở:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự phát triển là do sự thay đổi về lượng của sự vật gây nên" },
        { id: "B", text: "Sự phát triển do lực lượng siêu nhiên quyết định" },
        { id: "C", text: "Sự phát triển không phụ thuộc vào ý thức con người" },
        { id: "D", text: "Nguồn gốc phát triển nằm trong bản thân sự vật" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 10,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, nguồn gốc của sự phát triển là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự đấu tranh của các mặt đối lập trong bản thân sự vật" },
        { id: "B", text: "Ý thức con người" },
        { id: "C", text: "Lực lượng siêu nhiên" },
        { id: "D", text: "Nguồn gốc phát triển nằm ngay trong bản thân sự vật" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 11,
    type: "MULTI_CHOICE",
    prompt: "Theo quan điểm duy vật biện chứng, vận dụng trong nhận thức và hoạt động thực tiễn phải dựa vào cái chung vì:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Vì cái chung luôn đúng trong mọi hoàn cảnh" },
        { id: "B", text: "Vì cái chung dễ hiểu và dễ áp dụng hơn cái riêng" },
        { id: "C", text: "Vì cái chung là bản chất, sâu sắc, chi phối cái riêng" },
        { id: "D", text: "Vì cái chung mang tính khách quan" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 12,
    type: "SINGLE_CHOICE",
    prompt:
      "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong quan hệ biện chứng giữa nội dung và hình thức, yếu tố nào giữ vai trò quyết định?",
    payload: {
      options: [
        { id: "A", text: "Nội dung" },
        { id: "B", text: "Hình thức" },
        { id: "C", text: "Điều kiện" },
        { id: "D", text: "Phương pháp" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 13,
    type: "SINGLE_CHOICE",
    prompt: "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong quan hệ biện chứng giữa khả năng và hiện thực là:",
    payload: {
      options: [
        { id: "A", text: "Không thể chuyển hóa cho nhau trong quá trình phát triển của sự vật" },
        { id: "B", text: "Chỉ có khả năng mới biến thành hiện thực" },
        { id: "C", text: "Chỉ có hiện thực mới biến thành khả năng" },
        { id: "D", text: "Có thể chuyển hóa cho nhau trong quá trình phát triển của sự vật" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 14,
    type: "SINGLE_CHOICE",
    prompt: 'Luận điểm sau đây thuộc lập trường triết học nào: "Mối liên hệ nhân quả là do cảm giác con người quy định"?',
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy tâm chủ quan" },
        { id: "B", text: "Chủ nghĩa duy tâm khách quan" },
        { id: "C", text: "Chủ nghĩa duy vật biện chứng" },
        { id: "D", text: "Chủ nghĩa duy vật siêu hình" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt:
      "Luận điểm sau đây là của trường phái triết học nào: Mối liên hệ nhân quả tồn tại khách quan phổ biến và tất yếu trong thế giới vật chất.",
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy tâm khách quan" },
        { id: "B", text: "Chủ nghĩa duy tâm chủ quan" },
        { id: "C", text: "Chủ nghĩa duy vật siêu hình" },
        { id: "D", text: "Chủ nghĩa duy vật biện chứng" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 16,
    type: "SINGLE_CHOICE",
    prompt:
      'Luận điểm sau đây về nguồn gốc của sự phát triển thuộc lập trường triết học nào: "Mâu thuẫn tồn tại khách quan trong chính sự vật quy định sự phát triển của sự vật".',
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy vật siêu hình" },
        { id: "B", text: "Chủ nghĩa duy vật biện chứng" },
        { id: "C", text: "Chủ nghĩa duy tâm chủ quan" },
        { id: "D", text: "Chủ nghĩa duy tâm khách quan" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 17,
    type: "SINGLE_CHOICE",
    prompt:
      'Luận điểm sau đây thuộc trường triết học nào: "Tất nhiên và ngẫu nhiên tồn tại khách quan nhưng tách rời nhau, không có liên quan gì với nhau".',
    payload: {
      options: [
        { id: "A", text: "Chủ nghĩa duy tâm chủ quan" },
        { id: "B", text: "Chủ nghĩa duy tâm khách quan" },
        { id: "C", text: "Chủ nghĩa duy vật biện chứng" },
        { id: "D", text: "Chủ nghĩa duy vật siêu hình" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 18,
    type: "SINGLE_CHOICE",
    prompt: "Quan điểm nào đánh tráo các mối liên hệ cơ bản thành không cơ bản hoặc ngược lại?",
    payload: {
      options: [
        { id: "A", text: "Phép duy tâm" },
        { id: "B", text: "Chủ nghĩa thực dụng" },
        { id: "C", text: "Thuật ngụy biện" },
        { id: "D", text: "Trường phái vô thần" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Vận dụng quan điểm toàn diện và quan điểm phát triển trong việc đánh giá thành công của một người, chúng ta nên:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Nhìn vào thành tích hiện tại" },
        { id: "B", text: "Bỏ qua yếu tố may mắn và hoàn cảnh xã hội" },
        { id: "C", text: "Đánh giá người đó trong mối quan hệ với nhiều khía cạnh của cuộc sống" },
        { id: "D", text: "Xem xét sự phát triển của người đó qua các giai đoạn khác nhau của cuộc đời" },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 20,
    type: "SINGLE_CHOICE",
    prompt: "Đâu là quan điểm của chủ nghĩa duy vật biện chứng về mối quan hệ giữa cái chung và cái riêng?",
    payload: {
      options: [
        { id: "A", text: "Không có cái chung thuần túy tồn tại ngoài cái riêng, cái chung tồn tại thông qua cái riêng" },
        { id: "B", text: "Cái chung tồn tại khách quan, bên ngoài cái riêng" },
        { id: "C", text: "Cái riêng không bao chứa cái chung nào" },
        { id: "D", text: "Cái riêng tồn tại khách quan không bao chứa cái chung" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 21,
    type: "SINGLE_CHOICE",
    prompt: "Trong xã hội, yếu tố nào đóng vai trò quan trọng trong việc biến khả năng thành hiện thực?",
    payload: {
      options: [
        { id: "A", text: "Yếu tố khách quan" },
        { id: "B", text: "Điều kiện tự nhiên" },
        { id: "C", text: "Các quy luật tự nhiên" },
        { id: "D", text: "Hoạt động có ý thức của con người" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 22,
    type: "SINGLE_CHOICE",
    prompt: "Trong những luận điểm sau, đâu là định nghĩa về sự phát triển theo quan điểm của chủ nghĩa duy vật biện chứng?",
    payload: {
      options: [
        { id: "A", text: "Phát triển là phạm trù chỉ sự vận động của các sự vật" },
        { id: "B", text: "Phát triển là phạm trù chỉ sự liên hệ giữa các sự vật" },
        { id: "C", text: "Phát triển là phạm trù chỉ quá trình vận động tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn của các sự vật" },
        { id: "D", text: "Nguyện vọng, ý chí của con người tự nó tác động đến sự phát triển" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 23,
    type: "SINGLE_CHOICE",
    prompt: "Một hình thức có thể chứa đựng nhiều nội dung khác nhau. Điều này thể hiện:",
    payload: {
      options: [
        { id: "A", text: "Sự thống nhất hoàn toàn giữa nội dung và hình thức" },
        { id: "B", text: "Mối quan hệ bất biến giữa nội dung và hình thức" },
        { id: "C", text: "Tính độc lập tuyệt đối giữa nội dung và hình thức" },
        { id: "D", text: "Mối quan hệ biện chứng giữa nội dung và hình thức" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 24,
    type: "MULTI_CHOICE",
    prompt: "Nguyên lý phát triển đòi hỏi khi xem xét sự vật phải:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Xem xét sự vật trong trạng thái động" },
        { id: "B", text: "Phủ nhận sự ra đời của cái mới" },
        { id: "C", text: "Tìm ra xu hướng vận động biến đổi chuyển hóa của sự vật" },
        { id: "D", text: "Xem xét sự vật tách rời mối liên hệ với các sự vật khác" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 25,
    type: "SINGLE_CHOICE",
    prompt: "Nguyên lý cơ bản của phép biện chứng duy vật là nguyên lý nào?",
    payload: {
      options: [
        { id: "A", text: "Nguyên lý về sự vận động và đứng im của các sự vật" },
        { id: "B", text: "Nguyên lý về tính liên tục và tính gián đoạn của thế giới vật chất" },
        { id: "C", text: "Nguyên lý về sự tồn tại khách quan của vật chất" },
        { id: "D", text: "Nguyên lý về mối liên hệ phổ biến và sự phát triển" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 26,
    type: "MULTI_CHOICE",
    prompt: "Khi vận dụng quan điểm toàn diện và quan điểm phát triển để giải quyết khó khăn, chúng ta cần:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Chỉ tập trung vào một khía cạnh của vấn đề" },
        { id: "B", text: "Bình tĩnh xem xét mọi nhân tố tác động" },
        { id: "C", text: "Tìm kiếm hướng giải quyết hợp lý" },
        { id: "D", text: "Bỏ qua các yếu tố không quan trọng" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 27,
    type: "SINGLE_CHOICE",
    prompt:
      "Việc áp dụng máy móc các nguyên tắc chung vào mọi hoàn cảnh cụ thể mà không xét đến đặc điểm riêng của từng trường hợp sẽ dẫn đến sai lầm nào sau đây?",
    payload: {
      options: [
        { id: "A", text: "Bệnh kinh nghiệm" },
        { id: "B", text: "Bệnh giáo điều" },
        { id: "C", text: "Bệnh hình thức" },
        { id: "D", text: "Bệnh thành tích" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 28,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các luận điểm nào đúng, luận điểm nào sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi luận điểm",
    payload: {
      statements: [
        { id: "1", text: "Một nguyên nhân nhất định trong những điều kiện hoàn cảnh nhất định chỉ có thể gây ra kết quả nhất định." },
        { id: "2", text: "Một nguyên nhân có thể gây ra nhiều kết quả khác nhau tùy thuộc vào hoàn cảnh cụ thể." },
        { id: "3", text: "Nguyên nhân giống nhau trong những điều kiện giống nhau thì kết quả về cơ bản giống nhau." },
        { id: "4", text: "Một kết quả chỉ có thể được gây nên do các nguyên nhân khác nhau." },
      ],
    },
    answer: { map: { "1": true, "2": true, "3": true, "4": false } },
  },
  {
    order: 29,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu nào đúng, phát biểu nào sai:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Chủ nghĩa duy tâm khách quan cho rằng con người có thể tự mình xây dựng nên mối liên hệ giữa các sự vật hiện tượng thông qua kinh nghiệm cảm tính." },
        { id: "2", text: "Chủ nghĩa duy tâm khách quan cho rằng mọi mối liên hệ giữa các sự vật, hiện tượng trong thế giới là biểu hiện của mối liên hệ giữa các ý niệm." },
        { id: "3", text: "Chủ nghĩa duy tâm khách quan cho rằng các sự vật, hiện tượng không có mối liên hệ với nhau, mà tồn tại một cách độc lập, biệt lập." },
        { id: "4", text: "Chủ nghĩa duy tâm khách quan cho rằng các mối liên hệ giữa sự vật, hiện tượng là kết quả của quá trình vận động và phát triển nội tại của chính bản thân chúng." },
      ],
    },
    answer: { map: { "1": false, "2": true, "3": false, "4": false } },
  },
  {
    order: 30,
    type: "TRUE_FALSE",
    prompt: "Chỉ ra các phát biểu nào đúng, phát biểu nào sai về Chủ nghĩa duy vật biện chứng về mối liên hệ:",
    instruction: "Chọn Đúng hoặc Sai cho mỗi phát biểu",
    payload: {
      statements: [
        { id: "1", text: "Chủ nghĩa duy vật biện chứng khẳng định chỉ có một số sự vật nhất định tồn tại trong mối liên hệ với nhau, còn lại là độc lập." },
        { id: "2", text: "Chủ nghĩa duy vật biện chứng khẳng định mối liên hệ giữa các sự vật là kết quả của sự tác động qua lại và chuyển hóa lẫn nhau." },
        { id: "3", text: "Chủ nghĩa duy vật biện chứng khẳng định mọi sự vật đều tồn tại trong mối liên hệ với các sự vật khác." },
        { id: "4", text: "Chủ nghĩa duy vật biện chứng khẳng định nguồn gốc mối liên hệ giữa các sự vật và hiện tượng là do tính thống nhất vật chất của thế giới." },
      ],
    },
    answer: { map: { "1": false, "2": true, "3": true, "4": true } },
  },
];

