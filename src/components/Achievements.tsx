import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import CountUp from 'react-countup';
import { Users, Rocket, Calendar, Star, ArrowRight } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  description: string;
  delay: number;
  isInView: boolean;
  useGrouping?: boolean;
}

const StatCard: React.FC<StatItemProps> = ({
  icon,
  value,
  suffix,
  label,
  description,
  delay,
  isInView,
  useGrouping = true,
}) => {
  // Variants for fade-up stagger
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
        delay: delay,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{
        y: -8,
        boxShadow: '0 10px 30px -10px rgba(59, 130, 246, 0.3)',
      }}
      className="relative p-[1px] rounded-[24px] overflow-hidden group transition-all duration-300 bg-white/5 border border-white/10 hover:border-transparent"
    >
      {/* Dynamic Hover Gradient Border Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#3B82F6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[1px]" />

      {/* Card Body */}
      <div className="bg-slate-950/40 backdrop-blur-xl p-8 rounded-[23px] h-full flex flex-col justify-between relative z-10">
        <div>
          {/* Icon Header */}
          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-gradient-to-br group-hover:from-[#3B82F6] group-hover:to-[#8B5CF6] transition-all duration-500">
            <span className="text-white group-hover:scale-110 transition-transform duration-300">
              {icon}
            </span>
          </div>

          {/* Animated Number */}
          <h3 className="text-5xl lg:text-6xl font-display font-bold text-white mb-2 tracking-tight flex items-baseline">
            {isInView ? (
              <CountUp start={0} end={value} duration={2.5} separator="," useGrouping={useGrouping} />
            ) : (
              '0'
            )}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent ml-1">
              {suffix}
            </span>
          </h3>

          {/* Label */}
          <h4 className="text-lg font-display font-bold text-white mb-2">
            {label}
          </h4>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mt-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

export const Achievements: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const stats = [
    {
      icon: <Users size={22} />,
      value: 50,
      suffix: '+',
      label: 'Happy Clients',
      description: 'Serving diverse enterprise clients and startups globally.',
      delay: 0.1,
    },
    {
      icon: <Rocket size={22} />,
      value: 100,
      suffix: '+',
      label: 'Successful Projects',
      description: 'Delivering end-to-end modern solutions on schedule.',
      delay: 0.2,
    },
    {
      icon: <Calendar size={22} />,
      value: 2023,
      suffix: '',
      label: 'Established',
      description: 'Founded with a vision of global engineering excellence.',
      delay: 0.3,
      useGrouping: false,
    },
    {
      icon: <Star size={22} />,
      value: 98,
      suffix: '%',
      label: 'Client Satisfaction',
      description: 'Consistently rated highly for communication and output quality.',
      delay: 0.4,
    },
  ];

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="py-24 px-6 relative overflow-hidden bg-transparent z-20 border-t border-b border-white/5"
    >
      {/* SVG Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Background Gradient Blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
              Our Accomplishments
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Delivering Trusted IT Solutions <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              Since 2023
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Since our establishment in 2023, DaraNexus has helped businesses accelerate digital
            transformation through innovative software development, cloud solutions, AI, and IT
            consulting services.
          </motion.p>
        </div>

        {/* Responsive 4-Column Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              description={stat.description}
              delay={stat.delay}
              isInView={isInView}
              useGrouping={stat.useGrouping}
            />
          ))}
        </div>

        {/* Call to Action Sub-section */}
        <div className="text-center pt-8 border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-6">
              Ready to Build Your Next Digital Solution?
            </h3>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white font-bold rounded-full relative overflow-hidden transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]"
            >
              Start Your Project
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
