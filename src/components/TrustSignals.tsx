import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';

export default function TrustSignals() {
  return (
    <section className="bg-navy-900 border-b border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:border-aqua-500/50 transition-colors">
              <MapPin className="text-aqua-500" size={28} />
            </div>
            <h3 className="text-white font-bold text-xl mb-2 font-display">YOUR LOCAL EXPERTS</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Scott and Amber provide trusted, verified pool care across Sydney's Northern Beaches and North Shore.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-10 flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:border-aqua-500/50 transition-colors">
              <ShieldCheck className="text-aqua-500" size={28} />
            </div>
            <h3 className="text-white font-bold text-xl mb-2 font-display">FAMILY OWNED & OPERATED</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Proudly servicing the Northern Beaches since 2006. Honest communication and friendly service.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-10 flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
          >
            <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:border-aqua-500/50 transition-colors">
              <Phone className="text-aqua-500" size={28} />
            </div>
            <h3 className="text-white font-bold text-xl mb-2 font-display">FREE QUOTES</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Every pool is unique. We provide free, accurate quotes tailored to your specific equipment and water needs.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
