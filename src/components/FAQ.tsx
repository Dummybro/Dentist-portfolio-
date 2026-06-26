import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Do you accept new patients?",
    answer: "Yes, we are currently welcoming new patients. We offer a comprehensive initial consultation to discuss your dental health goals and create a personalized treatment plan."
  },
  {
    question: "What should I expect during my first visit?",
    answer: "Your first visit includes a thorough examination, digital X-rays if needed, an oral cancer screening, and a detailed discussion about your dental history and any concerns. We prioritize making you feel comfortable and informed."
  },
  {
    question: "Do you offer financing options?",
    answer: "Absolutely. We believe premium dental care should be accessible. We accept most major insurances and offer flexible financing plans, including CareCredit, to help manage the cost of treatments."
  },
  {
    question: "What makes your cosmetic dentistry different?",
    answer: "We utilize digital smile design, allowing you to preview your new smile before treatment begins. Our materials are sourced from top-tier laboratories, ensuring natural-looking, durable results tailored perfectly to your facial structure."
  },
  {
    question: "How do you handle dental anxiety?",
    answer: "Patient comfort is our top priority. We offer a spa-like environment, noise-canceling headphones, sedation options (including nitrous oxide and oral conscious sedation), and a gentle, unhurried approach to care."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-white relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-medical-blue font-bold tracking-widest uppercase text-xs mb-4 block"
          >
            Clear Information
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-extrabold text-deep-navy tracking-tight mb-4"
          >
            Frequently Asked.
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-[2rem] border transition-all duration-500 overflow-hidden ${
                  isOpen ? 'bg-soft-ivory border-medical-blue/20 shadow-lg shadow-medical-blue/5' : 'bg-white border-gray-100 hover:border-gray-200'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-bold text-lg pr-8 transition-colors duration-300 ${isOpen ? 'text-medical-blue' : 'text-deep-navy'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 flex-shrink-0 ${isOpen ? 'bg-medical-blue text-white' : 'bg-gray-50 text-gray-400'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-8 pb-8 text-warm-gray leading-relaxed font-light text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
