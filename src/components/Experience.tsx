import React, { useEffect, useRef } from 'react';
import { Calendar, MapPin, Award } from 'lucide-react';

const Experience = () => {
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

  const experiences = [
    {
      title: 'Java Full Stack Developer',
      company: 'Coding Hub Innovations Pvt. Ltd.',
      location: 'Offline',
      period: '2023',
      type: 'certification',
      description: [
        'Completed an intensive offline coaching program covering Spring Boot, Angular, React.js, REST API design, and MySQL',
        'Gained hands-on experience building real-world projects and full-stack applications'
      ]
    },
    {
      title: 'MedicoMeet',
      company: 'Self Project',
      location: 'Remote',
      period: '2024',
      type: 'project',
      description: [
        'Developed a comprehensive healthcare platform with real-time doctor appointment booking system',
        'Implemented admin panel for managing doctors, patients, and appointments',
        'Built responsive single-page application for seamless user experience'
        
      ],
      
    },
    {
      title: 'RR Airways',
      company: 'Self Project',
      location: 'Remote',
      period: '2024',
      type: 'project',
      description: [
        'Created a modern airline booking platform with flight search, seat selection, and booking management',
        'Implemented instant booking confirmations with real-time notifications',
        'Built secure login system and admin panel for managing flights and users',
        'Designed smooth UI for end-to-end booking experience'
      ],
      
    },
    {
      title: 'Portfolio Website',
      company: 'Freelance Project',
      location: 'Remote',
      period: '2024',
      type: 'project',
      description: [
        'Developed a responsive personal portfolio website to showcase profile and technical expertise',
        'Implemented clean and modern UI design for optimal user experience',
        'Integrated GitHub projects and interactive contact form',
        'Optimized for performance, accessibility, and mobile responsiveness'
      ],
     
    },
    
    {
    title: 'AI for Engineers',
    company: 'OutSkill',
    location: 'Online',
    period: '2025',
    type: 'certification',
    description: [
      'Gained hands-on experience in Generative AI fundamentals, LLMs, and advanced prompt engineering techniques',
      'Explored Agentic AI workflows using CrewAI for designing self-improving applications',
      'Built an MVP application leveraging Generative AI capabilities for real-world use cases',
      'Learned to develop and optimize multi-agent AI systems for scalability and performance'
    ],
    
      // links: { certificate: AiCertificate } // if you add a local PDF later
    },

   {
    title: 'RR Bistro',
    company: 'Personal Project',
    location: 'Remote',
    period: '2025',
    type: 'project',
    description: [
      'Built a premium restaurant and event booking system with interactive menus and real-time food ordering',
      'Enabled customers to book tables, share reviews, and experience a seamless digital dining experience',
      'Developed a powerful admin panel to manage menus, orders, reservations, and customer interactions',
      'Integrated smooth UI/UX animations for modern design and enhanced user engagement'
    ],
     
  },

  {
  title: 'Green Origin',
  company: 'Personal Project',
  location: 'Remote',
  period: '2025',
  type: 'project',
  description: [
    'Developed a modern, responsive e-commerce platform for organic products with React, and Tailwind CSS',
    'Integrated Spring Boot backend APIs for authentication, product management, cart, and order workflows',
    'Built full shopping experience including cart, checkout, search, and product filtering',
    'Implemented smooth animations with Framer Motion and ensured secure user authentication & order placement',
    'Optimized performance with lazy loading, code splitting, and efficient state management'
  ],
 
}

  ];

  return (
    <section
      id="experience"
      className="py-20 lg:py-32 bg-emerald-moss/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-base via-emerald-moss/50 to-emerald-base opacity-70"></div>

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-luxe-gold mb-6 tracking-wide">
              Experience & Certifications
            </h2>
            <div className="w-24 h-0.5 bg-sage-glow mx-auto mb-8"></div>
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              A journey through my professional growth, key achievements, and continuous
              learning in the ever-evolving world of technology.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sage-glow via-emerald-primary to-luxe-gold"></div>

            {experiences.map((item, index) => (
              <div
                key={`${item.company}-${item.period}`}
                className={`relative mb-12 animate-on-scroll flex ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline marker */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-1/2 z-10">
                  <div className="w-4 h-4 bg-sage-glow border-4 border-emerald-base rounded-full group-hover:bg-luxe-gold transition-colors duration-300 shadow-lg shadow-sage-glow/30">
                    <div className="absolute inset-0 bg-sage-glow rounded-full animate-pulse"></div>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}
                >
                  <div className="group bg-emerald-primary/10 backdrop-blur-sm border border-emerald-primary/20 rounded-2xl p-6 hover:border-sage-glow/30 hover:bg-emerald-primary/20 transition-all duration-500 hover:shadow-xl hover:shadow-sage-glow/10 hover:-translate-y-2">
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {item.type === 'certification' ? (
                            <Award className="w-4 h-4 text-luxe-gold" />
                          ) : (
                            <Calendar className="w-4 h-4 text-sage-glow" />
                          )}
                          <span className="text-sm text-sage-glow font-medium">
                            {item.period}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-text-primary group-hover:text-sage-glow transition-colors duration-300 mb-2">
                        {item.title}
                      </h3>

                      <div className="flex items-center space-x-2 text-text-secondary mb-2">
                        <span className="font-medium text-luxe-gold">{item.company}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span className="text-sm">{item.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Project Description */}
                    {item.type === 'project' && item.description && (
                      <ul className="space-y-2 mb-4">
                        {item.description.map((point, idx) => (
                          <li
                            key={idx}
                            className="text-text-secondary text-sm leading-relaxed flex items-start space-x-2"
                          >
                            <span className="text-sage-glow mt-1">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Certification Description */}
                    {item.type === 'certification' && item.description && (
                      <div className="mb-4">
                        <ul className="space-y-2 mb-4">
                          {item.description.map((point, idx) => (
                            <li
                              key={idx}
                              className="text-text-secondary text-sm leading-relaxed flex items-start space-x-2"
                            >
                              <span className="text-sage-glow mt-1">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {/* View Certificate Button */}
                        {item.links?.certificate && (
                          <a
                            href={item.links.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-4 py-2 bg-luxe-gold text-emerald-base font-medium text-sm rounded-lg hover:bg-sage-glow transition-colors duration-300"
                          >
                            View Certificate
                          </a>
                        )}
                      </div>
                    )}

                    {/* Technologies */}
                    {item.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-emerald-primary/20 text-sage-glow text-xs rounded-full border border-emerald-primary/30 group-hover:border-sage-glow/50 transition-colors duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
