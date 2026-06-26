import { motion } from 'motion/react';
import { Cpu, Maximize, Zap, ShieldCheck, ScanLine, Laptop } from 'lucide-react';

const technologies = [
  {
    icon: <ScanLine size={28} strokeWidth={1.5} />,
    title: 'Intraoral Scanners',
    description: '3D impressions in seconds without the messy putty. Highly accurate and incredibly comfortable.',
    size: 'lg'
  },
  {
    icon: <Maximize size={28} strokeWidth={1.5} />,
    title: '3D CBCT Imaging',
    description: 'Comprehensive three-dimensional views of your jaw, teeth, and nerves for precise surgical planning.',
    size: 'md'
  },
  {
    icon: <Zap size={28} strokeWidth={1.5} />,
    title: 'Laser Dentistry',
    description: 'Minimally invasive soft tissue procedures with faster healing times and less discomfort.',
    size: 'sm'
  },
  {
    icon: <Cpu size={28} strokeWidth={1.5} />,
    title: 'AI Diagnostics',
    description: 'Advanced artificial intelligence algorithms that detect early signs of decay and bone loss.',
    size: 'sm'
  },
  {
    icon: <Laptop size={28} strokeWidth={1.5} />,
    title: 'CAD/CAM Restorations',
    description: 'Same-day crowns and veneers designed and milled in-office with exceptional precision.',
    size: 'md'
  },
  {
    icon: <ShieldCheck size={28} strokeWidth={1.5} />,
    title: 'Modern Sterilization',
    description: 'Hospital-grade infection control systems ensuring the highest standards of safety and hygiene.',
    size: 'lg'
  }
];

export default function Technology() {
  return (
    <section id="technology" className="py-32 bg-white relative overflow-hidden">
      {/* Soft abstract background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gray-50 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 justify-between items-end mb-20">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block"
            >
              Innovation
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-extrabold text-deep-navy tracking-tight"
            >
              The Future of Dentistry.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-warm-gray text-lg font-light leading-relaxed max-w-md lg:text-right"
          >
            We invest in state-of-the-art equipment to make your treatments faster, safer, and more comfortable than ever before.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[240px]">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`bg-soft-ivory p-8 rounded-[2.5rem] border border-gray-100/50 relative group hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 overflow-hidden flex flex-col justify-between ${
                tech.size === 'lg' ? 'lg:col-span-2' : 
                tech.size === 'md' ? 'lg:col-span-1' : 
                'lg:col-span-1'
              }`}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-medical-blue/0 to-medical-blue/0 group-hover:from-medical-blue/[0.02] group-hover:to-transparent transition-colors duration-500 pointer-events-none" />
              
              <div className="w-14 h-14 rounded-2xl bg-white text-medical-blue flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-500 ease-out z-10">
                {tech.icon}
              </div>
              
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-deep-navy mb-2">
                  {tech.title}
                </h3>
                
                <p className="text-warm-gray leading-relaxed text-sm font-light">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
