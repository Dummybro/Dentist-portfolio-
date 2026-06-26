import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';

export default function SmileGallery() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current || !isDragging) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent | globalThis.MouseEvent) => handleMove((e as globalThis.MouseEvent).clientX ?? (e as MouseEvent).clientX);
  const handleTouchMove = (e: TouchEvent | globalThis.TouchEvent) => handleMove((e as globalThis.TouchEvent).touches[0].clientX ?? (e as TouchEvent).touches[0].clientX);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section id="gallery" className="py-32 bg-deep-navy relative overflow-hidden text-white">
      {/* Premium Background Lighting */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-medical-blue/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-teal-400/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4 pointer-events-none mix-blend-screen" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block"
          >
            Visual Evidence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-white"
          >
            Smile Transformations.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-gray-400 text-lg font-light leading-relaxed"
          >
            Witness the life-changing results of our premium dental procedures. Slide to compare the astonishing transformations.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto"
        >
          <div 
            ref={containerRef}
            className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-[2.5rem] overflow-hidden cursor-ew-resize group select-none shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-deep-navy"
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* After Image (Base) */}
            <div className={`absolute inset-0 transition-transform duration-700 ease-out ${isHovered ? 'scale-105' : 'scale-100'}`}>
              <img 
                src="https://images.unsplash.com/photo-1590698933947-a202b069a861?auto=format&fit=crop&w=1600&q=80" 
                alt="After Transformation" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                draggable="false"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 to-transparent pointer-events-none mix-blend-multiply" />
            </div>
            
            <div className="absolute bottom-6 right-6 glass-panel border border-white/20 text-white px-5 py-2 rounded-full text-sm font-bold z-10 pointer-events-none shadow-lg tracking-wide uppercase">
              After
            </div>

            {/* Before Image (Clipped) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <div className={`absolute inset-0 transition-transform duration-700 ease-out ${isHovered ? 'scale-105' : 'scale-100'}`}>
                <img 
                  src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=80" 
                  alt="Before Transformation" 
                  className="absolute inset-0 w-full h-full object-cover grayscale-[30%]"
                  draggable="false"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 to-transparent pointer-events-none mix-blend-multiply" />
              </div>
              <div className="absolute bottom-6 left-6 bg-white/90 text-deep-navy px-5 py-2 rounded-full text-sm font-bold shadow-lg pointer-events-none tracking-wide uppercase">
                Before
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-white/80 cursor-ew-resize flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.5)] pointer-events-none"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              <div className={`w-12 h-12 rounded-full bg-white text-medical-blue flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-transform duration-300 ease-out ${isDragging ? 'scale-90' : 'scale-100 group-hover:scale-110'}`}>
                <ArrowLeftRight size={20} strokeWidth={2.5} />
              </div>
            </div>
            
            {/* Interactive Overlay for Dragging */}
            <div className="absolute inset-0 z-20" />
          </div>
          
          <div className="mt-8 flex justify-center text-warm-gray text-sm font-medium items-center gap-2">
            <ArrowLeftRight size={16} /> Drag to compare
          </div>
        </motion.div>
      </div>
    </section>
  );
}
