import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-moss/50 border-t border-emerald-primary/20 py-10">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Main Footer Content */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-8 mb-10">
            {/* Logo/Name */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-luxe-gold tracking-wide mb-1">
                Ravi Rajanolla
              </h3>
              <p className="text-text-secondary text-sm">
                Full Stack Developer
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-8">
              {[
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'Experience', href: '#experience' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-text-secondary hover:text-sage-glow transition-colors duration-300 text-sm uppercase tracking-wide"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/30 to-transparent mb-8"></div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-text-secondary text-sm">
              <span>© {new Date().getFullYear()} Ravi Rajanolla. Made with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>and</span>
              <Code className="w-4 h-4 text-sage-glow" />
            </div>
            <div className="text-text-secondary text-sm">
              Crafted with passion for clean code & great design
            </div>
          </div>

          {/* Signature */}
          <div className="text-center mt-8 pt-6 border-t border-emerald-primary/10">
            <span className="text-luxe-gold text-xl font-semibold italic opacity-60">
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
