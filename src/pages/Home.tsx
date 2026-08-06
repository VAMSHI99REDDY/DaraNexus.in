import React, { Suspense, useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Float } from '@react-three/drei';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { Earth3D, ParticleBackground, FuturisticDoor, Mist, EarthRevealContent } from '../components/3d/NetworkSphere';
import { ChevronDown, ArrowRight, X, Code, Palette, Globe, Rocket, Shield, Layers, Zap, Cpu, Building2, Smartphone, Terminal, Link, CloudUpload, Server, ShieldAlert, BarChart3, RefreshCw } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import * as THREE from 'three';
import { Achievements } from '../components/Achievements';

const ZoomingScene = ({ scrollYProgress }: { scrollYProgress: any }) => {
  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const cameraZ = useTransform(smoothProgress as any,
    [0, 0.3, 0.5, 0.7, 1],
    [40, 18, 18, 10, -5]
  );

  // Door Opening Progress
  const doorOpenProgress = useTransform(smoothProgress as any, [0.3, 0.5], [0, 1]);
  const doorOpacity = useTransform(smoothProgress as any, [0.5, 0.6], [1, 0]);

  // Earth Visibility/Scale
  const earthScale = useTransform(smoothProgress as any, [0.6, 1], [0.5, 1.2]);
  const earthOpacity = useTransform(smoothProgress as any, [0.6, 0.8], [0, 1]);
  const mistOpacity = useTransform(smoothProgress as any, [0.6, 0.8], [0, 1]);

  // Logo and Text Reveal
  const contentOpacity = useTransform(smoothProgress as any, [0.8, 1], [0, 1]);
  const logoProgress = useTransform(smoothProgress as any, [0.8, 1], [0, 1]);

  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const earthGroupRef = useRef<THREE.Group>(null);

  useMotionValueEvent(cameraZ as any, "change", (latest: any) => {
    if (cameraRef.current) cameraRef.current.position.z = latest;
  });

  useMotionValueEvent(earthScale as any, "change", (latest: any) => {
    if (earthGroupRef.current) earthGroupRef.current.scale.setScalar(latest);
  });

  return (
    <>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 40]} />
      <Suspense fallback={null}>
        {/* Door Scene */}
        <FuturisticDoor openProgress={doorOpenProgress as any} opacity={doorOpacity} />

        {/* Space Scene */}
        <group ref={earthGroupRef} position={[0, 0, -20]}>
          <Earth3D opacity={earthOpacity} />
          <Mist opacity={mistOpacity} />
          <EarthRevealContent opacity={contentOpacity} logoProgress={logoProgress} />
        </group>

        <ParticleBackground scrollYProgress={scrollYProgress} />
      </Suspense>
    </>
  );
};

import { Logo } from '../components/ui/Logo';

