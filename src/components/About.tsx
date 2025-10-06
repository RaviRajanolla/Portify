import React, { useEffect, useRef } from 'react';
import { Code2, Palette, Zap, Globe, Database, Smartphone } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slideInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      icon: Code2,
      title: 'Full Stack Development',
      description: 'Expert in Java (Spring Boot) backend, RESTful APIs, Microservices, and modern JavaScript frameworks like React and Angular',
    },

    {
      icon: Palette,
      title: 'Frontend & Design',
      description: 'Building responsive and interactive interfaces using React, Tailwind CSS, Bootstrap, animations, and design tools like Canva and Lucid, with focus on usability and aesthetics',
    },

    {
      icon: Database,
      title: 'Database Management',
      description: 'Designing scalable and efficient database solutions using MySQL, SQL, and familiar with MongoDB and Redis',
    },

    {
      icon: Globe,
      title: 'Web Performance',
      description: 'Optimizing applications for speed, responsiveness, SEO, and overall user experience using best practices, performance tuning, and modern frontend techniques',
    },

    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Creating responsive web apps, Progressive Web Apps (PWAs), and cross-platform mobile-friendly solutions for seamless experiences across devices',
    },

    {
      icon: Zap,
      title: 'Deployment & Cloud',
      description: 'Deploying web applications on platforms like Netlify and GitHub Pages, managing source control with Git, and following SDLC practices for smooth development and deployment',
    },

  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-emerald-moss/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-base via-emerald-moss to-emerald-base opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20 animate-on-scroll group">
            {/* Heading */}
            <h2 className="text-4xl lg:text-5xl font-bold text-luxe-gold mb-6 tracking-wide">
              About Me
            </h2>

            {/* Divider */}
            <div className="w-24 h-0.5 bg-sage-glow mx-auto mb-8 transition-colors duration-500 group-hover:bg-white"></div>

            {/* Intro Paragraph */}
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed
                group-hover:text-white transition-colors duration-500">
              I’m a passionate Full-Stack Developer with hands-on experience in building scalable, user-focused applications that blend strong backend logic with elegant, responsive frontends. My expertise lies in Java (Spring Boot) and modern JavaScript frameworks like React and Angular, where I create solutions that not only meet business needs but also deliver seamless user experiences.
            </p>
          </div>

          {/* Biography Card */}
          <div className="mb-20 animate-on-scroll">
            <div className="group bg-emerald-primary/10 backdrop-blur-sm border border-emerald-primary/20 rounded-2xl p-8 lg:p-12 
                  hover:border-sage-glow/30 transition-all duration-500 hover:shadow-xl hover:shadow-sage-glow/10">
              <div className="prose prose-invert prose-lg mx-auto text-text-secondary 
                    group-hover:text-white transition-colors duration-500">
                <p className="mb-6">
                  My journey into technology started with curiosity and has grown into a deep commitment to solving real-world problems through clean, maintainable, and efficient code. I enjoy designing architectures that are both robust and adaptable, ensuring they can evolve with tomorrow’s challenges.
                </p>
                <p className="mb-6">
                  Beyond development, I continuously explore emerging technologies, experiment with AI integrations, and stay up to date with industry trends. I also enjoy sharing knowledge, mentoring peers, and contributing to collaborative projects that make a meaningful impact.
                </p>
                <p>
                  Based in India, I work with clients and teams globally, transforming ideas into innovative digital products from intuitive web apps to full-scale enterprise solutions that truly make a difference.
                </p>
              </div>
            </div>
          </div>


          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-on-scroll">
            {skills.map((skill, index) => (
              <div
                key={skill.title}
                className="group bg-emerald-primary/10 backdrop-blur-sm border border-emerald-primary/20 rounded-xl p-6 hover:border-sage-glow/30 hover:bg-emerald-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-sage-glow/10 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-sage-glow/10 rounded-lg group-hover:bg-sage-glow/20 transition-colors duration-300">
                    <skill.icon className="w-6 h-6 text-sage-glow group-hover:text-luxe-gold transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-sage-glow transition-colors duration-300">
                  {skill.title}
                </h3>
                <p className="text-text-secondary group-hover:text-text-primary transition-colors duration-300 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;