import React, { useEffect, useRef } from 'react';
import { ChevronDown, Github, Linkedin, Mail, FileText } from 'lucide-react';
// import Final from '../assets/Final.png';
import Portify from '../assets/Portify.png';
import Resume from '../assets/Ravi_Rajanolla_Resume.pdf';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      heroRef.current.style.setProperty('--mouse-x', `${x * 100}%`);
      heroRef.current.style.setProperty('--mouse-y', `${y * 100}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll to About Section
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to Projects Section
  const scrollToProjects = () => {
    const projectsSection = document.querySelector('#projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center overflow-hidden hero-gradient"
      style={{
        background: `
          radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), 
            rgba(126, 184, 161, 0.03) 0%, 
            transparent 50%),
          linear-gradient(135deg, 
            #0b1412 0%, 
            #142821 50%, 
            #0b1412 100%)
        `
      }}
    >

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeInUp">

          {/* Photo Frame with Name below */}
          <div className="flex flex-col items-center mb-8 relative mt-16 md:mt-24 lg:mt-32">
            <div className="relative group">
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sage-glow via-luxe-gold to-sage-glow p-1 animate-pulse opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-full h-full rounded-full bg-emerald-base"></div>
              </div>

              {/* Photo container */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-emerald-primary/30 group-hover:border-sage-glow/50 transition-all duration-500 shadow-2xl shadow-emerald-base/50 group-hover:shadow-sage-glow/20">
                <img
                  src={Portify}
                  alt="Ravi R- Professional Portrait"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 object-[center_15%]"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-base/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Inner highlight ring */}
                <div className="absolute inset-2 rounded-full border border-sage-glow/20 group-hover:border-luxe-gold/40 transition-colors duration-500"></div>
              </div>
            </div>

            {/* Full Name below image */}
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-luxe-gold tracking-wider animate-fadeInUp">
              RAVI RAJANOLLA
            </h1>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <p className="text-xl md:text-2xl lg:text-3xl text-sage-glow uppercase tracking-[0.3em] font-light">
              Full Stack Developer
            </p>
            <div className="w-24 h-0.5 bg-luxe-gold mx-auto"></div>
          </div>

          {/* Tagline */}
          <div className="group mt-4">
            <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed font-light
                group-hover:text-white transition-colors duration-500">
              Crafting scalable digital solutions that merge cutting-edge technology with seamless user experience. I specialize in building robust backends with Spring Boot and dynamic frontends with React & Angular, delivering applications that are both powerful and user-centric.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4 pt-4">
            {[{ Icon: Github, href: 'https://github.com/RaviRajanolla', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://www.linkedin.com/in/contactravir/', label: 'LinkedIn' },
            { Icon: Mail, href: 'mailto:ravikumar63964@gmail.com', label: 'Mail' },
            { Icon: FileText, href: Resume, label: 'View Resume', target: '_blank' }
            ].map(({ Icon, href, label, target }) => (
              <a
                key={label}
                href={href}
                target={target}
                rel={target ? "noopener noreferrer" : undefined}
                className="relative group p-3 bg-emerald-primary/20 hover:bg-sage-glow/20 
                 border border-emerald-primary hover:border-sage-glow 
                 rounded-full transition-all duration-300 hover:scale-110"
                aria-label={label}
              >
                <Icon className="w-5 h-5 text-text-secondary group-hover:text-sage-glow transition-colors duration-300" />

                {/* Tooltip */}
                <span className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 
                       px-3 py-1 text-xs font-medium rounded-full 
                       bg-luxe-gold text-emerald-base 
                       opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {label}
                </span>
              </a>
            ))}
          </div>


          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={scrollToProjects}
              className="px-8 py-4 bg-transparent border-2 border-luxe-gold text-luxe-gold hover:bg-luxe-gold hover:text-emerald-base transition-all duration-500 rounded-full font-medium tracking-widest uppercase hover:shadow-lg hover:shadow-luxe-gold/20 hover:scale-105 group"
            >
              Explore My Work
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300 inline-block">→</span>
            </button>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={scrollToAbout}
          className="text-text-secondary hover:text-sage-glow transition-colors duration-300"
        >
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-noise pointer-events-none"></div>
    </section>
  );
};

export default Hero;
