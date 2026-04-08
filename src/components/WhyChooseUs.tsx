import React from 'react';
import { motion } from 'motion/react';
import { Quote, Clock, ShieldCheck, HeartHandshake, Sparkles, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Highly Trusted',
    description: 'We are fully insured, ABN registered, and known across the Northern Beaches for our reliability and honesty.',
  },
  {
    icon: Clock,
    title: 'Prompt & Responsive',
    description: 'Scott and Amber pride themselves on returning calls quickly and showing up exactly when promised.',
  },
  {
    icon: HeartHandshake,
    title: 'Family Owned',
    description: 'We are a local family business, not a faceless franchise. We stake our own name on every pool we care for.',
  },
  {
    icon: Quote,
    title: 'Free Quotes',
    description: 'Because every pool is unique, we offer customized free quotes instead of generic flat rates.',
  },
  {
    icon: Sparkles,
    title: 'Complete Solutions',
    description: 'From routine servicing and pressure washing to major green pool recoveries and equipment replacements.',
  },
  {
    icon: MapPin,
    title: 'Local Specialists',
    description: 'Operating since 2006, we understand exactly what the coastal environments of Northern Sydney require.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Why <span className="text-aqua-500">Scott's?</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            There are plenty of pool guys, but Scott's Pool Care provides the unmatched personal touch and technical expertise only a dedicated family business can offer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-8 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-aqua-500/50 hover:bg-white/[0.09] transition-all group"
            >
              <div className="w-12 h-12 bg-aqua-500/15 rounded-xl flex items-center justify-center mb-6 group-hover:bg-aqua-500 transition-colors">
                <reason.icon size={24} className="text-aqua-500 group-hover:text-navy-900 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
