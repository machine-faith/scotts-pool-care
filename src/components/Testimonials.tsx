import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Customer Review',
    role: 'Northern Beaches',
    content: 'Scott is very trustworthy and professional and knows pools extremely well. Highly recommended.',
    stars: 5,
  },
  {
    name: 'Regular Client',
    role: 'Mosman NSW',
    content: 'We love not having to do a single thing to our pool other than swim & have fun in it. Its so simple! Its great to have peace of mind that the pool is well looked after...',
    stars: 5,
  },
  {
    name: 'Satisfied Customer',
    role: 'Manly NSW',
    content: 'Scott and his wife Amber are professional and are a friendly couple. We are very happy with the service provided.',
    stars: 5,
  },
  {
    name: 'Salt Water Client',
    role: 'Avalon NSW',
    content: 'He helped us switch from chlorine to salt which has made such a difference... Would highly recommend his services for specific issues or regular maintenance.',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-32 bg-navy-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-aqua-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-aqua-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-aqua-500 font-bold tracking-widest uppercase text-sm mb-4"
          >
            Social Proof
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            What Our <span className="text-aqua-500">Clients Say</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Don't just take our word for it. Here is what real families across the Northern Beaches think of our service.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-navy-900/50 backdrop-blur-sm p-8 rounded-3xl border border-white/5 hover:border-aqua-500/30 transition-colors group relative"
            >
              <Quote className="absolute top-6 right-8 text-aqua-500/10 group-hover:text-aqua-500/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-aqua-500 text-aqua-500" />
                ))}
              </div>

              <p className="text-slate-300 mb-8 leading-relaxed italic">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-800 border border-white/10 flex items-center justify-center text-aqua-500 font-bold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-slate-500 text-xs uppercase tracking-tighter">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
