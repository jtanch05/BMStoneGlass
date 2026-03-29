import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Droplets, Scan, DoorOpen, Grip } from 'lucide-react';
import { Link } from 'react-router-dom';

const Engineering: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-16 md:py-20 px-6 md:px-12 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-4">PRECISION FABRICATION — BM GLASS & STONE</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9] mb-6">
            ENGINEERING EXCELLENCE IN<br />
            <span className="text-primary">STONE & GLASS</span>
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed max-w-2xl">
            Glass with wide range of effects, pleasing sizes, patterns and colours allows interior 
            designers endless possibilities. Natural stones offer beauty, variety and durability. 
            In BM Glass & Stone, the key principle is to offer high quality glass and stone with 
            top aesthetical and technical characteristics.
          </p>
        </div>
      </section>

      {/* Project Gallery - Bento Grid */}
      <section className="px-6 md:px-12 bg-white pb-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {/* Top Left - Large: Glass Canopy */}
            <div className="md:col-span-2 relative h-72 md:h-96 overflow-hidden group cursor-pointer">
              <img
                src="/projects/glasscanopy/paradigm1.webp"
                alt="Structural Glass Canopies"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-[9px] font-black tracking-[0.2em] uppercase block mb-1 text-white/60">LANDMARK PROJECT</span>
                <h3 className="text-xl md:text-2xl font-black tracking-tighter">STRUCTURAL GLASS CANOPIES</h3>
                <p className="text-xs text-white/60 mt-1">Landmark residential development</p>
              </div>
            </div>

            {/* Top Right: Waterjet */}
            <div className="relative h-72 md:h-96 overflow-hidden group cursor-pointer">
              <img
                src="/projects/waterjet/waterjet1.webp"
                alt="Waterjet Precision Cutting"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-[9px] font-black tracking-[0.2em] uppercase block mb-1 text-white/60">PRECISION</span>
                <h3 className="text-xl md:text-2xl font-black tracking-tighter">WATERJET CUTTING</h3>
              </div>
            </div>

            {/* Bottom Left: Stone Inlays */}
            <div className="relative h-64 md:h-72 overflow-hidden group cursor-pointer">
              <img
                src="/projects/stonewall/stonewall1.webp"
                alt="Custom Stone Inlays"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-[9px] font-black tracking-[0.2em] uppercase block mb-1 text-white/60">INTERIOR ARCHITECTURE</span>
                <h3 className="text-lg md:text-xl font-black tracking-tighter">CUSTOM STONE INLAYS</h3>
              </div>
            </div>

            {/* Bottom Right: Auto Doors */}
            <div className="md:col-span-2 relative h-64 md:h-72 overflow-hidden group cursor-pointer">
              <img
                src="/projects/automationdoor/installationautodoor (1).webp"
                alt="Automated Entry Systems"
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-[9px] font-black tracking-[0.2em] uppercase block mb-1 text-white/60">SYSTEMS ENGINEERING</span>
                <h3 className="text-lg md:text-xl font-black tracking-tighter">AUTOMATED DOOR SYSTEMS</h3>
                <p className="text-xs text-white/60 mt-1">Commercial automated glass entrance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Services Section */}
      <section className="py-16 md:py-20 px-6 md:px-12 bg-neutral-light border-y border-primary/10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column - Services */}
          <div>
            <span className="text-[10px] font-black tracking-[0.3em] text-secondary/50 uppercase block mb-3">CORE CAPABILITIES</span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter leading-[0.9] mb-6">TECHNICAL SERVICES</h2>
            <p className="text-sm text-secondary leading-relaxed mb-10 max-w-md">
              Our factory in Kulai, Johor is equipped with industry-leading CNC machinery and 
              precision tools, allowing us to execute complex glass and stone designs with 
              zero-tolerance margins.
            </p>

            {/* Service Items */}
            <div className="flex flex-col gap-5">
              <div className="flex gap-5 items-start p-5 bg-white border border-primary/10">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                  <Droplets size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-[0.1em] mb-2">WATERJET CUTTING</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    Cold cutting process for heat-sensitive materials. Precision waterjet cutting 
                    for floor tiles, stone inlays, and intricate patterns with ±0.1mm accuracy.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start p-5 bg-white border border-primary/10">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                  <Scan size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-[0.1em] mb-2">LASER ENGRAVING</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    High-detail surface marking for stone and glass. Suitable for 
                    architectural signage, detailed textures, and custom branding.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start p-5 bg-white border border-primary/10">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                  <DoorOpen size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-[0.1em] mb-2">AUTOMATIC DOOR SYSTEMS</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    Sensor-activated glass door systems for commercial and institutional 
                    environments. Complete installation and maintenance services.
                  </p>
                </div>
              </div>

              <div className="flex gap-5 items-start p-5 bg-white border border-primary/10">
                <div className="w-10 h-10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                  <Grip size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-[0.1em] mb-2">VACUUM LIFTER (SALE & RENTAL)</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    Heavy-duty vacuum suction lifting equipment for glass panel installation. 
                    Available for purchase or rental for project-based needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Specs Card */}
          <div className="flex flex-col justify-center">
            <div className="bg-primary text-white p-8 md:p-10 mb-6">
              <h3 className="text-2xl md:text-3xl font-black tracking-tighter mb-8 leading-[0.9]">
                INDUSTRIAL<br />SPECIFICATIONS
              </h3>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <span className="text-[9px] font-bold tracking-[0.15em] text-white/40 uppercase block mb-1">MAX DIMENSIONS</span>
                  <span className="text-lg font-black tracking-tight">4000X2000mm</span>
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

            {/* Additional Services */}
            <div className="bg-white border border-primary/10 p-6">
              <h4 className="text-xs font-black tracking-[0.1em] mb-4">ADDITIONAL SERVICES</h4>
              <div className="flex flex-col gap-2">
                {[
                  'Glass Canopy Design & Installation',
                  'Office Soundproof / Bulletproof Glass Partitions',
                  'Safety Glass Whiteboards',
                  'Wall Glass Photo Frames',
                  'Convex Mirrors (Reversing / Blind Spot)',
                  'Stone Paint (Faux Stone Finish)',
                  'Custom Shelving & Architecture',
                ].map((service, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary shrink-0" />
                    <span className="text-xs text-secondary">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <div className="border-2 border-primary/10 py-14 px-8 md:px-16">
            <h2 className="text-2xl md:text-3xl font-black tracking-tighter mb-4">START YOUR PROJECT</h2>
            <p className="text-sm text-secondary leading-relaxed mb-8 max-w-md mx-auto">
              Consult with our engineering team for custom glass & stone fabrication, 
              architectural installations, or equipment rental.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="bg-primary text-white px-6 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-secondary transition-colors duration-200 text-center"
              >
                TECHNICAL CONSULTATION
              </Link>
              <Link
                to="/contact"
                className="border-2 border-primary text-primary px-6 py-3 text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-primary hover:text-white transition-colors duration-200 text-center"
              >
                REQUEST SAMPLES
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Engineering;
