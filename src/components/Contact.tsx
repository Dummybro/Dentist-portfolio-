import { motion } from 'motion/react';
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      {/* Soft abstract background elements */}
      <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-medical-blue/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <span className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block">
              Book a Consultation
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-deep-navy mb-6 tracking-tight">
              Begin Your Journey.
            </h2>
            <p className="text-warm-gray mb-12 font-light text-lg leading-relaxed max-w-xl">
              Leave your details below and our concierge team will contact you shortly to arrange your private consultation.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-deep-navy/70">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10 outline-none transition-all bg-gray-50/50 text-deep-navy placeholder:text-gray-400"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-deep-navy/70">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10 outline-none transition-all bg-gray-50/50 text-deep-navy placeholder:text-gray-400"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-deep-navy/70">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10 outline-none transition-all bg-gray-50/50 text-deep-navy placeholder:text-gray-400"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-deep-navy/70">Service of Interest</label>
                <select className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10 outline-none transition-all bg-gray-50/50 text-deep-navy appearance-none">
                  <option>General Checkup & Cleaning</option>
                  <option>Cosmetic Consultation (Veneers/Whitening)</option>
                  <option>Dental Implants</option>
                  <option>Invisalign / Orthodontics</option>
                  <option>Emergency Care</option>
                </select>
              </div>
              
              <button className="mt-8 bg-deep-navy text-white px-8 py-5 rounded-full font-bold tracking-wide hover:bg-medical-blue transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-medical-blue/20 flex justify-center items-center gap-3 group w-full md:w-auto overflow-hidden relative">
                <span className="relative z-10">Request Appointment</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-medical-blue to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-soft-ivory rounded-[3rem] -z-10 translate-x-4 translate-y-4" />
            <div className="bg-white p-10 md:p-14 rounded-[3rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col justify-center h-full">
              <h3 className="text-2xl font-extrabold text-deep-navy mb-10">Clinic Information.</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-medical-blue shrink-0 group-hover:bg-medical-blue group-hover:text-white transition-colors duration-300">
                    <MapPin size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-deep-navy mb-2">Our Location</h4>
                    <p className="text-warm-gray leading-relaxed font-light">
                      123 Prestige Boulevard<br />
                      Suite 400<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gray-100" />

                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-medical-blue shrink-0 group-hover:bg-medical-blue group-hover:text-white transition-colors duration-300">
                    <Phone size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-deep-navy mb-2">Contact Details</h4>
                    <p className="text-warm-gray leading-relaxed font-light">
                      +1 (800) 555-SMILE<br />
                      concierge@doctordude.com
                    </p>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gray-100" />

                <div className="flex items-start gap-6 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-medical-blue shrink-0 group-hover:bg-medical-blue group-hover:text-white transition-colors duration-300">
                    <Clock size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-bold text-deep-navy mb-2">Operating Hours</h4>
                    <p className="text-warm-gray leading-relaxed font-light">
                      Mon - Thu: 8:00 AM - 6:00 PM<br />
                      Fri: 8:00 AM - 2:00 PM<br />
                      Sat - Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
