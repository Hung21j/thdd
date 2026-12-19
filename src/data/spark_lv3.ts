import { IC3Question } from "./ic3Questions";

// ===================== OT1: LEVEL 3 (CUỘC SỐNG TRỰC TUYẾN & AN TOÀN SỐ) =====================

export const SPARK_LEVEL3: IC3Question[] = [
    // Dữ liệu câu hỏi Spark Level 3 — SPARK_LV3_OT1 (id: "spark-l3-ot1-01" -> "spark-l3-ot1-42", levelId: "spark-level-33", program: "spark", subsetId: "OT1")

  {
    id: "spark-l3-ot1-01",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 1,
    type: "yes_no",
    text: "Em hãy chọn Có nếu là tùy chọn để khắc phục sự cố cơ bản trong công nghệ và chọn Không nếu không phải.",
    statements: [
      { text: "Khởi động lại thiết bị", correct: "True" },
      { text: "Ngắt kết nối nguồn điện khỏi tòa nhà chính", correct: "False" },
      { text: "Làm mới hoặc tải lại (Refresh/Reload) trình duyệt web của em", correct: "True" },
      { text: "Kiểm tra xem tất cả dây cáp đã được kết nối đúng cách chưa", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-02",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 2,
    type: "yes_no",
    text: "Em hãy chọn Có nếu tùy chọn là thành phần của URL và chọn Không nếu không phải.",
    statements: [
      { text: "Giao thức (Protocol)", correct: "True" },
      { text: "Tên miền (Domain Name)", correct: "True" },
      { text: "Chuỗi truy vấn (Query String)", correct: "True" },
      { text: "Neo (Anchor)", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-03",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 3,
    type: "yes_no",
    text: "Em hãy cho biết, những bước nào liên quan đến việc lấy thông tin trực tuyến? Em hãy chọn Có nếu đây là bước bắt buộc và ngược lại chọn Không.",
    statements: [
      { text: "Nhập URL", correct: "True" },
      { text: "Khởi động lại thiết bị", correct: "False" },
      { text: "Thông tin từ máy chủ trả về và hiển thị trên trình duyệt", correct: "True" },
      { text: "URL phân giải thành địa chỉ IP", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-04",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Em hãy cho biết, USB Drive dùng để làm gì?",
    options: [
      { key: "A", text: "Lưu trữ và truyền dữ liệu" },
      { key: "B", text: "Gửi và nhận tin nhắn SMS" },
      { key: "C", text: "Chụp ảnh" },
      { key: "D", text: "Chơi game" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-05",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 5,
    type: "multiple_choice",
    text: "Em hãy hoàn thành phát biểu dưới đây bằng cách chọn câu trả lời đúng: ______________ là một bộ quy tắc được các máy tính sử dụng để giao tiếp nhau.",
    options: [
      { key: "A", text: "Giao thức (Protocol)" },
      { key: "B", text: "Mạng (Network)" },
      { key: "C", text: "Diễn đàn (Forum)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-06",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Em hãy cho biết, giao thức nào đảm bảo kết nối an toàn và được mã hóa giữa trình duyệt web và trang web?",
    options: [
      { key: "A", text: "SMTP" },
      { key: "B", text: "HTTPS" },
      { key: "C", text: "FTP" },
      { key: "D", text: "HTTP" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-07",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Em hãy cho biết, bước khắc phục sự cố cơ bản cần thử trên thiết bị âm thanh không hoạt động là gì?",
    options: [
      { key: "A", text: "Kiểm tra các điều khiển âm lượng" },
      { key: "B", text: "Thay thế thiết bị" },
      { key: "C", text: "Cài đặt một card âm thanh mới" },
      { key: "D", text: "Điều chỉnh độ sáng màn hình" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-08",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào dưới đây Không phải là một phần của URL?",
    options: [
      { key: "A", text: "Tên miền phụ (Subdomain)" },
      { key: "B", text: "Tên miền (Domain Name)" },
      { key: "C", text: "Địa chỉ IP (IP Address)" },
      { key: "D", text: "Giao thức (Protocol)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-09",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của địa chỉ IP là gì?",
    options: [
      { key: "A", text: "Gửi và nhận email" },
      { key: "B", text: "Chơi các tập tin âm nhạc" },
      { key: "C", text: "Xác định vị trí của một trang web" },
      { key: "D", text: "Điều khiển các thiết bị ngoại vi của máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-10",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Em tin tưởng tên miền nào nhất khi tìm kiếm thông tin cập nhật về du lịch nước ngoài?",
    options: [
      { key: "A", text: ".net" },
      { key: "B", text: ".gov" },
      { key: "C", text: ".xyz" },
      { key: "D", text: ".com" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-11",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Em không kết nối được với Internet ở nhà mình, không ai khác trong nhà gặp vấn đề này. Em nên làm gì trước tiên để khắc phục?",
    options: [
      { key: "A", text: "Di chuyển đến gần bộ định tuyến hơn" },
      { key: "B", text: "Thay pin cho thiết bị của em" },
      { key: "C", text: "Tắt hoặc vô hiệu hóa Bluetooth trên thiết bị của em" },
      { key: "D", text: "Khởi động lại (Reset) bộ chuyển đổi không dây (Wireless Adapter) trên thiết bị của em" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-12",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Em hãy cho biết, tuỳ chọn nào là đúng khi nói về khả năng tiếp cận công nghệ?",
    options: [
      { key: "A", text: "Quá trình lưu trữ dữ liệu trên đám mây" },
      { key: "B", text: "Khả năng kết nối với mạng" },
      { key: "C", text: "Sự dễ dàng sử dụng và sẵn có của công nghệ dành cho người khuyết tật" },
      { key: "D", text: "Cách dữ liệu được gửi qua Internet" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-13",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của địa chỉ IP (Internet Protocol) là gì?",
    options: [
      { key: "A", text: "Xác định các thiết bị hỗ trợ Internet trên mạng máy tính" },
      { key: "B", text: "Gửi và nhận email" },
      { key: "C", text: "Xác định vị trí địa chỉ vật lý của trang web" },
      { key: "D", text: "Xác định thông tin cá nhân của người dùng" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-14",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Em hãy cho biết, Internet là gì?",
    options: [
      { key: "A", text: "Một mạng lưới toàn cầu gồm các máy tính và thiết bị được kết nối" },
      { key: "B", text: "Một vị trí vật lý nơi dữ liệu được lưu trữ" },
      { key: "C", text: "Một thiết bị để thực hiện cuộc gọi điện thoại" },
      { key: "D", text: "Một trình duyệt web" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-15",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Em hãy cho biết, lợi ích của việc lưu trữ đám mây là gì?",
    options: [
      { key: "A", text: "Dữ liệu được tự động đồng bộ hóa trên tất cả thiết bị" },
      { key: "B", text: "Thông tin chỉ có thể được truy cập bởi một thiết bị tại một thời điểm" },
      { key: "C", text: "Bản in trên giấy (Physical Copies) của tài liệu được lưu trữ" },
      { key: "D", text: "Bất kì ai cũng có thể truy cập tập tin mà không cần xin phép" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-16",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 16,
    type: "matching",
    text: "Em cần mô tả các bước xảy ra khi dùng trình duyệt web của mình để truy cập www.companypro.net. Hoàn thành các câu dưới đây bằng cách chọn đúng tùy chọn tương ứng.",
    pairs: [
      { left: "Kết nối được thiết lập đến __________", right: "Máy chủ web (Web Server)" },
      { left: "__________ được gửi đến máy tính của người dùng", right: "Trang (Webpage)" },
      { left: "__________ hiển thị trang web", right: "Trình duyệt web (Web Browser)" }
    ]
  },
  {
    id: "spark-l3-ot1-17",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 17,
    type: "yes_no",
    text: "Em hãy chọn Có nếu tính năng của USB và chọn Không nếu không phải.",
    statements: [
      { text: "Có thể mang theo", correct: "True" },
      { text: "Không gian lưu trữ", correct: "True" },
      { text: "Truyền tải tập tin", correct: "True" },
      { text: "Kết nối không dây", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot1-18",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào dưới đây mô tả đúng về USB Drive?",
    options: [
      { key: "A", text: "Một không gian lưu trữ trên một ổ cứng" },
      { key: "B", text: "Một cơ sở dữ liệu lưu trữ các tập tin trực tuyến" },
      { key: "C", text: "Một thiết bị lưu trữ dạng cắm" },
      { key: "D", text: "Một thiết bị nhớ hoạt động trên đám mây" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-19",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 19,
    type: "yes_no",
    text: "Với mỗi phát biểu về công nghệ, em hãy chọn Có nếu phát biểu đó nói về một điều khả thi hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Các công nhân ở một khu mỏ có thể nhận được dữ liệu thời gian thực từ các công nhân ở một khu mỏ khác", correct: "True" },
      { text: "Một y tá làm việc từ xa có thể sử dụng dữ liệu y tế thời gian thực để chẩn đoán các vấn đề cho một bệnh nhân đang ở nhà", correct: "True" },
      { text: "Máy học (Machine Learning) có thể giúp các nhạc sĩ sáng tác thêm nhiều bài hát nổi tiếng", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot1-20",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Em hãy cho biết, thuật ngữ nào chỉ các bit dữ liệu nhỏ được thu thập bởi trang web mà em truy cập?",
    options: [
      { key: "A", text: "Cookies" },
      { key: "B", text: "Bảng tính" },
      { key: "C", text: "Tấn công xâm nhập (Hacking)" },
      { key: "D", text: "Dữ kiện" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-21",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Máy in của em ngừng in, em nên làm gì trước tiên để giải quyết vấn đề này?",
    options: [
      { key: "A", text: "Khởi động lại máy tính" },
      { key: "B", text: "Dọn sạch hàng chờ máy in" },
      { key: "C", text: "Thay đổi trình điều khiển máy in" },
      { key: "D", text: "Kiểm tra dây cáp hoặc kết nối của máy in" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-22",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Máy tính của em bị chậm. Em nên làm gì trước tiên?",
    options: [
      { key: "A", text: "Đóng các ứng dụng hoặc cửa sổ không sử dụng" },
      { key: "B", text: "Rút phích cắm máy tính" },
      { key: "C", text: "Cập nhật hệ điều hành" },
      { key: "D", text: "Nhấp chuột liên tục" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-23",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Em hãy cho biết, URL (Uniform Resource Locator) là gì?",
    options: [
      { key: "A", text: "Nhà phát hành của một trang web" },
      { key: "B", text: "Tên của một trang web" },
      { key: "C", text: "Địa chỉ của một trang web" },
      { key: "D", text: "Tác giả của một trang web" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-24",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Khi tìm một nhà hàng bán thức ăn nhanh trên mạng, hành động nào sẽ có thể giúp ẩn vị trí của em?",
    options: [
      { key: "A", text: "Bật duyệt web ở chế độ riêng tư" },
      { key: "B", text: "Tải phần mềm chặn quảng cáo" },
      { key: "C", text: "Xóa cookies của em" },
      { key: "D", text: "Xóa cache (bộ đệm ẩn) sau khi ngừng duyệt web" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-25",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Orson là tài xế xe buýt của một trường học. Anh ấy đang chở một đoàn học sinh đi thực tế tới một nơi chưa từng đến. Anh ấy có thể sử dụng loại công nghệ nào để giúp mình định hướng được vị trí cần đến?",
    options: [
      { key: "A", text: "Radio" },
      { key: "B", text: "GPS (Global Positioning System)" },
      { key: "C", text: "Máy phát MP3 (MP3 Player)" },
      { key: "D", text: "Quả địa cầu (Globe)" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-26",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Em hãy cho biết, địa chỉ URL nào có định dạng đúng?",
    options: [
      { key: "A", text: "https://.companypro.net/test" },
      { key: "B", text: "https://www.companypro.net/test" },
      { key: "C", text: "http://www.companypro/test" },
      { key: "D", text: "https://www.companypro/net/test" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-27",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 27,
    type: "multiple_choice",
    text: "Em nên nhập www.companypro.net vào vị trí nào trên trình duyệt web để có thể truy cập trực tiếp đến trang web?",
    image: "/images/s-lv3-ot1-27.png",
    options: [
      { key: "A", text: "Vị trí A" },
      { key: "B", text: "Vị trí B" },
      { key: "C", text: "Vị trí C" },
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-28",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Em định quyên góp cho một tổ chức gây quỹ và muốn đảm bảo rằng mình đang ở đúng trang web. Tùy chọn nào sau đây là phần đuôi đúng cho trang web chính thức của một tổ chức phi lợi nhuận?",
    options: [
      { key: "A", text: ".net" },
      { key: "B", text: ".edu" },
      { key: "C", text: ".org" },
      { key: "D", text: ".com" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-29",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 29,
    type: "matching",
    text: "Em hãy di chuyển từng loại lưu trữ dữ liệu từ danh sách ở bên phải sang trường hợp sử dụng phù hợp ở bên trái.",
    pairs: [
      { left: "Ổ cứng (Hard Drive)", right: "Em chỉ muốn lưu trữ dữ liệu trên máy tính xách tay của mình" },
      { left: "Lưu trữ đám mây (Cloud Storage)", right: "Em muốn dữ liệu của mình được sao lưu và lưu trữ một cách an toàn bởi một công ty khác" },
      { left: "USB", right: "Em muốn sao chép hình ảnh giữa hai máy tính mà không cần kết nối mạng" }
    ]
  },
  {
    id: "spark-l3-ot1-30",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Em hãy cho biết, cài đặt thiết bị di động nào cho phép ứng dụng theo dõi vị trí của em?",
    options: [
      { key: "A", text: "Cài đặt Wi-Fi" },
      { key: "B", text: "Cài đặt vị trí" },
      { key: "C", text: "Cài đặt độ sáng màn hình" },
      { key: "D", text: "Cài đặt thông báo" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot1-31",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Em hãy cho biết, Catfishing là gì?",
    options: [
      { key: "A", text: "Một cách an toàn để kết bạn trực tuyến" },
      { key: "B", text: "Một môn thể thao liên quan đến câu cá" },
      { key: "C", text: "Một loại nghiên cứu được thực hiện trực tuyến" },
      { key: "D", text: "Giả vờ là người khác trên mạng để đánh lừa hoặc lừa đảo người khác" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-32",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 32,
    type: "multiple_choice",
    text: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tích cực là gì?",
    options: [
      { key: "A", text: "Sử dụng nền tảng trực tuyến để chia sẻ kiến thức và giúp đỡ người khác" },
      { key: "B", text: "Không báo cáo nội dung không phù hợp được tìm thấy trực tuyến" },
      { key: "C", text: "Tạo tài khoản giả để lừa gạt người khác" },
      { key: "D", text: "Chia sẻ thông tin cá nhân với người lạ trực tuyến" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-33",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Em hãy cho biết, một ví dụ về quyền công dân kỹ thuật số tiêu cực là gì?",
    options: [
      { key: "A", text: "Khen ngợi tác phẩm nghệ thuật của một người bạn trực tuyến" },
      { key: "B", text: "Tham gia vào các dự án hợp tác trực tuyến" },
      { key: "C", text: "Khuyến khích bạn bè tôn trọng và tử tế trên mạng" },
      { key: "D", text: "Tải xuống tài liệu có bản quyền mà không được phép" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-34",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 34,
    type: "matching",
    text: "Em hãy di chuyển mỗi loại tin tặc (Hacker) từ danh sách ở bên phải sang ví dụ tương ứng ở bên trái.",
    pairs: [
      { left: "Tin tặc có đạo đức (Ethical Hacker)", right: "Kiểm tra hệ thống mạng của một công ty để xem có dễ để tìm mật khẩu hay không, rồi cho công ty đó biết cách khắc phục" },
      { left: "Tin tặc kiêm nhà hoạt động (Hacktivist)", right: "Tấn công một công ty để lôi kéo sự chú ý về một vấn đề nào đó, ví dụ như trả lương không công bằng cho nhân viên" },
      { left: "Tin tặc vô đạo đức (Unethical Hacker)", right: "Tấn công một hệ thống mạng để chặn không cho người dùng truy cập các tập tin của họ" }
    ]
  },
  {
    id: "spark-l3-ot1-35",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 35,
    type: "multiple_choice",
    text: "Em hãy cho biết, hacker mũ trắng là gì?",
    options: [
      { key: "A", text: "Ai đó nhắm vào những người xấu trực tuyến" },
      { key: "B", text: "Ai đó đội mũ trắng để che giấu danh tính" },
      { key: "C", text: "Một người sử dụng các kỹ năng và kiến thức máy tính cho mục đích tốt" },
      { key: "D", text: "Người mặc đồ trắng khi sử dụng máy tính" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-36",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 36,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Anonymity (Ẩn danh)", right: "Không xác định được danh tính hoặc che giấu thông tin cá nhân trực tuyến" },
      { left: "Hacker", right: "Người sử dụng các kỹ năng và kiến thức máy tính để thử nghiệm, khám phá và giải quyết các vấn đề về công nghệ" },
      { left: "Piracy (Vi phạm bản quyền)", right: "Sao chép, phân phối hoặc sử dụng nội dung kỹ thuật số mà không có sự cho phép của chủ sở hữu" },
      { left: "Ethical (Đạo đức)", right: "Hành động có trách nhiệm, tôn trọng và hợp pháp khi sử dụng các công cụ kỹ thuật số và trực tuyến" }
    ]
  },
  {
    id: "spark-l3-ot1-37",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Em nên làm gì khi thấy nội dung trực tuyến không phù hợp với lứa tuổi của mình?",
    options: [
      { key: "A", text: "Báo cáo việc này cho người lớn đáng tin cậy hoặc người điều hành trang web" },
      { key: "B", text: "Bỏ qua và tiếp tục duyệt web" },
      { key: "C", text: "Để lại một bình luận rằng nội dung làm em khó chịu" },
      { key: "D", text: "Chia sẻ với bạn bè của em" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-38",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Em có thể bảo vệ quyền riêng tư của mình khi đăng bài trực tuyến bằng cách nào?",
    options: [
      { key: "A", text: "Xóa bài viết của bạn vài ngày một lần để đảm bảo sự riêng tư" },
      { key: "B", text: "Làm cho tất cả các bài viết của bạn có thể xem được công khai" },
      { key: "C", text: "Sử dụng mật khẩu phức tạp cho tài khoản của bạn" },
      { key: "D", text: "Điều chỉnh cài đặt quyền riêng tư để giới hạn người có thể xem bài đăng của bạn" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-39",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Em hãy cho biết, làm cách nào có thể kiểm soát ai có thể xem, thích và nhận xét về bài đăng trực tuyến của em?",
    options: [
      { key: "A", text: "Cập nhật mật khẩu tài khoản của em" },
      { key: "B", text: "Thay đổi cài đặt thông báo" },
      { key: "C", text: "Sửa đổi cài đặt kiểu phông chữ" },
      { key: "D", text: "Điều chỉnh cài đặt quyền riêng tư" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot1-40",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 40,
    type: "multiple_choice",
    text: "Em hãy cho biết, ví dụ về nội dung kỹ thuật số có thể bị giới hạn độ tuổi là gì?",
    options: [
      { key: "A", text: "Nội dung giáo dục được đăng trên trang web của trường" },
      { key: "B", text: "Phim hoạt hình trẻ em" },
      { key: "C", text: "Trò chơi điện tử bạo lực" },
      { key: "D", text: "Công thức nấu ăn và hướng dẫn nấu ăn" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot1-41",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 41,
    type: "multiple_choice",
    text: "Em hãy cho biết, tầm quan trọng của cài đặt quyền riêng tư là gì?",
    options: [
      { key: "A", text: "Để bảo vệ thông tin cá nhân và kiểm soát những người nhìn thấy thông tin đó" },
      { key: "B", text: "Để chia sẻ thông tin cá nhân với công chúng" },
      { key: "C", text: "Để tăng khả năng hiển thị của bài viết hoặc tin nhắn trực tuyến" },
      { key: "D", text: "Để có được người theo dõi hoặc lượt thích" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot1-42",
    levelId: "spark-level-33",
    program: "spark",
    subsetId: "OT1",
    questionNumber: 42,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Black Hat Hacker (Tin tặc mũ đen)", right: "Người sử dụng các kỹ năng hack một cách bất hợp pháp và có mục đích xấu" },
      { left: "Gray Hat Hacker (Tin tặc mũ xám)", right: "Ai đó sử dụng các kỹ năng hack để xác định các lỗ hổng bảo mật mà không có sự cho phép của chủ sở hữu, sau đó chia sẻ những phát hiện của họ - thường phải trả phí" },
      { left: "Hacking", right: "Hành động truy cập trái phép vào thông tin kỹ thuật số" },
      { left: "White Hat Hacker (Tin tặc mũ trắng)", right: "Người sử dụng các kỹ năng hack hợp pháp để xác định các lỗ hổng bảo mật trong công nghệ" }
    ]
  },

  // ===================== OT2 / OT3 / GM1: LEVEL 3 =====================
// Dữ liệu câu hỏi Spark Level 3 — SPARK_LV3_OT2 (id: "spark-l3-ot2-01" -> "spark-l3-ot2-42", levelId: "spark-level-3", program: "spark", subsetId: "OT2")
  {
    id: "spark-l3-ot2-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 1,
    type: "yes_no",
    text: "Em hãy chọn Có nếu câu phát biểu là ví dụ về công dân số mẫu mực hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Sử dụng tên và ngày sinh của một người bạn làm tên hiển thị công khai của mình", correct: "False" },
      { text: "Đưa địa chỉ nhà của bạn cùng lớp cho một người em gặp trên mạng", correct: "False" },
      { text: "Trích dẫn nguồn của bức ảnh mà em dùng cho áp phích kỹ thuật số của mình", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-02",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 2,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ về bảo mật từ danh sách ở bên phải sang mô tả tương ứng ở bên trái.",
    pairs: [
      { left: "Tấn công giả mạo (Phishing)", right: "Trang web hoặc email giả mạo dùng để thu thập thông tin cá nhân" },
      { left: "Cookies", right: "Các tập tin được lưu trên một máy tính từ các trang web để theo dõi dữ liệu" },
      { left: "Virus", right: "Một chương trình được dùng để đánh cắp thông tin hoặc tổn hại đến máy tính" },
      { left: "Tường lửa (Firewall)", right: "Được sử dụng để lọc những dữ liệu vào hoặc ra khỏi một máy tính, nhằm giới hạn việc truy cập trái phép" }
    ]
  },
  {
    id: "spark-l3-ot2-03",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Em hãy chọn hành động đúng để hoàn thành phát biểu: _______________ cho phép em kiểm soát một số thông tin cá nhân trực tuyến của mình.",
    options: [
      { key: "A", text: "Cài đặt Quyền riêng tư (Privacy)" },
      { key: "B", text: "Cài đặt Tùy chọn (Preference)" },
      { key: "C", text: "Cài đặt Trợ năng (Accessibility)" },
      { key: "D", text: "Cài đặt Hình thức (Appearance)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-04",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 4,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về công dân số, em hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Ẩn danh là sử dụng họ và tên thật của em trên Internet", correct: "False" },
      { text: "Tấn công xâm nhập (Hacking) là truy cập trái phép vào một thiết bị", correct: "True" },
      { text: "Lừa đảo công nghệ cao (Catfishing) là giả vờ làm một người khác", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-05",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 5,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu phát biểu đó thể hiện hành động của một công dân kỹ thuật số mẫu mực hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Giả làm một người khác để tăng số lượng người theo dõi trên mạng xã hội", correct: "False" },
      { text: "Đưa ra đánh giá (Review) về một nhà hàng trên trang mạng xã hội", correct: "True" },
      { text: "Tải thông tin điểm thấp của bạn cùng lớp lên trang mạng xã hội của bản thân", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot2-06",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Em hãy cho biết, hai loại tin tặc nào dù không có mục đích xấu, nhưng cũng không được tự ý quyền xâm nhập vào hệ thống? (Chọn 2)",
    options: [
      { key: "A", text: "Tin tặc kiêm nhà hoạt động (Hacktivist)" },
      { key: "B", text: "Tin tặc mũ trắng" },
      { key: "C", text: "Tin tặc mũ đen" },
      { key: "D", text: "Tin tặc mũ xám" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "spark-l3-ot2-07",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 7,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Tấn công xâm nhập (Hacking)", right: "Truy cập trái phép vào một tài nguyên với ý định gây hại" },
      { left: "Lừa đảo công nghệ cao (Catfishing)", right: "Mạo danh là một người khác với ý định lừa đảo" },
      { left: "Vi phạm Bản quyền (Piracy)", right: "Đánh cắp ứng dụng thương mại và cung cấp cho người khác" }
    ]
  },
  {
    id: "spark-l3-ot2-08",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào sau đây giải thích cho tầm quan trọng của cài đặt quyền riêng tư? (Chọn 2)",
    options: [
      { key: "A", text: "Có thể giúp bảo vệ em khỏi những kẻ săn trẻ em trực tuyến" },
      { key: "B", text: "Giúp em kiểm soát ai có thể xem bài đăng của mình" },
      { key: "C", text: "Giúp em có được nhiều người theo dõi hơn trên mạng xã hội" },
      { key: "D", text: "Có thể cho em sự riêng tư tuyệt đối" },
      { key: "E", text: "Có thể giúp bảo vệ em khỏi những bình luận tiêu cực trên mạng từ bạn bè" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "spark-l3-ot2-09",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Em hãy hoàn thành câu dưới đây: _____________ hoạt động để xác định lỗ hổng bảo mật và đưa ra đề xuất để cải thiện.",
    options: [
      { key: "A", text: "Tin tặc có đạo đức" },
      { key: "B", text: "Tin tặc vô đạo đức" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-10",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 10,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về quyền riêng tư, em hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Xác thực đa yếu tố có thể giúp bảo vệ tài khoản trực tuyến của em", correct: "True" },
      { text: "Không thể sử dụng cài đặt quyền riêng tư để giới hạn người có thể xem dữ liệu của em", correct: "False" },
      { text: "Sử dụng cài đặt bảo mật hạn chế để chặn người lạ thấy bài đăng của em", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-11",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 11,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu là hành động của một công dân kỹ thuật số mẫu mực hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Em sao chép một trò chơi điện tử đã mua và đưa cho bạn của mình", correct: "False" },
      { text: "Em tải ảnh chụp bảng điểm của bạn cùng lớp lên mạng", correct: "False" },
      { text: "Em chia sẻ bài đăng về một bài báo liên quan đến thời tiết", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-12",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Khi muốn tìm ra nhiều trang web viết về chủ đề khủng long, em nên sử dụng trang web nào để thực hiện một lệnh tìm kiếm?",
    options: [
      { key: "A", text: "google.com" },
      { key: "B", text: "encyclopedia.com" },
      { key: "C", text: "dinosaurs.com" },
      { key: "D", text: "wikipedia.com" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-13",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Bạn Orson muốn dùng mạng xã hội nhưng nền tảng này có giới hạn độ tuổi. Những người 12 tuổi trở xuống chưa được phép sử dụng mạng xã hội. Bạn Orson sau 2 tháng nữa mới đủ 13 tuổi. Bạn ấy nên làm gì?",
    options: [
      { key: "A", text: "Đợi đến lúc đủ 13 tuổi rồi tạo tài khoản" },
      { key: "B", text: "Đăng nhập và dùng tài khoản của bố hoặc mẹ của bạn ấy" },
      { key: "C", text: "Tạo hồ sơ giả làm một người 25 tuổi" },
      { key: "D", text: "Thay đổi ngày sinh trên hệ thống đăng ký để đủ 13 tuổi" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-14",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 14,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu nguồn đó đáng tin cậy hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Tác giả sử dụng trang web của National Geographic về cá voi xanh", correct: "True" },
      { text: "Không có thông tin trích dẫn nào trong bài viết về cá voi xanh", correct: "False" },
      { text: "Tác giả nghiên cứu nhiều nguồn để đánh giá nơi cá voi xanh di cư đến", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-15",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Em hãy cho biết, làm thế nào có thể xác định thông tin trên một trang web có chính xác và đáng tin cậy hay không?",
    options: [
      { key: "A", text: "Chia sẻ thông tin với bạn bè và xem họ nghĩ gì" },
      { key: "B", text: "Tìm kiếm các trích dẫn hoặc tài liệu tham khảo đến các nguồn đáng tin cậy khác" },
      { key: "C", text: "Kiểm tra xem trang web có tên hấp dẫn và thiết kế đầy màu sắc hay không" },
      { key: "D", text: "Mọi thứ trên Internet đều là sự thật và có thể tin được" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot2-16",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 16,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Information Management (Quản lý thông tin)", right: "Việc thu thập, quản lý và phân phối thông tin từ một hoặc nhiều nguồn" },
      { left: "Knowledge (Kiến thức)", right: "Sự hiểu biết và hiểu biết sâu sắc thu thập được từ việc áp dụng ý nghĩa vào thông tin" },
      { left: "Information (Thông tin)", right: "Kết quả của việc xử lý và tổ chức dữ liệu để làm cho dữ liệu có ý nghĩa và hữu ích" },
      { left: "Data (Dữ liệu)", right: "Các sự kiện và số liệu thô được thu thập hoặc ghi nhận lại" }
    ]
  },
  {
    id: "spark-l3-ot2-17",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 17,
    type: "yes_no",
    text: "Với mỗi phát biểu về việc xác định một nguồn thông tin đáng tin cậy, hãy chọn Có nếu đó là việc làm phù hợp và chọn Không nếu không phải.",
    statements: [
      { text: "Đọc bình luận từ mạng xã hội", correct: "False" },
      { text: "Thực hiện một khảo sát với những người bạn thân", correct: "False" },
      { text: "Sử dụng một bách khoa toàn thư trực tuyến mà trường của em giới thiệu", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-18",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 18,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Intellectual Property (Sở hữu trí tuệ)", right: "Những sáng tạo của trí tuệ được pháp luật bảo vệ để trao cho người sáng tạo hoặc chủ sở hữu các quyền độc quyền để kiểm soát và hưởng lợi từ những sáng tạo của họ" },
      { left: "Proprietary (Độc quyền)", right: "Công nghệ thuộc sở hữu của một công ty hoặc cá nhân cụ thể" },
      { left: "Cookies", right: "Những mẩu dữ liệu nhỏ mà các trang web lưu trữ trên máy tính hoặc thiết bị của em" },
      { left: "Open Source (Nguồn mở)", right: "Phần mềm hoặc công nghệ được cung cấp miễn phí cho mọi người sử dụng, sửa đổi và phân phối" }
    ]
  },
  {
    id: "spark-l3-ot2-19",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Em hãy cho biết, phương tiện nào được sử dụng để bảo vệ sách, phim, trò chơi điện tử và hình ảnh?",
    options: [
      { key: "A", text: "Nhãn hiệu (Trademark)" },
      { key: "B", text: "Bằng sáng chế (Patent)" },
      { key: "C", text: "Bản quyền (Copyright)" },
      { key: "D", text: "Mã nguồn mở (Open Source)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot2-20",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 20,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Thông tin", right: "Dữ liệu được chuẩn bị, đã được xử lý, phân tích và lập cấu trúc" },
      { left: "Dữ liệu", right: "Dữ liệu thô, chưa được phân tích và sắp xếp" },
      { left: "Kiến thức", right: "Dữ liệu được thu thập về dữ kiện hoặc một người để giúp đưa ra các quyết định đủ thông tin" }
    ]
  },
  {
    id: "spark-l3-ot2-21",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào trả lời cho các câu hỏi vì sao và như thế nào?",
    options: [
      { key: "A", text: "Thông tin" },
      { key: "B", text: "Kiến thức" },
      { key: "C", text: "Cộng tác" },
      { key: "D", text: "Dữ liệu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot2-22",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào là mục tiêu chính của Creative Commons?",
    options: [
      { key: "A", text: "Để phân phối thông tin một cách tự do" },
      { key: "B", text: "Để áp dụng luật bản quyền đến mức độ cao nhất" },
      { key: "C", text: "Để giới hạn việc sáng tác nghệ thuật" },
      { key: "D", text: "Để đảm bảo mọi phần mềm đều được sở hữu độc quyền" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-23",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 23,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Kiến thức", right: "Có nhiều xe màu đỏ đang đậu trong bãi xe" },
      { left: "Thông tin", right: "Xe màu đỏ" },
      { left: "Dữ liệu", right: "Màu đỏ" }
    ]
  },
  {
    id: "spark-l3-ot2-24",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 24,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu là nguồn thông tin đáng tin cậy hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Tác giả sử dụng trang web của National Geographic về cá voi xanh", correct: "True" },
      { text: "Không có thông tin trích dẫn nào trong bài viết về cá voi xanh", correct: "False" },
      { text: "Sử dụng một bách khoa toàn thư trực tuyến mà trường của em giới thiệu", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-25",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 25,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào sau đây sẽ cho em biết tác giả của một trang web?",
    options: [
      { key: "A", text: "Trang hỗ trợ khách hàng" },
      { key: "B", text: "URL" },
      { key: "C", text: "Trang giới thiệu" },
      { key: "D", text: "Số điện thoại ở mục liên hệ với chúng tôi" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot2-26",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Mục đích của Creative Commons là gì?",
    options: [
      { key: "A", text: "Cho phép mọi người tự do sao chép mọi sản phẩm mà không cần ghi công người sáng tạo" },
      { key: "B", text: "Cho phép nhà sáng tạo trao quyền sử dụng sản phẩm của họ cho người khác" },
      { key: "C", text: "Cho phép mọi người chỉnh sửa và bán sản phẩm của người khác" },
      { key: "D", text: "Cho phép nhà sáng tạo từ bỏ mọi quyền đối với sản phẩm của họ" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot2-27",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 27,
    type: "yes_no",
    text: "Bạn cần tìm các nguồn thông tin đáng tin cậy và hợp lệ cho một bài viết của mình về tình hình sử dụng công nghệ hiện nay ở trường học. Với mỗi phát biểu về các nguồn thông tin, em hãy chọn Có nếu là nguồn đáng tin cậy, chọn Không nếu không phải.",
    statements: [
      { text: "Một bài viết được đăng bởi một trường đại học với URL có đuôi là .com", correct: "False" },
      { text: "Trang web được phát hành vào tháng 01 năm 1989", correct: "False" },
      { text: "Có hai nguồn tài nguyên khác đồng ý với trang web này", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-28",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 28,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Kiến thức", right: "Áo khoác màu trắng thường không hấp thụ nhiệt nhiều như các màu sậm hơn" },
      { left: "Dữ liệu", right: "Màu trắng" },
      { left: "Thông tin", right: "Áo khoác có màu trắng" }
    ]
  },
  {
    id: "spark-l3-ot2-29",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của việc đưa các trích dẫn vào một bài nghiên cứu ở trường là gì?",
    options: [
      { key: "A", text: "Để thêm trang vào bài tập" },
      { key: "B", text: "Để ghi công cho các tác giả ban đầu và tránh đạo văn" },
      { key: "C", text: "Để thể hiện kiến thức của em về nhiều nguồn" },
      { key: "D", text: "Để làm cho nhiệm vụ của em trông đẹp hơn" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot2-30",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Em có các trích dẫn sau: Orson, D: 2010. Sách mẫu. (Tái bản lần thứ 2). Companypro. Em hãy cho biết, thông tin nào có trong trích dẫn? (Chọn 3)",
    options: [
      { key: "A", text: "Số trang (Number of Pages)" },
      { key: "B", text: "Tập tin (File)" },
      { key: "C", text: "URL (Uniform Resource Locator)" },
      { key: "D", text: "Nhà xuất bản (Publisher)" },
      { key: "E", text: "Tiêu đề (Title)" },
      { key: "F", text: "Tác giả (Author)" }
    ],
    correctKeys: ["D", "E", "F"]
  },
  {
    id: "spark-l3-ot2-31",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Em hãy cho biết, tổ chức nào cung cấp phương thức để người sáng tạo có thể cấp quyền sử dụng miễn phí sản phẩm sáng tạo của họ theo luật bản quyền?",
    options: [
      { key: "A", text: "Wix" },
      { key: "B", text: "Shutterstock" },
      { key: "C", text: "Creative Commons" },
      { key: "D", text: "Canva" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot2-32",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 32,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Copyright (Bản quyền)", right: "Một hình thức bảo vệ pháp lý mang lại cho người sáng tạo tác phẩm gốc quyền độc quyền kiểm soát cách tác phẩm của họ được sử dụng và phân phối" },
      { left: "Perspective (Quan điểm)", right: "Cách ai đó nhìn hoặc hiểu điều gì đó dựa trên kinh nghiệm, kiến thức và niềm tin của chính họ" },
      { left: "Relevance (Mức độ liên quan)", right: "Mức độ áp dụng hoặc hữu ích của thông tin, kết quả tìm kiếm hoặc nội dung" },
      { left: "Credibility (Sự uy tín)", right: "Thông tin có thể tin được hay đáng tin cậy như thế nào" }
    ]
  },
  {
    id: "spark-l3-ot2-33",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 33,
    type: "yes_no",
    text: "Em nhận được tin nhắn sau: “Áo khoác đang được giảm giá 40%. Đặt hàng ngay hôm nay để được giao hàng miễn phí. Chúng tôi có đủ mọi kích cỡ.” Với mỗi câu phát biểu trong tin nhắn này, em hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Áo khoác đang được giảm giá 40%", correct: "False" },
      { text: "Đặt hàng ngay hôm nay để được giao hàng miễn phí", correct: "False" },
      { text: "Chúng tôi có đủ mọi kích cỡ", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot2-34",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 34,
    type: "yes_no",
    text: "Em đọc được bài đăng sau trên mạng xã hội: “Biến đổi khí hậu chắc chắn là không có thật vì Orson bỏ phiếu chống lại chuyện đó. Mùa hè năm nay mát hơn mùa hè năm ngoái. Hầu hết những người tin vào biến đổi khí hậu là những người đưa ra thuyết âm mưu.” Với mỗi câu phát biểu trong bài đăng trên mạng xã hội này, hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc Không nếu không phải.",
    statements: [
      { text: "Biến đổi khí hậu chắc chắn là không có thật vì Orson bỏ phiếu chống lại chuyện đó", correct: "True" },
      { text: "Mùa hè năm nay mát hơn mùa hè năm ngoái", correct: "False" },
      { text: "Hầu hết những người tin vào biến đổi khí hậu là những người đưa ra thuyết âm mưu", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-35",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 35,
    type: "yes_no",
    text: "Em nhận được email sau: “Orson D đang tranh cử cho chức chủ tịch của câu lạc bộ khoa học. Tớ biết bạn ấy ghét khoa học vì bạn ấy chẳng bao giờ tham gia hội chợ khoa học nào cả. Bạn ấy nhận được một điểm B ở bài kiểm tra tuần trước.” Với mỗi câu phát biểu trích từ email này, em hãy chọn Có nếu phát biểu đó có bao gồm thiên kiến hoặc Không nếu không phải.",
    statements: [
      { text: "Orson D đang tranh cử cho chức chủ tịch của câu lạc bộ khoa học", correct: "False" },
      { text: "Tớ biết bạn ấy ghét khoa học vì bạn ấy chẳng bao giờ tham gia hội chợ khoa học nào cả", correct: "True" },
      { text: "Bạn ấy nhận được một điểm B ở bài kiểm tra tuần trước", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot2-36",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 36,
    type: "multiple_choice",
    text: "Ứng dụng nào cho phép hiển thị dữ liệu theo hàng, cột và tạo biểu đồ từ các giá trị?",
    options: [
      { key: "A", text: "Google Sheets" },
      { key: "B", text: "Adobe Photoshop" },
      { key: "C", text: "Microsoft Teams" },
      { key: "D", text: "Apple TextEdit" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-37",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 37,
    type: "multiple_choice",
    text: "Em hãy cho biết, tình huống mà em nên dùng trích dẫn?",
    options: [
      { key: "A", text: "Khi em đăng nội dung gốc của người khác trên mạng xã hội" },
      { key: "B", text: "Khi em được phỏng vấn cho một bài báo" },
      { key: "C", text: "Khi em tạo ra bản thiết kế trang phục mới cho trường học" },
      { key: "D", text: "Khi em tạo ra một tác phẩm hội họa mới trên lớp" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-38",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Em đang tạo một biểu đồ thể hiện tỷ lệ phần trăm số điểm mỗi người chơi ghi được so với tổng số điểm đã ghi được trong mùa. Em nên sử dụng loại biểu đồ nào cho dạng so sánh này?",
    options: [
      { key: "A", text: "Biểu đồ tròn (Pie Chart)" },
      { key: "B", text: "Biểu đồ cột (Column Chart)" },
      { key: "C", text: "Biểu đồ thanh (Bar Chart)" },
      { key: "D", text: "Biểu đồ đường (Line Chart)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-39",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Em hãy cho biết, ai có quyền sở hữu đối với hình ảnh mà em tìm thấy trên Internet?",
    options: [
      { key: "A", text: "Trang web nơi hình ảnh được hiển thị" },
      { key: "B", text: "Công cụ tìm kiếm em đã sử dụng để tìm hình ảnh" },
      { key: "C", text: "Người đã tạo và tải lên hình ảnh" },
      { key: "D", text: "Người viết chú thích cho hình ảnh trực tuyến" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot2-40",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 40,
    type: "yes_no",
    text: "Em đang chuẩn bị một bài trình chiếu để trình bày trước lớp. Với mỗi phát biểu, em hãy chọn Có nếu cần trích dẫn nguồn hoặc Không nếu không cần.",
    statements: [
      { text: "Em dùng chữ Chúc mừng sinh nhật trong bài trình chiếu của mình", correct: "False" },
      { text: "Em dùng hình ảnh về một siêu anh hùng do một tác giả nổi tiếng tạo ra", correct: "True" },
      { text: "Em trích dẫn một đoạn về số lượng cá voi từ một bài nghiên cứu do National Geographic xuất bản", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot2-41",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 41,
    type: "multiple_choice",
    text: "Em hãy cho biết, thông tin nào nên được đưa vào trích dẫn cho một cuốn sách?",
    options: [
      { key: "A", text: "Tên sách và tên tác giả" },
      { key: "B", text: "Tên của thư viện và ngày em đọc sách" },
      { key: "C", text: "Bìa sách trông như thế nào và có bao nhiêu trang" },
      { key: "D", text: "Tên của người đã giới thiệu cuốn sách cho em" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot2-42",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT2",
    questionNumber: 42,
    type: "multiple_choice",
    text: "Em sẽ sử dụng ứng dụng nào để tạo và quản lý bảng tính (Spreadsheet)?",
    options: [
      { key: "A", text: "Microsoft PowerPoint" },
      { key: "B", text: "Google Sheets" },
      { key: "C", text: "Adobe Illustrator" },
      { key: "D", text: "Apple Pages" }
    ],
    correctKeys: ["B"]
  },
  // Dữ liệu câu hỏi Spark Level 3 — SPARK_LV3_OT3 (id: "spark-l3-ot3-01" -> "spark-l3-ot3-42", levelId: "spark-level-3", program: "spark", subsetId: "OT3")

  {
    id: "spark-l3-ot3-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 1,
    type: "matching",
    text: "Em đang cố xác định người tạo sản phẩm gốc của một số loại nội dung đa phương tiện trực tuyến khác nhau. Em hãy di chuyển chủ sở hữu từ danh sách ở bên phải sang loại đa phương tiện tương ứng ở bên trái.",
    pairs: [
      { left: "Người gửi", right: "Email" },
      { left: "Họa sĩ minh họa", right: "Tác phẩm nghệ thuật số gốc" },
      { left: "Tác giả", right: "Bài đăng trên blog" }
    ]
  },
  {
    id: "spark-l3-ot3-02",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 2,
    type: "matching",
    text: "Em hãy di chuyển từng phím tắt từ danh sách ở bên phải sang trường hợp sử dụng tương ứng ở bên trái.",
    pairs: [
      { left: "Ctrl + C hoặc CMD + C", right: "Sao chép văn bản hoặc tập tin" },
      { left: "Ctrl + V hoặc CMD + V", right: "Dán văn bản hoặc tập tin" },
      { left: "Alt + Tab hoặc CMD + Tab", right: "Chuyển lần lượt sang các ứng dụng đang mở khác" }
    ]
  },
  {
    id: "spark-l3-ot3-03",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 3,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang mô tả tương ứng ở bên trái.",
    pairs: [
      { left: "Tự động hoàn tất (AutoComplete)", right: "Khi tìm kiếm trên Internet, công cụ tìm kiếm đề xuất chó so với mèo khi bạn gõ đến đoạn chó so vớ" },
      { left: "Trích dẫn (Citation)", right: "Cung cấp thông tin về hình ảnh em lấy từ Internet và dùng trong bài tập của mình" },
      { left: "Tự sửa (AutoCorrect)", right: "Khi em soạn một tin nhắn để gửi cho giáo viên của mình, máy tính sửa àv thành và" },
      { left: "Đạo văn (Plagiarism)", right: "Sử dụng tác phẩm của người khác như là của mình" }
    ]
  },
  {
    id: "spark-l3-ot3-04",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Em hãy cho biết, loại trực quan hóa dữ liệu nào là tốt nhất để so sánh các danh mục hoặc nhóm dữ liệu khác nhau?",
    options: [
      { key: "A", text: "Biểu đồ phân tán (Scatter Plot)" },
      { key: "B", text: "Bảng (Table)" },
      { key: "C", text: "Biểu đồ đường (Line Graphs)" },
      { key: "D", text: "Biểu đồ Histogram" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot3-05",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 5,
    type: "matching",
    text: "Em hãy di chuyển từng hành động từ danh sách ở bên phải sang phím tắt tương ứng ở bên trái.",
    pairs: [
      { left: "Sao chép (Copy)", right: "Ctrl + C" },
      { left: "Lưu (Save)", right: "Ctrl + S" },
      { left: "Cắt (Cut)", right: "Ctrl + X" },
      { left: "Dán (Paste)", right: "Ctrl + V" },
      { left: "Hoàn tác (Undo)", right: "Ctrl + Z" }
    ]
  },
  {
    id: "spark-l3-ot3-06",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Em hãy cho biết, tính năng tự động sửa lỗi chính tả khi gõ là gì?",
    options: [
      { key: "A", text: "Tự động sửa (Autocorrect)" },
      { key: "B", text: "Tự động hoàn thành (Autocomplete)" },
      { key: "C", text: "Chú thích cuối trang (Footnote)" },
      { key: "D", text: "Dữ liệu (Data)" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot3-07",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 7,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Đúng nếu định nghĩa đó là chính xác hoặc chọn Sai nếu không phải.",
    statements: [
      { text: "Đạo văn (Plagiarism) là sao chép tác phẩm của người khác và giả vờ như đó là của em", correct: "True" },
      { text: "Tự động hoàn thành (AutoComplete) là khi máy tính tự động gợi ý từ ngữ trong khi em gõ", correct: "True" },
      { text: "Tự sửa (AutoCorrect) là khi máy tính tự động sửa đáp án của những bài toán cho em", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot3-08",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 8,
    type: "matching",
    text: "Em hãy di chuyển mỗi loại dữ liệu từ danh sách ở bên phải sang mô tả tương ứng ở bên trái.",
    pairs: [
      { left: "Bảng tính (Spreadsheet)", right: "Một chương trình máy tính được dùng để thu thập dữ liệu" },
      { left: "Biểu đồ (Chart)", right: "Một dạng dữ liệu bao gồm đường, thanh, và biểu tượng để chia sẻ thông tin một cách trực quan" },
      { left: "Bảng (Table)", right: "Một dạng dữ liệu bao gồm các hàng và cột theo thứ tự nhất định" }
    ]
  },
  {
    id: "spark-l3-ot3-09",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 9,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang mô tả tương ứng ở bên trái.",
    pairs: [
      { left: "Đồ thị (Graph)", right: "Một sơ đồ thể hiện các dữ liệu dạng số một cách có tổ chức" },
      { left: "Đạo văn (Plagiarism)", right: "Sử dụng một nguồn và không chia sẻ nguồn này đến từ đâu" },
      { left: "Trích dẫn (Citation)", right: "Nêu rõ nguồn lấy thông tin" },
      { left: "Bảng (Table)", right: "Thông tin được sắp xếp và trình bày theo hàng và cột" }
    ]
  },
  {
    id: "spark-l3-ot3-10",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 10,
    type: "multiple_choice",
    text: "Em có thể sử dụng phím tắt nào để dán thông tin sau khi sao chép hoặc cắt?",
    options: [
      { key: "A", text: "Ctrl + C" },
      { key: "B", text: "Ctrl + Z" },
      { key: "C", text: "Ctrl + V" },
      { key: "D", text: "Ctrl + X" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-11",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 11,
    type: "multiple_choice",
    text: "Em có thể sử dụng phím tắt nào để hoàn tác nội dung cuối cùng em đã nhập trong tài liệu?",
    options: [
      { key: "A", text: "Ctrl + Z" },
      { key: "B", text: "Ctrl + C" },
      { key: "C", text: "Ctrl + X" },
      { key: "D", text: "Ctrl + V" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot3-12",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Em hãy cho biết, phát biểu nào sau đây thể hiện sự thiên kiến?",
    options: [
      { key: "A", text: "Học lập trình máy tính có thể giúp phát triển kỹ năng tư duy phản biện" },
      { key: "B", text: "Ăn rau giúp bạn duy trì lối sống lành mạnh" },
      { key: "C", text: "Sử dụng điện thoại thông minh là cần thiết để mọi người duy trì kết nối" },
      { key: "D", text: "Tôi thích chơi trò chơi điện tử vì chúng rất thú vị" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-13",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 13,
    type: "multiple_choice",
    text: "Em sẽ sử dụng hội nghị truyền hình như thế nào để cộng tác kỹ thuật số trong một dự án nhóm?",
    options: [
      { key: "A", text: "Để thảo luận về nghiên cứu của mỗi thành viên đã thu thập" },
      { key: "B", text: "Để gửi các tập tin lớn cho các thành viên trong nhóm" },
      { key: "C", text: "Để theo dõi bất kỳ liên kết hoặc trang web hữu ích nào" },
      { key: "D", text: "Để bỏ phiếu ẩn danh về một chủ đề dự án" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot3-14",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 14,
    type: "multiple_choice",
    text: "Em hãy cho biết, mục đích của việc đưa chủ đề vào email là gì?",
    options: [
      { key: "A", text: "Để tóm tắt chủ đề email" },
      { key: "B", text: "Để viết lời chào" },
      { key: "C", text: "Để bao gồm một nhận xét kết thúc" },
      { key: "D", text: "Để chỉ ra chủ đề và mục đích chính của nội dung email" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot3-15",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 15,
    type: "multiple_choice",
    text: "Em hãy cho biết, biểu tượng cảm xúc (Emoji) phù hợp với loại giao tiếp kỹ thuật số nào?",
    options: [
      { key: "A", text: "Nhắn tin trong ứng dụng cho giáo viên của bạn về bài tập" },
      { key: "B", text: "Tin nhắn văn bản với một người bạn" },
      { key: "C", text: "Email cho các nhà tuyển dụng tiềm năng" },
      { key: "D", text: "Tài liệu nghiên cứu" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot3-16",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 16,
    type: "matching",
    text: "Với mỗi ví dụ về giao tiếp, em hãy chọn nền tảng giao tiếp kỹ thuật số thích hợp.",
    pairs: [
      { left: "Hội thảo video", right: "Họp nhóm trực tuyến với các bạn cùng lớp để cùng thực hiện một bài tập nhóm và để mỗi người đều có thể thấy được phần làm của người khác" },
      { left: "Email", right: "Em cần gửi cho giáo viên một danh sách các câu hỏi lưu trong tập tin tài liệu Word" },
      { left: "Tin nhắn trực tiếp", right: "Em có một câu hỏi ngắn cho bạn của mình và muốn được trả lời ngay" }
    ]
  },
  {
    id: "spark-l3-ot3-17",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 17,
    type: "matching",
    text: "Em hãy di chuyển danh sách công nghệ ở bên phải với cách sử dụng phù hợp ở bên trái tương ứng.",
    pairs: [
      { left: "Calendars & Scheduling Software (Phần mềm Quản lý lịch)", right: "Người dùng có thể luôn tổ chức và quản lý công việc giữa nhiều người" },
      { left: "Video Conferencing (Hội nghị truyền hình)", right: "Mọi người có thể cộng tác và chia sẻ thông tin theo thời gian thực, bất kể vị trí địa lý" },
      { left: "Email", right: "Nhân viên có thể gửi và nhận thông tin liên lạc mọi lúc, mọi nơi" },
      { left: "Cloud Storage (Lưu trữ đám mây)", right: "Các tập tin có thể được truy cập từ bất cứ nơi nào có kết nối Internet" }
    ]
  },
  {
    id: "spark-l3-ot3-18",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Em hãy cho biết, thuật ngữ Thiên kiến (Bias) có nghĩa là gì trong truyền thông kỹ thuật số?",
    options: [
      { key: "A", text: "Xu hướng ủng hộ một bên hoặc có một quan điểm cụ thể" },
      { key: "B", text: "Một tính năng cho phép em thay đổi cài đặt phông chữ" },
      { key: "C", text: "Một cách để bày tỏ ý kiến trên trực tuyến của em, đặc biệt là phương tiện truyền thông xã hội" },
      { key: "D", text: "Là loại trò chơi trực tuyến được chơi với ít nhất 3 người" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot3-19",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Em đang trong một cuộc gọi video, em nên làm gì khi cần rời khỏi máy tính một thời gian ngắn?",
    options: [
      { key: "A", text: "Mang theo máy tính bên mình" },
      { key: "B", text: "Ngắt lời người nói để cho họ biết em cần nghỉ ngơi" },
      { key: "C", text: "Che máy tính bằng một chiếc khăn" },
      { key: "D", text: "Tắt camera và micro trên thiết bị của em" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot3-20",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Em hãy cho biết, ví dụ về giao tiếp bằng lời nói phù hợp trong cuộc gọi điện video là gì?",
    options: [
      { key: "A", text: "Dùng tay che Micro khi em đang nói" },
      { key: "B", text: "Nói rõ ràng trong khi nhìn vào máy ảnh và Micro của em" },
      { key: "C", text: "Tắt máy ảnh và giữ im lặng trong suốt thời gian đó" },
      { key: "D", text: "Ngắt lời và nói chuyện với mọi người" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot3-21",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 21,
    type: "multiple_choice",
    text: "Em hãy cho biết, định nghĩa của giao tiếp kỹ thuật số giữa các cá nhân là gì?",
    options: [
      { key: "A", text: "Cách các máy tính nói chuyện với nhau" },
      { key: "B", text: "Xem video trực tuyến" },
      { key: "C", text: "Nói chuyện với trợ lý ảo hoặc Robot" },
      { key: "D", text: "Sử dụng các thiết bị kỹ thuật số để trò chuyện với bạn bè và gia đình" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot3-22",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 22,
    type: "multiple_choice",
    text: "Em được giáo viên giảng bài qua ứng dụng video phát trực tiếp. Ứng dụng cho phép em gửi tin nhắn, bật Camera và Micro. Trong buổi học, có những thời điểm em cần thông báo một cách phù hợp cho giáo viên rằng em đang chăm chú lắng nghe và hiểu bài. Em nên làm gì?",
    options: [
      { key: "A", text: "Bật Camera lên và nói thành tiếng “Hay lắm”" },
      { key: "B", text: "Bật Micro lên và vỗ tay" },
      { key: "C", text: "Gửi Emoji ra hiệu đồng ý trong phần trò chuyện" },
      { key: "D", text: "Giữ im lặng trong suốt bài trình bày" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-23",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 23,
    type: "multiple_choice",
    text: "Em sẽ tìm tên và thông tin liên hệ của ai đó ở đâu trong email?",
    options: [
      { key: "A", text: "Nội dung (Body)" },
      { key: "B", text: "Địa chỉ (Address)" },
      { key: "C", text: "Chữ ký (Signature)" },
      { key: "D", text: "Chủ đề (Subject)" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-24",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 24,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào dưới đây là ví dụ về giao tiếp không đồng bộ (Asynchronous Communication)?",
    options: [
      { key: "A", text: "Nói chuyện điện thoại với ai đó ở múi giờ khác" },
      { key: "B", text: "Chủ trì cuộc họp video cho một nhóm người" },
      { key: "C", text: "Gửi và nhận tin nhắn văn bản" },
      { key: "D", text: "Có một cuộc trò chuyện trực tiếp" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-25",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 25,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là một ví dụ về giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Một bình luận trên mạng xã hội trả lời câu hỏi từ một người bạn", correct: "True" },
      { text: "Một cuộc gọi điện thoại cho gia sư của em để nhờ trợ giúp về một bài tập", correct: "True" },
      { text: "Một cuộc trò chuyện video giữa em và bạn cùng lớp", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot3-26",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 26,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Một email em gửi cho giáo viên để đặt câu hỏi về bài tập được giao", correct: "True" },
      { text: "Một hội thảo video giữa các thành viên trong nhóm của em với một nhóm ở trường học khác", correct: "True" },
      { text: "Một tin nhắn văn bản giữa em và bạn cùng lớp", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot3-27",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 27,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về cộng tác kỹ thuật số, hãy chọn Mục đích học tập hoặc Mục đích giải trí để xác định trường hợp sử dụng đúng.",
    statements: [
      { text: "Thêm Emoji mặt cười vào tin nhắn của em", correct: "Giải trí" },
      { text: "Tham gia hội thảo video với giáo viên và các bạn cùng lớp", correct: "Học tập" },
      { text: "Chia sẻ video hài hước cho bạn cùng lớp về một con gấu đang nằm trên băng", correct: "Giải trí" }
    ],
    columnLabels: ["Giải trí", "Học tập"]
  },
  {
    id: "spark-l3-ot3-28",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 28,
    type: "matching",
    text: "Em viết email cho một công ty để yêu cầu họ giúp đỡ về dự án ở trường. Đây là dạng email có văn phong chuyên nghiệp. Em hãy chọn các tùy chọn đúng trong hộp thoại cho email này.",
    pairs: [
      { left: "Tới (To): _____________", right: "thebeautysalonnet@gmail.com" },
      { left: "Chủ đề (Subject): _____________", right: "Cần hỗ trợ dự án của trường" },
      { right: "Companypro.net@gmail.com"},
      { right: "@wintersportsc" },
      { right: "myhealthyeats.com" },
      { right: "Hãy giúp ngay" },
      { right: "@companynetpro.com" }
    ]
  },
  {
    id: "spark-l3-ot3-29",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Em nên gửi Emoji nào vào phần trò chuyện để thể hiện với diễn giả rằng bạn đồng ý với điều họ nói?",
    options: [
      { key: "A", text: "Mặt cười khóc" },
      { key: "B", text: "Mặt giận dữ" },
      { key: "C", text: "Chắp tay" },
      { key: "D", text: "Ra hiệu đồng ý" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot3-30",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 30,
    type: "multiple_choice",
    text: "Em nên tìm thông tin người soạn email ở vị trí nào?",
    options: [
      { key: "A", text: "Cc" },
      { key: "B", text: "From" },
      { key: "C", text: "Bcc" },
      { key: "D", text: "To" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot3-31",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Em đang dự một hội thảo video trực tiếp. Hội thảo cho phép em gửi tin nhắn, bật camera và nói chuyện qua micro. Em không đồng ý với một ý kiến mà diễn giả đang nói. Em nên làm gì?",
    options: [
      { key: "A", text: "Lập tức rời hội thảo" },
      { key: "B", text: "Đợi diễn giả trình bày đến một điểm dừng rồi mới nói lên ý kiến của mình" },
      { key: "C", text: "Ngắt lời diễn giả trước khi bài giảng kết thúc" },
      { key: "D", text: "Gửi Emoji ra hiệu từ chối vào phần trò chuyện" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot3-32",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 32,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu đó là ví dụ về hoạt động giao tiếp kỹ thuật số giữa các cá nhân hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Viết ghi chú trong một ứng dụng nhật ký trên máy tính bảng của em", correct: "False" },
      { text: "Sử dụng máy ghi âm để thu lại khi em đọc một bài phát biểu", correct: "False" },
      { text: "Quay video chính mình đọc thuộc lòng một kịch bản", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot3-33",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Em đang viết email cho giáo viên để hỏi thăm về điểm của mình. Ví dụ nào sẽ là dòng chủ đề thích hợp nhất?",
    options: [
      { key: "A", text: "Câu hỏi về điểm" },
      { key: "B", text: "Vì sao?" },
      { key: "C", text: "Chào thầy," },
      { key: "D", text: "CÓ LỖI RỒI THẦY ƠI" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot3-34",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 34,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về mục đích của cộng tác kỹ thuật số, hãy chọn Học tập hoặc Giải trí để xác định trường hợp sử dụng đúng.",
    statements: [
      { text: "Hey tớ thấy cậu ở trung tâm mua sắm ngày hôm nay đó. Lol có BFF mới nha!", correct: "Giải trí" },
      { text: "Cảm ơn cậu đã giúp tớ làm bài tập về nhà hôm nay", correct: "Học tập" },
      { text: "Rian đang tìm bạn của mình ở đâu tại trận đấu nhưng rồi cậu ấy phải đi", correct: "Giải trí" },
      { text: "Orson bảo rằng bạn ấy sẽ quay lại ngay sau khi nói chuyện với giáo viên", correct: "Học tập" }
    ],
    columnLabels: ["Giải trí", "Học tập"]
  },
  {
    id: "spark-l3-ot3-35",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 35,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu điều đó là phù hợp trong giao tiếp kỹ thuật số hoặc chọn Không nếu không phù hợp.",
    statements: [
      { text: "Em trả lời email của giáo viên bằng ngôn ngữ nhắn tin kiểu KLQ cho \"không liên quan”", correct: "False" },
      { text: "Em nhập “LAM ON GIÚP TO” trong dòng chủ đề khi yêu cầu sự giúp đỡ từ bạn cùng lớp", correct: "False" },
      { text: "Em dùng Emoji kiểu đảo mắt khi trả lời câu hỏi của thầy Hiệu trưởng về kế hoạch tập luyện của nhóm", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot3-36",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 36,
    type: "yes_no",
    text: "Em hãy cho biết, những ảnh hưởng phổ biến của bắt nạt trực tuyến (Cyberbullying) là gì?",
    statements: [
      { text: "Giảm sự tự tin và lòng tự trọng", correct: "True" },
      { text: "Cảm giác buồn bã, lo lắng hoặc trầm cảm", correct: "True" },
      { text: "Cải thiện các mối quan hệ xã hội và tình bạn bền chặt hơn", correct: "False" },
      { text: "Thành công trong học tập và điểm số được cải thiện", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot3-37",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 37,
    type: "yes_no",
    text: "Với mỗi nguồn trên mạng, em hãy chọn Có nếu nguồn đó có thể thu thập dữ liệu của em hoặc chọn Không nếu không thể.",
    statements: [
      { text: "Trò chơi", correct: "True" },
      { text: "Khảo sát", correct: "True" },
      { text: "Bộ câu hỏi", correct: "True" },
      { text: "Ứng dụng giáo dục", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot3-38",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 38,
    type: "multiple_choice",
    text: "Em cần thực hiện bước đầu tiên để đảm bảo rằng dấu chân kỹ thuật số (Digital Footprint) của em được tích cực. Em nên làm gì?",
    options: [
      { key: "A", text: "Yêu cầu báo cáo tín dụng từ ba cơ quan tín dụng" },
      { key: "B", text: "Chặn bài đăng của những người bạn không biết trên mạng xã hội" },
      { key: "C", text: "Thỉnh thoảng tìm kiếm bản thân trên Internet" },
      { key: "D", text: "Yêu cầu từng trang mạng xã hội xóa các bài đăng về mình" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-39",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 39,
    type: "multiple_choice",
    text: "Em hãy cho biết, tại sao một môi trường làm việc tiện dụng theo công thái học là quan trọng?",
    options: [
      { key: "A", text: "Cho phép em không cần nghỉ ngơi khi sử dụng máy tính" },
      { key: "B", text: "Giúp thiết bị chạy nhanh hơn và hiệu quả hơn" },
      { key: "C", text: "Làm giảm nguy cơ chấn thương và ngăn ngừa sự khó chịu về thể chất" },
      { key: "D", text: "Đảm bảo em trông thật phong cách khi sử dụng công nghệ" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-40",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 40,
    type: "yes_no",
    text: "Với mỗi phát biểu về việc chụp ảnh người khác, em hãy chọn Có nếu em cần được họ cho phép hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Những hàng người đứng chờ thật dài tại công viên giải trí", correct: "False" },
      { text: "Những cầu thủ trên sân trong một trận bóng rổ", correct: "False" },
      { text: "Những người trong khu giữ đồ ở phòng Gym", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot3-41",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 41,
    type: "multiple_choice",
    text: "Em nên làm gì nếu nhận được tin nhắn không phù hợp hoặc không an toàn khi trực tuyến?",
    options: [
      { key: "A", text: "Gửi một tin nhắn trả lời có ý nghĩa" },
      { key: "B", text: "Không làm gì cả, đó không phải là vấn đề" },
      { key: "C", text: "Chụp ảnh màn hình và cho người lớn đáng tin cậy xem càng sớm càng tốt" },
      { key: "D", text: "Tắt máy tính của em ngay lập tức" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot3-42",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT3",
    questionNumber: 42,
    type: "multiple_choice",
    text: "Em hãy cho biết, trong trường hợp nào em nên xin phép trước khi đăng ảnh của một ai đó lên mạng?",
    options: [
      { key: "A", text: "Em nên xin phép trong mọi tình huống" },
      { key: "B", text: "Khi người đó có một công việc quan trọng" },
      { key: "C", text: "Khi người đó là người lạ" },
      { key: "D", text: "Khi người đó đang làm điều gì đáng xấu hổ" }
    ],
    correctKeys: ["A"]
  },
// Dữ liệu câu hỏi Spark Level 3 — SPARK_LV3_OT4 (id: "spark-l3-ot4-01" -> "spark-l3-ot4-34", levelId: "spark-level-3", program: "spark", subsetId: "OT4")

  {
    id: "spark-l3-ot4-01",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 1,
    type: "multiple_choice",
    text: "Em hãy cho biết, thu thập dữ liệu là gì?",
    options: [
      { key: "A", text: "Sử dụng phần mềm diệt virus trên máy tính" },
      { key: "B", text: "Thu thập và ghi lại thông tin từ nhiều nguồn khác nhau" },
      { key: "C", text: "Luôn cập nhật thiết bị với phần mềm mới nhất" },
      { key: "D", text: "Đặt mật khẩu mạnh cho tài khoản người dùng" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot4-02",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 2,
    type: "multiple_choice",
    text: "Em hãy cho biết, khi nào em cần xin phép chụp ảnh ai đó?",
    options: [
      { key: "A", text: "Không bao giờ, việc chụp ảnh ai đó mà không được phép luôn là điều bình thường" },
      { key: "B", text: "Luôn luôn, bất kể người đó là ai" },
      { key: "C", text: "Chỉ khi đó là thành viên trong gia đình" },
      { key: "D", text: "Chỉ khi người đó là người nổi tiếng" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot4-03",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 3,
    type: "multiple_choice",
    text: "Em hãy cho biết, công nghệ thu thập dữ liệu là gì?",
    options: [
      { key: "A", text: "Một cách để theo dõi và thu thập dữ liệu từ nhiều nguồn khác nhau bằng công nghệ" },
      { key: "B", text: "Một công cụ giúp người dùng cộng tác trong các dự án" },
      { key: "C", text: "Một phương pháp lưu trữ thông tin cá nhân trên ổ cứng" },
      { key: "D", text: "Một loại trò chơi máy tính thu thập thông tin người chơi" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-04",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 4,
    type: "multiple_choice",
    text: "Em hãy cho biết, lựa chọn nào là hành động hợp lý khi sử dụng thiết bị điện tử?",
    options: [
      { key: "A", text: "Nghỉ giải lao và giới hạn thời gian sử dụng thiết bị" },
      { key: "B", text: "Đừng bao giờ sử dụng công nghệ" },
      { key: "C", text: "Sử dụng thiết bị bao lâu tùy thích mà không bị giới hạn thời gian" },
      { key: "D", text: "Chỉ sử dụng công nghệ vào ban đêm" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-05",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 5,
    type: "yes_no",
    text: "Với mỗi phát biểu về việc đăng ảnh người khác lên mạng xã hội, em hãy chọn Có nếu việc đó cần được họ hoặc người giám hộ của họ cho phép hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Một nhân viên muốn đăng hình về một em bé sơ sinh tại nhà trẻ", correct: "True" },
      { text: "Một tài xế xe buýt muốn đăng hình về một em học sinh cấp một trên xe buýt", correct: "True" },
      { text: "Một y tá muốn đăng ảnh về một bệnh nhân tại một bệnh viện", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-06",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 6,
    type: "multiple_choice",
    text: "Em hãy cho biết, những tác hại nào có thể xảy ra nếu em xem màn hình quá lâu? (Chọn 2)",
    options: [
      { key: "A", text: "Tăng cân" },
      { key: "B", text: "Suy giảm thính giác" },
      { key: "C", text: "Rút lui khỏi công nghệ (Technology Withdrawal)" },
      { key: "D", text: "Khó ngủ" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "spark-l3-ot4-07",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 7,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào là hành động giúp quản lý dấu chân kỹ thuật số (Digital Footprint) của riêng em?",
    options: [
      { key: "A", text: "Chỉ sử dụng Internet trong giờ học" },
      { key: "B", text: "Hãy đăng bài về người khác trước khi họ đăng bài về em" },
      { key: "C", text: "Yêu cầu mọi người không đăng bài trực tuyến về em" },
      { key: "D", text: "Xóa mọi nội dung em tìm thấy trên trực tuyến về bản thân" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot4-08",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 8,
    type: "multiple_choice",
    text: "Có người đã đe dọa sẽ gây hại cho em trên một nền tảng mạng xã hội. Em nên làm gì trước tiên?",
    options: [
      { key: "A", text: "Nói cho bạn thân của em" },
      { key: "B", text: "Chụp ảnh màn hình" },
      { key: "C", text: "Trả lời với họ rằng: Hãy để tôi yên!" },
      { key: "D", text: "Viết lại đoạn tin nhắn" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot4-09",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 9,
    type: "multiple_choice",
    text: "Em và các bạn của mình đang trò chuyện khi chơi game trên mạng. Cuộc hội thoại khiến em cảm thấy khó chịu và em lo rằng một người chơi có thể đang bắt nạt người khác. Em nên thực hiện hành động nào?",
    options: [
      { key: "A", text: "Chụp ảnh màn hình và chia sẻ với bố mẹ của mình" },
      { key: "B", text: "Xóa cuộc trò chuyện" },
      { key: "C", text: "Thoát trò chơi" },
      { key: "D", text: "Nói với bạn của mình đừng trò chuyện nữa và tập trung vào trò chơi" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-10",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 10,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về tác động tiêu cực của bắt nạt trực tuyến (Cyberbullying), em hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Nạn nhân có thể cảm thấy hoàn toàn bất lực", correct: "True" },
      { text: "Nạn nhân có thể thu mình lại", correct: "True" },
      { text: "Nạn nhân có thể bị căng thẳng về lâu dài", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-11",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 11,
    type: "yes_no",
    text: "Em có tạo một blog cho lớp, cho phép những người khác đăng ảnh lên. Với mỗi câu phát biểu về hình ảnh, hãy chọn Có nếu cần có sự cho phép trước khi đăng hình ảnh hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Ảnh chụp thầy cô và các phụ huynh tại một sự kiện công", correct: "False" },
      { text: "Ảnh của khối lớp 3", correct: "True" },
      { text: "Ảnh kỷ yếu của học sinh được chụp chuyên nghiệp", correct: "True" },
      { text: "Các hình ảnh của Creative Commons", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot4-12",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 12,
    type: "multiple_choice",
    text: "Em từng chia sẻ với một người bạn tên tài khoản và mật khẩu của một ứng dụng truyền phát phim. Em nhận ra rằng bây giờ người khác có thể xem được lịch sử xem phim của mình. Em muốn ngừng việc người khác có thể xem lịch sử xem phim của mình, em nên làm gì?",
    options: [
      { key: "A", text: "Kết nối ứng dụng với một mạng riêng ảo (VPN) khi xem phim" },
      { key: "B", text: "Đổi mật khẩu và không chia sẻ mật khẩu mới với bạn của em" },
      { key: "C", text: "Xóa lịch sử trình duyệt trên thiết bị của em" },
      { key: "D", text: "Tải phần mềm chống virus trên thiết bị của em" }
    ],
    correctKeys: ["B"]
  },
  {
    id: "spark-l3-ot4-13",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 13,
    type: "matching",
    text: "Em nghi ngờ một người lớn đã liên hệ với em một cách không phù hợp trên mạng. Chuyện này cần phải được báo cáo. Các bước báo cáo nên được thực hiện theo thứ tự như thế nào? Em hãy di chuyển tất cả các bước đến phần trả lời và đặt theo thứ tự đúng.",
    pairs: [
      { left: "Chụp ảnh màn hình", right: "Bước 1" },
      { left: "Kể cho một người lớn mà em tin tưởng", right: "Bước 2" },
      { left: "Liên hệ cơ quan hành pháp và báo cáo chuyện này", right: "Bước 3" },
      { left: "Làm theo sự hướng dẫn của cơ quan hành pháp", right: "Bước 4" }
    ]
  },
  {
    id: "spark-l3-ot4-14",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 14,
    type: "yes_no",
    text: "Với mỗi câu phát biểu, em hãy chọn Có nếu phát biểu đó thể hiện sự thay đổi hành vi vì bị bắt nạt trực tuyến hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Nạn nhân có thể ngừng sử dụng mạng xã hội", correct: "True" },
      { text: "Nạn nhân có thể tham gia nhiều buổi họp mặt xã hội và sự kiện hơn", correct: "False" },
      { text: "Nạn nhân có thể cảm thấy khó tập trung vào việc học ở trường", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-15",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 15,
    type: "yes_no",
    text: "Với mỗi phát biểu về việc chụp ảnh người khác, em hãy chọn Có nếu cần được họ cho phép hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Một đội điền kinh xuyên quốc gia đang chạy trên đường", correct: "False" },
      { text: "Một khách hàng trong phòng thử đồ tại một trung tâm mua sắm", correct: "True" },
      { text: "Một chiếc xe hơi thể thao đắt tiền trong bãi đỗ xe", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot4-16",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 16,
    type: "yes_no",
    text: "Rian vừa đăng video trực tiếp khi đang đi du lịch với gia đình. Bài đăng nêu cả địa điểm và số ngày đi chơi của cả gia đình. Em cần xác định các rủi ro liên quan đến bài đăng này. Với mỗi câu phát biểu về bài đăng, hãy chọn Đúng hoặc Sai.",
    statements: [
      { text: "Kẻ cắp có thể biết được rằng gia đình của Rian không có ở nhà và có thể đột nhập để ăn trộm", correct: "True" },
      { text: "Một tội phạm có thể chọn gia đình của Rian làm mục tiêu vì biết được vị trí chính xác của họ", correct: "True" },
      { text: "Một kẻ lừa đảo có thể theo dõi hoạt động gia đình của Rian và dùng thông tin đó vì lợi ích cá nhân", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-17",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 17,
    type: "yes_no",
    text: "Em có tạo một blog cho lớp, cho phép những người khác đăng ảnh lên. Với mỗi câu phát biểu về hình ảnh, hãy chọn Có nếu việc đó cần được cho phép hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Một học sinh chụp ảnh giáo viên đang giảng bài", correct: "True" },
      { text: "Một phụ huynh muốn đăng ảnh về một đứa trẻ khác đến dự bữa tiệc sinh nhật", correct: "True" },
      { text: "Một học sinh quay video về cuộc thi thể thao ngoài trời", correct: "False" }
    ]
  },
  {
    id: "spark-l3-ot4-18",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 18,
    type: "multiple_choice",
    text: "Em hãy cho biết, vì sao em nên ý thức về những phát biểu mình đăng trên mạng xã hội?",
    options: [
      { key: "A", text: "Việc đăng thông tin sai trên mạng xã hội là bất hợp pháp" },
      { key: "B", text: "Dữ liệu em đăng có tác động đến điểm uy tín của em" },
      { key: "C", text: "Các trang mạng xã hội thu thập dữ liệu và có thể lưu trữ rất lâu, kể cả nếu em đã xóa dữ liệu" },
      { key: "D", text: "Các phát biểu của em cần phải đại diện cho thông tin thực tế và không được dựa trên ý kiến của chính em" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot4-19",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 19,
    type: "multiple_choice",
    text: "Giáo viên vừa đăng một hình ảnh về em và các học sinh khác trên mạng xã hội. Em không muốn hình của mình có trên Internet. Em nên làm gì trước tiên?",
    options: [
      { key: "A", text: "Chụp ảnh giáo viên và đăng trên trang của em" },
      { key: "B", text: "Liên hệ với hiệu trưởng" },
      { key: "C", text: "Thuê một luật sư" },
      { key: "D", text: "Yêu cầu giáo viên xóa hình" }
    ],
    correctKeys: ["D"]
  },
  {
    id: "spark-l3-ot4-20",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 20,
    type: "multiple_choice",
    text: "Em nhận ra rằng mình đã đăng thông tin không phù hợp hoặc chia sẻ quá mức trên mạng. Em nên làm gì trước tiên?",
    options: [
      { key: "A", text: "Xóa nội dung đó" },
      { key: "B", text: "Nói với cha mẹ" },
      { key: "C", text: "Không làm gì" },
      { key: "D", text: "Báo cáo với cảnh sát" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-21",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 21,
    type: "yes_no",
    text: "Với mỗi phát biểu, em hãy chọn Có nếu cần xin phép trước khi đăng ảnh hoặc chọn Không nếu không cần.",
    statements: [
      { text: "Em chụp ảnh những người hâm mộ ở một cuộc thi điền kinh", correct: "False" },
      { text: "Em chụp ảnh mình và bạn thân tại nhà của mình", correct: "True" },
      { text: "Em chụp ảnh mình và hai người bạn khác tại trung tâm mua sắm", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-22",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 22,
    type: "yes_no",
    text: "Hãy chọn Có nếu câu phát biểu đó nói về ảnh hưởng của bắt nạt trực tuyến (Cyberbullying) hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Đạt điểm cao hơn ở trường", correct: "False" },
      { text: "Suy giảm lòng tự trọng", correct: "True" },
      { text: "Khó ngủ", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-23",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 23,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về việc sử dụng thiết bị, em hãy chọn Đúng nếu đó là một lựa chọn lành mạnh hoặc chọn Sai nếu lựa chọn đó không lành mạnh.",
    statements: [
      { text: "Tạm ngưng sử dụng thiết bị sau mỗi 20 phút", correct: "True" },
      { text: "Để điện thoại cạnh giường ngủ để em có thể sử dụng chức năng báo thức", correct: "False" },
      { text: "Chớp mắt thường xuyên để giảm mỏi mắt", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-24",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 24,
    type: "yes_no",
    text: "Với mỗi câu phát biểu về việc thu thập dữ liệu, em hãy chọn Có nếu nguồn đó thu thập dữ liệu về hoạt động sử dụng của em hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Google", correct: "True" },
      { text: "GPS ô tô", correct: "True" },
      { text: "Điện thoại thông minh", correct: "True" },
      { text: "Mạng xã hội", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-25",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 25,
    type: "yes_no",
    text: "Với mỗi phát biểu về chia sẻ quá mức, em hãy chọn Có nếu việc đó là chia sẻ quá mức hoặc chọn Không nếu không phải.",
    statements: [
      { text: "Đăng ảnh trực tiếp khi em đang đi du lịch", correct: "True" },
      { text: "Đăng ảnh của em và gia đình", correct: "False" },
      { text: "Gắn thẻ (tag) tên của bạn bè trên các bài đăng mạng xã hội mà không xin phép", correct: "True" }
    ]
  },
  {
    id: "spark-l3-ot4-26",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 26,
    type: "multiple_choice",
    text: "Em hãy cho biết, tùy chọn nào sau đây là lợi ích khi cộng tác với người khác? (Chọn 2)",
    options: [
      { key: "A", text: "Tiết kiệm thời gian" },
      { key: "B", text: "Làm việc một mình" },
      { key: "C", text: "Đồng quan điểm" },
      { key: "D", text: "Đa dạng quan điểm" }
    ],
    correctKeys: ["A", "D"]
  },
  {
    id: "spark-l3-ot4-27",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 27,
    type: "matching",
    text: "Em hãy di chuyển mỗi kiểu hợp tác kỹ thuật số từ danh sách ở bên phải sang ví dụ tương ứng ở bên trái.",
    pairs: [
      { left: "Cộng tác đồng bộ", right: "Em tổ chức một hội thảo video cho đội bóng chuyền để có thể bàn bạc về các chiến thuật mới" },
      { left: "Cộng tác không đồng bộ", right: "Em lên lịch gửi email sau giờ học để hỏi người bạn của mình về các mẹo cải thiện bài tập" },
      { left: "Đồng tác giả", right: "Em và bạn cùng lớp mỗi người tạo 5 trang chiếu cho bài trình chiếu về động vật hoang dã" }
    ]
  },
  {
    id: "spark-l3-ot4-28",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 28,
    type: "multiple_choice",
    text: "Rian muốn cộng tác với một nhóm để làm bài tập của mình. Bạn ấy sẽ nhận được lợi ích gì từ việc này? (Chọn 2)",
    options: [
      { key: "A", text: "Nhiều ý tưởng sáng tạo hơn" },
      { key: "B", text: "Chia sẻ bớt khối lượng công việc" },
      { key: "C", text: "Đạt được điểm số cao nhất" },
      { key: "D", text: "Có nhiều quyền kiểm soát hơn đối với bài tập" }
    ],
    correctKeys: ["A", "B"]
  },
  {
    id: "spark-l3-ot4-29",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 29,
    type: "multiple_choice",
    text: "Em hãy cho biết, hành động nào có các lợi ích như: tiết kiệm thời gian, khám phá nhiều quan điểm đa dạng và có thể phân chia công việc cho phù hợp với thế mạnh cá nhân?",
    options: [
      { key: "A", text: "Sử dụng một quy trình cộng tác" },
      { key: "B", text: "Áp dụng các công cụ quản lý thông tin" },
      { key: "C", text: "Sử dụng công cụ thu thập dữ liệu" },
      { key: "D", text: "Hành động của công dân kỹ thuật số tích cực" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-30",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 30,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang phát biểu tương ứng ở bên trái.",
    pairs: [
      { left: "Đồng tác giả", right: "Một quy trình mà ở đó nhiều người cùng tạo ra một sản phẩm" },
      { left: "Cộng tác đồng bộ", right: "Một quy trình mà ở đó nhiều người hợp tác cùng lúc để tạo ra một sản phẩm" },
      { left: "Cộng tác không đồng bộ", right: "Một quy trình mà ở đó nhiều người sử dụng các tài liệu dùng chung để tạo ra một sản phẩm theo thời gian riêng" }
    ]
  },
  {
    id: "spark-l3-ot4-31",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 31,
    type: "multiple_choice",
    text: "Ken và Orson đều đang ở nhà. Họ có thể làm bài tập về nhà cùng nhau và cùng lúc qua hình thức kỹ thuật số nào?",
    options: [
      { key: "A", text: "Viết ghi chú cho nhau" },
      { key: "B", text: "Gửi email vào buổi sáng" },
      { key: "C", text: "Tạo một hội thảo video lúc 6 giờ chiều" },
      { key: "D", text: "Chụp ảnh để chia sẻ ở trường" }
    ],
    correctKeys: ["C"]
  },
  {
    id: "spark-l3-ot4-32",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 32,
    type: "matching",
    text: "Em hãy di chuyển từng thuật ngữ từ danh sách ở bên phải sang tình huống phù hợp tương ứng ở bên trái.",
    pairs: [
      { left: "Cộng tác không đồng bộ", right: "Em và bốn học sinh khác làm bài tập nhóm tại nhà bằng cách sử dụng một tài liệu dùng chung" },
      { left: "Đồng tác giả", right: "Em và một bạn cùng lớp tạo một ứng dụng bằng cách hợp tác ở lớp và làm việc một mình khi ở nhà" },
      { left: "Cộng tác đồng bộ", right: "Em và một bạn cùng lớp ngồi trong thư viện để cùng thiết kế trang web cho lớp" }
    ]
  },
  {
    id: "spark-l3-ot4-33",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 33,
    type: "multiple_choice",
    text: "Em hãy cho biết, công nghệ hỗ trợ làm việc từ xa và linh hoạt tại nơi làm việc như thế nào?",
    options: [
      { key: "A", text: "Bằng cách cung cấp các công cụ và phần mềm để cộng tác và liên lạc từ xa" },
      { key: "B", text: "Việc đó hạn chế quyền truy cập vào thông tin liên quan đến công việc" },
      { key: "C", text: "Bằng cách không khuyến khích việc sử dụng thiết bị di động và máy tính xách tay" },
      { key: "D", text: "Bằng cách yêu cầu nhân viên phải luôn có mặt tại văn phòng" }
    ],
    correctKeys: ["A"]
  },
  {
    id: "spark-l3-ot4-34",
    levelId: "spark-level-3",
    program: "spark",
    subsetId: "OT4",
    questionNumber: 34,
    type: "yes_no",
    text: "Em hãy chọn Có nếu là lợi ích của việc cộng tác và chọn Không nếu không phải.",
    statements: [
      { text: "Dữ liệu có giá trị hơn khi có nhiều người xem nó", correct: "False" },
      { text: "Chia sẻ khối lượng công việc giúp tiết kiệm thời gian", correct: "True" },
      { text: "Những quan điểm đa dạng được chia sẻ", correct: "True" },
      { text: "Nhiệm vụ có thể phù hợp với kỹ năng của mỗi người", correct: "True" }
    ]
  }
];
