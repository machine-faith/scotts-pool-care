import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

export default function AboutStory() {
  return (
    <section id="about" className="py-32 bg-navy-950 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-aqua-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-white/10 shadow-2xl">
              <img 
                src="/images/pool.jpg" 
                alt="Scott's Pool Care - Residential Pool" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 bg-navy-800 border border-white/10 p-6 rounded-2xl shadow-2xl hidden md:block backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-aqua-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-aqua-500" size={28} />
                </div>
                <div>
                  <div className="text-white font-bold text-xl">5.0 ⭐</div>
                  <div className="text-slate-400 text-sm">Google Reviews</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-aqua-500 font-bold tracking-widest uppercase text-sm mb-4">
              Meet The Team
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-display leading-tight">
              The <span className="text-aqua-500">Scott's Pool Care</span> Story
            </h2>
            
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
              <p>
                Founded in 2006, Scott's Pool Care Northern Beaches is a dedicated family-owned business run by Scott and Amber Davies. For nearly two decades, we've held a single core belief: reliable communication and complete transparency are the keys to a stress-free pool.
              </p>
              <p>
                From Allambie Heights to Palm Beach, Scott's deep technical expertise means we don't just 'scoop leaves.' We diagnose complex equipment faults, convert chlorine systems to salt water, and provide specialized Handover Sessions to educate new pool owners on exactly how their backyard oasis functions.
              </p>
              <p className="pl-6 border-l-2 border-aqua-500 italic text-slate-400">
                "We love not having to do a single thing to our pool other than swim & have fun in it. It's so simple! It's great to have peace of mind that the pool is well looked after."
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-8">
              {[
                { value: '2006', label: 'Established' },
                { value: '5.0', label: 'Google Rating' },
                { value: '100%', label: 'Family Owned' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-aqua-500 uppercase tracking-widest font-bold mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
