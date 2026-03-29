import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Droplets, Layers, Shield, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const CompanyProfile: React.FC = () => {
  const divisions = [
    {
      icon: <Layers size={36} />,
      tag: 'DIVISION 01',
      title: 'GLASS',
      desc: 'High-quality glass fabrication including canopies, partitions, tempered whiteboards, laminated safety glass, shower screens, and automated door systems. Featured work includes structural glass canopies and automated entrance systems.',
      image: '/images/services/glassdivision.webp',
    },
    {
      icon: <Droplets size={36} />,
      tag: 'DIVISION 02',
      title: 'STONE',
      desc: 'Natural stone fabrication with waterjet cutting for marble and granite, mosaic tile cutting, stone paint finishes, drilling works, and fully customized stone solutions for architectural and interior design projects.',
      image: '/images/services/stonedivision.webp',
    },
    {
      icon: <Shield size={36} />,
      tag: 'DIVISION 03',
      title: 'PPE & HYGIENE',
      desc: 'Puritex-branded disposable gloves — nitrile, latex, and PPE products — serving healthcare, food, pharmaceutical, cleanroom, and industrial sectors worldwide with ISO & MDA certification.',
      image: '/images/services/ppedivision.webp',
    },
    {
      icon: <Wrench size={36} />,
      tag: 'DIVISION 04',
      title: 'CUTTING SERVICES',
      desc: 'Precision CNC waterjet cutting and laser engraving services for glass, stone, metal, and composite materials. Equipment rental including vacuum lifters for large-scale glass panel installations.',
      image: '/images/services/cncservice.webp',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="bg-white py-16 md:py-20 px-6 md:px-12 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-4">公司简介 — COMPANY PROFILE</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9] mb-6">
            BM STONE & GLASS<br />
            <span className="text-secondary/50">GROUP OF COMPANIES</span>
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed max-w-2xl">
            A multi-division Malaysian manufacturer and supplier specializing in glass & stone 
            engineering, precision cutting services, and industrial PPE distribution — 
            serving clients locally and across 10+ countries worldwide.
          </p>
        </div>
      </section>

      {/* Division Cards */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-neutral-light">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {divisions.map((div, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden bg-white border border-primary/10"
              >
                {/* Image */}
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={div.image}
                    alt={div.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 px-3 py-1.5">
                    <span className="text-[9px] font-black tracking-[0.2em] text-primary uppercase">{div.tag}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-primary">{div.icon}</div>
                    <h3 className="text-2xl md:text-3xl font-black tracking-tighter">{div.title}</h3>
                  </div>
                  <p className="text-sm text-secondary leading-relaxed mb-6">{div.desc}</p>
                  <Link
                    to="/services"
                    className="text-[11px] font-bold tracking-[0.15em] text-primary uppercase flex items-center gap-2 hover:gap-4 transition-all"
                  >
                    VIEW SERVICES <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-white py-14 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '14+', label: 'YEARS', sublabel: 'OF EXPERIENCE' },
            { number: '20+', label: 'PRODUCT', sublabel: 'LINES' },
            { number: '2,000+', label: 'CLIENTS', sublabel: 'WORLDWIDE' },
            { number: '10+', label: 'COUNTRIES', sublabel: 'EXPORTED' },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <span className="text-3xl md:text-5xl font-black tracking-tighter leading-none mb-1">{stat.number}</span>
              <span className="text-[9px] font-black tracking-[0.15em] text-white/80 uppercase">{stat.label}</span>
              <span className="text-[9px] font-bold tracking-[0.1em] text-white/40 uppercase">{stat.sublabel}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 md:px-12 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">INTERESTED IN OUR SERVICES?</h2>
          <p className="text-sm text-secondary leading-relaxed mb-8">
            Explore our full range of services across all divisions, 
            or get in touch with our team for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/services" className="btn-industrial flex items-center justify-center gap-2">
              VIEW ALL SERVICES <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn-outline">
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyProfile;
