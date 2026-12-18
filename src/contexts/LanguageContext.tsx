import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: 'ar' | 'en';
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

const translations = {
  ar: {
    // Navigation
    home: "الرئيسية",
    skills: "المهارات",
    portfolio: "الأعمال",
    certifications: 'الشهادات',
    gallery: 'المعرض',
    contact: "تواصل",
    contactMe: "تواصل معي",

    // Hero Section
    hello: 'م. أبواليزيد حاتم',
    heroDescription: 'مطور ومصمم مواقع محترف بخبرة تزيد عن عامين في إنشاء تجارب رقمية مبتكرة وعالية الأداء تجمع بين الإبداع والوظائف.',
    viewPortfolio: 'عرض الأعمال',

    // Skills Section
    skillsTitle: "مهاراتي وخبراتي",
    skillsDescription: "مجموعة متنوعة من المهارات التقنية والإبداعية اكتسبتها خلال مسيرتي المهنية.",
    frontEndDev: "تطوير الواجهات الأمامية",
    frontEndDesc: "خبرة متقدمة في HTML5 وCSS3 وJavaScript وأطر العمل الحديثة مثل React وVue.js.",
    backEndDev: "تطوير الواجهات الخلفية",
    backEndDesc: "بناء أنظمة متينة باستخدام Node.js وExpress وPHP وقواعد بيانات متنوعة.",
    uiDesign: "تصميم واجهات المستخدم",
    uiDesignDesc: "تصميم واجهات جذابة وسهلة الاستخدام مع التركيز على تجربة المستخدم.",
    technicalSkills: "مهاراتي التقنية",

    // Portfolio Section
    portfolioTitle: "معرض أعمالي",
    portfolioDescription: "مجموعة مختارة من المشاريع التي طورتها وصممتها.",
    all: 'الكل',
    webDevelopment: "تطوير الويب",
    mobileApps: "تطبيقات الهاتف",
    uiDesignCategory: "تصميم واجهات المستخدم",
    viewMore: "عرض المزيد من المشاريع",
    'commercial-sites': 'مواقع تجارية',
    'web-apps': 'تطبيقات ويب',
    'personal-sites': 'مواقع شخصية',
    'edu-platforms': 'منصات تعليمية',
    'entertainment-sites': 'مواقع ترفيهية',
    'sports-sites': 'مواقع رياضية',
    'data-analysis-sites': 'تحليل بيانات',
    'ai-apps': 'تطبيقات ذكاء اصطناعي',
    'blog': 'المدونة',
    loadMore: 'تحميل المزيد من المشاريع',

    // Projects
    ecommercePlatform: "منصة تجارة إلكترونية",
    ecommerceDesc: "منصة تسوق متكاملة عبر الإنترنت، بمدفوعات آمنة وإدارة متقدمة للمخزون.",
    foodDeliveryApp: "تطبيق توصيل الطعام",
    foodDeliveryDesc: "تطبيق لطلب الطعام وتوصيله، مع تتبع مباشر وخيارات دفع متعددة.",
    analyticsBoard: "لوحة تحليلات البيانات",
    analyticsBoardDesc: "لوحة تحكم عصرية تعرض بيانات الأعمال والتحليلات بصريًا.",
    educationalPlatform: "منصة تعليمية",
    educationalDesc: "منصة متكاملة للتعلم عبر الإنترنت، مع إدارة للدورات ومحتوى تفاعلي.",
    fitnessApp: "تطبيق لياقة بدنية",
    fitnessDesc: "تطبيق لمتابعة التمارين والتغذية مع تحليلات متقدمة للأداء.",
    bankingApp: "تطبيق مصرفي",
    bankingDesc: "تصميم واجهة لتطبيق مصرفي يركز على سهولة الاستخدام والأمان.",

    // Contact Section
    contactTitle: "تواصل معي",
    contactDescription: "هل لديك مشروع ترغب في مناقشته؟ يسعدني سماع أفكارك والتعاون معك.",
    sendMessage: "أرسل رسالة",
    fullName: "الاسم الكامل",
    name: 'الاسم',
    email: "البريد الإلكتروني",
    subject: "الموضوع",
    message: "الرسالة",
    messageSubject: "موضوع الرسالة",
    writeMessage: "اكتب رسالتك هنا...",
    sendMessageBtn: "إرسال الرسالة",
    contactInfo: "معلومات التواصل",
    emailLabel: "البريد الإلكتروني",
    phone: "الهاتف",
    location: "الموقع",
    followMe: "تابعني",
    locationText: "دسوق، كفر الشيخ",

    // Footer
    footerDescription: "مطور ومصمم مواقع محترف أقدم حلولًا رقمية مبتكرة وفعالة لمختلف المشاريع.",
    quickLinks: "روابط سريعة",
    services: "الخدمات",
    webDev: "تطوير الويب",
    mobileAppsService: "تطبيقات الهاتف",
    uiDesignService: "تصميم واجهات المستخدم",
    techConsulting: "استشارات تقنية",
    allRightsReserved: "جميع الحقوق محفوظة.",
    privacyPolicy: "سياسة الخصوصية",
    termsConditions: "الشروط والأحكام",
    heroBadge: "مطور ويب متكامل",
    heroTitleName: "أنا المهندس أبواليزيد حاتم",
    heroTitleRole: "أنا مطور ويب متكامل",
    years: "سنوات",
    available: "متاح",
    sending: "جاري الإرسال...",
    messageSent: "تم إرسال الرسالة بنجاح!",
    messageFailed: "حدث خطأ أثناء إرسال الرسالة، يرجى المحاولة مرة أخرى.",
    whatsAppContact: "تواصل عبر واتساب",
    toggleTheme: "تغيير المظهر",
    toggleLanguage: "تغيير اللغة",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    pageTitle: "أبو اليزيد حاتم — مهندس برمجيات | معرض الأعمال",
  },
  en: {
    // Navigation
    home: 'Home',
    skills: 'Skills',
    portfolio: 'Portfolio',
    certifications: 'Certifications',
    gallery: 'Gallery',
    contact: 'Contact',
    contactMe: 'Contact Me',

    // Hero Section
    hello: "I'm Eng. Aboelyazed",
    heroDescription: 'Professional web developer and designer with over 2 years of experience in building innovative and high-performance digital experiences that combine creativity with functionality.',
    viewPortfolio: 'View Portfolio',

    // Skills Section
    skillsTitle: 'My Skills & Experience',
    skillsDescription: 'A diverse set of technical and creative skills acquired throughout my professional journey.',
    frontEndDev: 'Front-End Development',
    frontEndDesc: 'Advanced experience in HTML5, CSS3, JavaScript, and modern frameworks like React and Vue.js.',
    backEndDev: 'Back-End Development',
    backEndDesc: 'Building robust systems using Node.js, Express, PHP, and various databases.',
    uiDesign: 'UI Design',
    uiDesignDesc: 'Designing attractive and user-friendly interfaces with a strong focus on user experience.',
    technicalSkills: 'My Technical Skills',

    // Portfolio Section
    portfolioTitle: 'My Portfolio',
    portfolioDescription: 'A curated selection of projects I have developed and designed.',
    all: 'All',
    webDevelopment: 'Web Development',
    mobileApps: 'Mobile Applications',
    uiDesignCategory: 'UI Design',
    viewMore: 'View More Projects',
    'commercial-sites': 'E-commerce',
    'web-apps': 'Web Apps',
    'personal-sites': 'Personal',
    'edu-platforms': 'Education',
    'entertainment-sites': 'Entertainment',
    'sports-sites': 'Sports',
    'data-analysis-sites': 'Data Analysis',
    'ai-apps': 'AI',
    'blog': 'Blog',
    loadMore: 'Load More Projects',

    // Projects
    ecommercePlatform: 'E-Commerce Platform',
    ecommerceDesc: 'A full-featured online shopping platform with secure payments and advanced inventory management.',
    foodDeliveryApp: 'Food Delivery App',
    foodDeliveryDesc: 'A food ordering and delivery app with real-time tracking and multiple payment options.',
    analyticsBoard: 'Analytics Dashboard',
    analyticsBoardDesc: 'A modern dashboard UI for displaying business intelligence and data analytics in a visual way.',
    educationalPlatform: 'Educational Platform',
    educationalDesc: 'A complete online learning platform with course management and interactive content.',
    fitnessApp: 'Fitness App',
    fitnessDesc: 'An app to track workouts and nutrition with advanced performance analytics.',
    bankingApp: 'Banking App',
    bankingDesc: 'UI design for a banking app with focus on usability and security.',

    // Contact Section
    contactTitle: 'Contact Me',
    contactDescription: 'Have a project to discuss? I am excited to hear your ideas and collaborate with you',
    sendMessage: 'Send Message',
    fullName: 'Full Name',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    messageSubject: 'Message Subject',
    writeMessage: 'Write your message here...',
    sendMessageBtn: 'Send Message',
    contactInfo: 'Contact Information',
    emailLabel: 'Email',
    phone: 'Phone',
    location: 'Location',
    followMe: 'Follow Me',
    locationText: "Desouk, Kafr El-Sheikh",

    // Footer
    footerDescription: 'Professional web developer and designer providing innovative and effective digital solutions for various projects.',
    quickLinks: 'Quick Links',
    services: 'Services',
    webDev: 'Web Development',
    mobileAppsService: 'Mobile Applications',
    uiDesignService: 'UI Design',
    techConsulting: 'Technical Consulting',
    allRightsReserved: 'All rights reserved.',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    heroBadge: "Full-Stack Developer",
    heroTitleName: "I'm Eng. Aboelyazed",
    heroTitleRole: "I'm a Full-Stack Developer",
    years: "Years",
    available: "Available",
    sending: "Sending...",
    messageSent: "Your message was sent successfully!",
    messageFailed: "Something went wrong while sending your message. Please try again.",
    whatsAppContact: "Contact via WhatsApp",
    toggleTheme: "Toggle theme",
    toggleLanguage: "Toggle language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    pageTitle: "Aboelyazed Hatem — Software Engineer | Portfolio",
  }
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<'ar' | 'en'>(() => {
    const saved = localStorage.getItem('language');
    return (saved as 'ar' | 'en') || 'ar';
  });

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);

    // Update document direction
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  // Set initial direction
  React.useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.title = translations[language].pageTitle;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
