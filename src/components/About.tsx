import { motion } from 'motion/react';
import { Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl">
              <div className="absolute inset-0 bg-medical-blue/10 mix-blend-overlay z-10" />
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80" 
                alt="Dr. Dude - Lead Dentist" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-3xl shadow-xl border border-white/60 hidden md:flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-medical-blue rounded-full flex items-center justify-center text-white">
                <Award size={24} />
              </div>
              <div>
                <p className="text-sm text-warm-gray font-bold uppercase tracking-wider">Top Rated</p>
                <p className="text-xl font-extrabold text-deep-navy">Dentist 2024</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2"
          >
            <span className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-6 block">
              Meet The Expert
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-deep-navy mb-8 leading-[1.1] tracking-tight">
              Redefining <br/>Dental Excellence.
            </h2>
            
            <div className="space-y-6 text-warm-gray text-lg font-light leading-relaxed mb-10">
              <p>
                With over a decade of clinical excellence, Dr. Dude combines advanced medical science with a meticulous eye for aesthetics. We believe that dentistry is not just about treating teeth—it's about treating people.
              </p>
              <p>
                Our philosophy is rooted in minimally invasive techniques, ensuring that every procedure is as comfortable as it is effective. From complex restorative work to subtle cosmetic enhancements, every treatment plan is tailored specifically to you.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
