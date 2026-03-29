import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../lib/useDocumentTitle';

const NotFound: React.FC = () => {
  useDocumentTitle('Page Not Found — 404');

  return (
    <div className="flex flex-col min-h-screen">
      <section className="flex-1 flex items-center justify-center bg-white px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-lg"
        >
          <span className="text-[10px] font-black tracking-[0.3em] text-primary/50 uppercase block mb-6">
            ERROR 404
          </span>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-primary leading-none mb-4">
            404
          </h1>
          <h2 className="text-xl md:text-2xl font-black tracking-tighter mb-4">
            PAGE NOT FOUND
          </h2>
          <p className="text-sm text-secondary leading-relaxed mb-10">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-primary text-white px-8 py-4 text-xs font-bold tracking-[0.15em] uppercase hover:bg-secondary transition-colors duration-200"
          >
            <ArrowLeft size={16} />
            BACK TO HOME
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default NotFound;
