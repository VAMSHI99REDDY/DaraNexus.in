import React, { Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, ArrowUpRight, Sparkles, X, CheckCircle2, ChevronDown } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Staircase3D } from '../components/3d/ExtraVisuals';

export const Careers = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    state: '',
    address: '',
    pincode: '',
    role: '',
    careerType: 'Experienced'
  });

  const roles = [
    { title: "Full Stack Developer", type: "Full-time", location: "Hyderabad / Remote" },
    { title: "Frontend Developer", type: "Full-time", location: "Hyderabad / Remote" },
    { title: "Backend Developer", type: "Full-time", location: "Hyderabad / Remote" },
    { title: "Cloud Engineer", type: "Full-time", location: "Remote" },
    { title: "UI/UX Designer", type: "Full-time", location: "Hyderabad" },
    { title: "QA Engineer", type: "Contract", location: "Remote" },
    { title: "Product Manager", type: "Full-time", location: "Hyderabad" }
  ];

  const handleRoleClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setFormData(prev => ({ ...prev, role: roleTitle }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending to info@daranexus.in
    console.log("Application details sent to info@daranexus.in:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedRole(null);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        state: '',
        address: '',
        pincode: '',
        role: '',
        careerType: 'Experienced'
      });
    }, 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div id="careers" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white text-xs font-bold tracking-widest uppercase mb-6">
              <Sparkles size={14} /> Join the Nexus
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-white">
              Build the Future <br />
              <span className="text-slate-400">With Us.</span>
            </h2>
            <p className="text-xl text-white/60 leading-relaxed mb-10">
              We're looking for visionary engineers, designers, and thinkers who are passionate about creating technology that scales global.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 group hover:border-white/20 transition-all">
                <Briefcase className="text-white mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h4 className="text-xl font-bold mb-2 text-white">Experienced Roles</h4>
                <p className="text-sm text-slate-400">Join as a senior lead or specialist in your field.</p>
              </div>
              <div className="bg-zinc-900/50 p-8 rounded-3xl border border-white/10 group hover:border-white/20 transition-all">
                <GraduationCap className="text-white mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h4 className="text-xl font-bold mb-2 text-white">Internships</h4>
                <p className="text-sm text-slate-400">Start your career with hands-on mentorship.</p>
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="absolute -top-40 -right-20 w-full h-80 z-0 opacity-20">
              <Canvas camera={{ position: [0, 0, 10] }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[10, 10, 10]} color="#ffffff" intensity={1} />
                <Suspense fallback={null}>
                  <Staircase3D />
                </Suspense>
              </Canvas>
            </div>

            <div className="relative z-10 glass p-12 rounded-[40px] border-white/10 text-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10">
                <Sparkles className="text-white" size={40} />
              </div>
              <h3 className="text-3xl font-display font-bold text-white mb-6">Stay updated for new openings.</h3>
              <p className="text-slate-400 text-lg mb-10 max-w-md mx-auto">
                We are currently refining our team. Follow us or check back later for exciting opportunities to join the Dara Nexus journey.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#contact"
                  className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-slate-200 transition-all shadow-xl active:scale-95"
                >
                  GET IN TOUCH
                </a>
                <div className="text-white/40 text-sm italic">
                  info@daranexus.in
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
