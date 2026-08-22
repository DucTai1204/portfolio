const base = import.meta.env.BASE_URL || '/';
const getAsset = (path) => {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${cleanPath}`;
};

export const projects = [
  {
    id: 'edu-cert',
    title: 'Edu-Cert: Nền Tảng E-Learning & Cấp Chứng Chỉ Số',
    englishTitle: 'Edu-Cert Digital LMS & Blockchain Verification',
    category: 'web-cloud',
    role: 'Full-stack Developer & Cloud Architect',
    shortDescription: 'Hệ sinh thái học trực tuyến toàn diện tích hợp giám sát thi tự động bằng AI (Proctoring) và cấp phát chứng chỉ số định danh UUID chống giả mạo.',
    coverImage: getAsset('images/elearning/image60.jpg'),
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'Docker', 'AWS EC2', 'AWS RDS', 'AI Proctoring'],
    problem: 'Các khóa học trực tuyến truyền thống gặp thách thức lớn về tính xác thực của người thi và nguy cơ làm giả chứng chỉ, khiến nhà tuyển dụng khó tin cậy bằng cấp online.',
    approach: 'Xây dựng hệ sinh thái khép kín kết nối Học viên, Giảng viên và Nhà tuyển dụng. Ứng dụng kiến trúc Microservices & Docker, tích hợp dịch vụ AI giám sát webcam trong quá trình làm bài thi (AI Proctoring) và tự động sinh chứng chỉ kỹ thuật số với mã định danh duy nhất (UUID) có thể tra cứu công khai.',
    myRole: 'Thiết kế kiến trúc hệ thống, xây dựng backend API cho thi cử & cấp chứng chỉ, triển khai hạ tầng đám mây trên AWS (VPC, EC2, RDS MySQL) và container hóa bằng Docker.',
    result: 'Triển khai thành công nền tảng với đầy đủ quy trình học tập - thi cử có giám sát AI - xuất chứng chỉ số, cung cấp cổng tra cứu chứng chỉ tức thì cho doanh nghiệp.',
    lessons: 'Nắm vững quy trình thiết kế Microservices, triển khai container trên AWS và tối ưu hóa đường truyền video/xử lý AI thời gian thực.',
    gallery: [
      {
        img: getAsset('images/elearning/image60.jpg'),
        title: 'Giao diện Quản lý Học tập & Khóa học',
        caption: 'Bảng điều khiển học viên với danh sách bài giảng video, tài liệu và tiến độ học.'
      },
      {
        img: getAsset('images/elearning/image45.jpg'),
        title: 'Mô-đun Giám sát Thi AI (AI Proctoring)',
        caption: 'Hệ thống AI theo dõi khuôn mặt, hành vi và cảnh báo gian lận trong thời gian thực.'
      },
      {
        img: getAsset('images/elearning/image55.jpg'),
        title: 'Cấp phát & Xác thực Chứng chỉ số UUID',
        caption: 'Giao diện hiển thị chứng chỉ hoàn thành khóa học kèm mã UUID và liên kết xác minh.'
      },
      {
        img: getAsset('images/elearning/image43.jpg'),
        title: 'Quản trị Giảng viên & Ngân hàng Đề thi',
        caption: 'Module quản lý ngân hàng câu hỏi, tạo bài kiểm tra và chấm điểm tự động.'
      },
      {
        img: getAsset('images/elearning/image37.jpg'),
        title: 'Sơ đồ Luồng Nghiệp vụ Hệ thống',
        caption: 'Luồng dữ liệu từ đăng ký, học tập, làm bài thi đến phê duyệt cấp chứng chỉ.'
      },
      {
        img: getAsset('images/elearning/image65.jpg'),
        title: 'Cổng Tra cứu Chứng chỉ Dành cho Doanh nghiệp',
        caption: 'Trang tìm kiếm và kiểm tra tính hợp lệ của chứng chỉ theo mã định danh sinh viên.'
      }
    ]
  },
  {
    id: 'tech-cart',
    title: 'Tech-Cart: Hệ Thống Thương Mại Điện Tử Thiết Bị Số',
    englishTitle: 'Tech-Cart Electronics E-Commerce Platform',
    category: 'web-cloud',
    role: 'Backend & Database Engineer',
    shortDescription: 'Sàn thương mại điện tử chuyên đồ công nghệ với giỏ hàng tối ưu, quản lý đơn hàng theo thời gian thực và kiến trúc cơ sở dữ liệu chuẩn hóa.',
    coverImage: getAsset('images/ecommerce/image65.jpg'),
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'AWS VPC', 'Tailwind CSS', 'RESTful API'],
    problem: 'Xây dựng một nền tảng bán hàng điện tử có khả năng xử lý lượng lớn danh mục sản phẩm, biến thể cấu hình (RAM, CPU, Dung lượng) và luồng thanh toán giỏ hàng an toàn.',
    approach: 'Thiết kế cơ sở dữ liệu quan hệ chuẩn hóa cao (3NF) trên MySQL cho sản phẩm, danh mục, đơn hàng và tài khoản. Xây dựng bộ RESTful APIs tối ưu cho giỏ hàng, đồng bộ tồn kho và phân quyền đa cấp độ (Khách hàng / Nhân viên / Quản trị viên). Triển khai trên AWS EC2 với bảo mật Subnet & Security Groups.',
    myRole: 'Thiết kế lược đồ CSDL chuẩn hóa, viết toàn bộ API quản lý sản phẩm, giỏ hàng, thanh toán và cấu hình bảo mật hạ tầng mạng AWS VPC.',
    result: 'Hoàn thành website thương mại điện tử hoàn chỉnh với trải nghiệm mua hàng mượt mà, phân trang nhanh chóng và dashboard quản trị số liệu doanh thu chi tiết.',
    lessons: 'Hiểu sâu về chuẩn hóa cơ sở dữ liệu quan hệ, tối ưu truy vấn SQL và bảo vệ các luồng thanh toán trực tuyến.',
    gallery: [
      {
        img: getAsset('images/ecommerce/image65.jpg'),
        title: 'Trang Danh mục Sản phẩm & Bộ lọc',
        caption: 'Giao diện hiển thị sản phẩm công nghệ với bộ lọc đa tiêu chí (giá, thương hiệu, cấu hình).'
      },
      {
        img: getAsset('images/ecommerce/image66.jpg'),
        title: 'Trang Chi tiết Sản phẩm & Chọn Biến thể',
        caption: 'Hiển thị thông số kỹ thuật chi tiết, tùy chọn phiên bản và đánh giá khách hàng.'
      },
      {
        img: getAsset('images/ecommerce/image69.jpg'),
        title: 'Giỏ hàng & Luồng Thanh toán An toàn',
        caption: 'Quản lý giỏ hàng, áp dụng mã khuyến mãi và xác nhận thông tin giao nhận hàng.'
      },
      {
        img: getAsset('images/ecommerce/image68.jpg'),
        title: 'Dashboard Quản trị Bán hàng & Tồn kho',
        caption: 'Bảng điều khiển dành cho Admin quản lý danh mục sản phẩm, theo dõi đơn hàng và doanh thu.'
      },
      {
        img: getAsset('images/ecommerce/image87.jpg'),
        title: 'Quản lý Tài khoản & Phân quyền Người dùng',
        caption: 'Mô-đun kiểm soát quyền truy cập RBAC (Role-Based Access Control) cho Admin và Khách.'
      },
      {
        img: getAsset('images/ecommerce/image86.jpg'),
        title: 'Sơ đồ Lược đồ Cơ sở Dữ liệu Quan hệ (ERD)',
        caption: 'Thiết kế CSDL chuẩn hóa 3NF liên kết giữa Users, Products, Categories, Orders và OrderItems.'
      }
    ]
  },
  {
    id: 'face-recognition',
    title: 'Hệ Thống Nhận Diện Khuôn Mặt Với MTCNN & Custom CNN',
    englishTitle: 'Facial Recognition System with MTCNN & CNN',
    category: 'ai-ml',
    role: 'AI / Machine Learning Engineer',
    shortDescription: 'Mô hình Deep Learning nhận diện khuôn mặt tự động với pipeline phát hiện MTCNN, tiền xử lý tăng cường dữ liệu và mạng CNN đạt độ chính xác trên 88%.',
    coverImage: getAsset('images/face/image25.png'),
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MTCNN', 'NumPy', 'Matplotlib'],
    problem: 'Nhận diện chính xác khuôn mặt từ ảnh chụp thực tế trong điều kiện góc nghiêng, ánh sáng thay đổi và tập dữ liệu mẫu ban đầu có kích thước giới hạn.',
    approach: 'Xây dựng pipeline hoàn chỉnh: (1) Ứng dụng MTCNN (Multi-task Cascaded Convolutional Networks) để định vị và cắt chính xác vùng khuôn mặt, chuẩn hóa kích thước 160x160. (2) Áp dụng kỹ thuật Data Augmentation (xoay, lật, thay đổi độ sáng) để mở rộng tập train. (3) Thiết kế kiến trúc CNN đa tầng với Conv2D, BatchNormalization, MaxPooling và Dropout chống overfitting.',
    myRole: 'Thực hiện toàn bộ quy trình: thu thập & tiền xử lý dữ liệu khuôn mặt, thiết kế và huấn luyện mô hình mạng nơ-ron CNN, tinh chỉnh siêu tham số và đánh giá mô hình.',
    result: 'Mô hình đạt độ chính xác 88.5% trên tập test, phân loại chính xác các cá nhân với thời gian phản hồi dưới 50ms cho mỗi khung hình.',
    lessons: 'Tích lũy kinh nghiệm thực tế về xử lý thị giác máy tính (Computer Vision), kỹ thuật chống Overfitting và tinh chỉnh cấu trúc tầng ẩn trong Deep Learning.',
    gallery: [
      {
        img: getAsset('images/face/image25.png'),
        title: 'Kết quả Nhận diện & Phân loại Khuôn mặt',
        caption: 'Mô hình nhận diện chính xác cá nhân cùng độ tin cậy xác suất (Probability Score).'
      },
      {
        img: getAsset('images/face/image29.png'),
        title: 'Biểu đồ Huấn luyện Mô hình (Accuracy & Loss Curve)',
        caption: 'Quá trình huấn luyện qua các Epoch chứng minh mô hình hội tụ tốt và không bị overfit.'
      },
      {
        img: getAsset('images/face/image31.png'),
        title: 'Pipeline Tiền xử lý & Cắt mặt bằng MTCNN',
        caption: 'Phát hiện vị trí mắt, mũi, miệng và trích xuất khuôn mặt chuẩn hóa từ ảnh gốc.'
      },
      {
        img: getAsset('images/face/image8.png'),
        title: 'Kiến trúc Mạng Nơ-ron Tích chập (CNN Architecture)',
        caption: 'Sơ đồ các lớp Convolution, Pooling, Dense và hàm kích hoạt ReLU/Softmax.'
      },
      {
        img: getAsset('images/face/image7.png'),
        title: 'Bộ Dữ liệu Huấn luyện & Data Augmentation',
        caption: 'Các biến thể ảnh được tạo tự động để gia tăng độ mạnh mẽ của bộ phân loại.'
      },
      {
        img: getAsset('images/face/image4.png'),
        title: 'Ma trận Nhầm lẫn (Confusion Matrix Evaluation)',
        caption: 'Đánh giá chi tiết Precision, Recall và F1-Score cho từng lớp đối tượng.'
      }
    ]
  },
  {
    id: 'agri-trace',
    title: 'Hệ Thống Truy Xuất Nguồn Gốc Nông Sản Với Blockchain',
    englishTitle: 'Agri-Trace: Blockchain-based Supply Chain Tracking',
    category: 'blockchain',
    role: 'Blockchain & Frontend Developer',
    shortDescription: 'Giải pháp truy xuất minh bạch nguồn gốc chuỗi cung ứng nông sản theo lô hàng, sử dụng Hợp đồng thông minh (Smart Contract) và mã QR.',
    coverImage: getAsset('images/blockchain/image17.png'),
    technologies: ['Blockchain', 'Smart Contracts', 'Web3.js', 'React', 'Node.js', 'QR Code Generator'],
    problem: 'Tình trạng thiếu minh bạch trong chuỗi cung ứng nông sản truyền thống, dữ liệu tập trung dễ bị chỉnh sửa dẫn đến nguy cơ thực phẩm bẩn và hàng giả.',
    approach: 'Xây dựng hệ thống phân tán ghi nhận bất biến từng mốc quan trọng trong vòng đời nông sản: Gieo trồng -> Thu hoạch -> Đóng gói & Vận chuyển -> Phân phối. Tự động sinh mã QR cho từng lô hàng (Batch ID) để người tiêu dùng quét và xác thực nguồn gốc ngay lập tức.',
    myRole: 'Nghiên cứu cấu trúc Smart Contract ghi nhận dữ liệu chuỗi cung ứng, lập trình giao diện Web tra cứu và tích hợp mô-đun sinh mã QR động theo lô.',
    result: 'Xây dựng hoàn chỉnh bản thử nghiệm chứng minh tính khả thi, đảm bảo toàn vẹn dữ liệu và giúp người tiêu dùng tra cứu thông tin trang trại trong 1 giây.',
    lessons: 'Hiểu rõ nguyên lý lưu trữ phân tán, bất biến của Blockchain và cách kết nối dữ liệu Web3 vào ứng dụng Web thực tế.',
    gallery: [
      {
        img: getAsset('images/blockchain/image17.png'),
        title: 'Giao diện Chi tiết Lô Nông sản & Mốc Truy xuất',
        caption: 'Hiển thị dòng thời gian thu hoạch, kiểm định chất lượng và đơn vị vận chuyển.'
      },
      {
        img: getAsset('images/blockchain/image16.png'),
        title: 'Sơ đồ Chuỗi Cung ứng & Luồng Dữ liệu Khối',
        caption: 'Mô hình kết nối các bên tham gia: Nhà vườn, Đơn vị vận chuyển, Siêu thị và Người tiêu dùng.'
      },
      {
        img: getAsset('images/blockchain/image15.png'),
        title: 'Mô-đun Tạo Mã QR Theo Từng Lô Hàng',
        caption: 'Cơ chế gắn mã QR tương ứng mã Hash Blockchain duy nhất cho từng gói sản phẩm.'
      },
      {
        img: getAsset('images/blockchain/image2.png'),
        title: 'Kiến trúc Hệ thống Phân tán Smart Contract',
        caption: 'Cấu trúc các hợp đồng thông minh đảm bảo tính toàn vẹn và bất biến của dữ liệu nông sản.'
      }
    ]
  },
  {
    id: 'aws-cloud',
    title: 'Kiến Trúc Hạ Tầng Mạng Đa VPC & AWS Cloud Services',
    englishTitle: 'AWS Multi-VPC Network Architecture & Peering',
    category: 'web-cloud',
    role: 'Cloud Infrastructure Engineer',
    shortDescription: 'Thiết kế, định tuyến và cấu hình hạ tầng mạng đa vùng AWS với 3 VPC liên kết Peering / Transit Gateway, máy chủ EC2 Windows Server và chính sách bảo mật đa tầng.',
    coverImage: getAsset('images/cloud/image6.png'),
    technologies: ['AWS VPC', 'VPC Peering', 'Transit Gateway', 'Route Tables', 'Internet Gateway', 'EC2 Windows Server', 'Security Groups', 'IIS Web Server', 'PowerShell'],
    problem: 'Thiết lập mô hình mạng doanh nghiệp mở rộng gồm nhiều phân vùng độc lập (BDU, BDU-CMU, BDU-BCT) nhưng vẫn đảm bảo giao tiếp an toàn, bảo mật và hiệu quả.',
    approach: 'Tạo lập 3 VPC riêng biệt kèm Subnets và Internet Gateways. Cấu hình định tuyến (Route Tables) trỏ ra Internet và thiết lập kết nối Peering / Transit Gateway giữa các VPC. Khởi tạo các máy chủ EC2 Windows Server Core, cấu hình Security Groups (HTTP, SSH, MySQL), viết kịch bản PowerShell tắt tường lửa nội bộ và chạy kiểm thử Ping liên mạng.',
    myRole: 'Tự tay thiết kế và cấu hình toàn bộ VPC, Subnet, Route Table, Peering Connection, Transit Gateway, máy chủ EC2 và cài đặt dịch vụ IIS Web Server.',
    result: 'Hệ thống hạ tầng mạng AWS vận hành ổn định, thông tuyến 100% giữa 3 VPC thông qua Peering và Transit Gateway với bảng Resource Map trực quan.',
    lessons: 'Làm chủ tư duy kiến trúc mạng đám mây, phân bổ dải IP (CIDR block), tối ưu đường truyền nội bộ và kiểm soát an ninh đa tầng trên AWS.',
    gallery: [
      {
        img: getAsset('images/cloud/image6.png'),
        title: 'Sơ đồ Tổng thể VPC Resource Map trên AWS',
        caption: 'Bản đồ trực quan hiển thị mối quan hệ giữa VPC, Subnets, Route Tables và Internet Gateways.'
      },
      {
        img: getAsset('images/cloud/image23.png'),
        title: 'Cấu hình Peering Connection & Transit Gateway',
        caption: 'Thiết lập liên kết định tuyến giữa VPC chính (BDU) với các VPC vệ tinh (BDU-CMU, BDU-BCT).'
      },
      {
        img: getAsset('images/cloud/image16.png'),
        title: 'Kiểm thử Kết nối Liên Mạng (Cross-VPC Ping Test)',
        caption: 'Minh chứng dòng lệnh kiểm tra kết nối ICMP thành công giữa các địa chỉ IP của các VPC khác nhau.'
      },
      {
        img: getAsset('images/cloud/image8.png'),
        title: 'Khởi tạo & Cấu hình Máy chủ EC2 Windows Server',
        caption: 'Quản lý trạng thái khởi chạy máy chủ, gán IP công cộng và cấu hình Inbound Rules cho Remote Desktop.'
      },
      {
        img: getAsset('images/cloud/image25.png'),
        title: 'Cài đặt Dịch vụ Máy chủ Web IIS & Security Groups',
        caption: 'Thêm Roles & Features IIS và thiết lập luật phân quyền Inbound/Outbound cho Web và Database.'
      },
      {
        img: getAsset('images/cloud/image15.png'),
        title: 'Bảng Định tuyến Route Table chi tiết',
        caption: 'Quy tắc định tuyến traffic 0.0.0.0/0 qua Internet Gateway và định tuyến các dải IP nội bộ qua Peering.'
      }
    ]
  },
  {
    id: 'thcs-lms',
    title: 'Phần Mềm Quản Lý Học Tập THCS (HCI & UI/UX Design)',
    englishTitle: 'Secondary School LMS - Human Computer Interaction UI/UX',
    category: 'ui-ux',
    role: 'UI/UX Researcher & Product Designer',
    shortDescription: 'Nghiên cứu tương tác người máy (HCI) và thiết kế hệ thống quản lý học tập trường THCS với sổ điểm điện tử, điểm danh thông minh và trải nghiệm người dùng tối ưu.',
    coverImage: getAsset('images/thcs/image3.jpeg'),
    technologies: ['HCI Principles', 'UI/UX Design', 'Wireframing', 'User Flow', 'Figma', 'Usability Testing'],
    problem: 'Các phần mềm quản lý trường học truyền thống thường có giao diện phức tạp, nhiều thao tác rườm rà khiến giáo viên và học sinh mất nhiều thời gian nhập liệu và tra cứu.',
    approach: 'Áp dụng các nguyên lý Tương tác Người - Máy (HCI): xây dựng chân dung người dùng (Personas), sơ đồ phân cấp thông tin và luồng thao tác trực quan. Thiết kế giao diện phẳng, tối giản thao tác nhập điểm, điểm danh lớp học, gửi bài tập và xem thời khóa biểu.',
    myRole: 'Nghiên cứu trải nghiệm người dùng, phân tích yêu cầu nghiệp vụ giáo dục và thiết kế toàn bộ hệ thống Wireframes & UI Mockups.',
    result: 'Tạo ra bộ thiết kế phần mềm hoàn chỉnh, được đánh giá cao về tính dễ sử dụng (Usability) và giảm thiểu sai sót trong quy trình quản lý học đường.',
    lessons: 'Nắm vững tư duy lấy người dùng làm trung tâm (User-Centered Design) và ứng dụng nguyên tắc thị giác vào sản phẩm phần mềm thực tế.',
    gallery: [
      {
        img: getAsset('images/thcs/image3.jpeg'),
        title: 'Giao diện Đăng nhập & Xác thực Người dùng',
        caption: 'Màn hình đăng nhập phân quyền cho Ban giám hiệu, Giáo viên bộ môn và Học sinh/Phụ huynh.'
      },
      {
        img: getAsset('images/thcs/image1.jpg'),
        title: 'Trang Chủ Quản trị & Bảng Tổng hợp Học tập',
        caption: 'Bảng tin tổng quan thời khóa biểu, thông báo chung và tình hình chuyên cần của trường.'
      },
      {
        img: getAsset('images/thcs/image15.jpg'),
        title: 'Mô-đun Sổ Điểm Điện tử & Đánh giá Học sinh',
        caption: 'Giao diện nhập điểm trực quan, tự động tính trung bình môn và xếp loại học lực.'
      },
      {
        img: getAsset('images/thcs/image9.jpg'),
        title: 'Hệ thống Điểm danh & Theo dõi Chuyên cần',
        caption: 'Ghi nhận sĩ số lớp học hằng ngày và gửi thông báo vắng học tự động.'
      },
      {
        img: getAsset('images/thcs/image11.jpg'),
        title: 'Quản lý Bài tập & Nộp bài Trực tuyến',
        caption: 'Màn hình giao nhiệm vụ học tập của giáo viên và nộp bài làm của học sinh.'
      },
      {
        img: getAsset('images/thcs/image10.jpg'),
        title: 'Sơ đồ Luồng Tương tác Người dùng (User Flow)',
        caption: 'Kiến trúc luồng điều hướng giúp tối ưu hóa thao tác người dùng không bị nhầm lẫn.'
      }
    ]
  }
];

export const personalInfo = {
  name: 'Lê Đức Tài',
  title: 'Software Engineer',
  subtitles: [
    'Cloud Computing & Architecture (AWS)',
    'Full-Stack Web Development (React / Node / SQL)',
    'Applied AI & Machine Learning'
  ],
  bio: 'Kỹ sư phần mềm với thế mạnh phát triển hệ thống web quy mô, ứng dụng trí tuệ nhân tạo (Deep Learning & Computer Vision) và thiết kế hạ tầng điện toán đám mây an toàn, hiệu năng cao.',
  education: {
    school: 'Trường Đại học Bình Dương',
    faculty: 'Khoa Công nghệ Thông tin, Robot và Trí tuệ Nhân tạo',
    degree: 'Cử nhân / Kỹ sư Công nghệ Thông tin',
    period: '2022 - 2026'
  },
  highlights: [
    { value: '06+', label: 'Dự Án Hoàn Thiện', detail: 'Web, AI & Blockchain' },
    { value: '88.5%', label: 'Độ Chính Xác CNN', detail: 'Nhận diện khuôn mặt' },
    { value: '03 VPC', label: 'Hạ Tầng AWS Cloud', detail: 'Peering & Transit Gateway' },
    { value: 'Full-Stack', label: 'Kiến Trúc Triển Khai', detail: 'Microservices & Docker' }
  ],
  contact: {
    email: 'ductaionlinemini@gmail.com',
    github: 'https://github.com/DucTai1204',
    linkedin: 'https://linkedin.com',
    location: 'Bình Dương, Việt Nam'
  }
};
