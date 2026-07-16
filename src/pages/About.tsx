import React, { Suspense } from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Zap, ShieldCheck } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';

export const About = () => {
  const strengths = [
    { title: "Mission", desc: "To engineer digital excellence that empowers businesses to scale globally without losing the local touch.", icon: Target, color: "text-cyan-neon" },
    { title: "Vision", desc: "To be the most trusted technology partner for visionary startups and established enterprises alike.", icon: Eye, color: "text-violet-neon" },
    { title: "Values", desc: "Integrity, innovation, and a relentless focus on delivering business-oriented technology solutions.", icon: ShieldCheck, color: "text-emerald-400" },
    { title: "Approach", desc: "We treat your product like our own, ensuring end-to-end accountability and transparent communication.", icon: Zap, color: "text-orange-400" }
  ];

  return (
    <div id="about" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-black rounded-[60px] flex items-center justify-center relative z-10 overflow-hidden group border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              
              <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} color="#ffffff" intensity={1} />
                <Suspense fallback={null}>
                  <Float speed={2} rotationIntensity={2} floatIntensity={2}>
                    <Sphere args={[1.5, 64, 64]}>
                      <MeshDistortMaterial
                        color="#ffffff"
                        speed={3}
                        distort={0.4}
                        radius={1}
                        emissive="#ffffff"
                        emissiveIntensity={0.1}
                      />
                    </Sphere>
                  </Float>
                  <Float speed={4} rotationIntensity={1}>
                    <mesh position={[0, 0, 0]}>
                      <torusGeometry args={[2.2, 0.02, 16, 100]} />
                      <meshStandardMaterial color="#334155" emissive="#334155" emissiveIntensity={0.5} />
                    </mesh>
                  </Float>
                </Suspense>
              </Canvas>

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <h3 className="text-3xl font-display font-black tracking-widest text-white uppercase group-hover:scale-110 transition-transform">DARA NEXUS</h3>
                  <p className="text-slate-400 text-xs font-bold tracking-[0.5em] mt-2">INNOVATION HUB</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-black/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/5 rounded-full blur-3xl" />
          </motion.div>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold mb-8 text-white"
            >
              Who is <br />
              <span className="text-slate-400">Dara Nexus?</span>
            </motion.h2>
            <p className="text-xl text-white/70 leading-relaxed mb-8">
              DARA NEXUS is a premier technology consulting and engineering firm based in Hyderabad. We specialize in transforming visionary ideas into high-performance digital realities.
            </p>
            <div className="flex gap-4 mb-8">
              <img 
                src="https://picsum.photos/seed/tech1/400/300" 
                alt="Tech Team" 
                className="w-1/2 rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 border border-white/10"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://picsum.photos/seed/tech2/400/300" 
                alt="Innovation" 
                className="w-1/2 rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 border border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-lg text-white/50 leading-relaxed">
              Our team of expert engineers and designers work as an extension of your business, ensuring that every line of code we write contributes directly to your market success.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {strengths.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-black p-10 rounded-[40px] border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-white/10 transition-colors" />
              <item.icon className={`text-white mb-6 group-hover:scale-110 transition-transform`} size={40} />
              <h4 className="text-2xl font-display font-bold mb-4 text-white">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
