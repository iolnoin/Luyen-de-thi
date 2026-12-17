import type { QuestionSeedInput } from "@/lib/exam/types";

export const topic9Questions: QuestionSeedInput[] = [
  {
    order: 1,
    type: "SINGLE_CHOICE",
    prompt: "Sự phân chia giai cấp trong xã hội bắt đầu từ hình thái kinh tế – xã hội nào?",
    payload: {
      options: [
        { id: "A", text: "Cộng sản nguyên thủy" },
        { id: "B", text: "Tư bản chủ nghĩa" },
        { id: "C", text: "Chiếm hữu nô lệ" },
        { id: "D", text: "Phong kiến" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 2,
    type: "MULTI_CHOICE",
    prompt: "Kết cấu giai cấp trong xã hội có giai cấp thường gồm:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tầng lớp trung gian" },
        { id: "B", text: "Các giai cấp cơ bản và các giai cấp không cơ bản" },
        { id: "C", text: "Các giai cấp đối kháng" },
        { id: "D", text: "Giai cấp thống trị và giai cấp bị trị" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 3,
    type: "MULTI_CHOICE",
    prompt: "Dân tộc hiểu theo nghĩa hẹp, bao gồm:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Tất cả các dân tộc thiểu số" },
        { id: "B", text: "Tộc người" },
        { id: "C", text: "Cộng đồng xã hội" },
        { id: "D", text: "Toàn bộ nhân dân một nước" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 4,
    type: "SINGLE_CHOICE",
    prompt: "Dân tộc hiểu theo nghĩa là quốc gia – dân tộc, bao gồm:",
    payload: {
      options: [
        { id: "A", text: "Toàn bộ nhân dân một nước" },
        { id: "B", text: "Một số dân tộc" },
        { id: "C", text: "Một bộ phận nhân dân" },
        { id: "D", text: "Tất cả các dân tộc thiểu số" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 5,
    type: "SINGLE_CHOICE",
    prompt: "Sự phát triển của lịch sử xã hội, thứ tự sự phát triển các hình thức cộng đồng người là:",
    payload: {
      options: [
        { id: "A", text: "Thị tộc – Bộ lạc – Liên minh thị tộc – Bộ tộc – Dân tộc" },
        { id: "B", text: "Bộ tộc – Thị tộc – Bộ lạc – Dân tộc" },
        { id: "C", text: "Thị tộc – Bộ lạc – Bộ tộc – Dân tộc" },
        { id: "D", text: "Bộ lạc – Bộ tộc – Thị tộc – Dân tộc" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 6,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào ô trống:",
    payload: {
      textBefore: "Đại hội XII khẳng định “Đoàn kết các dân tộc có vị trí ",
      textAfter: " trong sự nghiệp cách mạng ở nước ta”.",
      chips: [
        { id: "c1", text: "Chiến lược" },
        { id: "d1", text: "Nhất thời" },
        { id: "d2", text: "Quan trọng" },
        { id: "d3", text: "Sách lược" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 7,
    type: "MULTI_CHOICE",
    prompt: "Cuộc đấu tranh giai cấp ở Việt Nam hiện nay đang được diễn ra trong điều kiện mới với những thuận lợi rất cơ bản. Đó là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Khối liên minh giai cấp công nhân – nông dân – trí thức dưới sự lãnh đạo của Đảng được củng cố vững chắc" },
        { id: "B", text: "Giai cấp nông dân Việt Nam đã và đang đóng vai trò quan trọng trong việc nâng cao chất lượng cuộc sống của toàn xã hội" },
        { id: "C", text: "Tầng lớp trí thức ngày càng phát triển đóng vai trò là lực lượng nòng cốt sáng tạo và truyền bá tri thức" },
        { id: "D", text: "Giai cấp công nhân Việt Nam trở thành giai cấp lãnh đạo" },
      ],
    },
    answer: { correctIds: ["A", "D"] },
  },
  {
    order: 8,
    type: "SINGLE_CHOICE",
    prompt: "Giai cấp thống trị về kinh tế trong xã hội trở thành giai cấp thống trị về chính trị, là nhờ:",
    payload: {
      options: [
        { id: "A", text: "Hệ tư tưởng" },
        { id: "B", text: "Nhà nước" },
        { id: "C", text: "Hệ thống luật pháp" },
        { id: "D", text: "Vị thế chính trị" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 9,
    type: "SINGLE_CHOICE",
    prompt: "Thực chất của lịch sử xã hội loài người là:",
    payload: {
      options: [
        { id: "A", text: "Lịch sử của sản xuất vật chất" },
        { id: "B", text: "Lịch sử của tôn giáo" },
        { id: "C", text: "Lịch sử của văn hóa" },
        { id: "D", text: "Lịch sử đấu tranh giai cấp" },
      ],
    },
    answer: { correctId: "D" },
  },
  {
    order: 10,
    type: "SINGLE_CHOICE",
    prompt: "Vấn đề xét đến cùng chi phối sự vận động, phát triển của một giai cấp là:",
    payload: {
      options: [
        { id: "A", text: "Đường lối tổ chức" },
        { id: "B", text: "Hệ tư tưởng" },
        { id: "C", text: "Lợi ích cơ bản" },
        { id: "D", text: "Đường lối chính trị của giai cấp thống trị" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 11,
    type: "SINGLE_CHOICE",
    prompt: "Mâu thuẫn đối kháng giữa các giai cấp là do:",
    payload: {
      options: [
        { id: "A", text: "Sự khác nhau về tư tưởng, lối sống" },
        { id: "B", text: "Sự đối lập về lợi ích cơ bản - lợi ích kinh tế" },
        { id: "C", text: "Sự khác nhau giữa giàu và nghèo" },
        { id: "D", text: "Sự khác nhau về mức thu nhập" },
      ],
    },
    answer: { correctId: "B" },
  },
  {
    order: 12,
    type: "MULTI_CHOICE",
    prompt: "Hình thức cộng đồng người bộ tộc tồn tại trong xã hội nào?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Cộng sản nguyên thủy" },
        { id: "B", text: "Chiếm hữu nô lệ" },
        { id: "C", text: "Phong kiến" },
        { id: "D", text: "Tư bản chủ nghĩa" },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 13,
    type: "SINGLE_CHOICE",
    prompt: "Xu hướng thứ nhất của sự phát triển dân tộc là:",
    payload: {
      options: [
        { id: "A", text: "Các dân tộc muốn tách ra để thành lập các quốc gia dân tộc độc lập" },
        { id: "B", text: "Các dân tộc muốn liên hiệp lại với nhau" },
        { id: "C", text: "Các dân tộc tự quyết định ranh giới lãnh thổ" },
        { id: "D", text: "Các dân tộc hợp thành quốc gia thống nhất" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 14,
    type: "DRAG_CATEGORIZE",
    prompt: "Kéo thả các đáp án vào cột tương ứng:",
    payload: {
      columns: [
        { id: "col1", title: "1) Sự hình thành và phát triển của dân tộc ở Việt Nam" },
        { id: "col2", title: "2) Sự hình thành và phát triển của dân tộc ở các nước Châu Âu" },
      ],
      chips: [
        { id: "c1", text: "Gắn với quá trình đấu tranh chống ngoại xâm, bảo vệ nền văn hóa dân tộc" },
        { id: "c2", text: "Gắn với việc cải tạo thiên nhiên, chống lại sức mạnh của thiên nhiên" },
        { id: "c3", text: "Gắn liền với nhu cầu dựng nước và giữ nước" },
        { id: "c4", text: "Gắn liền với phong trào đấu tranh chống chủ nghĩa đế quốc giải phóng dân tộc" },
        { id: "c5", text: "Gắn liền với cuộc cách mạng tư sản do giai cấp tư sản lãnh đạo" },
        { id: "c6", text: "Gắn với thời kỳ các dân tộc xã hội chủ nghĩa ra đời" },
      ],
    },
    answer: {
      columnMap: {
        col1: ["c1", "c2", "c3"],
        col2: ["c4", "c5", "c6"],
      },
    },
  },
  {
    order: 15,
    type: "SINGLE_CHOICE",
    prompt: "Đặc điểm lớn nhất của quá trình phát triển dân tộc tại các nước Trung Quốc, Ấn Độ, Việt Nam, ... Chọn đáp án đúng:",
    payload: {
      options: [
        { id: "A", text: "Các dân tộc ở các nước này hình thành rất sớm, không gắn với sự ra đời của chủ nghĩa tư bản" },
        { id: "B", text: "Sự phát triển của các dân tộc gắn liền với nhu cầu phát triển kinh tế" },
        { id: "C", text: "Sự phát triển của các dân tộc gắn liền với cuộc cách mạng tư sản do giai cấp tư sản lãnh đạo" },
        { id: "D", text: "Sự phát triển của các dân tộc gắn liền với quá trình cải tạo tự nhiên" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 16,
    type: "SINGLE_CHOICE",
    prompt: "Trong 4 đặc trưng của giai cấp thì đặc trưng nào giữ vai trò chi phối các đặc trưng khác:",
    payload: {
      options: [
        { id: "A", text: "Khác nhau về quan hệ sở hữu tư liệu sản xuất xã hội" },
        { id: "B", text: "Khác nhau về vai trò trong tổ chức lao động xã hội" },
        { id: "C", text: "Tập đoàn này có thể chiếm đoạt lao động của tập đoàn khác" },
        { id: "D", text: "Khác nhau về địa vị trong hệ thống tổ chức xã hội" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 17,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án đúng vào ô tương ứng:",
    payload: {
      textBefore: '"Giai cấp là những tập đoàn người mà tập đoàn này có thể ',
      textAfter: ' của tập đoàn khác, do chỗ các tập đoàn đó có địa vị khác nhau trong một chế độ kinh tế xã hội nhất định"',
      chips: [
        { id: "c1", text: "Chiếm đoạt lao động" },
        { id: "d1", text: "Sở hữu tư liệu lao động" },
        { id: "d2", text: "Chiếm hữu vốn" },
        { id: "d3", text: "Chiếm đoạt nguồn vốn" },
        { id: "d4", text: "Chiếm đoạt vị trí" },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 18,
    type: "MULTI_CHOICE",
    prompt: "Em hãy chỉ ra tính đặc thù của quá trình hình thành và phát triển của dân tộc Việt Nam:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Dân tộc Việt Nam hình thành trong cuộc đấu tranh chống chủ nghĩa đế quốc xâm lược." },
        { id: "B", text: "Các dân tộc Việt Nam liên kết với nhau để chống lại sức mạnh của giới tự nhiên, cải tạo tự nhiên phục vụ nhu cầu của cộng đồng." },
        { id: "C", text: "Dân tộc Việt Nam được hình thành do sự đồng hóa các bộ tộc khác nhau thành một dân tộc thống nhất." },
        { id: "D", text: "Dân tộc Việt Nam được hình thành gắn liền với nhu cầu dựng nước và giữ nước, với quá trình đấu tranh chống giặc ngoại xâm, bảo vệ nền văn hóa dân tộc." },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 19,
    type: "MULTI_CHOICE",
    prompt: "Tìm các ý đúng về vai trò của đấu tranh giai cấp trong lịch sử nhân loại?",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Đấu tranh giai cấp là động lực sâu xa của sự phát triển xã hội." },
        { id: "B", text: "Lật đổ ách thống trị của giai cấp không cơ bản trong xã hội." },
        { id: "C", text: "Đấu tranh giai cấp thực hiện cải tạo chính bản thân các giai cấp cách mạng." },
        { id: "D", text: "Đấu tranh giai cấp cải tạo xã hội, xóa bỏ các lực lượng xã hội phản động." },
      ],
    },
    answer: { correctIds: ["C", "D"] },
  },
  {
    order: 20,
    type: "DRAG_MATCH",
    prompt: "Phân loại giai cấp và tầng lớp",
    payload: {
      prompts: [
        { id: "p1", text: "Giai cấp không cơ bản của xã hội phong kiến" },
        { id: "p2", text: "Tầng lớp trung gian" },
        { id: "p3", text: "Giai cấp cơ bản của xã hội tư bản" },
        { id: "p4", text: "Giai cấp cơ bản của xã hội phong kiến" },
      ],
      chips: [
        { id: "c1", text: "nô lệ" },
        { id: "c2", text: "giới tu hành" },
        { id: "c3", text: "giai cấp công nhân" },
        { id: "c4", text: "giai cấp nông dân" },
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
    order: 21,
    type: "MULTI_CHOICE",
    prompt: "Tìm các khẳng định đúng về các đặc trưng của dân tộc:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Dân tộc là một cộng đồng thống nhất về chính trị" },
        { id: "B", text: "Dân tộc là một cộng đồng người có một nhà nước và pháp luật thống nhất" },
        { id: "C", text: "Dân tộc là một cộng đồng bền vững về chính trị" },
        { id: "D", text: "Dân tộc là một cộng đồng người ổn định trên một lãnh thổ thống nhất" },
      ],
    },
    answer: { correctIds: ["B", "D"] },
  },
  {
    order: 22,
    type: "DRAG_MATCH",
    prompt: "Kéo thả các đáp án khớp với các phát biểu từ 1-4 vế trái dưới đây:",
    payload: {
      prompts: [
        { id: "p1", text: "1. Là hình thức cộng đồng người hình thành khi xã hội có sự phân chia thành giai cấp, hình thành cùng với chế độ chiếm hữu nô lệ." },
        { id: "p2", text: "2. Là một cộng đồng người ổn định trên một lãnh thổ thống nhất." },
        { id: "p3", text: "3. Các thành viên trong thị tộc đều tiến hành lao động chung, đều bình đẳng về quyền lợi và nghĩa vụ." },
        { id: "p4", text: "4. Bao gồm những thị tộc có quan hệ cùng huyết thống hoặc các thị tộc có quan hệ hôn nhân liên kết với nhau." },
      ],
      chips: [
        { id: "c1", text: "bộ tộc" },
        { id: "c2", text: "Dân tộc" },
        { id: "c3", text: "Thị tộc" },
        { id: "c4", text: "Bộ lạc" },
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
    order: 23,
    type: "DRAG_FILL",
    prompt: "Kéo thả đáp án vào ô tương ứng để hoàn thiện định nghĩa về giai cấp của Lênin:",
    payload: {
      textBefore:
        "“Người ta gọi giai cấp, những tập đoàn to lớn, khác nhau về địa vị của họ trong một hệ thống sản xuất xã hội nhất định trong lịch sử, về quan hệ của họ đối với những ",
      textAfter:
        " (thường thì những quan hệ này được pháp luật quy định và thừa nhận), về vai trò của họ trong tổ chức lao động xã hội, và do đó khác nhau về cách thức hưởng thụ phần của cải xã hội ít hay nhiều mà họ được hưởng”",
      chips: [
        { id: "c1", text: "Tư liệu sản xuất." },
        { id: "d1", text: "Kiến trúc thượng tầng." },
        { id: "d2", text: "Quan hệ sản xuất." },
        { id: "d3", text: "Cơ sở hạ tầng." },
        { id: "d4", text: "Lực lượng sản xuất." },
      ],
    },
    answer: { correctChipId: "c1" },
  },
  {
    order: 24,
    type: "SINGLE_CHOICE",
    prompt: "Đây là hình thức cộng đồng người hình thành khi xã hội có sự phân chia giai cấp",
    payload: {
      options: [
        { id: "A", text: "Thị tộc" },
        { id: "B", text: "Bộ lạc" },
        { id: "C", text: "Bộ tộc" },
        { id: "D", text: "Dân tộc" },
      ],
    },
    answer: { correctId: "C" },
  },
  {
    order: 25,
    type: "MULTI_CHOICE",
    prompt: "Hãy chỉ ra đặc điểm hình thành các dân tộc ở Châu Âu:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Sự phát triển của các dân tộc gắn liền với phong trào đấu tranh chống chủ nghĩa đế quốc giải phóng dân tộc." },
        { id: "B", text: "Sự phát triển của các dân tộc gắn liền với quá trình cải tạo tự nhiên." },
        { id: "C", text: "Sự phát triển của các dân tộc gắn liền với cuộc cách mạng tư sản do giai cấp tư sản lãnh đạo." },
        { id: "D", text: "Sự phát triển của các dân tộc là quá trình liên hiệp lại với nhau thành quốc gia thống nhất" },
      ],
    },
    answer: { correctIds: ["A", "C"] },
  },
  {
    order: 26,
    type: "SINGLE_CHOICE",
    prompt: "Theo chủ nghĩa Mác-Lênin, giải quyết vấn đề dân tộc phải dựa trên cơ sở nào?",
    payload: {
      options: [
        { id: "A", text: "Lợi ích cơ bản và lâu dài của dân tộc" },
        { id: "B", text: "Lợi ích trước mắt của dân tộc" },
        { id: "C", text: "Lợi ích của giai cấp thống trị" },
        { id: "D", text: "Lợi ích của tầng lớp trí thức" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 27,
    type: "MULTI_CHOICE",
    prompt: "Nội dung chủ yếu của cuộc đấu tranh giai cấp ở Việt Nam hiện nay là:",
    instruction: "Chọn 2 đáp án trả lời đúng",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Đẩy mạnh toàn diện công cuộc đổi mới và sự nghiệp công nghiệp hóa, hiện đại hóa đất nước." },
        { id: "B", text: "Đấu tranh làm thất bại mọi âm mưu và hành động chống phá của các thế lực thù địch." },
        { id: "C", text: "Thực hiện công bằng xã hội, chống áp bức, bất công." },
        { id: "D", text: "Phát triển kinh tế, tạo lập cơ sở vật chất kỹ thuật." },
      ],
    },
    answer: { correctIds: ["B", "C"] },
  },
  {
    order: 28,
    type: "SINGLE_CHOICE",
    prompt: "Ở các nước phương Tây, dân tộc hình thành trong xã hội nào?",
    payload: {
      options: [
        { id: "A", text: "Tư bản chủ nghĩa" },
        { id: "B", text: "Chiếm hữu nô lệ" },
        { id: "C", text: "Phong kiến" },
        { id: "D", text: "Cộng sản chủ nghĩa" },
      ],
    },
    answer: { correctId: "A" },
  },
  {
    order: 29,
    type: "MULTI_CHOICE",
    prompt: "Một giai cấp chỉ thực sự thực hiện được quyền thống trị của nó đối với toàn thể xã hội khi nào?",
    instruction: "Sinh viên chọn 2 phương án đúng nhất",
    payload: {
      selectCount: 2,
      options: [
        { id: "A", text: "Nắm được tư liệu sản xuất chủ yếu" },
        { id: "B", text: "Nắm được quyền lực nhà nước" },
        { id: "C", text: "Là giai cấp tiến bộ và có hệ tư tưởng khoa học" },
        { id: "D", text: "Nắm được nguồn lực tài chính trong xã hội" },
      ],
    },
    answer: { correctIds: ["A", "B"] },
  },
  {
    order: 30,
    type: "SINGLE_CHOICE",
    prompt: "Nguyên nhân trực tiếp của sự ra đời giai cấp trong xã hội?",
    payload: {
      options: [
        { id: "A", text: 'Do sự phát triển lực lượng sản xuất làm xuất hiện "của dư" tương đối' },
        { id: "B", text: "Do sự phân hóa giữa giàu và nghèo trong xã hội" },
        { id: "C", text: "Do sự chênh lệch về khả năng giữa các tập đoàn người" },
        { id: "D", text: "Do sự xuất hiện chế độ tư hữu về tư liệu sản xuất" },
      ],
    },
    answer: { correctId: "D" },
  },
];

