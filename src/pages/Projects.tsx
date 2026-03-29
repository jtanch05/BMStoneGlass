import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProjects, urlFor } from '../lib/sanity';
import type { SanityProject } from '../lib/sanity';
import { useDocumentTitle } from '../lib/useDocumentTitle';

type Project = {
  category: string;
  title: string;
  description: string;
  mainImage: string;
  gallery: string[];
};

const fallbackProjects: Project[] = [
  {
    category: 'LANDMARK PROJECT',
    title: 'STRUCTURAL GLASS CANOPIES',
    description: 'Landmark residential — structural glass canopies',
    mainImage: '/projects/glasscanopy/paradigm1.webp',
    gallery: ['/projects/glasscanopy/paradigm1.webp', '/projects/glasscanopy/paradigm2.webp'],
  },
  {
    category: 'PRECISION',
    title: 'WATERJET CUTTING',
    description: 'Bespoke precision marble cutting for corporate lobby',
    mainImage: '/projects/waterjet/waterjet1.webp',
    gallery: [
      '/projects/waterjet/waterjet1.webp',
      '/projects/waterjet/waterjet2.webp',
      '/projects/waterjet/waterjet3.webp',
      '/projects/waterjet/waterjet4.webp'
    ],
  },
  {
    category: 'INTERIOR ARCHITECTURE',
    title: 'CUSTOM STONE INLAYS',
    description: 'High-end residential interior stonework',
    mainImage: '/projects/stonewall/stonewall1.webp',
    gallery: [
      '/projects/stonewall/stonewall1.webp',
      '/projects/stonewall/stonewall2.webp',
      '/projects/stonewall/stonewall3.webp',
      '/projects/stonewall/stonewall4.webp'
    ],
  },
  {
    category: 'INDUSTRIAL',
    title: 'EQUIPMENT RENTAL DEPLOYMENT',
    description: 'Vacuum lifter handling 800kg glass panels on site',
    mainImage: '/projects/vacummlifter/vacummlifter.webp',
    gallery: [
      '/projects/vacummlifter/vacummlifter.webp',
      '/projects/vacummlifter/vacummlifter2.webp',
      '/projects/vacummlifter/vacummlifter3.webp'
    ],
  },
  {
    category: 'RESIDENTIAL',
    title: 'CUSTOM MIRROR INSTALLATION',
    description: 'Premium bespoke mirror installations',
    mainImage: '/projects/mirror/mirror1.webp',
    gallery: ['/projects/mirror/mirror1.webp', '/projects/mirror/mirror2.webp'],
  },
  {
    category: 'SYSTEMS ENGINEERING',
    title: 'AUTOMATED DOOR SYSTEMS',
    description: 'Automated sliding glass entrance — supply and installation',
    mainImage: '/projects/automationdoor/installationautodoor (1).webp',
    gallery: [
      '/projects/automationdoor/installationautodoor (1).webp',
      '/projects/automationdoor/installationautodoor (2).webp',
      '/projects/automationdoor/installationautodoor (3).webp',
      '/projects/automationdoor/installationautodoor (4).webp'
    ],
  },
  {
    category: 'BUILDING ENVELOPE',
    title: 'CURTAIN WALL INSTALLATION',
    description: 'Curtain wall project installation works',
    mainImage: '/projects/curtainwall/installationcurtainwall (1).webp',
    gallery: [
      '/projects/curtainwall/installationcurtainwall (1).webp',
      '/projects/curtainwall/installationcurtainwall (2).webp',
      '/projects/curtainwall/installationcurtainwall (3).webp',
      '/projects/curtainwall/installationcurtainwall (4).webp'
    ],
  },
  {
    category: 'LANDMARK PROJECT',
    title: 'LANDMARK — GLASS CANOPY INSTALLATION & REPLACEMENT',
    description: 'Installation and replacement works for structural glass canopies',
    mainImage: '/projects/jbparadigmglass/jbparadigm (1).webp',
    gallery: [
      '/projects/jbparadigmglass/jbparadigm (1).webp',
      '/projects/jbparadigmglass/jbparadigm (2).webp',
      '/projects/jbparadigmglass/jbparadigm (3).webp',
      '/projects/jbparadigmglass/jbparadigm (4).webp',
      '/projects/jbparadigmglass/jbparadigm (5).webp',
      '/projects/jbparadigmglass/jbparadigm (6).webp',
      '/projects/jbparadigmglass/jbparadigm (7).webp',
      '/projects/jbparadigmglass/jbparadigm (8).webp'
    ],
  },
  {
    category: 'DOOR SYSTEMS',
    title: 'ALUMINIUM FRAME & ALUMINIUM SWING DOOR',
    description: 'Aluminium frame and swing door installation project',
    mainImage: '/projects/aluminumframedoor/Picture1.webp',
    gallery: [
      '/projects/aluminumframedoor/Picture1.webp',
      '/projects/aluminumframedoor/Picture2.webp',
      '/projects/aluminumframedoor/Picture3.webp',
      '/projects/aluminumframedoor/Picture4.webp',
      '/projects/aluminumframedoor/Picture5.webp',
      '/projects/aluminumframedoor/Picture6.webp'
    ],
  },
  {
    category: 'COMMERCIAL',
    title: 'COMMERCIAL — REPLACEMENT GLASS',
    description: 'Replacement glass works for a major shopping centre',
    mainImage: '/projects/citysquare/citysquare1.webp',
    gallery: [
      '/projects/citysquare/citysquare1.webp',
      '/projects/citysquare/citysquare2.webp',
      '/projects/citysquare/citysquare3.webp'
    ],
  },
];

