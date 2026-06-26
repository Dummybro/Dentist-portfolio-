import { motion } from 'motion/react';
import { 
  Smile, 
  Stethoscope, 
  ShieldCheck, 
  Activity,
  Sparkles,
  Search
} from 'lucide-react';

const services = [
  {
    icon: <Stethoscope size={32} strokeWidth={1.5} />,
    title: 'General Dentistry',
    description: 'Comprehensive checkups, professional cleanings, and preventive care to maintain your optimal oral health.',
    details: 'Our general dentistry focuses on preventing disease before it starts. From advanced oral cancer screenings to meticulous cleanings and personalized hygiene plans, we ensure your foundation is perfectly healthy.'
  },
  {
    icon: <Sparkles size={32} strokeWidth={1.5} />,
    title: 'Cosmetic Dentistry',
    description: 'Veneers, teeth whitening, and smile makeovers designed to give you the confidence you deserve.',
    details: 'Using digital smile design, we craft porcelain veneers, perform professional laser whitening, and reshape enamel to create a stunning, natural-looking aesthetic that complements your facial features.'
  },
  {
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacements that restore full function and aesthetics to your smile.',
    details: 'We utilize 3D CBCT scanning for precise surgical placement of titanium implants. The resulting restorations feel, function, and look exactly like natural teeth, preserving your jawbone health.'
  },
  {
    icon: <Smile size={32} strokeWidth={1.5} />,
    title: 'Orthodontics',
    description: 'Invisalign and modern clear aligners for discreet, comfortable, and highly effective teeth straightening.',
    details: 'Achieve a perfectly aligned smile without the hassle of traditional metal braces. We offer custom-fabricated clear aligners tailored to gently and efficiently move your teeth into their ideal positions.'
  },
  {
    icon: <Search size={32} strokeWidth={1.5} />,
    title: 'Endodontics',
    description: 'Advanced root canal treatments utilizing microscopic precision for pain-free tooth preservation.',
    details: 'Save your natural teeth with our microscopic root canal therapies. We use advanced rotary instruments and profound localized anesthesia to ensure the procedure is entirely painless and highly successful.'
  },
  {
    icon: <Activity size={32} strokeWidth={1.5} />,
    title: 'Oral Surgery',
    description: 'Safe and precise extractions, wisdom tooth removal, and bone grafting performed with expert care.',
    details: 'Whether you need a complex wisdom tooth extraction or a bone graft to prepare for an implant, our surgical procedures are performed with maximum precision, safety, and an emphasis on rapid recovery.'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden bg-soft-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block"
          >
            Clinical Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-extrabold text-deep-navy mb-6 tracking-tight"
          >
            Comprehensive Care.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[320px] bg-white rounded-3xl border border-gray-100 overflow-hidden cursor-pointer"
            >
              {/* Default State */}
              <div className="absolute inset-0 p-8 flex flex-col transition-all duration-500 ease-out group-hover:opacity-0 group-hover:scale-95 group-hover:pointer-events-none z-10 bg-white">
                <div className="w-16 h-16 rounded-2xl bg-light-gray flex items-center justify-center mb-auto text-medical-blue transition-transform duration-500">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-deep-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Hover State (Revealed Info) */}
              <div className="absolute inset-0 p-8 bg-medical-blue text-white flex flex-col opacity-0 scale-105 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 z-20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold">
                    {service.title}
                  </h3>
                </div>
                <p className="text-white/90 text-sm leading-relaxed font-light mb-auto">
                  {service.details}
                </p>
                <div className="inline-flex items-center text-white font-bold text-sm tracking-wider uppercase mt-4">
                  Book Consultation
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
