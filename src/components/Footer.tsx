import { Facebook, Instagram, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-deep-navy text-white pt-24 pb-12 relative overflow-hidden">
      {/* Subtle wave gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-navy via-slate-900 to-medical-blue/20 opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-medical-blue flex items-center justify-center">
                <span className="text-white font-bold text-lg">D</span>
              </div>
              Doctor Dude
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Ultra-premium dental care combining world-class expertise with modern technology and a luxurious patient experience.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-blue hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-blue hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-medical-blue hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About Dr. Dude', 'Treatments', 'Smile Gallery', 'Patient Reviews', 'Book Consultation'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-medical-blue shrink-0 mt-1" />
                <span>123 Prestige Boulevard<br/>Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={20} className="text-medical-blue shrink-0" />
                <span>+1 (800) 555-SMILE</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={20} className="text-medical-blue shrink-0" />
                <span>concierge@doctordude.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Clinic Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-between text-gray-400 border-b border-white/10 pb-2">
                <span>Mon - Thu</span>
                <span className="text-white">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-gray-400 border-b border-white/10 pb-2">
                <span>Friday</span>
                <span className="text-white">8:00 AM - 2:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-gray-400">
                <span>Sat - Sun</span>
                <span className="text-medical-blue font-medium">Closed</span>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Doctor Dude Dental Practice. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
