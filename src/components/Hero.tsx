import { motion } from 'motion/react';
import { ArrowRight, Calendar, Star, Activity, Sparkles, ShieldCheck } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] pt-32 pb-20 flex items-center overflow-hidden">
      {/* Background Soft Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-medical-blue/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-mint-green/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-light-gray/50 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Column - Content */}
        <motion.div 
          className="max-w-2xl z-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 border-white/80 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-medical-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-medical-blue"></span>
            </span>
            <span className="text-xs font-bold text-deep-navy tracking-widest uppercase">Accepting New Patients</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-deep-navy leading-[1.1] mb-6">
            The Art of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-blue to-teal-400">Modern Dentistry.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg text-warm-gray mb-10 leading-relaxed max-w-xl font-light">
            Experience world-class healthcare tailored to you. Doctor Dude brings over 15 years of expertise, advanced technologies, and a commitment to your comfort and well-being.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 mb-16">
            <a href="#contact" className="bg-deep-navy text-white px-8 py-4 rounded-full font-bold hover:bg-medical-blue transition-all duration-500 hover:shadow-[0_8px_30px_rgb(37,99,235,0.3)] flex items-center gap-2 group hover:-translate-y-1">
              Book Appointment
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a href="#services" className="px-8 py-4 rounded-full font-bold text-deep-navy flex items-center gap-2 hover:bg-deep-navy/5 transition-colors duration-300">
              Explore Services
            </a>
          </motion.div>
          
          {/* Stats Grid */}
          <motion.div variants={containerVariants} className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200/50 pt-8">
            {[
              { label: 'Years Experience', value: 15, suffix: '+' },
              { label: 'Happy Patients', value: 12, suffix: 'k+' },
              { label: 'Success Rate', value: 99, suffix: '%' },
              { label: 'Awards Won', value: 24, suffix: '' },
            ].map((stat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="flex flex-col">
                <span className="text-3xl font-extrabold text-deep-navy mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-xs font-semibold text-warm-gray tracking-wide uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Right Column - Abstract Presentation */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative h-[600px] w-full hidden lg:flex items-center justify-center z-10"
        >
          {/* Central Floating Element */}
          <div className="relative w-[400px] h-[400px]">
             {/* Glowing Background */}
             <div className="absolute inset-0 bg-gradient-to-tr from-medical-blue/20 to-teal-200/20 rounded-full blur-3xl animate-pulse-slow" />
             
             {/* Central Abstract Shape */}
             <motion.div 
               animate={{ y: [-15, 15, -15], rotate: [0, 2, -2, 0] }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="absolute inset-0 flex items-center justify-center"
             >
               <div className="w-64 h-64 glass-panel rounded-[2rem] border border-white/80 shadow-2xl flex items-center justify-center overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/20" />
                 
                 {/* Abstract Tooth / Dental Icon Representation */}
                 <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-medical-blue relative z-10 drop-shadow-xl opacity-90">
                   <path d="M12 2C8 2 4 5 4 10c0 4 2 6 3 9 1 2 2 3 5 3s4-1 5-3c1-3 3-5 3-9 0-5-4-8-8-8z" />
                   <path d="M12 22v-6" />
                   <path d="M9 13.5v-3" />
                   <path d="M15 13.5v-3" />
                 </svg>
                 
                 <div className="absolute top-0 right-0 w-32 h-32 bg-teal-100/40 rounded-full blur-2xl" />
                 <div className="absolute bottom-0 left-0 w-32 h-32 bg-medical-blue/10 rounded-full blur-2xl" />
               </div>
             </motion.div>

             {/* Floating UI Elements */}
             <motion.div 
               animate={{ y: [-8, 8, -8], x: [-5, 5, -5] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute top-10 -right-12 glass-panel px-5 py-4 rounded-[1.5rem] flex items-center gap-4 shadow-xl border border-white/80 z-30"
             >
               <div className="w-12 h-12 rounded-full bg-medical-blue/10 text-medical-blue flex items-center justify-center">
                 <Sparkles size={20} />
               </div>
               <div>
                 <p className="text-xs text-warm-gray font-bold uppercase tracking-wider mb-1">Service</p>
                 <p className="text-sm font-extrabold text-deep-navy">Cosmetic Excellence</p>
               </div>
             </motion.div>

             <motion.div 
               animate={{ y: [10, -10, 10], x: [5, -5, 5] }}
               transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
               className="absolute bottom-16 -left-16 glass-panel px-5 py-4 rounded-[1.5rem] flex items-center gap-4 shadow-xl border border-white/80 z-30"
             >
               <div className="w-12 h-12 rounded-full bg-mint-green/50 text-emerald-600 flex items-center justify-center">
                 <ShieldCheck size={20} />
               </div>
               <div>
                 <p className="text-xs text-warm-gray font-bold uppercase tracking-wider mb-1">Technology</p>
                 <p className="text-sm font-extrabold text-deep-navy">Laser Precision</p>
               </div>
             </motion.div>

             <motion.div 
               animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-1/2 -translate-y-1/2 -right-24 glass-panel p-3 rounded-full shadow-lg border border-white/80 z-20 flex items-center justify-center bg-white"
             >
               <div className="w-14 h-14 rounded-full border-2 border-dashed border-medical-blue/30 flex items-center justify-center">
                 <Activity size={24} className="text-medical-blue" />
               </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
