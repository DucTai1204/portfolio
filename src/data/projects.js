export const projects = [
  {
    id: 'edu-cert',
    title: 'Edu-Cert Digital Platform',
    role: 'Full-stack Developer',
    shortDescription: 'An e-learning ecosystem with AI Proctoring and Blockchain-based UUID certificates.',
    image: '/images/elearning/image17.png',
    technologies: ['React', 'Node.js', 'AWS EC2', 'AWS RDS', 'Docker', 'AI/Proctoring'],
    problem: 'Traditional online courses suffer from a lack of verified skills and easy-to-fake certificates, making it hard for employers to trust online degrees.',
    approach: 'We built a closed ecosystem connecting Students, Instructors, and Employers. Using a Microservices architecture, we integrated AI to monitor exam behavior (Proctoring) and automatically generated digital certificates with UUIDs upon completion.',
    myRole: 'Architected the backend, configured the AWS infrastructure (VPC, EC2, RDS), and integrated the AI Proctoring service into the LMS module.',
    result: 'Successfully deployed a scalable platform that automates certificate issuance and provides employers with a direct portal to verify skills.',
    lessons: 'Learned how to design microservices and deploy them using Docker containers on AWS, ensuring high availability.',
    evidence: [
      { img: '/images/elearning/image40.png', caption: 'LMS Dashboard' },
      { img: '/images/elearning/image47.png', caption: 'Certificate Verification' }
    ]
  },
  {
    id: 'tech-cart',
    title: 'Tech-Cart E-Commerce',
    role: 'Backend Developer',
    shortDescription: 'A scalable electronics e-commerce store with full payment and cart features.',
    image: '/images/ecommerce/image47.png',
    technologies: ['React', 'Express', 'MySQL', 'AWS VPC', 'Tailwind CSS'],
    problem: 'Building a robust, scalable e-commerce platform that can handle complex product configurations, user roles, and order processing.',
    approach: 'Designed a normalized MySQL database for products, categories, orders, and users. Developed RESTful APIs for cart management and payment processing, and deployed the stack on AWS EC2 with RDS.',
    myRole: 'Designed the database schema, developed the backend APIs, and configured the AWS security groups and subnets.',
    result: 'Delivered a fully functional online store with seamless checkout and an intuitive admin dashboard for inventory management.',
    lessons: 'Deepened my understanding of database normalization and secure cloud deployment.',
    evidence: [
      { img: '/images/ecommerce/image48.png', caption: 'Product Details' },
      { img: '/images/ecommerce/image51.png', caption: 'Admin Dashboard' }
    ]
  },
  {
    id: 'face-recognition',
    title: 'Face Recognition AI',
    role: 'AI Researcher / Engineer',
    shortDescription: 'A Custom CNN model for facial classification with 88% accuracy.',
    image: '/images/face/image34.jpg', 
    technologies: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MTCNN'],
    problem: 'Accurately classifying faces from images with varying angles, lighting, and expressions using a limited dataset.',
    approach: 'Pre-processed images using MTCNN to detect and crop faces. Built a Convolutional Neural Network (CNN) with custom blocks, applied Data Augmentation to prevent overfitting, and fine-tuned hyperparameters.',
    myRole: 'Handled the entire machine learning pipeline from data collection and preprocessing to model architecture design and training.',
    result: 'Achieved an 88% accuracy rate on the test set, successfully recognizing 5 distinct individuals.',
    lessons: 'Gained hands-on experience in dealing with small datasets using data augmentation and learned the intricacies of CNN architectures.',
    evidence: [
      { img: '/images/face/image5.jpg', caption: 'MTCNN Pre-processing' },
      { img: '/images/face/image24.jpg', caption: 'Prediction Results' }
    ]
  },
  {
    id: 'agri-trace',
    title: 'Agri-Trace Blockchain',
    role: 'Blockchain Developer',
    shortDescription: 'Traceability of agricultural products using Blockchain and QR codes.',
    image: '/images/blockchain/image15.png',
    technologies: ['Blockchain', 'Web3', 'React', 'Node.js', 'QR Code'],
    problem: 'Lack of transparency and trust in agricultural supply chains leads to food safety concerns and counterfeiting.',
    approach: 'Developed a system that records every crucial step of the supply chain on a blockchain. Generated unique QR codes for each product batch for easy consumer verification.',
    myRole: 'Developed the smart contracts for tracking the product lifecycle and built the frontend interface for scanning QR codes.',
    result: 'Created a prototype that guarantees data immutability and provides consumers with verified product origins.',
    lessons: 'Learned how to integrate blockchain technology with traditional web applications to solve real-world trust issues.',
    evidence: [
      { img: '/images/blockchain/image16.png', caption: 'Supply Chain Flow' }
    ]
  }
];
