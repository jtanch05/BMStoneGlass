import React from 'react';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from './CookieConsent';
import { motion } from 'motion/react';
import { ChevronUp } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [showWhatsappLabel, setShowWhatsappLabel] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setShowWhatsappLabel(true);
      window.setTimeout(() => setShowWhatsappLabel(false), 1500);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-grow"
      >
        {children}
      </motion.main>
      <Footer />
      <CookieConsent />

      {/* Floating Buttons Column */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        {/* Scroll to Top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-secondary hover:scale-110 transition-all duration-300 ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          <ChevronUp size={20} />
        </button>

        {/* WhatsApp */}
        <div className="relative flex items-center">
          <span className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-secondary text-sm px-5 py-2 rounded-full border border-primary/10 shadow-md whitespace-nowrap transition-all duration-300 ${
            showWhatsappLabel ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
          }`}>
            Contact us
          </span>
          <span
            aria-hidden="true"
            className={`absolute right-full mr-1 top-1/2 -translate-y-1/2 w-3 h-3 bg-white border-r border-b border-primary/10 rotate-[-45deg] transition-all duration-300 ${
              showWhatsappLabel ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
            }`}
          />
          <a
            href="https://wa.me/60167160822"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-xl transition-all duration-200"
          >
            <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
              <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.129 6.742 3.047 9.379L1.054 31.25l6.1-1.953A15.9 15.9 0 0 0 16.004 32C24.826 32 32 24.824 32 16.004 32 7.176 24.826 0 16.004 0Zm9.32 22.617c-.39 1.098-1.933 2.012-3.168 2.277-.844.18-1.945.324-5.656-1.215-4.75-1.969-7.804-6.789-8.04-7.105-.226-.316-1.898-2.527-1.898-4.824 0-2.293 1.2-3.422 1.625-3.89.39-.43.93-.613 1.246-.613.152 0 .289.008.41.016.43.02.644.043 .93.718.355.84 1.222 2.895 1.328 3.105.11.215.222.5.07.793-.14.3-.265.434-.48.68-.215.242-.422.43-.637.691-.2.23-.422.476-.176.906.246.43 1.094 1.8 2.348 2.918 1.617 1.438 2.98 1.886 3.406 2.094.43.21.68.176.93-.105.258-.285 1.098-1.277 1.39-1.715.286-.43.578-.36.969-.215.394.14 2.496 1.176 2.922 1.39.43.215.715.32.82.5.106.176.106 1.027-.285 2.125.004-.003.004-.003 0 0Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Layout;
