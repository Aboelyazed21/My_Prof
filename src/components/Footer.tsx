import React from 'react';
import { FaGithub, FaWhatsapp } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { useLanguage } from '../contexts/LanguageContext';
import { FooterGlitch } from './effects/FooterGlitch';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  
  // دالة لجلب السنة الحالية تلقائياً
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white pb-16">
      <FooterGlitch />
      <div className="container mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <button
              onClick={() => scrollToSection('home')}
              className="shine-text shine-text--soft text-2xl font-bold mb-6 block hover:scale-105 transition-transform duration-300"
            >
              Aboelyazed Hatem
            </button>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              {t('footerDescription')}
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: FaGithub, href: 'https://github.com/Aboelyazed21', color: 'hover:text-white' },
                { Icon: FaWhatsapp, href: 'https://wa.me/201060965014', color: 'hover:text-green-400' },
                { Icon: FiMail, href: 'mailto:aboalazedhatem@gmail.com', color: 'hover:text-blue-400' }
              ].map(({ Icon, href, color }, index) => (
                <a
                  key={index}
                  href={href}
                  className={`w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 ${color} transition-all duration-300 transform hover:scale-110 hover:bg-gray-700`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">{t('services')}</h3>
            <ul className="space-y-3">
              {[
                t('webDev'),
                t('mobileAppsService'),
                t('uiDesignService'),
                t('techConsulting')
              ].map((service, index) => (
                <li key={index}>
                  <span className="text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer hover:translate-x-1 transform block">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section - تم التعديل هنا لتوسيط العناصر وإضافة السنة التلقائية */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col items-center justify-center space-y-4">
          <p className="text-gray-400 text-sm text-center">
            © {currentYear} Aboelyazed Hatem. {t('allRightsReserved')}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a
              href="https://github.com/Aboelyazed21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              GitHub
            </a>
            <span className="text-gray-600">|</span>
            <a
              href="https://wa.me/201060965014"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};