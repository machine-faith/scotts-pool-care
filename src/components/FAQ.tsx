import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What areas do you service?',
    answer: 'We cover the entire Northern Beaches and North Shore of Sydney. From Palm Beach down to Manly, and across to Mosman and St Ives. If you are unsure whether we cover your suburb, just give Scott a call.',
  },
  {
    question: 'How do you price your pool services?',
    answer: 'Every pool is unique, so we provide free, tailored quotes rather than flat rates. This ensures you only pay for what your specific equipment and water really need. Contact us to arrange a quick on-site assessment.',
  },
  {
    question: 'Do you do salt water conversions?',
    answer: 'Yes! Converting pools from traditional chlorine to salt water systems is one of our specialties. It is often much gentler on the skin and eyes, and many of our clients love the switch.',
  },
  {
    question: 'Can you help us understand how our new pool works?',
    answer: 'Absolutely. We offer dedicated Handover and Education sessions for new pool owners. Scott will walk you through your pump, filter, chlorinator, and chemical requirements so you have total peace of mind.',
  },
  {
    question: 'My pool is completely green. Can you recover it?',
    answer: 'Yes, we are Green Pool Recovery experts. Using specialized chemical shock treatments, flocculation, and intensive filtration, we can usually restore severe green pools back to crystal clear condition within a few days.',
  },
  {
    question: 'Do you maintain commercial pools or just residential?',
    answer: 'We specialize in residential pools across the Northern Beaches. Being a family-owned business, we prefer working closely with homeowners to give them the best possible swimming experience.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-32 bg-navy-800">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="text-aqua-500">Questions</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know before booking. Can't find your answer? <a href="#contact" className="text-aqua-500 hover:underline">Get in touch</a>.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggle(idx)}
                aria-expanded={openIndex === idx}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-bold text-lg pr-4">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-aqua-500 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
