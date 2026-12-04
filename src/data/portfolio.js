// ============================================================
// DATA — Portfolio Content for Veekshan Rai
// ============================================================

export const personalInfo = {
  name: 'Veekshan Rai',
  role: 'Aspiring Full Stack Developer',
  about:
    'I am a passionate full stack developer focused on building modern, user-friendly web applications. I enjoy solving real-world problems using Java, Python, and web technologies. I am continuously improving my skills to become an expert developer and create impactful digital products.',
  resumeUrl: '/veekshan-rai.pdf',
};

export const education = [
  {
    id: 1,
    institution: 'SDM Degree College, Ujire',
    course: 'Bachelor of Computer Applications (BCA)',
    duration: '2022 – 2025',
    grade: 'CGPA: 7.5',
    description:
      'Comprehensive undergraduate program covering data structures, algorithms, web technologies, databases, Java, Python, and software engineering principles.',
    icon: '🎓',
    color: 'purple',
  },
  {
    id: 2,
    institution: 'Vani Pre-University College, Belthangady',
    course: 'Pre-University Course (PUC)',
    duration: 'Completed: 2022',
    grade: 'Percentage: 78%',
    description:
      'Completed pre-university education with a strong foundation in Computer Science.',
    icon: '🏫',
    color: 'cyan',
  },
];

export const projects = [
  {
    id: 5,
    title: 'Military Asset Tracker (MAT)',
    subtitle: 'Military Asset Management System',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate', 'MySQL', 'Vercel', 'Render', 'Aiven'],
    description:
      'Developed a full-stack Military Asset Tracker to manage and monitor military equipment, purchases, transfers, assignments, and expenditures. Implemented secure REST APIs using Java, Spring Boot, Spring Security, JWT authentication, Hibernate, and MySQL with role-based access control. Deployed on Vercel, Render, and Aiven.',
    liveUrl: 'https://military-asset-tracker-frontend.vercel.app/login',
    githubUrl: 'https://github.com/veekshan-rai/Military-Asset-Tracker-Backend',
    gradient: 'from-emerald-500 to-teal-600',
    glowColor: 'rgba(16,185,129,0.5)',
    emoji: '🛡️',
    year: '2026',
  },
  {
    id: 1,
    title: 'CashNest',
    subtitle: 'Finance Tracker',
    tech: ['Python', 'Django', 'Tailwind CSS'],
    description:
      'A personal finance management web application that helps users track income, expenses, and savings efficiently. Includes categorized transactions, real-time balance updates, and a clean dashboard UI.',
    liveUrl: '#',
    githubUrl: 'https://github.com/veekshan-rai/Finance-Tracker',
    gradient: 'from-purple-600 to-indigo-600',
    glowColor: 'rgba(168,85,247,0.5)',
    emoji: '💰',
    year: '2026',
  },
  {
    id: 2,
    title: 'QuickBite',
    subtitle: 'Food Delivery App',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A responsive food delivery web application that allows users to browse menus, view food items, and simulate ordering functionality with a user-friendly and attractive interface.',
    liveUrl: 'https://food-delivery-chi-neon.vercel.app/',
    githubUrl: 'https://github.com/veekshan-rai/Food-delivery',
    gradient: 'from-orange-500 to-pink-600',
    glowColor: 'rgba(249,115,22,0.5)',
    emoji: '🍔',
    year: '2026',
  },
  {
    id: 3,
    title: 'Trend Feet',
    subtitle: 'E-Commerce Website',
    tech: ['React', 'Tailwind CSS'],
    description:
      'A modern e-commerce platform featuring product listings, smooth UI, and an automatic image carousel for an enhanced user experience.',
    liveUrl: 'https://ig-ayush.github.io/Trendfeet-marketplace/',
    githubUrl: 'https://github.com/veekshan-rai/Trend-Feet',
    gradient: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(34,211,238,0.5)',
    emoji: '👟',
    year: '2025',
  },
  {
    id: 4,
    title: 'Recipe Book',
    subtitle: 'API-Powered Recipe App',
    tech: ['React', 'DummyJSON API', 'CSS'],
    description:
      'A responsive web application that provides cooking instructions and ingredient details using API integration, designed for simplicity and usability.',
    liveUrl: 'https://recipe-books.vercel.app/',
    githubUrl: 'https://github.com/veekshan-rai/Recipe-Book',
    gradient: 'from-green-500 to-teal-600',
    glowColor: 'rgba(34,197,94,0.5)',
    emoji: '🍳',
    year: '2025',
  },
];

export const certificates = [
  {
    id: 1,
    title: 'Full Stack Developer Course',
    issuer: 'Kodnest',
    date: '6 Months',
    imageKey: 'kodnest',
  },
  {
    id: 2,
    title: 'Web Development Certificate',
    issuer: 'CodelabSystems, Mangalore',
    date: '2025',
    imageKey: 'codelab1',
  },
];

export const social = {
  github: 'https://github.com/veekshan-rai',
  linkedin: 'https://www.linkedin.com/in/veekshan-rai-7172132a3/',
  email: 'veekshanrai716@gmail.com',
};

export const experience = [];

export const openSourceContributions = [
  {
    id: 5,
    repoOwner: 'veekshan-rai',
    repoName: 'Military-Asset-Tracker-Backend',
    description: 'feat(mat): Spring Boot REST APIs with JWT & role-based access control',
    url: 'https://github.com/veekshan-rai/Military-Asset-Tracker-Backend',
  },
  {
    id: 1,
    repoOwner: 'veekshan-rai',
    repoName: 'Finance-Tracker',
    description: 'feat(cashnest): Django personal finance tracking & income dashboard',
    url: 'https://github.com/veekshan-rai/Finance-Tracker',
  },
  {
    id: 2,
    repoOwner: 'veekshan-rai',
    repoName: 'Food-delivery',
    description: 'feat(quickbite): responsive food ordering interface & menu interaction',
    url: 'https://github.com/veekshan-rai/Food-delivery',
  },
  {
    id: 3,
    repoOwner: 'veekshan-rai',
    repoName: 'Trend-Feet',
    description: 'feat(store): modern React e-commerce shoe store with image carousel',
    url: 'https://github.com/veekshan-rai/Trend-Feet',
  },
  {
    id: 4,
    repoOwner: 'veekshan-rai',
    repoName: 'Recipe-Book',
    description: 'feat(recipe): API integration for recipe browsing & ingredient details',
    url: 'https://github.com/veekshan-rai/Recipe-Book',
  },
];

export const emailJS = {
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
  publicKey: 'YOUR_PUBLIC_KEY',
};

