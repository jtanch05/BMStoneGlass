import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
const logo = '/images/logos/logo.png';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-6 md:px-12 border-t border-primary">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand Column */}
        <div className="flex flex-col space-y-6">
          <Link to="/" className="inline-block mb-2">
            <img src={logo} alt="BM Stone & Glass" className="h-16 w-auto object-contain" />
          </Link>
          <p className="text-white/50 text-xs leading-relaxed max-w-xs uppercase tracking-wide">
            Precision Manufacturing of Disposable Gloves & Architectural Glass & Stone for Global Markets.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <a href="https://www.facebook.com/bmstoneandglass?locale=zh_TW" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-[0.2em] text-white/60 hover:text-white transition-colors flex items-center gap-1.5">
              FACEBOOK <ArrowUpRight size={10} className="opacity-50" />
            </a>
            <a href="https://www.tiktok.com/@bmstoneglass?_r=1&_t=ZS-94yTb8AYofE" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-[0.2em] text-white/60 hover:text-white transition-colors flex items-center gap-1.5">
              TIKTOK <ArrowUpRight size={10} className="opacity-50" />
            </a>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col space-y-5">
          <h4 className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">Navigation</h4>
          <nav className="flex flex-col space-y-3">
            {[
              { name: 'HOME', path: '/' },
              { name: 'ABOUT US', path: '/about' },
              { name: 'SERVICES', path: '/services' },
              { name: 'PROJECTS', path: '/projects' },
              { name: 'CONTACT US', path: '/contact' },
            ].map((item) => (
              <Link key={item.name} to={item.path} className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-2">
                {item.name} <ArrowUpRight size={10} className="opacity-40" />
              </Link>
            ))}
          </nav>
        </div>

        {/* Puritex Contact */}
        <div className="flex flex-col space-y-5">
          <h4 className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">Puritex — Sales</h4>
          <div className="flex flex-col space-y-3">
            <a href="mailto:sales@puritex.com.my" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <Mail size={14} /> SALES@PURITEX.COM.MY
            </a>
            <a href="https://wa.me/60162118711" target="_blank" rel="noopener noreferrer" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <Phone size={14} /> +6016 211 8711
            </a>
            <a href="tel:60380664499" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <Phone size={14} /> +603 8066 4499
            </a>
            <div className="text-xs font-bold tracking-widest flex items-start gap-3 text-white/70">
              <MapPin size={14} className="shrink-0 mt-0.5" /> THE CUBE 2A, PUCHONG, SELANGOR
            </div>
            <a href="https://puritex.com.my" target="_blank" rel="noopener noreferrer" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <ArrowUpRight size={14} /> WWW.PURITEX.COM.MY
            </a>
          </div>
        </div>

        {/* BM Glass Contact */}
        <div className="flex flex-col space-y-5">
          <h4 className="text-xs font-black tracking-[0.2em] text-white/40 uppercase">BM Glass — Sales</h4>
          <div className="flex flex-col space-y-3">
            <a href="mailto:sales@bmstoneglass.com" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <Mail size={14} /> SALES@BMSTONEGLASS.COM
            </a>
            <a href="tel:+60167160822" className="text-xs font-bold tracking-widest hover:text-white/60 transition-colors flex items-center gap-3">
              <Phone size={14} /> +6016 716 0822
            </a>
            <div className="text-xs font-bold tracking-widest flex items-start gap-3 text-white/70">
              <MapPin size={14} className="shrink-0 mt-0.5" /> 1118, JALAN SRI PUTRI 3/2, KULAI, JOHOR
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1400px] mx-auto pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-bold tracking-[0.15em] text-white/40 uppercase">
          © {currentYear} BM STONE & GLASS. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-6">
          <Link to="#" className="text-[10px] font-bold tracking-[0.15em] text-white/40 uppercase hover:text-white/60 transition-colors">PRIVACY POLICY</Link>
          <Link to="#" className="text-[10px] font-bold tracking-[0.15em] text-white/40 uppercase hover:text-white/60 transition-colors">TERMS OF SERVICE</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
