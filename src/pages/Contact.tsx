import React, { Suspense } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { MapPin3D } from '../components/3d/ExtraVisuals';

export const Contact = () => {
  return (
    <div id="contact" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-neon/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Let's <span className="text-cyan-neon">Connect</span>
          </motion.h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Ready to scale your vision? Our team is here to help you engineer excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="glass p-10 rounded-3xl space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-cyan-neon/10 flex items-center justify-center border border-cyan-neon/20 shrink-0">
                  <MapPin className="text-cyan-neon" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold mb-2">Our Location</h4>
                  <p className="text-white/60 leading-relaxed">
                    Plot No: 98, Road No: 13, Vivekananda Nagar Colony, Kukatpally, Hyderabad – 500072
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-violet-neon/10 flex items-center justify-center border border-violet-neon/20 shrink-0">
                  <Mail className="text-violet-neon" size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold mb-2">Email Us</h4>
                  <p className="text-white/60">info@daranexus.in</p>
                </div>
              </div>
            </div>

            {/* 3D Map Pin */}
            <div className="h-80 glass rounded-3xl relative overflow-hidden group">
              <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} color="#00f2ff" intensity={2} />
                <Suspense fallback={null}>
                  <MapPin3D />
                </Suspense>
              </Canvas>
              <div className="absolute bottom-6 left-6 z-10">
                <span className="px-4 py-2 glass rounded-full text-xs font-bold tracking-widest uppercase">Hyderabad, India</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all w-full"
          >
            <form className="space-y-6 w-full">
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/40 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-neon transition-colors text-white"
                  placeholder=""
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/40 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-neon transition-colors text-white"
                  placeholder=""
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/40 uppercase tracking-widest">Subject</label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-neon transition-colors text-white"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/40 uppercase tracking-widest">Message</label>
                <textarea
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-neon transition-colors resize-none text-white"
                  placeholder="Tell us about your vision..."
                />
              </div>
              <button className="w-full py-5 bg-cyan-neon text-navy-900 font-black rounded-2xl hover:bg-white transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,242,255,0.2)] hover:shadow-[0_10px_40px_rgba(0,242,255,0.4)] hover:-translate-y-1">
                SEND MESSAGE <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};