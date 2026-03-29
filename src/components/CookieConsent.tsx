import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cookie } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already consented or declined
    const hasConsented = localStorage.getItem('bmstoneglass_cookie_consent');
    if (!hasConsented) {
      // Delay to avoid popping up immediately
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('bmstoneglass_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('bmstoneglass_cookie_consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4, type: 'spring', stiffness: 200, damping: 25 }}
          className="fixed bottom-6 left-6 z-50 w-[calc(100%-48px)] max-w-sm bg-white p-5 border border-primary/20 shadow-2xl"
        >
          {/* Close subtle button */}
          <button
            onClick={handleDecline}
            className="absolute top-4 right-4 text-secondary/40 hover:text-primary transition-colors duration-200"
            aria-label="Close cookie consent banner"
          >
            <X size={16} />
          </button>

          <div className="flex items-start gap-3 mb-4 pr-6">
            <div className="text-primary mt-0.5">
              <Cookie size={20} />
            </div>
            <div>
              <h3 className="text-sm font-black tracking-tighter mb-1 uppercase">We use cookies</h3>
              <p className="text-xs text-secondary leading-relaxed">
                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-4">
            <button
              onClick={handleAccept}
              className="flex-1 bg-primary text-white text-xs font-bold tracking-[0.15em] uppercase py-2.5 px-4 hover:bg-secondary transition-colors duration-300 text-center"
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 bg-neutral-light text-primary text-xs font-bold tracking-[0.15em] uppercase py-2.5 px-4 border border-primary/10 hover:border-primary hover:bg-white transition-all duration-300 text-center"
            >
              Decline
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
