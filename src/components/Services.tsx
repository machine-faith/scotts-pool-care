import React from 'react';
import { motion } from 'motion/react';
import { Droplets, CalendarDays, Zap, ShieldCheck, CheckCircle2, Info } from 'lucide-react';

const services = [
  {
    title: 'Regular Servicing',
    subtitle: 'ONGOING MAINTENANCE',
    description: 'Keep your pool crystal clear all year round. We handle the chemicals, cleaning, and equipment checks so you can just swim.',
    icon: Droplets,
    includes: [
      'Water chemistry testing & balancing',
      'Filter backwashing & cleaning',
      'Empty pump & skimmer baskets',
      'Check chlorination & sanitation',
      'Surface skimming & vacuuming',
    ],
    from: 'Free Quotes',
  },
  {
    title: 'Green Pool Recovery',
    subtitle: 'TOTAL RESTORATION',
    description: 'Transform unusable green water back into a sparkling oasis using specialized chemical shock treatments and intensive filtration.',
    icon: ShieldCheck,
    includes: [
      'Heavy chemical shock treatments',
      'Flocculation & specialized vacuuming',
      'Intensive filter cleaning',
      'Algae removal & prevention',
    ],
    from: 'Free Quotes',
  },
  {
    title: 'Repairs & Upgrades',
    subtitle: 'TECHNICAL EXPERTS',
    description: 'Expert fault diagnosis, repair, and installation of pumps, filters, heaters, and chlorinators across all major brands.',
    icon: Zap,
    includes: [
      'Pump repairs & replacements',
      'Salt water system conversions',
      'Heater & cleaner installations',
      'Minor plumbing repairs',
    ],
    from: 'Free Quotes',
  },
  {
    title: 'Pool Handovers',
    subtitle: 'EDUCATION SESSIONS',
    description: 'New to pool ownership? Scott provides dedicated handover sessions to educate you on your specific equipment and maintenance needs.',
    icon: CalendarDays,
    includes: [
      'Pre-sale pool cleaning',
      'System operation walkthroughs',
      'Maintenance scheduling advice',
      'Chemical safety education',
    ],
    from: 'Free Quotes',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-navy-800 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-aqua-500/10 blur-[120px] rounded-full" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Expert <span className="text-aqua-500">Services</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            From routine maintenance and green pool recoveries to complex technical repairs, we provide reliable pool care across Sydney's Northern Beaches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 rounded-3xl hover:border-aqua-500/50 transition-all group flex flex-col h-full bg-navy-900/40 border border-white/5"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 bg-aqua-500/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-aqua-500 transition-colors">
                  <service.icon size={32} className="text-aqua-500 group-hover:text-navy-900 transition-colors" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">{service.title}</h3>
                  <p className="text-aqua-500 text-sm font-bold uppercase tracking-widest mb-3">{service.subtitle}</p>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {service.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle2 size={18} className="text-aqua-500 shrink-0 mt-0.5" />
                    <span className="leading-tight">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-white/5 mt-auto">
                <span className="text-slate-500 text-xs uppercase tracking-widest">Base Rate </span>
                <span className="text-white font-bold text-lg leading-none">{service.from}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Policies Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy-900 border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <Info className="text-aqua-500" size={28} />
            <h4 className="text-xl font-bold text-white">Service Policies</h4>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <span className="text-aqua-500 mt-1">•</span>
              Every pool is unique—we provide free quotes rather than flat rates.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-aqua-500 mt-1">•</span>
              We service all the Northern Beaches and North Shore.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-aqua-500 mt-1">•</span>
              Pressure washing available for internal staining.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-aqua-500 mt-1">•</span>
              Custom pool covers and rollers can be measured and installed.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
