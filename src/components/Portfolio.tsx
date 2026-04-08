import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';

const projects = [
  {
    name: 'Northern Beaches Recovery',
    suburb: 'Northern Beaches',
    service: 'Full Algae Recovery',
    type: 'slider',
    before: '/images/pool 1 before .jpg',
    after: '/images/pool 1 after.jpg',
  },
  {
    name: 'Drained Pool Service',
    suburb: 'North Shore',
    service: 'Major Restoration',
    type: 'image',
    image: '/images/drained pool.jpg',
  },
  {
    name: 'Manual Vacuuming Job',
    suburb: 'Mosman',
    service: 'Deep Hand Cleaning',
    type: 'image',
    image: '/images/kind of job for a manual pool vacuum.jpg',
  },
  {
    name: 'Equipment Maintenance',
    suburb: 'Avalon',
    service: 'Filter Upgrades',
    type: 'image',
    image: '/images/pool filter.jpg',
  },
];

function BeforeAfterSlider({ beforeImage, afterImage }: { beforeImage: string, afterImage: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPosition((x / rect.width) * 100);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleMove(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  return (
    <div 
      className="relative w-full h-full cursor-ew-resize select-none overflow-hidden touch-none"
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerUp={() => setIsDragging(false)}
      onPointerMove={(e) => isDragging && handleMove(e.clientX)}
    >
      <img src={afterImage} alt="After" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      <div 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none border-r-2 border-white"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={beforeImage} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div 
        className="absolute top-0 bottom-0 w-8 -ml-4 flex items-center justify-center z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="w-10 h-10 bg-white backdrop-blur rounded-full flex items-center justify-center shadow-2xl">
          <MoveHorizontal size={20} className="text-navy-900" />
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-navy-900/80 backdrop-blur-sm text-white px-3 py-1 rounded text-xs py-1 font-bold pointer-events-none">BEFORE</div>
      <div className="absolute top-4 right-4 bg-aqua-500 text-navy-900 px-3 py-1 rounded text-xs py-1 font-bold pointer-events-none">AFTER</div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="text-aqua-500 font-bold tracking-widest uppercase text-sm mb-4">Portfolio</div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Authentic <span className="text-aqua-500">Results</span>
            </h2>
            <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
              We let our work speak for itself. These are real transformations and maintenance projects from the Northern Beaches suburbs we serve.
            </p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-white/10 mx-12 mb-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="relative aspect-video overflow-hidden rounded-3xl bg-navy-800 shadow-2xl border border-white/5 group">
                {project.type === 'slider' ? (
                  <BeforeAfterSlider beforeImage={project.before!} afterImage={project.after!} />
                ) : (
                  <>
                    <img src={project.image} alt={project.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent opacity-60" />
                  </>
                )}
              </div>
              
              <div className="px-2">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-white text-2xl font-display font-bold">{project.name}</h3>
                  <div className="text-aqua-500 text-xs font-bold uppercase tracking-widest">{project.suburb}</div>
                </div>
                <div className="text-slate-400 text-sm flex items-center gap-3">
                  <span className="w-8 h-px bg-aqua-500/50" />
                  {project.service}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
