import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lightbulb, Target, Globe, Leaf, Package, Truck, Users, Recycle, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';

// Certification Logos
const ceLogo = '/images/certifications/CE-logo.png';
const iso9001 = '/images/certifications/ISO-9001.png';
const iso13485 = '/images/certifications/ISO-13485.png';
const lgmLogo = '/images/certifications/LGM-logo.png';
const bmStoneGlassLogo = '/images/logos/logo-transparent.png';
const puritexPartnerLogo = '/images/logos/Puritex-Logo-01.webp';

const About: React.FC = () => {
  useDocumentTitle('About Us — Company History & Certifications');
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[55vh] md:h-[65vh] flex items-center justify-center overflow-hidden">
        <img
            src="/images/banners/mainpagebanner.png"
            alt="BM Stone & Glass Headquarters"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 text-center text-white px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.85]"
          >
            PRECISION IN<br />EVERY FIBER
          </motion.h1>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">ABOUT BM STONE &amp; GLASS</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6">WHO WE ARE</h2>
            <p className="text-sm text-secondary leading-relaxed mb-4">
              BM Glass Sdn Bhd was formed in 2010 to provide fabrication and installation works for wide scale of projects. The machineries that are available to us are the latest available technology in Malaysia. BM Glass &amp; Stone commits itself to offer state-of-the-art glass and stone for both commercial and residential applications.
            </p>
            <p className="text-sm text-secondary leading-relaxed mb-8">
              By providing us with your design needs and budget, we are confident to provide you the best solution with highest quality of services to ensure your complete satisfaction.
            </p>

            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">ABOUT PURITEX</span>
            <p className="text-sm text-secondary leading-relaxed mb-4">
              Established in 2011 by Managing Director Alex Soh, Puritex was founded with a clear vision: to become a one-stop glove supplier serving a wide range of industries. With over a decade of experience and a strong foothold in Malaysia, we now proudly support international importers and distributors through our dedicated facilities.
            </p>
            <p className="text-sm text-secondary leading-relaxed">
              What sets us apart is our ability to adapt to evolving market demands and offer personalized support to both large distributors and new market entrants. We specialize in a comprehensive range of medical gloves, latex and Nitrile examination gloves, and disposable gloves for personal protective equipment (PPE). Our gloves are in a variety of thicknesses, colours, and lengths. Designed to meet the needs of diverse industries, our products combine quality, comfort, and reliability—ensuring optimal safety and performance in every application.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border border-primary/10 bg-neutral-light p-6">
            {[
              { number: '14+', label: 'YEARS', sublabel: 'OF EXPERIENCE' },
              { number: '20+', label: 'PRODUCT', sublabel: 'LINES' },
              { number: '2,000+', label: 'CLIENTS', sublabel: 'WORLDWIDE' },
              { number: '10+', label: 'COUNTRIES', sublabel: 'EXPORTED' },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center py-2">
                <span className="text-3xl md:text-4xl font-black tracking-tighter text-primary leading-none mb-1">{stat.number}</span>
                <span className="text-[9px] font-black tracking-[0.15em] text-secondary/70 uppercase">{stat.label}</span>
                <span className="text-[9px] font-bold tracking-[0.1em] text-secondary/40 uppercase">{stat.sublabel}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones & partnerships */}
      <section className="py-16 px-6 md:px-12 bg-white border-y border-primary/10">
        <div className="max-w-4xl mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">STRATEGIC PARTNERSHIP</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-8">GROWTH IN GLASS &amp; STONE</h2>

          {/* Unified partnership card: white logo band, blue below */}
          <div className="overflow-hidden">
            {/* Logo band — white so brand colours read clearly */}
            <div className="bg-white flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 px-10 py-12">
              <img
                src={bmStoneGlassLogo}
                alt="BM Stone & Glass logo"
                className="h-20 md:h-24 w-auto object-contain"
              />
              <span className="text-2xl font-black text-primary/25">×</span>
              <img
                src={puritexPartnerLogo}
                alt="Puritex logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>

            {/* Year + facts — navy */}
            <div className="bg-primary text-white px-10 py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
              <div className="shrink-0">
                <span className="text-[10px] font-black tracking-[0.25em] text-white/40 uppercase block mb-1">Since</span>
                <span className="text-6xl md:text-7xl font-black tracking-tighter text-white leading-none">2025</span>
              </div>
              <div className="w-px bg-white/10 self-stretch hidden md:block" />
              <div className="flex flex-col gap-5">
                {[
                  { title: 'One Group', desc: 'BM Stone & Glass and Puritex joined forces under a single group structure.' },
                ].map((item) => (
                  <div key={item.title}>
                    <span className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase block mb-1">{item.title}</span>
                    <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-6 md:px-12 bg-neutral-light border-y border-primary/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {[
            {
              icon: <Shield size={40} />,
              title: 'INTEGRITY',
              desc: 'Uncompromising ethical standards in every transaction. We build trust through transparency, consistent delivery, and safe workplace policies across all operations.'
            },
            {
              icon: <Lightbulb size={40} />,
              title: 'INNOVATION',
              desc: 'Advancing manufacturing through cutting-edge technologies — from precision CNC machinery and waterjet cutting to advanced glove production lines meeting global demand.'
            },
            {
              icon: <Target size={40} />,
              title: 'PRECISION',
              desc: 'Quality control at every step. ISO & MDA certified glove production combined with CE-marked glass fabrication ensures every product meets the highest international standards.'
            }
          ].map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 border-2 border-primary/10 flex items-center justify-center text-primary mb-6">
                {value.icon}
              </div>
              <h3 className="text-lg font-black tracking-[0.1em] mb-4">{value.title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Flexible Glove Consolidation */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">FLEXIBLE GLOVE CONSOLIDATION</span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">MULTIPLE GLOVE TYPES,<br />ONE CONVENIENT SHIPMENT</h2>
              <p className="text-sm text-secondary leading-relaxed mb-6">
                Puritex consolidates multiple glove types into a single shipment, giving you 
                greater flexibility, lower shipping costs, and easy sourcing — all in one order. 
                Whether you need nitrile, latex, elbow-length, or cleanroom gloves, we handle 
                the logistics so you can focus on growing your business.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  { icon: <Package size={20} />, title: 'PRODUCT VARIETY', desc: 'Medical-grade, PPE, cleanroom, surgical, dental dam — all from a single supplier with ISO & MDA certification.' },
                  { icon: <Truck size={20} />, title: 'FLEXIBLE MOQs', desc: 'New to the glove business? We welcome small volume orders and help you scale progressively from your first container.' },
                  { icon: <Globe size={20} />, title: 'GLOBAL EXPORT', desc: 'Reliable supply for importers, distributors, and dealers worldwide with competitive pricing and personalized support.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-9 h-9 border border-primary/15 flex items-center justify-center shrink-0 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-black tracking-[0.1em] mb-1">{item.title}</h4>
                      <p className="text-xs text-secondary leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Industries Served */}
            <div className="bg-primary text-white p-8 md:p-10">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase block mb-3">DISTRIBUTING CHANNELS</span>
              <h3 className="text-2xl font-black tracking-tighter mb-2">A GLOVE FOR EVERY<br />INDUSTRY NEED</h3>
              <p className="text-xs text-white/60 leading-relaxed mb-6">We are proud to contribute to industries including:</p>
              <div className="flex flex-col gap-3">
                {[
                  'Healthcare & Hospitals',
                  'Dentistry & Veterinary',
                  'Food Handling & Processing',
                  'Laboratories & Pharmaceuticals',
                  'PPE & Disposable Safety Gear',
                  'Cleanroom Environments',
                ].map((industry, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-white shrink-0" />
                    <span className="text-sm font-medium text-white/90">{industry}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 md:py-24 bg-primary text-white border-y border-primary/10 overflow-hidden relative">
        <div className="max-w-[1400px] mx-auto text-center flex flex-col items-center px-6 md:px-12 mb-16">
          <span className="text-[10px] font-black tracking-[0.3em] text-white/50 uppercase block mb-3">GLOBAL STANDARDS & ACCREDITATIONS</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6">COMPANY CERTIFICATIONS</h2>
          <p className="text-sm text-white/70 leading-relaxed max-w-2xl mx-auto">
            We operate strictly within international regulatory standards to ensure the highest 
            quality management and safety performance across our medical device and manufacturing operations.
          </p>
        </div>

        {/* Infinite Marquee Carousel */}
        <div className="relative w-full flex overflow-hidden group">
          {/* Fading Edges for the Carousel */}
          <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

          {/* Scrolling Track */}
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] transition-all">
            
            {/* Set 1 */}
            <div className="flex gap-16 md:gap-32 px-8 md:px-16 items-center shrink-0">
              <img src={ceLogo} alt="CE Certification" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={iso9001} alt="ISO 9001:2015" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={iso13485} alt="ISO 13485:2016" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={lgmLogo} alt="LGM Certification" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
            </div>

            {/* Set 2 (Identical Clone for Seamless Loop) */}
            <div className="flex gap-16 md:gap-32 px-8 md:px-16 items-center shrink-0">
              <img src={ceLogo} alt="CE Certification" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={iso9001} alt="ISO 9001:2015" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={iso13485} alt="ISO 13485:2016" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
              <img src={lgmLogo} alt="LGM Certification" className="w-[120px] md:w-[180px] h-auto object-contain shrink-0" loading="lazy" decoding="async" />
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-6 md:px-12 bg-neutral-light border-y border-primary/10">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">OUR VISION</span>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">GLOBALLY RECOGNIZED EXCELLENCE</h3>
            <p className="text-sm text-secondary leading-relaxed">
              To be a globally recognized manufacturer of high-quality disposable gloves, 
              delivering trusted protection across all industries — from healthcare to industrial, 
              with innovation, consistency, and excellence at the core of everything we do.
            </p>
          </div>
          <div>
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">OUR MISSION</span>
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">QUALITY WITHOUT COMPROMISE</h3>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-secondary leading-relaxed">
                To manufacture and supply a full range of disposable gloves including latex, nitrile, 
                and long elbow-length PPE gloves that meet the highest international safety and quality standards.
              </p>
              <p className="text-sm text-secondary leading-relaxed">
                To serve diverse industry needs such as medical, food handling, laboratory, veterinary, 
                and pharmaceutical with reliable, protective solutions.
              </p>
              <p className="text-sm text-secondary leading-relaxed">
                To uphold a culture of continuous improvement, sustainable production, and customer 
                satisfaction through advanced manufacturing technologies and efficient service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CSR - Gloves with a Green Mission */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">CORPORATE SOCIAL RESPONSIBILITY</span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">GLOVES WITH A<br />GREEN MISSION</h2>
              <p className="text-sm text-secondary leading-relaxed">
                At Puritex, we take Corporate Social Responsibility (CSR) seriously. 
                We are committed to minimizing our environmental footprint while maintaining 
                the highest quality standards in every product we deliver.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Recycle size={24} />, title: 'RECYCLABLE PACKAGING', desc: 'All packaging materials are designed for recyclability, reducing post-consumer waste.' },
                { icon: <Leaf size={24} />, title: 'BIODEGRADABLE OPTIONS', desc: 'Promotion of biodegradable glove options to minimize environmental impact.' },
                { icon: <Package size={24} />, title: 'WASTE REDUCTION', desc: 'Active reduction of packaging waste through efficient, optimized production processes.' },
                { icon: <Heart size={24} />, title: 'ETHICAL LABOR', desc: 'Ethical labor practices and safe workplace policies across all manufacturing operations.' },
              ].map((item, idx) => (
                <div key={idx} className="border border-primary/10 p-5 flex flex-col gap-3">
                  <div className="text-primary">{item.icon}</div>
                  <h4 className="text-[11px] font-black tracking-[0.1em]">{item.title}</h4>
                  <p className="text-xs text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Evolution Timeline */}
      <section className="py-16 px-6 md:px-12 bg-neutral-light border-y border-primary/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-14">
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">OUR JOURNEY</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter leading-[0.9]">CORPORATE EVOLUTION</h2>
          </div>

          <div className="flex flex-col">
            {[
              {
                year: '1998',
                title: 'BM GLASS & STONE',
                desc: 'BM Glass & Stone established in Kulai, Johor as a specialized stone cutting and glass fabrication facility serving the Malaysian construction and interior design market.'
              },
              {
                year: '2005',
                title: 'GLASS EXPANSION',
                desc: 'Expansion into industrial glass fabrication — integrating tempering, laminating, and automated door systems, including structural glass canopies and commercial auto-door installations.'
              },
              {
                year: '2011',
                title: 'PURITEX FOUNDED',
                desc: 'Puritex Manufacturer (M) Sdn. Bhd. established in Puchong, Selangor by Managing Director Alex Soh — entering disposable glove manufacturing and global PPE distribution with ISO & MDA certification.'
              },
              {
                year: '2020',
                title: 'BM GLASS & PARTNERSHIPS',
                desc: 'BM Glass & Stone expanded fabrication and installation for large-format glass and stone work, strengthened supplier alignment, and joined in partnership with selected architectural and façade specialists. The group also scaled Puritex glove capacity to meet global PPE demand.'
              },
              {
                year: '2025',
                title: 'TWO COMPANIES, ONE GROUP',
                desc: 'BM Stone & Glass and Puritex formally united under a shared group structure — combining glass & stone fabrication expertise with PPE manufacturing and global glove distribution. Full-scale export capability spanning 10+ countries. Over 2,000 clients served worldwide across dual operations in Puchong (Puritex) and Kulai (BM Glass & Stone).'
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row gap-4 md:gap-12 py-8 border-b border-primary/10 last:border-0"
              >
                <div className="md:w-28 shrink-0">
                  <span className="text-4xl md:text-5xl font-black tracking-tighter text-primary">{item.year}</span>
                </div>
                <div className="md:w-44 shrink-0">
                  <h3 className="text-xs font-black tracking-[0.15em] text-primary">{item.title}</h3>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Certifications */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">QUALITY & CERTIFICATIONS</h2>
            <p className="text-sm text-secondary max-w-xl mx-auto leading-relaxed">
              Our own brand of gloves — Puritex — with ISO and MDA certification. 
              Our brands are tested and trusted by a wide range of industries worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                badge: 'ISO',
                title: 'ISO 9001:2015',
                subtitle: 'QUALITY MANAGEMENT',
                desc: 'Manufacturing processes in stringent accordance to product quality and customer satisfaction standards.'
              },
              {
                badge: 'MDA',
                title: 'MDA CERTIFIED',
                subtitle: 'MEDICAL DEVICE AUTHORITY',
                desc: 'Malaysian medical device certification ensuring our gloves meet healthcare-grade safety and performance standards.'
              },
              {
                badge: 'CE',
                title: 'CE MARKING',
                subtitle: 'EUROPEAN CONFORMITY',
                desc: 'Verified compliance with EU health, safety, and environmental protection standards for global export readiness.'
              }
            ].map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="border-2 border-primary/10 p-8 flex flex-col items-center text-center hover:border-primary transition-colors duration-300"
              >
                <div className="w-16 h-16 border-2 border-primary flex items-center justify-center mb-5">
                  <span className="text-lg font-black tracking-tighter text-primary">{cert.badge}</span>
                </div>
                <h3 className="text-sm font-black tracking-[0.1em] mb-1">{cert.title}</h3>
                <span className="text-[10px] font-bold tracking-[0.15em] text-secondary/50 uppercase mb-4">{cert.subtitle}</span>
                <p className="text-xs text-secondary leading-relaxed">{cert.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-14 px-6 md:px-12 bg-neutral-light border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xs font-black tracking-[0.2em] text-secondary/50 uppercase mb-8">OUR LOCATIONS</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-primary/10 bg-white p-6">
              <span className="text-[9px] font-black tracking-[0.15em] text-primary/50 uppercase block mb-2">PURITEX — SALES & DISTRIBUTION</span>
              <h4 className="text-sm font-black tracking-tight mb-2">PUCHONG, SELANGOR</h4>
              <p className="text-xs text-secondary leading-relaxed">
                The Cube 2A, Jalan Puteri 7/15,<br />
                Bandar Puteri Puchong,<br />
                47100 Puchong, Selangor, Malaysia
              </p>
              <div className="mt-3 flex flex-col gap-1">
                <span className="text-xs text-secondary">+6016 211 8711 (WhatsApp)</span>
                <span className="text-xs text-secondary">+603 8066 4499</span>
                <a href="mailto:sales@puritex.com.my" className="text-xs text-secondary hover:underline">
                  sales@puritex.com.my
                </a>
              </div>
            </div>
            <div className="border border-primary/10 bg-white p-6">
              <span className="text-[9px] font-black tracking-[0.15em] text-primary/50 uppercase block mb-2">BM GLASS & STONE — FACTORY & SHOWROOM</span>
              <h4 className="text-sm font-black tracking-tight mb-2">KULAI, JOHOR</h4>
              <p className="text-xs text-secondary leading-relaxed">
                1118, Jalan Sri Putri 3/2,<br />
                Taman Putri, 81000 Kulai,<br />
                Johor, Malaysia
              </p>
              <div className="mt-3 flex flex-col gap-1">
                <span className="text-xs text-secondary">+6016 716 0822</span>
                <a href="mailto:sales@bmstoneglass.com" className="text-xs text-secondary hover:underline">
                  sales@bmstoneglass.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
