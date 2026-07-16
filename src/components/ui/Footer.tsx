import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

const XIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644z" />
  </svg>
);

export const Footer = () => {
  const socialLinks = [
    { Icon: Linkedin, href: "https://www.linkedin.com/company/daranexus-in/" },
    { Icon: XIcon, href: "https://x.com/DaraNexus" },
    { Icon: Instagram, href: "https://www.instagram.com/daranexus?igsh=b3A1eDN2NXU5czBl" }
  ];

  return (
    <footer id="footer" className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-2xl font-display font-bold tracking-wider text-white">
              Dara <span className="text-slate-400">Nexus</span>
            </span>
          </div>
          <p className="text-white/60 max-w-md leading-relaxed mb-8">
            Engineering Excellence that Feels Local, Scales Global. We transform visionary ideas into high-performance digital realities.
          </p>
          <div className="flex gap-4">
            {socialLinks.map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white hover:text-white text-white/70 transition-all"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 text-white uppercase tracking-widest text-sm">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-white/60 hover:text-white transition-colors">
              <MapPin size={18} className="text-white shrink-0 mt-1" />
              <span>Plot No: 98, Road No: 13, Vivekananda Nagar Colony, Kukatpally, Hyderabad – 500072</span>
            </li>
            <li className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
              <Mail size={18} className="text-white shrink-0" />
              <span>info@daranexus.in</span>
            </li>
            <li className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
              {/* <Phone size={18} className="text-white shrink-0" />
              <span>+91-xxxxxxxxxx</span> */}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-6 text-white uppercase tracking-widest text-sm">Quick Links</h4>
          <ul className="space-y-4">
            {[
              { name: 'About Us', href: '#about' },
              { name: 'Our Services', href: '#services' },
              { name: 'Careers', href: '#careers' },
              { name: 'Inquiry', href: '#contact' },
              { name: 'Privacy Policy', href: '#' },
              { name: 'Terms of Service', href: '#' }
            ].map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-white/60 hover:text-white transition-colors">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} DARA NEXUS. All rights reserved.
      </div>
    </footer>
  );
};
