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
    github: 'https://github.com/DucTai1204/edu-cert-platform',
    shortDescription: 'Hệ sinh thái học trực tuyến toàn diện theo kiến trúc Microservices, tích hợp giám sát thi bằng AI (Proctoring) và cấp phát chứng chỉ số định danh UUID chống giả mạo.',
    coverImage: getAsset('images/elearning/image60.jpg'),
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'Docker', 'AWS EC2', 'AWS RDS', 'AI Proctoring', 'JWT'],
    problem: 'Các hệ thống đào tạo trực tuyến truyền thống thường gặp hai lỗ hổng lớn: thiếu cơ chế giám sát liêm chính trong quá trình thi cử dẫn đến gian lận, và chứng chỉ hoàn thành khóa học dạng file ảnh/PDF dễ bị chỉnh sửa giả mạo, làm suy giảm uy tín của các chứng nhận online đối với nhà tuyển dụng.',
    approach: 'Nghiên cứu và thiết kế hệ sinh thái khép kín phân tách thành các microservices độc lập: LMS Core (quản lý bài giảng video, bài tập, câu hỏi), AI Proctoring Service (kết nối webcam người học, áp dụng mô hình thị giác máy tính phát hiện hành vi rời mắt, có người thứ hai hoặc chuyển tab bất thường) và Certification Service (tự động ký số, sinh mã định danh UUID duy nhất cho từng chứng chỉ có thể đối soát công khai qua API). Toàn bộ hệ thống được đóng gói container bằng Docker và triển khai trên AWS EC2 với cơ sở dữ liệu phân tán AWS RDS MySQL.',
    myRole: 'Chủ trì thiết kế kiến trúc hệ thống tổng thể, xây dựng toàn bộ backend RESTful API cho luồng thi trực tuyến và cấp chứng chỉ số, tích hợp dịch vụ AI Proctoring qua WebSocket/WebRTC và cấu hình hạ tầng mạng AWS (VPC, Security Groups, EC2, RDS).',
    result: 'Nền tảng vận hành trơn tru với độ trễ phản hồi dưới 120ms, module AI Proctoring bắt chính xác các vi phạm trong phòng thi đạt độ nhạy trên 90%, cấp phát và tra cứu chứng chỉ tức thì qua mã UUID.',
    lessons: 'Nắm vững tư duy phân tách Microservices, tối ưu hóa giao tiếp thời gian thực giữa client-server và triển khai cụm dịch vụ an toàn trên nền tảng đám mây AWS.',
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
    github: 'https://github.com/DucTai1204/tech-cart-ecommerce',
    shortDescription: 'Nền tảng thương mại điện tử chuyên sâu thiết bị công nghệ với giỏ hàng tối ưu, cơ sở dữ liệu quan hệ chuẩn 3NF và dashboard quản trị số liệu thời gian thực.',
    coverImage: getAsset('images/ecommerce/image65.jpg'),
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'AWS VPC', 'Tailwind CSS', 'RESTful API', 'Bcrypt', 'JWT'],
    problem: 'Phát triển một website thương mại điện tử có khả năng quản lý danh mục sản phẩm đồ công nghệ phức tạp với nhiều biến thể cấu hình (RAM, CPU, Ổ cứng, Màu sắc), đồng thời đảm bảo tính toàn vẹn dữ liệu khi nhiều người dùng cùng đặt hàng và thanh toán đồng thời.',
    approach: 'Thiết kế cơ sở dữ liệu quan hệ chuẩn hóa cao (3NF) trên MySQL gồm các bảng Users, Products, ProductVariants, Categories, Orders, OrderItems và Payments, sử dụng Foreign Keys và Indexes tối ưu hóa tốc độ truy vấn. Xây dựng backend RESTful API bằng Express.js với cơ chế xác thực JWT, mã hóa mật khẩu Bcrypt, kiểm soát phân quyền RBAC (Khách hàng, Nhân viên, Quản trị viên) và quản lý giỏ hàng thông minh với Redis cache/session.',
    myRole: 'Phụ trách toàn bộ khâu thiết kế lược đồ quan hệ CSDL (ERD), viết các API nghiệp vụ giỏ hàng, đặt hàng, xử lý tồn kho tự động khi thanh toán và cấu hình bảo mật hạ tầng mạng AWS VPC.',
    result: 'Website hoàn thiện đầy đủ luồng mua sắm từ duyệt sản phẩm, lọc theo cấu hình, quản lý giỏ hàng đến thanh toán an toàn. Bảng điều khiển Admin cung cấp thống kê doanh thu, tình trạng đơn hàng và lượng tồn kho chính xác 100%.',
    lessons: 'Nâng cao kỹ năng chuẩn hóa CSDL quan hệ, xử lý transaction an toàn trong thương mại điện tử và tối ưu hiệu năng API.',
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
    id: 'agri-trace',
    title: 'Hệ Thống Truy Xuất Nguồn Gốc Nông Sản Với Blockchain',
    englishTitle: 'Agri-Trace: Blockchain-based Supply Chain Tracking',
    category: 'blockchain',
    role: 'Blockchain & Frontend Developer',
    shortDescription: 'Giải pháp truy xuất minh bạch nguồn gốc chuỗi cung ứng nông sản theo lô hàng, sử dụng Hợp đồng thông minh (Smart Contract) và mã QR cho người tiêu dùng.',
    coverImage: getAsset('images/blockchain/image17.png'),
    technologies: ['Blockchain', 'Smart Contracts', 'Web3.js', 'React', 'Node.js', 'QR Code Generator'],
    problem: 'Chuỗi cung ứng nông sản truyền thống phụ thuộc vào cơ sở dữ liệu tập trung dễ bị can thiệp sửa đổi dữ liệu xuất xứ, gây mất niềm tin của người tiêu dùng và khó khăn trong kiểm soát an toàn thực phẩm.',
    approach: 'Ứng dụng công nghệ sổ cái phân tán Blockchain để ghi nhận bất biến các sự kiện trong vòng đời nông sản (Gieo giống -> Chăm sóc -> Thu hoạch -> Đóng gói kiểm định -> Vận chuyển -> Phân phối). Xây dựng Smart Contract kiểm soát quyền ghi dữ liệu của từng bên tham gia và tự động sinh mã QR động cho từng lô hàng (Batch ID) để người dùng tra cứu toàn bộ hành trình bằng camera điện thoại.',
    myRole: 'Xây dựng giao diện web tra cứu tương tác, tích hợp thư viện Web3.js kết nối Smart Contract và phát triển mô-đun sinh mã QR định danh lô hàng.',
    result: 'Xây dựng thành công bản thử nghiệm chứng minh tính minh bạch 100%, bảo toàn vẹn dữ liệu xuất xứ nông sản và cung cấp giao diện tra cứu tức thì dưới 1 giây.',
    lessons: 'Hiểu rõ nguyên lý bất biến và phân tán của Blockchain, tối ưu luồng dữ liệu giữa Web truyền thống và mạng lưới Web3.',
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
    shortDescription: 'Thiết kế, định tuyến và cấu hình hạ tầng mạng đa vùng AWS với 3 VPC độc lập liên kết Peering / Transit Gateway, máy chủ EC2 Windows Server và chính sách bảo mật đa tầng.',
    coverImage: getAsset('images/cloud/image6.png'),
    technologies: ['AWS VPC', 'VPC Peering', 'Transit Gateway', 'Route Tables', 'Internet Gateway', 'EC2 Windows Server', 'Security Groups', 'IIS Web Server', 'PowerShell'],
    problem: 'Thiết kế mô hình mạng doanh nghiệp quy mô mở rộng gồm nhiều phân vùng độc lập (VPC BDU, VPC BDU-CMU, VPC BDU-BCT) nhằm cô lập các môi trường tài nguyên khác nhau nhưng vẫn đảm bảo giao tiếp an toàn, bảo mật cao và hiệu năng định tuyến tối ưu.',
    approach: 'Quy hoạch dải địa chỉ IP (CIDR Blocks) cho từng VPC đảm bảo không trùng lặp, cấu hình Subnets và Internet Gateways để cấp kết nối Internet cho các dịch vụ công cộng. Thiết lập liên kết VPC Peering và Transit Gateway kết nối trực tiếp các VPC với nhau, cập nhật các bảng định tuyến Route Tables định tuyến lưu lượng nội bộ an toàn. Khởi tạo các máy chủ EC2 Windows Server Core, cấu hình Security Groups mở cổng kiểm soát (HTTP: 80, SSH: 22, MySQL: 3306, RDP: 3389), cài đặt dịch vụ IIS Web Server và viết kịch bản PowerShell tự động hóa cấu hình tường lửa máy chủ.',
    myRole: 'Tự tay thiết kế và triển khai toàn bộ hạ tầng mạng AWS, viết kịch bản cấu hình máy chủ, thiết lập phân quyền Security Groups và thực hiện kiểm thử đo kiểm thông tuyến.',
    result: 'Hạ tầng AWS vận hành ổn định 100%, hệ thống định tuyến Peering & Transit Gateway thông suốt giữa 3 VPCs với thời gian trễ tối thiểu, đáp ứng tiêu chuẩn kiến trúc AWS Well-Architected.',
    lessons: 'Nắm vững tư duy quy hoạch mạng đám mây, bảo mật hạ tầng đa lớp và quản trị tài nguyên AWS chuyên sâu.',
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
    id: 'aws-three-tier',
    title: 'Ứng Dụng Ba Tầng Trên AWS: EC2, RDS & S3',
    englishTitle: 'Three-Tier Web Application on AWS',
    category: 'web-cloud',
    role: 'Backend & Cloud Engineer',
    github: 'https://github.com/DucTai1204/aws-three-tier-s3',
    shortDescription: 'Triển khai ứng dụng web theo kiến trúc ba tầng tách biệt trên AWS: tầng trình bày nginx, tầng ứng dụng FastAPI và tầng dữ liệu RDS MySQL kèm lưu trữ đối tượng S3.',
    coverImage: getAsset('images/aws-three-tier/minh-chung-1-tao-vpc.png'),
    technologies: ['FastAPI', 'Python', 'Docker', 'nginx', 'AWS EC2', 'AWS RDS MySQL', 'AWS S3', 'VPC', 'IAM Role'],
    problem: 'Một ứng dụng web đặt chung mọi thành phần trên một máy chủ sẽ phơi cơ sở dữ liệu ra Internet và không thể mở rộng từng tầng độc lập. Bài toán đặt ra là tách ứng dụng thành các tầng riêng biệt, giới hạn đường đi của lưu lượng giữa chúng và loại bỏ hoàn toàn việc nhúng cứng thông tin đăng nhập trong mã nguồn.',
    approach: 'Quy hoạch VPC với public subnet cho tầng trình bày và private subnet cho tầng ứng dụng cùng cơ sở dữ liệu. Áp dụng Security Group theo chuỗi: SG của backend chỉ chấp nhận lưu lượng đến từ SG của frontend, SG của RDS chỉ chấp nhận từ SG backend, không tầng nào bên trong mở ra 0.0.0.0/0. Backend đọc toàn bộ cấu hình từ biến môi trường và truy cập S3 bằng IAM Role gắn trực tiếp vào EC2 thay vì access key tĩnh. Cả hai tầng được đóng gói Docker kèm docker-compose để tái lập môi trường ở local.',
    myRole: 'Thiết kế sơ đồ mạng và phân tầng, viết REST API FastAPI xử lý upload ảnh lên S3, cấu hình RDS MySQL trong private subnet, thiết lập chuỗi Security Group và viết script backend-url.sh sinh cấu hình endpoint cho frontend lúc khởi động container.',
    result: 'Hệ thống chạy ổn định với cơ sở dữ liệu hoàn toàn không truy cập được từ Internet. Đổi địa chỉ backend không cần build lại image nhờ script cấu hình lúc khởi động. Không có thông tin đăng nhập nào nằm trong mã nguồn hay lịch sử Git.',
    lessons: 'Hiểu rõ cách Security Group tham chiếu lẫn nhau tạo nên ranh giới tin cậy giữa các tầng, và vì sao IAM Role luôn an toàn hơn access key tĩnh trong môi trường vận hành.',
    gallery: [
      { 
        img: getAsset('images/aws-three-tier/minh-chung-1-tao-vpc.png'), 
        title: 'Quy hoạch VPC & Dải Địa chỉ CIDR', 
        caption: 'Phân tách public subnet cho tầng trình bày và private subnet cho tầng ứng dụng, cơ sở dữ liệu.' 
      },
      { 
        img: getAsset('images/aws-three-tier/minh-chung-6-security-group.png'), 
        title: 'Chuỗi Security Group Giữa Các Tầng', 
        caption: 'SG backend chỉ nhận từ SG frontend, SG của RDS chỉ nhận từ SG backend - không mở công khai.' 
      },
      { 
        img: getAsset('images/aws-three-tier/minh-chung-3-ec2-backend.png'), 
        title: 'EC2 Tầng Ứng dụng Chạy FastAPI', 
        caption: 'Container backend trong private subnet, không có đường ra Internet trực tiếp.' 
      },
      { 
        img: getAsset('images/aws-three-tier/minh-chung-4-rds-mysql.png'), 
        title: 'RDS MySQL Trong Private Subnet', 
        caption: 'Tầng dữ liệu cô lập hoàn toàn, chỉ tiếp nhận kết nối từ tầng ứng dụng.' 
      },
      { 
        img: getAsset('images/aws-three-tier/minh-chung-5-s3-bucket.png'), 
        title: 'S3 Bucket Lưu Trữ Tệp Người Dùng', 
        caption: 'Backend truy cập bằng IAM Role gắn vào EC2, không dùng access key tĩnh.' 
      },
      { 
        img: getAsset('images/aws-three-tier/minh-chung-7-kiem-thu.png'), 
        title: 'Kiểm thử Thông tuyến Toàn Hệ thống', 
        caption: 'Xác nhận luồng đi từ trình duyệt qua nginx, FastAPI, tới RDS và S3 hoạt động đúng.' 
      }
    ]
  },
  {
    id: 'thcs-lms',
    title: 'Phần Mềm Quản Lý Học Tập THCS (HCI & UI/UX Design)',
    englishTitle: 'Secondary School LMS - Human Computer Interaction UI/UX',
    category: 'ui-ux',
    role: 'UI/UX Researcher & Product Designer',
    shortDescription: 'Nghiên cứu tương tác người - máy (HCI) và thiết kế hệ thống quản lý học tập trường THCS với sổ điểm điện tử, điểm danh thông minh và trải nghiệm người dùng tối ưu.',
    coverImage: getAsset('images/thcs/image3.jpeg'),
    technologies: ['HCI Principles', 'UI/UX Design', 'Wireframing', 'User Flow', 'Figma', 'Usability Testing'],
    problem: 'Giao diện các phần mềm quản lý trường học cũ thường phức tạp, thiếu tính nhất quán và thao tác rườm rà khiến giáo viên mất nhiều thời gian nhập điểm và quản lý học sinh.',
    approach: 'Ứng dụng các nguyên lý Tương tác Người - Máy (HCI): phân tích chân dung người dùng (Personas: Ban giám hiệu, Giáo viên, Học sinh/Phụ huynh), xây dựng sơ đồ phân cấp thông tin và luồng thao tác trực quan (User Flow). Thiết kế giao diện phẳng tối giản thao tác nhập điểm, điểm danh lớp học, gửi thông báo và xem thời khóa biểu.',
    myRole: 'Nghiên cứu trải nghiệm người dùng, phân tích yêu cầu nghiệp vụ giáo dục và thiết kế toàn bộ hệ thống Wireframes & UI Mockups.',
    result: 'Bộ thiết kế phần mềm đạt độ khả dụng cao (High Usability), giảm hơn 40% số bước thao tác so với quy trình cũ và nhận được phản hồi tích cực trong thử nghiệm.',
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
  },
  {
    id: 'face-recognition',
    title: 'Hệ Thống Nhận Diện Khuôn Mặt Với MTCNN & Custom CNN',
    englishTitle: 'Facial Recognition System with MTCNN & CNN',
    category: 'ai-ml',
    role: 'AI / Machine Learning Engineer',
    github: 'https://github.com/DucTai1204/face-recognition',
    shortDescription: 'Mô hình Deep Learning nhận diện khuôn mặt tự động với pipeline phát hiện MTCNN, kỹ thuật tăng cường dữ liệu và kiến trúc mạng CNN đạt độ chính xác 88.5%.',
    coverImage: getAsset('images/face/image25.png'),
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MTCNN', 'NumPy', 'Matplotlib', 'Scikit-Learn'],
    problem: 'Bài toán nhận diện chính xác các cá nhân trong điều kiện ảnh chụp thực tế có độ biến thiên cao về góc nghiêng khuôn mặt, điều kiện ánh sáng thay đổi và số lượng dữ liệu ảnh huấn luyện ban đầu có giới hạn.',
    approach: 'Xây dựng pipeline thị giác máy tính chuyên sâu: (1) Ứng dụng MTCNN (Multi-task Cascaded Convolutional Networks) với 3 mạng P-Net, R-Net, O-Net để tự động phát hiện các điểm mốc (landmarks) mắt, mũi, miệng, căn chỉnh góc xoay và cắt chuẩn kích thước khuôn mặt 160x160. (2) Áp dụng kỹ thuật Data Augmentation (xoay góc ±15 độ, lật ngang, cân bằng độ sáng histogram) để nhân rộng tập dữ liệu và chống hiện tượng Overfitting. (3) Thiết kế kiến trúc Custom CNN đa tầng tích hợp các khối Conv2D, Batch Normalization, Max Pooling, Dropout (0.5) và hàm kích hoạt Softmax ở tầng phân loại cuối.',
    myRole: 'Thực hiện độc lập toàn bộ quy trình: thu thập & tiền xử lý dữ liệu ảnh, xây dựng kiến trúc mạng nơ-ron bằng TensorFlow/Keras, tối ưu hàm mất mát Categorical Crossentropy, tinh chỉnh bộ tối ưu Adam và đánh giá mô hình.',
    result: 'Mô hình hội tụ xuất sắc sau 50 epochs, đạt độ chính xác phân loại 88.5% trên tập dữ liệu kiểm thử (test set) độc lập, thời gian suy luận (inference) cực nhanh dưới 50ms/khung hình đáp ứng ứng dụng thời gian thực.',
    lessons: 'Làm chủ quy trình xây dựng mô hình Deep Learning từ đầu, xử lý các thách thức của tập dữ liệu nhỏ và tối ưu hóa siêu tham số mô hình.',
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
  }
];

