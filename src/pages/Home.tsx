import React, { useState, useEffect } from 'react';
import { Target, ShieldCheck, Zap, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const heroImages = [
  '/images/banners/mainpagebanner.png',
  '/projects/glasscanopy/paradigm1.webp',
  '/projects/waterjet/waterjet1.webp',
  '/projects/stonewall/stonewall1.webp'
];
const division2Img = '/images/divisions/division2Glass.png';

const Home: React.FC = () => {
  useDocumentTitle();

  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] py-20 md:py-0 md:h-[calc(100vh-80px)] flex items-center border-b border-primary overflow-hidden bg-primary">
        {heroImages.map((src, index) => (
          <img 
            key={src}
            src={src} 
            alt="Glass & Stone Engineering" 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out ${index === currentBg ? 'opacity-100' : 'opacity-0'}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
        <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 w-full text-white">
          <div className="max-w-3xl">
            <span className="text-xs font-black tracking-[0.3em] mb-6 block uppercase text-white/60">YOUR EXPERTS IN JOHOR</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6 leading-[0.85]">
              PRECISION GLASS &<br />STONE ENGINEERING
            </h1>
            <p className="text-base text-white/80 leading-relaxed mb-10 max-w-xl">
              Delivering high-quality architectural glass, engineered stone, and precision cutting services. Elevating interiors and exteriors with professional installations.
            </p>
            <Link to="/projects" className="btn-industrial bg-white text-primary hover:bg-neutral-light w-fit flex items-center gap-3">
              VIEW OUR PROJECTS <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Glass & Stone Focused */}
      <section className="py-20 px-6 md:px-12 bg-white border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">BM STONE & GLASS</span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter">WHY CHOOSE US</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Target size={32} />, title: 'PRECISION CRAFTSMANSHIP', desc: 'State-of-the-art CNC and waterjet cutting technology ensures pixel-perfect accuracy for every glass and stone project.' },
              { icon: <ShieldCheck size={32} />, title: 'PREMIUM MATERIALS', desc: 'We source only the highest grade natural stones and architectural glass, guaranteeing durability and stunning aesthetics.' },
              { icon: <Zap size={32} />, title: 'PROFESSIONAL INSTALLATION', desc: 'Our experienced engineering team handles every installation with rigorous safety standards and attention to detail.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-neutral-light p-8 border border-primary/10 flex flex-col space-y-5 group hover:bg-primary hover:text-white transition-colors duration-300">
                <div className="text-primary group-hover:text-white transition-colors">{item.icon}</div>
                <h3 className="text-lg font-black tracking-tight">{item.title}</h3>
                <p className="text-sm text-secondary group-hover:text-white/80 leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Highlight */}
      <section className="py-20 px-6 md:px-12 bg-neutral-light border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div>
              <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">OUR PORTFOLIO</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter">FEATURED PROJECTS</h2>
            </div>
            <Link to="/projects" className="btn-outline flex items-center gap-2 mb-2 shrink-0">
              VIEW ALL <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="mt-8 relative w-full overflow-hidden">
            <div className="hidden md:block absolute inset-y-0 left-0 w-24 lg:w-32 bg-gradient-to-r from-neutral-light to-transparent z-10 pointer-events-none" />
            <div className="hidden md:block absolute inset-y-0 right-0 w-24 lg:w-32 bg-gradient-to-l from-neutral-light to-transparent z-10 pointer-events-none" />

            <div className="flex w-max animate-marquee group hover:[animation-play-state:paused]">
              {[0, 1].map((setIndex) => (
                <div key={setIndex} className="flex gap-4 px-2 items-stretch shrink-0">
                  {[
                    { title: 'STRUCTURAL GLASS CANOPIES', category: 'LANDMARK PROJECT', img: '/projects/glasscanopy/paradigm1.webp' },
                    { title: 'WATERJET CUTTING', category: 'PRECISION', img: '/projects/waterjet/waterjet1.webp' },
                    { title: 'AUTOMATED DOOR SYSTEMS', category: 'SYSTEMS ENGINEERING', img: '/projects/automationdoor/installationautodoor (1).webp' },
                    { title: 'CUSTOM STONE INLAYS', category: 'INTERIOR ARCHITECTURE', img: '/projects/stonewall/stonewall1.webp' },
                    { title: 'EQUIPMENT RENTAL DEPLOYMENT', category: 'INDUSTRIAL', img: '/projects/vacummlifter/vacummlifter.webp' },
                    { title: 'CUSTOM MIRROR INSTALLATION', category: 'RESIDENTIAL', img: '/projects/mirror/mirror1.webp' },
                    { title: 'CURTAIN WALL INSTALLATION', category: 'BUILDING ENVELOPE', img: '/projects/curtainwall/installationcurtainwall (1).webp' },
                    { title: 'COMMERCIAL — REPLACEMENT GLASS', category: 'COMMERCIAL', img: '/projects/citysquare/citysquare1.webp' }
                  ].map((project, idx) => (
                    <Link key={idx} to="/projects" className="w-[280px] md:w-[320px] lg:w-[360px] group relative aspect-[4/5] overflow-hidden border border-primary/10 block shrink-0">
                      <img 
                        src={project.img} 
                        alt={project.title} 
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-transparent group-hover:bg-black/20 transition-colors duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90" />
                      <div className="absolute bottom-6 left-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <span className="text-[9px] font-black tracking-[0.2em] text-white/70 uppercase block mb-2">{project.category}</span>
                        <h3 className="text-lg font-black tracking-tight mb-2 leading-tight">{project.title}</h3>
                        <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-white/40 group-hover:text-white transition-colors uppercase opacity-0 group-hover:opacity-100">
                          EXPLORE <ArrowRight size={12} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="relative min-h-[60vh] py-20 flex items-center border-b border-primary overflow-hidden">
        <img 
          src={division2Img} 
          alt="Engineering Services" 
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 w-full text-white">
          <div className="max-w-2xl">
            <span className="text-xs font-black tracking-[0.3em] mb-6 block uppercase text-white/60">OUR CORE SERVICES</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-6 leading-[0.85]">END-TO-END<br />FABRICATION</h2>
            <p className="text-base text-white/80 leading-relaxed mb-10 max-w-xl">
              From glass canopies to automated door systems and exquisite stone countertops, our comprehensive engineering services allow designers and architects endless possibilities.
            </p>
            <Link to="/services" className="btn-outline border-white text-white hover:bg-white hover:text-primary w-fit flex items-center gap-3">
              EXPLORE OUR SERVICES <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Puritex Partner Banner */}
      <section className="py-20 px-6 md:px-12 bg-neutral-light border-b border-primary/10">
        <div className="max-w-[1000px] mx-auto text-center flex flex-col items-center">
          <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-6">DISTRIBUTION DIVISION</span>
          
          <img 
            src="/images/logos/Puritex-Logo-01.webp" 
            alt="Puritex Logo" 
            className="h-16 md:h-20 w-auto object-contain mix-blend-multiply mb-8" 
          />

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter mb-6">AUTHORIZED DISTRIBUTOR</h2>
          <p className="text-base text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
            In addition to our glass and stone engineering, we are proud to be the trusted distributor for Puritex industrial PPE and hygiene supplies in the Johor market. For medical-grade gloves, cleanroom supplies, and high-quality disposables, please visit our partner site.
          </p>
          <a href="https://puritex.com.my" target="_blank" rel="noopener noreferrer" className="btn-industrial w-fit mx-auto flex items-center gap-3">
            VISIT PURITEX.COM.MY <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-8 leading-[0.9]">READY TO START<br />YOUR PROJECT?</h2>
          <p className="text-base text-secondary mb-12 max-w-2xl mx-auto">
            Whether you need precision glass & stone fabrication for architectural projects, or expert installation — our team is ready to deliver.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="btn-industrial text-base">
              GET A FREE QUOTE
            </Link>
            <Link to="/projects" className="btn-outline text-base">
              BROWSE OUR WORK
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
