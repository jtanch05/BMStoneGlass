import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, Layers, Droplets, Scan, Shield, Grip } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
const logo = '/images/logos/logo.png';

const serviceDropdownItems = [
  { name: 'Glass Division', icon: <Layers size={16} />, hash: '#glass' },
  { name: 'Stone Division', icon: <Droplets size={16} />, hash: '#stone' },
  { name: 'CNC / Cutting', icon: <Scan size={16} />, hash: '#cutting' },
  { name: 'PPE Division', icon: <Shield size={16} />, hash: '#ppe' },
  { name: 'Equipment Rental', icon: <Grip size={16} />, hash: '#rental' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = React.useState(false);
  const location = useLocation();
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'SERVICES', path: '/services', isDropdown: true },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-white border-b border-primary shadow-sm">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between h-28 px-6 md:px-12">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4">
          <img src={logo} alt="BM Stone & Glass Logo" className="h-16 md:h-20 lg:h-24 w-auto object-contain" />
          <div className="flex flex-col leading-[0.85] hidden sm:flex border-l-2 border-primary/20 pl-4 py-1">
            <span className="font-black text-xl lg:text-2xl tracking-tighter text-primary">BM STONE</span>
            <span className="font-black text-xl lg:text-2xl tracking-tighter text-primary">&amp; GLASS</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => {
            if (link.isDropdown) {
              return (
                <div key={link.name} className="relative" ref={dropdownRef}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to="/services"
                    className={`text-sm font-bold tracking-widest transition-colors hover:text-secondary flex items-center gap-1.5 ${
                      location.pathname === '/services' ? 'text-primary' : 'text-secondary/60'
                    }`}
                  >
                    SERVICES <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full right-0 mt-4 w-64 bg-white border-2 border-primary/10 shadow-xl"
                      >
                        {/* Division Links */}
                        {serviceDropdownItems.map((item, idx) => (
                          <Link
                            key={idx}
                            to={`/services${item.hash}`}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center gap-3 px-5 py-3 text-xs font-bold tracking-wide text-secondary hover:text-primary hover:bg-neutral-light transition-colors border-b border-primary/5 last:border-0"
                          >
                            <span className="text-primary/60">{item.icon}</span>
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold tracking-widest transition-colors hover:text-secondary ${
                  location.pathname === link.path ? 'text-primary' : 'text-secondary/60'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link to="/contact" className="btn-industrial flex items-center gap-2 text-xs">
            GET A QUOTE <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-primary hover:bg-neutral-light transition-colors rounded-full"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close mobile menu" : "Open mobile menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-primary p-6 flex flex-col space-y-4"
          >
            {navLinks.map((link) => {
              if (link.isDropdown) {
                return (
                  <div key={link.name}>
                    <div className="flex items-center gap-2">
                      <Link
                        to="/services"
                        onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                        className={`text-xl font-black tracking-tighter ${
                          location.pathname === '/services' ? 'text-primary' : 'text-secondary/40'
                        }`}
                      >
                        SERVICES
                      </Link>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="text-secondary/40 p-1"
                        aria-label="Toggle service divisions"
                      >
                        <ChevronDown size={18} className={`transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pt-3 flex flex-col gap-2">
                            {serviceDropdownItems.map((item, idx) => (
                              <Link
                                key={idx}
                                to={`/services${item.hash}`}
                                onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                                className="flex items-center gap-2 text-sm font-bold text-secondary/60 hover:text-primary transition-colors"
                              >
                                <span className="text-primary/40">{item.icon}</span>
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                  className={`text-xl font-black tracking-tighter ${
                    location.pathname === link.path ? 'text-primary' : 'text-secondary/40'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <Link
              to="/contact"
              onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
              className="btn-industrial text-center"
            >
              GET A QUOTE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
