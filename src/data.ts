import { Project, Skill, Service, Experience } from './types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'Telegram Shop Bot & WebApp',
    descriptionUz: 'Elegant va toʻliq avtomatlashtirilgan Telegram magʻazin boti. React-da yozilgan oʻrnatilgan WebApp orqali foydalanuvchilar qonuniy toʻlovlarni amalga oshiradi, mahsulotlarni filtrlaydi va buyurtma beradi.',
    descriptionEn: 'An elegant, automated Telegram shop bot. Integrated with a React-based WebApp, users can easily select products, configure options, and complete payments securely via click/payme.',
    category: 'bot',
    tech: ['React', 'Node.js', 'Aiogram', 'TailwindCSS', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/telegram-shop-webapp',
    demo: 'https://t.me/shox_shop_demo_bot',
    telegram: 'https://t.me/shox_shop_demo_bot',
    featured: true
  },
  {
    id: '2',
    title: 'EduSmart LMS Platform',
    descriptionUz: 'Oʻquv markazlari uchun moʻljallangan premium online taʼlim platformasi. Video darsliklar, uy vazifalarini tekshirish, talabalar reytingi va qulay boshqaruv paneli (Admin panel) mavjud.',
    descriptionEn: 'A premium learning management platform for educational centers. Features video courses, homework collection, interactive leaderboard, and a comprehensive admin dashboard.',
    category: 'web',
    tech: ['Next.js', 'React', 'TailwindCSS', 'Express.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/edusmart-lms',
    demo: 'https://edusmart-lms.vercel.app',
    featured: true
  },
  {
    id: '3',
    title: 'SaaS Analytics Dashboard',
    descriptionUz: 'Kriptovalyuta va moliyaviy aktivlarni tahlil qilish uchun moʻljallangan bento-grid uslubidagi premium analitika platformasi. Recharts vizual grafiklar va real-time API integratsiyasi.',
    descriptionEn: 'A high-performance SaaS analytics platform designed for crypto and financial markets. Built with responsive bento-grids, Recharts visualization, and real-time WebSocket APIs.',
    category: 'web',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Recharts', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/saas-dashboard',
    demo: 'https://saas-dashboard-shox.vercel.app',
    featured: true
  },
  {
    id: '4',
    title: 'Modern AI Copywriting Tool UI',
    descriptionUz: 'AI matn generatori va kontent rejalashtiruvchi uchun yaratilgan premium UI dizayni. Dark mode, murakkab animatsiyalar va zamonaviy glassmorphism uslubida.',
    descriptionEn: 'A high-fidelity modern UI/UX landing page and dashboard design for an AI copywriting tool. Optimized with intricate motion triggers, glassmorphic layout, and rich interactions.',
    category: 'uiux',
    tech: ['Figma', 'React', 'Framer Motion', 'TailwindCSS'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/ai-generator-ui',
    demo: 'https://ai-generator-shox.vercel.app',
    featured: false
  },
  {
    id: '5',
    title: 'Automated CRM Telegram Bot',
    descriptionUz: 'Kompaniyalar uchun mijozlar oqimi va buyurtmalarni boshqaruvchi premium Telegram CRM bot overlay. Tizim avtomatik tarzda Google Sheets va Trello bilan maʼlumot almashadi.',
    descriptionEn: 'A highly customized CRM system integrated with Telegram for business lead management. Synchronizes data automatically with Google Sheets, email reports, and Trello cards.',
    category: 'bot',
    tech: ['Python', 'Aiogram', 'Google Sheets API', 'Docker'],
    image: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/telegram-crm-bot',
    telegram: 'https://t.me/shox_crm_bot',
    featured: false
  },
  {
    id: '6',
    title: 'Portfolio Website Template',
    descriptionUz: 'Senior darajadagi dasturchilar uchun tayyorlangan ultra-minimalistik, yuqori tezlikda ishlovchi portfolio shabloni. Toʻliq moslashuvchan (responsive) va qulay.',
    descriptionEn: 'An ultra-minimalist, blazing fast portfolio starter template specifically tailored for fellow professional developers. Fully responsive and easily customisable.',
    category: 'uiux',
    tech: ['Next.js', 'TailwindCSS', 'TypeScript', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    github: 'https://github.com/shoxjaxon/portfolio-starter',
    demo: 'https://shoxjaxon-portfolio.vercel.app',
    featured: false
  }
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React.js', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'Next.js', level: 88, category: 'frontend' },
  { name: 'Tailwind CSS', level: 98, category: 'frontend' },
  { name: 'Framer Motion', level: 85, category: 'frontend' },
  { name: 'HTML5 & CSS3', level: 99, category: 'frontend' },
  { name: 'Redux Toolkit', level: 85, category: 'frontend' },

  // Backend
  { name: 'Node.js (Express)', level: 82, category: 'backend' },
  { name: 'Python (FastAPI / Django)', level: 85, category: 'backend' },
  { name: 'Aiogram (Telegram Bot)', level: 95, category: 'backend' },
  { name: 'PostgreSQL / MongoDB', level: 80, category: 'backend' },
  { name: 'REST APIs & WebSockets', level: 90, category: 'backend' },

  // Tools & Others
  { name: 'Git & GitHub', level: 92, category: 'tools' },
  { name: 'Figma (UI/UX)', level: 84, category: 'tools' },
  { name: 'Docker', level: 75, category: 'tools' },
  { name: 'Ubuntu / Linux Shell', level: 80, category: 'tools' },
  { name: 'Postman', level: 90, category: 'tools' },
  { name: 'Vercel / Docker Deploy', level: 88, category: 'tools' }
];

export const services: Service[] = [
  {
    id: 'telegram-bot',
    titleUz: 'Telegram Bot Yaratish',
    titleEn: 'Telegram Bot Development',
    descriptionUz: 'Biznesingiz yoki loyihangiz uchun toʻliq avtomatlashtirilgan, oʻrnatilgan WebApp-ga ega va xavfsiz toʻlov tizimlari UI integratsiya qilingan premium Telegram botlar.',
    descriptionEn: 'Fully automated, high-traffic Telegram bots with state-of-the-art WebApp experiences, Click/Payme secure payment gateways, and scalable backend workflows.',
    icon: 'Bot',
    featuresUz: [
      'Telegram WebApp (Mini Apps)',
      'Click / Payme / Stripe toʻlovlari',
      'Avtomatlashtirilgan CRM va bildirishnomalar',
      'Koʻp tillilik va Admin Panel boshqaruvi',
      'Yuqori yuklamalarga chidamlilik'
    ],
    featuresEn: [
      'Telegram WebApp (Mini Apps)',
      'Click / Payme / Stripe payment systems',
      'Automated CRM & push notifications',
      'Multi-language support & Admin panel',
      'High-performance production servers'
    ]
  },
  {
    id: 'web-dev',
    titleUz: 'Web Sayt Yaratish',
    titleEn: 'Web Application Development',
    descriptionUz: 'React va Next.js yordamida tezkor, Google qidiruv tizimlariga (SEO) optimallashgan, barcha qurilmalarga moslashuvchan (responsive) va zamonaviy web-saytlar.',
    descriptionEn: 'Blazing fast, SEO-optimized interactive web applications built with React, Next.js, and Express, emphasizing intuitive layouts and responsive fluidity.',
    icon: 'Code2',
    featuresUz: [
      'Single Page App (SPA) va SSR',
      'SEO (Search Engine Optimization)',
      'Mukammal maʼlumotlar xavfsizligi',
      'Interaktiv animatsiyalar',
      'Tuzilishi toza va oson kengayuvchi kod'
    ],
    featuresEn: [
      'Single Page App (SPA) & SSR',
      'Advanced Search Engine Optimization',
      'Robust data security structures',
      'Bespoke fluid layout animations',
      'Scalable and modular clean code'
    ]
  },
  {
    id: 'uiux-design',
    titleUz: 'UI/UX Dizayn Shaxsiylashtirish',
    titleEn: 'UI/UX Custom Design',
    descriptionUz: 'Foydalanuvchingiz ehtiyojidan kelib chiqib chizilgan minimalist, zamonaviy va foydalanishga juda qulay interfeys (Figma) va uni mukammal kodga koʻchirish.',
    descriptionEn: 'Tailor-made, minimalistic and exceptionally intuitive interface layouts drawn in Figma, emphasizing usability and seamless transition to interactive code.',
    icon: 'Palette',
    featuresUz: [
      'Foydalanuvchiga yoʻnaltirilgan dizayn',
      'Interaktiv Figma prototiplari',
      'Premium dark/light rejim drayverlari',
      'Uslubiy qoʻllanma (Style Guide)',
      'Zamonaviy bento va glassmorphism effektlar'
    ],
    featuresEn: [
      'User-centric journey structures',
      'Interactive Figma high-fidelity wireframes',
      'Premium custom dark/light system presets',
      'Systematic style guides & UI kits',
      'Modern micro-interactions & bento grids'
    ]
  }
];

export const experiences: Experience[] = [
  {
    period: '2024 - Hozirgi Vaqt',
    roleUz: 'Senior Full Stack & Bot Developer',
    roleEn: 'Senior Full Stack & Bot Developer',
    company: 'Frilans (Masofaviy)',
    descUz: 'Koʻplab bizneslar va startaplar uchun toʻlov tizimlari integratsiyalashgan Telegram WebApp loyihalarini, yuqori yuklamali API tizimlarini va foydalanuvchi interfeyslarini noldan ishlab chiqish.',
    descEn: 'Architecting end-to-end multi-user Telegram WebApp frameworks, real-time dashboards, and secure automated systems for various regional and international businesses.'
  },
  {
    period: '2023 - 2024',
    roleUz: 'Frontend Developer',
    roleEn: 'Frontend Developer',
    company: 'Digital Nexus Agency',
    descUz: 'Next.js va Tailwind CSS yordamida yirik elektron tijorat portallari va korporativ saytlar yaratish. Sayt tezkorligini dynamic importlar va caching orqali 40% ga tezlashtirish.',
    descEn: 'Developed scalable e-commerce microfrontends and corporate platforms using Next.js. Engineered responsive user structures and boosted core performance scores by 40%.'
  },
  {
    period: '2022 - 2023',
    roleUz: 'Telegram Bot & Automation Engineer',
    roleEn: 'Telegram Bot & Automation Engineer',
    company: 'Upwork & Local Clients',
    descUz: 'Python (Aiogram, Django) yordamida murakkab avtomatlashtirish botlari, Google Sheets/CRM integratsiyalari va koʻp tilli interaktiv bot loyihalarini topshirish.',
    descEn: 'Built specialized process automation agents, CRM sync tools, and web-scraping pipelines in Python, increasing client conversion rates by automated conversational tunnels.'
  }
];

export const translations = {
  uz: {
    navHome: 'Bosh sahifa',
    navAbout: 'Men haqimda',
    navSkills: 'Koʻnikmalar',
    navProjects: 'Loyihalar',
    navServices: 'Xizmatlar',
    navContact: 'Aloqa',
    
    heroGreeting: 'Assalomu alaykum, men',
    heroSub: 'Noyob gʻoyalarni mukammal Telegram WebApp va yuqori darajadagi zamonaviy veb-saytlarga aylantiruvchi amaliyotchi dasturchi.',
    heroCtaTalk: 'Bogʻlanish',
    heroCtaWork: 'Loyihalarim',
    
    aboutTitle: 'Men haqimda',
    aboutSubtitle: 'Katta muammolarni kichik, nafis yechimlarga boʻlishni yaxshi koʻraman.',
    aboutBio: 'Mening ismim Shohjahon Atayev. Men interaktiv frontend va tezyurar Telegram botlar sohasida 3 yildan ortiq tajribaga egaman. Men yaratgan har bir mahsulot mukammal kod sifati, foydalanishga oson interfeys (UI/UX) hamda yuqori xavfsizlik va tezlik bilan ajralib turadi. Men doimo eng yangi standartlar bilan ishlashga harakat qilaman.',
    aboutStatExp: 'Yillik Tajriba',
    aboutStatProj: 'Muvaffaqiyatli Loyihalar',
    aboutStatCoffee: 'Krujka Qahva',
    aboutStatClients: 'Mamnun Mijozlar',
    aboutTimelineTitle: 'Tajriba Yoʻli',
    
    skillsTitle: 'Koʻnikmalarim',
    skillsSubtitle: 'Texnologiyalar bilan ishlash koʻrsatkichlarim va bilimlar darajasi.',
    skillsCatFrontend: 'Frontend Dasturlash',
    skillsCatBackend: 'Backend & Bot',
    skillsCatTools: 'Asboblar & Platformalar',
    
    projectsTitle: 'Tanlangan Loyihalar',
    projectsSubtitle: 'Mening eng soʻnggi va sifatli ishlangan amaliy ishlarim.',
    projectsFilterAll: 'Barchasi',
    projectsFilterWeb: 'Veb Loyihalar',
    projectsFilterBot: 'Telegram Botlar',
    projectsFilterUi: 'Dizayn UI/UX',
    projectsCode: 'Kodini koʻrish',
    projectsDemo: 'Jonli namoyish',
    projectsBot: 'Telegramda ochish',
    
    servicesTitle: 'Men taklif etadigan xizmatlar',
    servicesSubtitle: 'Sizning loyihangizni yuqori darajada amalga oshirishga koʻmaklashaman.',
    servicesOrder: 'Loyihani buyurish',
    
    contactTitle: 'Aloqaga Chiqish',
    contactSubtitle: 'Savollaringiz bormi yoki yangi loyiha boshlamoqchimisiz? Menga yozing!',
    contactFormName: 'Toʻliq ismingiz',
    contactFormEmail: 'Email manzilingiz',
    contactFormSubject: 'Mavzu',
    contactFormMsg: 'Xabaringiz matni',
    contactFormSend: 'Xabarni yuborish',
    contactFormSending: 'Yuborilmoqda...',
    contactFormSuccess: 'Sizning xabaringiz muvaffaqiyatli yuborildi! Tez orada javob beraman.',
    contactFormError: 'Xatolik yuz berdi. Iltimos keyinroq qayta urinib koʻring.',
    contactInfoText: 'Muloqot uchun bevosita tarmoqlar:',
    contactDirectTelegram: 'Telegramga oʻtish',
    contactDirectEmail: 'Email yuborish',
    
    footerCopyright: 'Barcha huquqlar himoyalangan.'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navServices: 'Services',
    navContact: 'Contact',
    
    heroGreeting: "Hello, I am",
    heroSub: 'A passionate developer specializing in converting concepts to perfect Telegram WebApps and high-performance, modern websites.',
    heroCtaTalk: 'Let’s Talk',
    heroCtaWork: 'View Work',
    
    aboutTitle: 'About Me',
    aboutSubtitle: 'I split complex architectural challenges into simple, elegant digital systems.',
    aboutBio: 'My name is Shohjahon Atayev. I carry over 3 years of professional experience building frontend animations, React dashboards, and high-traffic Telegram bot applications. Every line of code is formatted with precision, optimized for fluid UI animations, high response speed, and secure state handling.',
    aboutStatExp: 'Years Experience',
    aboutStatProj: 'Projects Completed',
    aboutStatCoffee: 'Cups of Coffee',
    aboutStatClients: 'Happy Clients',
    aboutTimelineTitle: 'My Career Journey',
    
    skillsTitle: 'Technical Skills',
    skillsSubtitle: 'My proficiency and actual field application metrics in various systems.',
    skillsCatFrontend: 'Frontend Eng',
    skillsCatBackend: 'Backend & Automation',
    skillsCatTools: 'Tools & Ecosystem',
    
    projectsTitle: 'Selected Projects',
    projectsSubtitle: 'Examine my high-quality, actual field implementations and design portfolios.',
    projectsFilterAll: 'All Works',
    projectsFilterWeb: 'Web Apps',
    projectsFilterBot: 'Telegram Bots',
    projectsFilterUi: 'UI/UX Kits',
    projectsCode: 'Source Code',
    projectsDemo: 'Live Preview',
    projectsBot: 'Open Telegram',
    
    servicesTitle: 'My Services',
    servicesSubtitle: 'I provide top-tier production level support to materialize your business goals.',
    servicesOrder: 'Order Service',
    
    contactTitle: 'Get In Touch',
    contactSubtitle: 'Got analytical questions or a brand new framework concept? Pitch me your idea!',
    contactFormName: 'Full Name',
    contactFormEmail: 'Email Address',
    contactFormSubject: 'Subject',
    contactFormMsg: 'Your Message',
    contactFormSend: 'Send Message',
    contactFormSending: 'Sending message...',
    contactFormSuccess: 'Thank you! Your message was sent successfully. I will get back to you shortly.',
    contactFormError: 'An error occurred during transaction. Please try again later.',
    contactInfoText: 'Direct professional channels:',
    contactDirectTelegram: 'Chat on Telegram',
    contactDirectEmail: 'Send Email',
    
    footerCopyright: 'All rights reserved.'
  }
};
