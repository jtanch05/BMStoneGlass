import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Layers, Droplets, Wrench, Shield, Grip, Scan, DoorOpen, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getServices, urlFor } from '../lib/sanity';
import type { SanityService } from '../lib/sanity';
import { useDocumentTitle } from '../lib/useDocumentTitle';

interface DivisionProps {
  id?: string;
  tag: string;
  title: string;
  desc: string;
  services: string[];
  icon: React.ReactNode;
  image: string;
  reverse?: boolean;
  cta?: { label: string; to: string };
}

const DivisionSection: React.FC<DivisionProps> = ({ id, tag, title, desc, services, icon, image, reverse, cta }) => (
  <div id={id} className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border border-primary/10 scroll-mt-24 ${reverse ? 'lg:direction-rtl' : ''}`}>
    {/* Image */}
    <div className={`relative h-64 md:h-80 lg:h-auto overflow-hidden ${reverse ? 'lg:order-2' : ''}`}>
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 hover:scale-105"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-transparent" />
    </div>

    {/* Content */}
    <div className={`p-8 md:p-10 lg:p-12 flex flex-col justify-center bg-white ${reverse ? 'lg:order-1' : ''}`}>
      <span className="text-[9px] font-black tracking-[0.2em] text-primary/40 uppercase block mb-2">{tag}</span>
      <div className="flex items-center gap-3 mb-4">
        <div className="text-primary">{icon}</div>
        <h3 className="text-2xl md:text-3xl font-black tracking-tighter">{title}</h3>
      </div>
      <p className="text-sm text-secondary leading-relaxed mb-6">{desc}</p>

      {/* Service List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
        {services.map((service, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-primary shrink-0" />
            <span className="text-xs text-secondary">{service}</span>
          </div>
        ))}
      </div>

      {cta && (
        cta.to.startsWith('http') ? (
          <a
            href={cta.to}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold tracking-[0.15em] text-primary uppercase flex items-center gap-2 hover:gap-4 transition-all w-fit"
          >
            {cta.label} <ArrowRight size={14} />
          </a>
        ) : (
          <Link
            to={cta.to}
            className="text-[11px] font-bold tracking-[0.15em] text-primary uppercase flex items-center gap-2 hover:gap-4 transition-all w-fit"
          >
            {cta.label} <ArrowRight size={14} />
          </Link>
        )
      )}
    </div>
  </div>
);

type DivisionData = {
  title: string;
  tag: string;
  desc: string;
  services: string[];
  image: string;
  ctaLabel?: string;
  ctaLink?: string;
};

const fallbackDivisions: DivisionData[] = [
  {
    title: 'GLASS DIVISION',
    tag: 'DIVISION 01',
    desc: 'Comprehensive glass engineering and installation services for commercial, industrial, and residential projects. We offer high-quality glass with a wide range of effects, pleasing sizes, patterns and colours — allowing interior designers endless possibilities.',
    services: ['Glass Canopy', 'Meeting Room Glass Partition', 'Mirror Installation', 'Tempered Glass Whiteboard', 'Laminated Safety Glass', 'Shower Screen', 'Automatic Glass Door (Sensor / Push Button)', 'Customized Glass Works'],
    image: '/images/services/glassdivision.webp',
    ctaLabel: 'REQUEST QUOTE',
    ctaLink: '/contact',
  },
  {
    title: 'STONE DIVISION',
    tag: 'DIVISION 02',
    desc: 'Natural stones have been used by man throughout centuries primarily due to their beauty, variety and durability. Our stone division delivers precision fabrication for architectural and interior applications using advanced waterjet technology.',
    services: ['Waterjet Cutting for Marble & Granite', 'Mosaic Tile Cutting', 'Stone Paint', 'Drilling Works', 'Custom Stone Works'],
    image: '/images/services/stonedivision.webp',
    ctaLabel: 'REQUEST QUOTE',
    ctaLink: '/contact',
  },
  {
    title: 'CNC / CUTTING SERVICES',
    tag: 'DIVISION 03',
    desc: 'Our factory in Kulai, Johor is equipped with industry-leading CNC machinery and precision tools, allowing us to execute complex cutting and engraving designs for glass, stone, metal, and composite materials with zero-tolerance margins.',
    services: ['Waterjet Cutting Service', 'Laser Engraving Service'],
    image: '/images/services/cncservice.webp',
    ctaLabel: 'REQUEST QUOTE',
    ctaLink: '/contact',
  },
  {
    title: 'PPE DIVISION',
    tag: 'DIVISION 04 — PURITEX',
    desc: 'Puritex Manufacturer (M) Sdn. Bhd. — our globally recognized glove manufacturing arm. We specialize in medical-grade, industrial, and disposable gloves with ISO & MDA certification, serving healthcare, food, pharma, and cleanroom sectors worldwide.',
    services: ['Nitrile Gloves (Standard / Heavy Duty)', 'Latex Examination Gloves', 'Long Elbow Length Gloves', 'Surgical Gloves', 'Cleanroom Gloves (Class 10-10000)', 'Dental Dam', 'Disposable PPE Products (Gowns / Caps / Covers)'],
    image: '/images/services/ppedivision.webp',
    ctaLabel: 'BROWSE PPE PRODUCTS',
    ctaLink: 'https://puritex.com.my',
  },
  {
    title: 'EQUIPMENT RENTAL',
    tag: 'DIVISION 05',
    desc: 'Heavy-duty vacuum suction lifting equipment for large-scale glass panel installation. Available for both purchase and project-based rental. Used in major commercial and retail installations across Malaysia.',
    services: ['Vacuum Lifter for Glass Installation (Sale)', 'Vacuum Lifter for Glass Installation (Rental)'],
    image: '/images/services/equipmentrental.webp',
    ctaLabel: 'ENQUIRE NOW',
    ctaLink: '/contact',
  },
];

const iconMap: Record<string, React.ReactNode> = {
  'GLASS DIVISION': <Layers size={28} />,
  'STONE DIVISION': <Droplets size={28} />,
  'CNC / CUTTING SERVICES': <Scan size={28} />,
  'PPE DIVISION': <Shield size={28} />,
  'EQUIPMENT RENTAL': <Grip size={28} />,
};

const idMap: Record<string, string> = {
  'GLASS DIVISION': 'glass',
  'STONE DIVISION': 'stone',
  'CNC / CUTTING SERVICES': 'cutting',
  'PPE DIVISION': 'ppe',
  'EQUIPMENT RENTAL': 'rental',
};

function sanityToDiv(s: SanityService): DivisionData {
  return {
    title: s.title,
    tag: s.tag || '',
    desc: s.desc || '',
    services: s.services || [],
    image: s.image ? urlFor(s.image).width(800).url() : '',
    ctaLabel: s.ctaLabel,
    ctaLink: s.ctaLink,
  };
}

const Services: React.FC = () => {
  useDocumentTitle('Services & Divisions — Glass, Stone, PPE, CNC');
  const [divisions, setDivisions] = useState<DivisionData[]>(fallbackDivisions);

  useEffect(() => {
    getServices()
      .then((data) => {
        if (data && data.length > 0) {
          const sanityDivs = data.map(sanityToDiv);
          const sanityTitles = new Set(sanityDivs.map((d) => d.title));
          const kept = fallbackDivisions.filter((d) => !sanityTitles.has(d.title));
          setDivisions([...kept, ...sanityDivs]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="bg-white py-16 md:py-20 px-6 md:px-12 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-4">OUR CAPABILITIES</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9] mb-6">
            SERVICES &<br />
            <span className="text-primary">DIVISIONS</span>
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed max-w-2xl">
            BM Stone & Glass operates across 5 specialized divisions — from precision glass 
            fabrication and natural stone engineering to industrial PPE supply, CNC cutting 
            services, and heavy equipment rental. One company, complete solutions.
          </p>
        </div>
      </section>

      {/* Division Sections */}
      <section className="px-6 md:px-12 py-16 md:py-20 bg-neutral-light">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-8">
          {divisions.map((div, idx) => (
            <DivisionSection
              key={div.title}
              id={idMap[div.title] || `division-${idx}`}
              tag={div.tag}
              title={div.title}
              icon={iconMap[div.title] || <Layers size={28} />}
              desc={div.desc}
              services={div.services}
              image={div.image}
              reverse={idx % 2 === 1}
              cta={div.ctaLabel && div.ctaLink ? { label: div.ctaLabel, to: div.ctaLink } : undefined}
            />
          ))}
        </div>
      </section>

      {/* Specs Card */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-primary text-white p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-8 leading-[0.9]">
              INDUSTRIAL<br />SPECIFICATIONS
            </h3>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase block mb-1">MAX DIMENSIONS</span>
                <span className="text-lg font-black tracking-tight">4000×2000mm</span>
              </div>
              <div>
                <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase block mb-1">MAX PRESSURE</span>
                <span className="text-lg font-black tracking-tight">60,000 PSI</span>
              </div>
              <div>
                <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase block mb-1">GLASS TEMPERING</span>
                <span className="text-lg font-black tracking-tight">ASTM C1048</span>
              </div>
              <div>
                <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase block mb-1">QUALITY</span>
                <span className="text-lg font-black tracking-tight">CE CERTIFIED</span>
              </div>
            </div>
            <button className="flex items-center gap-3 text-[11px] font-bold tracking-[0.15em] uppercase border border-white/30 px-5 py-3 hover:bg-white hover:text-primary transition-colors duration-200">
              DOWNLOAD TECH SPECS <Download size={14} />
            </button>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-center">
            <div className="border-2 border-primary/10 p-8 md:p-10 text-center">
              <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">START YOUR PROJECT</h2>
              <p className="text-sm text-secondary leading-relaxed mb-8 max-w-md mx-auto">
                Consult with our team for custom glass & stone fabrication, PPE supply, 
                equipment rental, or precision cutting services.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/contact"
                  className="bg-primary text-white px-6 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-secondary transition-colors duration-200 text-center"
                >
                  FREE CONSULTATION
                </Link>
                <a
                  href="https://puritex.com.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-primary text-primary px-6 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-primary hover:text-white transition-colors duration-200 text-center"
                >
                  VIEW PURITEX SITE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