function sanityToProject(sp: SanityProject): Project {
  return {
    category: sp.category,
    title: sp.title,
    description: sp.description || '',
    mainImage: urlFor(sp.mainImage).width(800).url(),
    gallery: (sp.gallery || []).map((img) => urlFor(img).width(1400).url()),
  };
}

const Projects: React.FC = () => {
  useDocumentTitle('Featured Projects — Our Portfolio');
  const [projects, setProjects] = useState<Project[]>(fallbackProjects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    getProjects()
      .then((data) => {
        if (data && data.length > 0) {
          const sanityProjects = data.map(sanityToProject);
          const sanityTitles = new Set(sanityProjects.map((p) => p.title));
          const kept = fallbackProjects.filter((p) => !sanityTitles.has(p.title));
          setProjects([...kept, ...sanityProjects]);
        }
      })
      .catch(() => {
        // Sanity unavailable — keep fallback data
      });
  }, []);

  const openGallery = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const closeGallery = () => {
    setSelectedProject(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-16 md:py-20 px-6 md:px-12 border-b border-primary/10">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-4">OUR PORTFOLIO</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9] mb-6">
            FEATURED<br />
            <span className="text-primary">PROJECTS</span>
          </h1>
          <p className="text-sm md:text-base text-secondary leading-relaxed max-w-2xl">
            A showcase of our engineering excellence across commercial, residential, and industrial 
            developments. From complex structural canopies to precision interior stonework, our 
            portfolio highlights defining architectural achievements in Malaysia.
          </p>
        </div>
      </section>

      {/* Project Gallery - Uniform Grid */}
      <section className="px-6 md:px-12 bg-neutral-light py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                onClick={() => openGallery(project)}
                className="relative aspect-[4/3] overflow-hidden group cursor-pointer"
              >
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors duration-500" />
                
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white max-w-[80%]">
                  <span className="text-[9px] font-black tracking-[0.2em] uppercase block mb-2 text-white/80">
                    {project.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black tracking-tighter mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-white/70">
                    {project.description}
                  </p>
                </div>

                {/* Hover Reveal Arrow */}
                <div className="absolute top-6 right-6 md:top-8 md:right-8 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white opacity-0 transform translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-white text-center border-t border-primary/10">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 uppercase">
            Start Your Next Project
          </h2>
          <p className="text-sm text-secondary leading-relaxed mb-8 max-w-md mx-auto">
            Bring our expertise to your development. We provide free consultations and project 
            estimates for all glass, stone, and CNC cutting requirements.
          </p>
          <Link
            to="/contact"
            className="btn-industrial flex items-center justify-center gap-2"
          >
            DISCUSS A PROJECT <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Gallery Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-black/95 p-4 md:p-8"
            onClick={closeGallery}
          >
            {/* Header */}
            <div className="flex justify-between items-start md:items-center text-white mb-4 z-10 shrink-0">
              <div className="pr-4">
                <h3 className="text-xl md:text-3xl font-black tracking-tighter mb-1 uppercase">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-white/70">
                  {currentImageIndex + 1} of {selectedProject.gallery.length} Images
                </p>
              </div>
              <button 
                onClick={closeGallery}
                className="text-white/70 hover:text-white transition-colors"
                aria-label="Close Gallery"
              >
                <X size={32} />
              </button>
            </div>

            {/* Main Image Container */}
            <div className="relative flex-1 flex items-center justify-center min-h-0" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  src={selectedProject.gallery[currentImageIndex]} 
                  alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                  className="max-w-full max-h-full object-contain select-none"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              {selectedProject.gallery.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-0 md:left-4 hover:bg-white/10 text-white p-2 md:p-4 h-full md:h-auto flex items-center transition-colors rounded-none md:rounded-full"
                    aria-label="Previous image"
                  >
                    <div className="bg-black/50 p-2 md:p-3 rounded-full backdrop-blur-sm">
                      <ChevronLeft size={32} />
                    </div>
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-0 md:right-4 hover:bg-white/10 text-white p-2 md:p-4 h-full md:h-auto flex items-center transition-colors rounded-none md:rounded-full"
                    aria-label="Next image"
                  >
                    <div className="bg-black/50 p-2 md:p-3 rounded-full backdrop-blur-sm">
                      <ChevronRight size={32} />
                    </div>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {selectedProject.gallery.length > 1 && (
              <div 
                className="h-20 md:h-28 mt-4 md:mt-6 flex justify-start md:justify-center gap-2 overflow-x-auto shrink-0 pb-2 custom-scrollbar" 
                onClick={(e) => e.stopPropagation()}
              >
                {selectedProject.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`h-full aspect-video flex-shrink-0 object-cover relative group overflow-hidden ${
                      idx === currentImageIndex ? 'ring-2 ring-white' : ''
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                    <div className={`absolute inset-0 transition-all duration-300 ${
                      idx === currentImageIndex ? 'bg-transparent' : 'bg-black/60 group-hover:bg-black/30'
                    }`} />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
