import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, X, ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

const HONEYPOT_MIN_TIME_MS = 3000; // Minimum 3 seconds to fill form (bots are instant)

const Contact: React.FC = () => {
  useDocumentTitle('Contact Us — Request a Quote');
  const [formState, setFormState] = React.useState({
    name: '',
    company: '',
    email: '',
    productInterest: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState('');

  // Honeypot: hidden field that bots will auto-fill
  const [honeypot, setHoneypot] = React.useState('');
  // Honeypot: timestamp when form was rendered (bots submit instantly)
  const formLoadTime = React.useRef(Date.now());

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (isSubmitting) return;

    // Honeypot check 1: If the hidden field was filled, it's a bot
    if (honeypot) {
      // Silently "succeed" so bots think the form worked
      setShowSuccess(true);
      setFormState({ name: '', company: '', email: '', productInterest: '', message: '' });
      return;
    }

    // Honeypot check 2: If form was submitted too fast, it's a bot
    const elapsed = Date.now() - formLoadTime.current;
    if (elapsed < HONEYPOT_MIN_TIME_MS) {
      // Silently "succeed" so bots think the form worked
      setShowSuccess(true);
      setFormState({ name: '', company: '', email: '', productInterest: '', message: '' });
      return;
    }

    try {
      setIsSubmitting(true);

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formState.name,
          from_email: formState.email,
          company: formState.company,
          product_interest: formState.productInterest,
          message: formState.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setShowSuccess(true);
      setFormState({
        name: '',
        company: '',
        email: '',
        productInterest: '',
        message: '',
      });
      // Reset timer for if they submit again
      formLoadTime.current = Date.now();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to send your enquiry right now. Please try again shortly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section className="bg-white py-16 md:py-20 px-6 md:px-12 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-4">INQUIRY TERMINAL</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9]">
            LET'S BUILD A SAFE,<br />STRONG PARTNERSHIP.
          </h1>
        </div>
      </section>

      {/* Main Content: Form + Info */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-neutral-light">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-3">Project Enquiry</h2>
              <p className="text-sm text-secondary leading-relaxed">
                Our team responds to all inquiries within 24 business hours. Send us your glass, stone, or engineering requirements and we will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Honeypot field — invisible to users, traps bots */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  top: '-9999px',
                  opacity: 0,
                  height: 0,
                  overflow: 'hidden',
                  pointerEvents: 'none',
                }}
              >
                <label htmlFor="website">Website</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black tracking-[0.15em] text-primary uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  name="name"
                  placeholder="YOUR FULL NAME"
                  className="border-2 border-primary/15 bg-white px-4 py-3.5 text-sm font-medium tracking-wide placeholder:text-secondary/30 focus:outline-none focus:border-primary transition-colors"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black tracking-[0.15em] text-primary uppercase">Your Company</label>
                  <input
                    type="text"
                    required
                    name="company"
                    placeholder="YOUR COMPANY OR ORGANIZATION"
                    className="border-2 border-primary/15 bg-white px-4 py-3.5 text-sm font-medium tracking-wide placeholder:text-secondary/30 focus:outline-none focus:border-primary transition-colors"
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black tracking-[0.15em] text-primary uppercase">Your Work Email</label>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="YOUR EMAIL"
                    className="border-2 border-primary/15 bg-white px-4 py-3.5 text-sm font-medium tracking-wide placeholder:text-secondary/30 focus:outline-none focus:border-primary transition-colors"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black tracking-[0.15em] text-primary uppercase">Product Interest</label>
                <div className="relative">
                  <select
                    required
                    name="productInterest"
                    className="w-full border-2 border-primary/15 bg-white px-4 py-3.5 text-sm font-medium tracking-wide focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer"
                    value={formState.productInterest}
                    onChange={(e) => setFormState({ ...formState, productInterest: e.target.value })}
                  >
                    <option value="" disabled>SELECT PRODUCT CATEGORY</option>
                    <option value="nitrile-gloves">NITRILE GLOVES (STANDARD / HEAVY DUTY)</option>
                    <option value="latex-gloves">LATEX EXAMINATION GLOVES</option>
                    <option value="elbow-length">LONG ELBOW LENGTH GLOVES</option>
                    <option value="cleanroom">CLEANROOM GLOVES (CLASS 10-10000)</option>
                    <option value="surgical">SURGICAL GLOVES</option>
                    <option value="dental-dam">DENTAL DAM</option>
                    <option value="ppe-disposables">PPE DISPOSABLES (GOWNS / COVERS / CAPS)</option>
                    <option value="glass-canopy">GLASS CANOPY & STRUCTURES</option>
                    <option value="waterjet">WATERJET CUTTING & LASER ENGRAVING</option>
                    <option value="auto-doors">AUTOMATED DOOR SYSTEMS</option>
                    <option value="stone-fabrication">STONE FABRICATION & INLAYS</option>
                    <option value="vacuum-lifter">VACUUM LIFTER (SALE/RENT)</option>
                    <option value="other">OTHER / CUSTOM ENGINEERING</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00003c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-black tracking-[0.15em] text-primary uppercase">Project Details / Requirements</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="DESCRIBE YOUR REQUIREMENTS, ESTIMATED VOLUME, DESTINATION PORT, OR PROJECT SPECIFICATIONS"
                  className="border-2 border-primary/15 bg-white px-4 py-3.5 text-sm font-medium tracking-wide placeholder:text-secondary/30 focus:outline-none focus:border-primary transition-colors resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-white px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-secondary transition-colors duration-200 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'SENDING REQUEST...' : 'SUBMIT REQUEST'}
              </button>
              {submitError && (
                <p className="text-xs font-bold tracking-wide text-red-700">
                  {submitError}
                </p>
              )}
            </form>
          </div>

          {/* Right: Company Info */}
          <div className="flex flex-col gap-10">
            {/* BM Glass & Stone Contact Info */}
            <div className="border border-primary/10 bg-white p-6">
              <span className="text-[9px] font-black tracking-[0.15em] text-primary/50 uppercase block mb-2">BM GLASS & STONE — FACTORY & SHOWROOM</span>
              <h4 className="text-sm font-black tracking-tight mb-2">KULAI, JOHOR</h4>
              <div className="text-xs text-secondary leading-relaxed mb-3">
                <p>1118, Jalan Sri Putri 3/2,</p>
                <p>Taman Putri, 81000 Kulai,</p>
                <p>Johor, Malaysia</p>
              </div>
              <div className="flex flex-col gap-1 text-xs font-bold text-primary">
                <p>+6016 716 0822</p>
                <a href="mailto:sales@bmstoneglass.com" className="hover:underline">
                  sales@bmstoneglass.com
                </a>
              </div>
            </div>

            {/* Social Presence */}
            <div>
              <h4 className="text-[10px] font-black tracking-[0.2em] text-secondary/50 uppercase mb-4">Connect With Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/bmstoneandglass?locale=zh_TW" target="_blank" rel="noopener noreferrer" className="border-2 border-primary/10 bg-white px-6 py-4 flex items-center gap-3 hover:border-primary transition-colors hover:text-primary flex-1 justify-center group">
                  <span className="text-[10px] font-black tracking-[0.15em] text-secondary group-hover:text-primary uppercase">Facebook</span>
                  <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
                </a>
                <a href="https://www.tiktok.com/@bmstoneglass?_r=1&_t=ZS-94yTb8AYofE" target="_blank" rel="noopener noreferrer" className="border-2 border-primary/10 bg-white px-6 py-4 flex items-center gap-3 hover:border-primary transition-colors hover:text-primary flex-1 justify-center group">
                  <span className="text-[10px] font-black tracking-[0.15em] text-secondary group-hover:text-primary uppercase">TikTok</span>
                  <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100" />
                </a>
              </div>
            </div>

            {/* Maps Section */}
            <div className="flex flex-col gap-3">
              <div>
                <span className="text-[9px] font-black tracking-[0.15em] text-primary/50 uppercase block mb-2">BM GLASS — SHOWROOM, KULAI</span>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.1256225759676!2d103.58384667611485!3d1.6690376604643868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da78ff1b5b244f%3A0x32c42e65ddcb42ce!2s18%2C%20Jalan%20Pelanduk%2C%20Taman%20Pertama%2C%2081000%20Kulai%2C%20Johor%20Darul%20Ta%27zim%2C%20Malaysia!5e0!3m2!1sen!2sau!4v1774402291671!5m2!1sen!2sau"
                  width="100%"
                  height="160"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BM Glass & Stone Showroom - Kulai"
                  className="w-full"
                />
              </div>
              <div>
                <span className="text-[9px] font-black tracking-[0.15em] text-primary/50 uppercase block mb-2">BM GLASS — FACTORY, KULAI</span>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.149210574247!2d103.57127109999999!3d1.6573669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da78434a217609%3A0x8815f5f478f037c!2s1118%2C%20Jalan%20Sri%20Putri%203%2F2%2C%20Taman%20Putri%20Kulai%2C%2081000%20Kulai%2C%20Johor%20Darul%20Ta%27zim%2C%20Malaysia!5e0!3m2!1sen!2sau!4v1774402548352!5m2!1sen!2sau"
                  width="100%"
                  height="160"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="BM Glass & Stone Factory - Kulai"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-primary/10 py-10 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '24/7', label: 'GLOBAL', sublabel: 'SUPPORT' },
            { number: 'ISO', label: '& MDA', sublabel: 'CERTIFIED' },
            { number: '50+', label: 'COUNTRIES', sublabel: 'EXPORTED' },
            { number: '2', label: 'DIVISIONS', sublabel: 'PPE + GLASS' },
          ].map((stat, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <span className="text-3xl md:text-4xl font-black tracking-tighter text-primary">{stat.number}</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-black tracking-[0.15em] text-secondary/80 uppercase">{stat.label}</span>
                <span className="text-[10px] font-black tracking-[0.15em] text-secondary/40 uppercase">{stat.sublabel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-primary/40 z-50 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border-2 border-primary/10 p-10 max-w-md w-full text-center relative"
          >
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-secondary hover:text-primary transition-colors"
            >
              <X size={20} />
            </button>
            <CheckCircle2 size={48} className="mx-auto mb-6 text-primary" />
            <h3 className="text-xl font-black tracking-tighter mb-3">ENQUIRY SUBMITTED</h3>
            <p className="text-sm text-secondary leading-relaxed mb-6">
              Our team will review your requirements and
              respond within 24 business hours.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-primary text-white px-8 py-3 text-xs font-bold tracking-[0.15em] uppercase hover:bg-secondary transition-colors"
            >
              CLOSE
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Contact;
