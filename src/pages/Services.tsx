import React, { Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { CheckCircle2, X, Zap, Layers, Globe, Shield, Rocket, Palette, Code } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import { RotatingGear3D, WireframeUI3D, Device3D, Rocket3D, Shield3D } from '../components/3d/ExtraVisuals';

export const Services = () => {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState<number | null>(null);

  const services = [
    {
      title: "Product Engineering & Innovation",
      desc: "Building future-ready products with cutting-edge tech stacks and innovative architectures.",
      icon: RotatingGear3D,
      color: "from-cyan-neon to-blue-500"
    },
    {
      title: "UI/UX Design & Strategy",
      desc: "Crafting immersive digital experiences that prioritize user engagement and brand identity.",
      icon: WireframeUI3D,
      color: "from-violet-neon to-purple-500"
    },
    {
      title: "Web & Mobile App Development",
      desc: "High-performance native and cross-platform applications tailored for your business needs.",
      icon: Device3D,
      color: "from-emerald-400 to-cyan-neon"
    },
    {
      title: "MVP & Startup Solutions",
      desc: "Accelerating your journey from concept to market with agile MVP development strategies.",
      icon: Rocket3D,
      color: "from-orange-400 to-red-500"
    },
    {
      title: "Quality Assurance & Testing",
      desc: "Ensuring flawless performance and security through rigorous automated and manual testing.",
      icon: Shield3D,
      color: "from-blue-400 to-indigo-600"
    }
  ];

  const coreOfferings = [
    {
      title: "Product Engineering & Innovation",
      icon: Code,
      items: ["Building future-ready digital products", "Utilizing cutting-edge tech stacks", "Designing scalable software architectures"]
    },
    {
      title: "UI/UX Design & Strategy",
      icon: Palette,
      items: ["Creating immersive digital experiences", "Prioritizing user engagement", "Strengthening brand identity"]
    },
    {
      title: "Web & Mobile App Development",
      icon: Globe,
      items: ["High-performance iOS and Android apps", "Cross-platform solutions", "Custom business applications"]
    },
    {
      title: "MVP & Startup Solutions",
      icon: Rocket,
      items: ["Accelerating concept-to-launch", "Agile development", "Minimum Viable Product strategies"]
    },
    {
      title: "Quality Assurance & Testing",
      icon: Shield,
      items: ["Ensuring flawless performance", "Automated and manual testing", "Strong security focus"]
    }
  ];

  const valueProps = [
    { title: "End-to-End Support", desc: "From strategy to testing", icon: Layers },
    { title: "Agility", desc: "With fast startup launch cycles", icon: Zap },
    { title: "Modernity", desc: "With future-ready technology and immersive experiences", icon: Globe }
  ];

  const whyPartner = [
    "End-to-end accountability",
    "Business-oriented development",
    "Transparent communication"
  ];

  return (
    <div id="services" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6 text-white"
          >
            Our <span className="text-slate-400">Services</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Comprehensive technology solutions designed to scale your business and dominate the market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Tilt
              key={idx}
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.05}
              className="h-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-black p-8 rounded-3xl h-full flex flex-col group border border-white/5 hover:border-white/20 transition-all relative overflow-hidden"
              >
                {/* <div className={`w-full h-48 rounded-2xl bg-white/5 flex items-center justify-center mb-8 shadow-inner group-hover:scale-105 transition-transform border border-white/5`}>
  {/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ? (
    <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${service.color} opacity-90 flex items-center justify-center`}>
  {React.createElement(
    [Code, Palette, Globe, Rocket, Shield][idx],
    { size: 64, className: "text-white drop-shadow-lg" }
  )}
</div>
  ) : (
    <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Suspense fallback={null}>
        <service.icon />
      </Suspense>
    </Canvas>
  )}
</div> */}
<div className={`w-full h-48 rounded-2xl bg-white/5 flex items-center justify-center mb-8 shadow-inner group-hover:scale-105 transition-transform border border-white/5`}>
  <Canvas
    camera={{ position: [0, 0, 5], fov: 40 }}
    dpr={[1, 1]}
    gl={{
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
      precision: "lowp",
      failIfMajorPerformanceCaveat: false
    }}
  >
    <ambientLight intensity={0.8} />
    <pointLight position={[10, 10, 10]} intensity={1} />
    <Suspense fallback={null}>
      <service.icon />
    </Suspense>
  </Canvas>
</div>
                <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-slate-200 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-auto pt-8">
                  <button
                    onClick={() => setSelectedServiceIndex(idx)}
                    className="text-white font-bold flex items-center gap-2 group/btn relative py-2 px-4 rounded-xl transition-all hover:bg-white/10 active:scale-95 active:bg-white/20"
                  >
                    <span className="relative z-10">LEARN MORE</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform relative z-10">→</span>
                    <div className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/5 rounded-xl blur-md transition-all" />
                  </button>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedServiceIndex !== null && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedServiceIndex(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-5xl max-h-[90vh] bg-zinc-950 border border-white/10 rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
              >
                {/* Modal Header */}
                <div className="p-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/50">
                  <h3 className="text-3xl font-display font-bold text-white tracking-tight">
                    {coreOfferings[selectedServiceIndex]?.title || "Detailed Service Offerings"}
                  </h3>
                  <button
                    onClick={() => setSelectedServiceIndex(null)}
                    className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <X className="text-white" size={24} />
                  </button>
                </div>

                {/* Modal Content */}
                <div
                  className="flex-1 p-8 overflow-y-auto custom-scrollbar"
                  data-lenis-prevent
                >
                  <div className="space-y-12">
                    {/* Core Offerings */}
                    <div>
                      <h4 className="text-sm font-bold text-white/40 uppercase tracking-[0.3em] mb-8">Service breakdown</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {coreOfferings[selectedServiceIndex] && (
                          <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group lg:col-span-2">
                            <div className="flex items-center gap-4 mb-4">
                              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                                {React.createElement(coreOfferings[selectedServiceIndex].icon, { className: "text-white", size: 20 })}
                              </div>
                              <h5 className="text-xl font-display font-bold text-white">{coreOfferings[selectedServiceIndex].title}</h5>
                            </div>
                            <ul className="space-y-4 mt-8">
                              {coreOfferings[selectedServiceIndex].items.map((item, j) => (
                                <li key={j} className="flex items-start gap-3 text-slate-300 text-base">
                                  <CheckCircle2 className="text-emerald-400 mt-0.5 shrink-0" size={18} />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Value Props */}
                    <div>
                      <h4 className="text-sm font-bold text-white/40 uppercase tracking-[0.3em] mb-8">Key Value Propositions</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {valueProps.map((prop, i) => (
                          <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center flex flex-col items-center">
                            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                              <prop.icon className="text-white" size={24} />
                            </div>
                            <h5 className="text-lg font-display font-bold text-white mb-2">{prop.title}</h5>
                            <p className="text-sm text-slate-400">{prop.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-8 border-t border-white/5 bg-zinc-900/50 flex justify-center">
                  <button
                    onClick={() => setSelectedServiceIndex(null)}
                    className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-all shadow-xl"
                  >
                    CLOSE OVERVIEW
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