export const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  const whyNexus = [
    {
      title: "We Understand Your Vision",
      desc: "We don't just build software; we build solutions that align with your business goals and long-term strategy.",
      icon: "🎯"
    },
    {
      title: "Innovation First Approach",
      desc: "We leverage the latest technologies and cutting-edge frameworks to give your product a competitive edge in the market.",
      icon: "💡"
    },
    {
      title: "End-to-End Development",
      desc: "From initial ideation and prototyping to deployment and ongoing maintenance, we handle every stage of the lifecycle.",
      icon: "🔄"
    },
    {
      title: "User-Focused Design",
      desc: "Our designs are intuitive, engaging, and meticulously crafted for your target audience's needs and behaviors.",
      icon: "✨"
    },
    {
      title: "Fast & Agile Delivery",
      desc: "We use agile methodologies to ensure rapid iterations and timely delivery without ever compromising on quality.",
      icon: "⚡"
    },
    {
      title: "Long-Term Partnership",
      desc: "We are committed to your sustained success, offering ongoing support, scaling, and strategic technical consulting.",
      icon: "🤝"
    }
  ];

  const [isWhyNexusOpen, setIsWhyNexusOpen] = useState(false);

  const whatWeOffer = [
    { title: "AI Automation & Integration – WhatsApp", icon: Cpu, desc: "Smart AI-driven automation for WhatsApp communication and workflows.", color: "from-cyan-400 to-blue-600" },
    { title: "Building Management Systems", icon: Building2, desc: "Advanced BMS solutions for established businesses to optimize operations.", color: "from-emerald-400 to-teal-600" },
    { title: "App Development (iOS & Android)", icon: Smartphone, desc: "High-performance native and cross-platform mobile applications.", color: "from-violet-400 to-purple-600" },
    { title: "Dynamic Web Applications", icon: Globe, desc: "Scalable, responsive, and feature-rich web platforms for modern businesses.", color: "from-blue-400 to-indigo-600" },
    { title: "Custom Software Development", icon: Terminal, desc: "Tailor-made software solutions designed to solve your unique challenges.", color: "from-rose-400 to-red-600" },
    { title: "System Integrations", icon: Link, desc: "Seamlessly connecting your disparate systems for unified data flow.", color: "from-amber-400 to-orange-600" },
    { title: "Cloud Migrations", icon: CloudUpload, desc: "Safe and efficient transition of your infrastructure to the cloud.", color: "from-sky-400 to-blue-600" },
    { title: "Cloud Hosting & Management", icon: Server, desc: "Reliable hosting and proactive management of your cloud environment.", color: "from-indigo-400 to-violet-600" },
    { title: "Threat Monitoring & Response", icon: ShieldAlert, desc: "24/7 security monitoring and rapid response to digital threats.", color: "from-red-400 to-rose-600" },
    { title: "Data Analysis & BI", icon: BarChart3, desc: "Turning raw data into actionable insights for informed decision-making.", color: "from-lime-400 to-green-600" },
    { title: "Digital Transformation", icon: RefreshCw, desc: "Modernizing your business processes with the latest digital technologies.", color: "from-fuchsia-400 to-purple-600" }
  ];

  const quotes = [
    { text: "Quality is not an act, it is a habit. At Dara Nexus, we live by this every single day.", author: "Internal Philosophy" },
    { text: "Engineering excellence that feels local, scales global.", author: "Our Promise" }
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  const coreValues = [
    { text: "We understand the market landscape.", icon: "🌐" },
    { text: "We treat your product like our own business.", icon: "🤝" },
    { text: "We work when you work (and when you don’t).", icon: "⚡" },
  ];
  const scrollToBottom = async () => {
    const sections = ['values', 'why-nexus', 'what-we-offer', 'achievements', 'mission', 'contact-preview', 'about', 'services', 'careers', 'contact','footer'];
    
    const smoothScrollTo = (targetY: number, duration: number): Promise<void> => {
      return new Promise((resolve) => {
        const start = window.scrollY;
        const distance = targetY - start;
        const startTime = performance.now();
        
        const easeInOutCubic = (t: number) => 
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        
        const animate = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          window.scrollTo(0, start + distance * easeInOutCubic(progress));
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(animate);
      });
    };

    const wait = (ms: number): Promise<void> => 
      new Promise(resolve => setTimeout(resolve, ms));

    for (const sectionId of sections) {
      const element = document.getElementById(sectionId);
      if (element) {
        const targetY = element.getBoundingClientRect().top + window.scrollY - 80;
        await smoothScrollTo(targetY, 2500);
        await wait(2000);
      }
    }

    await wait(2000);
    const footerEl = document.getElementById('footer');
    if (footerEl) {
      const footerY = footerEl.getBoundingClientRect().top + window.scrollY - 80;
      await smoothScrollTo(footerY, 2500);
    }
  };

  return (
    <div id="home" className="relative">
      {/* Hero Section - Immersive Portal Experience */}
      <section ref={containerRef} className="relative h-[250vh] w-full bg-black">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
           {/* <div className="absolute inset-0 z-0">  */}
             <div className="absolute inset-0 z-0 three-canvas"> 
            <Canvas
  shadows={false}
  dpr={[1, 1]}
  gl={{
    antialias: false,
    alpha: true,
    powerPreference: "low-power",
    precision: "lowp",
    failIfMajorPerformanceCaveat: false
  }}
>
            </Canvas>
          </div>

          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pointer-events-none"
          >
            <div className="pointer-events-auto flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="mb-8"
              >
                <Logo className="w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, delay: 0.2 }}
              >
                <h1 className="text-6xl md:text-9xl font-display font-bold text-white tracking-tighter">
                  DARA<span className="text-slate-500">NEXUS</span>
                </h1>
                <p className="mt-4 text-lg md:text-xl text-slate-400 font-display tracking-[0.5em] uppercase">
                  Engineering the Future
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-12 flex flex-col items-center gap-8"
              >
                <button
                  onClick={scrollToBottom}
                  className="px-10 py-5 bg-white text-black font-black rounded-full hover:scale-105 transition-all flex items-center gap-3 group shadow-[0_20px_50px_rgba(255,255,255,0.2)] active:scale-95 pointer-events-auto"
                >
                  EXPLORE <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} strokeWidth={3} />
                </button>

                {/* Keep Scrolling Indicator - Enhanced sequence dots */}
                <motion.div
                  style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
                  className="flex flex-col items-center gap-4 mt-8"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-white/40 text-[11px] font-display font-medium tracking-[0.5em] uppercase">Keep Scrolling</span>
                    <motion.div
                      animate={{
                        scale: [0.8, 1.8, 0.8],
                        opacity: [0.2, 1, 0.2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="w-2 h-2 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.8)]"
                    />
                  </div>
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="opacity-20"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section id="values" className="py-20 px-6 relative z-20 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, idx) => (
              <Tilt
                key={idx}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                scale={1.02}
                transitionSpeed={1500}
                className="h-full"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-black p-10 rounded-3xl h-full flex flex-col items-center text-center group border border-white/5 transition-all shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:shadow-[0_0_60px_rgba(255,255,255,0.1)]"
                >
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{value.icon}</div>
                  <p className="text-xl font-display font-medium leading-relaxed text-slate-300">
                    {value.text}
                  </p>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dara Nexus? Section */}
      <section id="why-nexus" className="py-20 px-6 relative overflow-hidden z-20 bg-black" >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                Why <span className="text-slate-400">Dara Nexus?</span>
              </h2>
              <p className="text-white/60 text-lg mb-10 leading-relaxed">
                We are more than just an engineering firm. We are your strategic technology partner, bridging the gap between ambitious ideas and scalable technology.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-left">
                {whyNexus.slice(0, 4).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-slate-500 text-xs">{item.desc.substring(0, 60)}...</p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setIsWhyNexusOpen(!isWhyNexusOpen)}
                className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95 flex items-center gap-3"
              >
                {isWhyNexusOpen ? "SHOW LESS" : "LEARN MORE"}
                <motion.div animate={{ rotate: isWhyNexusOpen ? 180 : 0 }}>
                  <ChevronDown size={20} />
                </motion.div>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[40px] overflow-hidden border border-white/10"
            >
              <img
                src="/tech-collaboration.png"
                alt="Tech Collaboration"
                className="w-full h-auto object-cover aspect-[4/3] opacity-80 hover:opacity-100 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-display font-medium italic">"{quotes[0].text}"</p>
                <p className="text-white/40 text-xs mt-2">— {quotes[0].author}</p>
              </div>
            </motion.div>
          </div>

          <AnimatePresence>
            {isWhyNexusOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.8, ease: [0.04, 0.62, 0.23, 0.98] }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                  {whyNexus.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-8 rounded-[32px] bg-zinc-900/50 border border-white/5 hover:border-white/10 transition-all group"
                    >
                      <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">
                        {item.icon}
                      </div>
                      <h3 className="text-2xl font-display font-bold text-white mb-4">{item.title}</h3>
                      <p className="text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* What We Offer Section */}
      <section id="what-we-offer" className="py-20 px-6 relative bg-zinc-950/30 z-20" >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
            >
              Dara Nexus – <span className="text-slate-400">What We Offer</span>
            </motion.h2>
            <div className="h-px w-20 bg-white/20 mx-auto mb-8" />
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Comprehensive technology solutions meticulously crafted to empower your business in the digital age.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {whatWeOffer.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.2)" }}
                className="p-8 rounded-[32px] bg-black border border-white/5 transition-all group relative overflow-hidden h-full flex flex-col"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                  <item.icon size={120} />
                </div>
                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-gradient-to-br ${item.color} transition-all duration-500`}>
                  <item.icon className="text-white group-hover:scale-110 transition-transform" size={24} />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3 leading-tight transition-colors group-hover:text-white/90">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <Achievements />

      {/* Mission Section */}
      {/* <section className="py-40 px-6 relative overflow-hidden" > */}
      <section id="mission" className="py-40 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-white"
          >
            Engineering Excellence that <br />
            <span className="text-slate-400">Feels Local, Scales Global.</span>
          </motion.h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
            We bridge the gap between ambitious ideas and scalable technology, providing end-to-end engineering solutions that drive real business growth.
          </p>
        </div>
      </section>

      {/* Contact Preview Section */}
      {/* <section className="py-32 px-6 relative" > */}
      <section id="contact-preview" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto bg-black p-12 rounded-[50px] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">Ready to start your <span className="text-slate-400">Nexus?</span></h3>
            <p className="text-slate-400 text-lg mb-8">Connect with us today and let's build something extraordinary together.</p>
            <div className="space-y-4 mb-8">
              <p className="flex items-center gap-3 text-white/80 font-medium">📍 Kukatpally, Hyderabad</p>
              <p className="flex items-center gap-3 text-white/80 font-medium">📧 info@daranexus.in</p>
              {/* <p className="flex items-center gap-3 text-white/80 font-medium">📞 +91-xxxxxxxxxx</p> */}
            </div>
            <a
              href="#contact"
              className="inline-block px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-all shadow-xl active:scale-95"
            >
              INQUIRY
            </a>
          </div>
          <div className="w-full md:w-1/3 aspect-square bg-white/5 rounded-full flex items-center justify-center relative group border border-white/10">
            <div className="absolute inset-0 border-2 border-white/10 rounded-full animate-pulse group-hover:scale-110 transition-transform" />
            <div className="text-8xl group-hover:rotate-12 transition-transform">💬</div>
          </div>
        </div>
      </section>
    </div>
  );
};