export const personalInfo = {
  name: 'Lê Đức Tài',
  title: 'Software Engineer',
  subtitles: [
    'Full-Stack Web Development (React / Node / SQL)',
    'Cloud Computing & Architecture (AWS)',
    'Applied AI & Machine Learning'
  ],
  bio: 'Kỹ sư phần mềm với thế mạnh phát triển hệ thống web quy mô và thiết kế hạ tầng điện toán đám mây an toàn, hiệu năng cao, bên cạnh đó ứng dụng trí tuệ nhân tạo vào các bài toán thực tế.',
  education: {
    school: 'Trường Đại học Bình Dương',
    faculty: 'Khoa Công nghệ Thông tin, Robot và Trí tuệ Nhân tạo',
    degree: 'Cử nhân / Kỹ sư Công nghệ Thông tin',
    period: '2022 - 2026',
    gpa4: '3.34 / 4.0',
    gpa10: '8.07 / 10.0',
    rank: 'Loại Giỏi'
  },
  highlights: [
    { value: '07+', label: 'Dự Án Hoàn Thiện', detail: 'Web, Cloud & Blockchain' },
    { value: '03 Tầng', label: 'Kiến Trúc Ứng Dụng', detail: 'EC2, RDS MySQL & S3 trên AWS' },
    { value: '03 VPC', label: 'Hạ Tầng AWS Cloud', detail: 'Peering & Transit Gateway' },
    { value: 'GPA 3.34', label: 'Thành Tích Học Tập', detail: '8.07/10 (Loại Giỏi)' }
  ],
  contact: {
    email: 'ductaionlinemini@gmail.com',
    github: 'https://github.com/DucTai1204',
    linkedin: 'https://linkedin.com',
    location: 'Bình Dương, Việt Nam'
  }
};
