import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    initials: 'SJ',
    treatment: 'Smile Makeover',
    rating: 5,
    text: "The level of care and precision is unmatched. I was always terrified of the dentist, but Doctor Dude's team completely changed my perspective. My new smile gave me my confidence back.",
    date: 'March 2024'
  },
  {
    name: 'Michael Chen',
    initials: 'MC',
    treatment: 'Dental Implants',
    rating: 5,
    text: "Incredibly professional and pain-free experience. The technology they use is state-of-the-art. The implants look and feel exactly like my natural teeth. Highly recommended.",
    date: 'January 2024'
  },
  {
    name: 'Emma Thompson',
    initials: 'ET',
    treatment: 'Invisalign',
    rating: 5,
    text: "A luxurious experience from the waiting room to the dentist's chair. Everything is explained clearly, and the results of my Invisalign treatment exceeded all my expectations.",
    date: 'November 2023'
  },
  {
    name: 'David Rodriguez',
    initials: 'DR',
    treatment: 'Porcelain Veneers',
    rating: 5,
    text: "The artistry here is incredible. They took the time to design a smile that perfectly fits my face. The results are incredibly natural, and the process was seamless from start to finish.",
    date: 'August 2023'
  },
  {
    name: 'Olivia Sterling',
    initials: 'OS',
    treatment: 'Teeth Whitening',
    rating: 5,
    text: "I couldn't believe the difference after just one session. The clinic feels more like a high-end spa than a dental office. Absolutely phenomenal service and results.",
    date: 'February 2024'
  }
];

export default function Testimonials() {
  const [isHovered, setIsHovered] = useState(false);
  
  // Duplicate array for seamless infinite scroll
  const items = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-32 bg-soft-ivory relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-medical-blue/5 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 mb-16">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block"
          >
            Patient Stories
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-extrabold text-deep-navy tracking-tight"
          >
            Smiles That Speak.
          </motion.h2>
        </div>
      </div>

      <div 
        className="relative flex overflow-hidden group py-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left Fade */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-soft-ivory to-transparent z-20 pointer-events-none" />
        
        <motion.div 
          className="flex gap-8 px-4"
          animate={{ x: isHovered ? undefined : "-50%" }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
        >
          {items.map((testimonial, index) => (
            <div
              key={index}
              className="glass-panel p-10 rounded-[2.5rem] relative hover:bg-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 min-w-[380px] md:min-w-[450px] shrink-0 border border-white/80"
            >
              <Quote className="absolute top-10 right-10 text-medical-blue/10 w-16 h-16 rotate-180 transition-transform duration-500 group-hover:scale-110" />
              
              <div className="flex items-center gap-1 mb-6 text-medical-blue">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                  >
                    <Star size={18} fill="currentColor" />
                  </motion.div>
                ))}
              </div>
              
              <p className="text-deep-navy font-medium text-lg leading-relaxed mb-10 relative z-10">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-5 pt-6 mt-auto">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-medical-blue to-teal-400 flex items-center justify-center text-white font-extrabold tracking-wider shadow-lg">
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-extrabold text-deep-navy">{testimonial.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-warm-gray mt-1">
                    <span className="font-semibold text-medical-blue">{testimonial.treatment}</span>
                    <span>•</span>
                    <span>{testimonial.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        
        {/* Right Fade */}
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-soft-ivory to-transparent z-20 pointer-events-none" />
      </div>
    </section>
  );
}
