import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Sparkles, Clock } from 'lucide-react';

const reasons = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-medical-blue" />,
    title: "Uncompromising Quality",
    description: "We use only the finest materials and top-tier dental laboratories to ensure your restorations are beautiful and durable."
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-medical-blue" />,
    title: "Patient-First Approach",
    description: "Your comfort is our priority. We take the time to understand your needs and create personalized treatment plans."
  },
  {
    icon: <Sparkles className="w-8 h-8 text-medical-blue" />,
    title: "Artistry in Dentistry",
    description: "Every smile we create is meticulously designed to complement your unique facial features for a natural look."
  },
  {
    icon: <Clock className="w-8 h-8 text-medical-blue" />,
    title: "Respect for Your Time",
    description: "We streamline our processes and utilize advanced technology to minimize your time in the chair without sacrificing quality."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-medical-blue font-semibold tracking-wider uppercase text-xs mb-4 block"
            >
              The Doctor Dude Difference
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-bold text-deep-navy mb-6 tracking-tight"
            >
              Setting a New Standard in Dental Care.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-warm-gray text-lg mb-8 leading-relaxed font-light"
            >
              We believe that exceptional dentistry goes beyond clinical expertise. It’s about creating an environment where you feel valued, heard, and completely at ease from the moment you walk through our doors.
            </motion.p>
          </div>

          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <div className="w-14 h-14 rounded-2xl bg-light-gray flex items-center justify-center mb-6 group-hover:bg-medical-blue/10 transition-colors duration-500">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-3 group-hover:text-medical-blue transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-warm-gray leading-relaxed text-sm font-light">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
