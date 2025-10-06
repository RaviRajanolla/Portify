import React, { useEffect, useRef } from 'react';
import { ExternalLink, Github, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MedicoMeet1 from "../assets/MedicoMeet1.png";
import RRAirways1 from '../assets/RR Airways1.png';
import RRBistro1 from '../assets/RRBistro1.png';
import GreenOrigin from '../assets/GreenOrigin.png';



const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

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

  const projects = [
    {
      title: '🩺MedicoMeet – Doctor Appointment Booking System',
      description: 'MedicoMeet is a responsive web application that streamlines doctor appointments. Patients can quickly find doctors, view detailed profiles, and book appointments in real time, enjoying a smooth and intuitive healthcare experience.',
      tags: ['React', 'Vite', 'TypeScript', 'Lucide Icons', 'React Router DOM'],
      image: MedicoMeet1,
      github: 'https://github.com/RaviRajanolla/MedicoMeet',
      live: 'https://medicomeet.netlify.app/',
      featured: true,
    },
    {
      title: '✈️ RR Airways - Premium Airline Booking Platform',
      description: 'RR Airways is a full-stack, enterprise-grade airline booking system designed to deliver a premium travel experience. It offers end-to-end features including real-time flight search, dynamic seat selection, personalized user dashboards, loyalty program integration, and an advanced admin control panel for airline operations.',

      duration: 'Feb 2025 – Jul 2025',
      tags: ['React', 'Tailwind CSS', 'Java', 'Spring Boot', 'MySQL'],
      image: RRAirways1,
      github:'https://github.com/RaviRajanolla/RR-Airways',
      live: 'https://rr-airways.netlify.app/',
      featured: true,
    },
    {
      title: 'RR Bistro - Culinary Excellence & Event Experiences🍹🍴',
      description: 'RR Bistro is a premium restaurant and event booking system that lets customers explore interactive menus, place real-time orders, book tables, and share reviews, while providing an admin panel to manage menus, orders, and reservations seamlessly.',
      duration: 'Oct 2024 – Jan 2025',
      tags: [
        'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion',
        'Lucide Icons', 'Java', 'Spring Boot', 'MySQL', 'REST API'
      ],
      image: RRBistro1,
      github: 'https://github.com/RaviRajanolla/RR-Bistro',
     live: '#',
      featured: false,
    },
    {
      title: 'GreenOrigin - Nourishing Lives, One Organic Choice at a Time 🍃🤝 ',
      description: 'GreenOrigin brings nature closer to you, empowering healthier choices through pure, authentic organic products. Your health is our priority, and every feature is designed to make wellness simple and accessible.',
      duration: '2025',
      tags: [
        'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion',
        'Lucide Icons', 'Java', 'Spring Boot', 'MySQL', 'REST API',
        'Context API'
      ],
      image: GreenOrigin,
      github: 'https://github.com/RaviRajanolla/Green-Origin',
       live: '#',
      featured: false,
    }


  ];

  // Manual scroll with arrows
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -clientWidth : clientWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="projects"
      className="py-20 lg:py-32 bg-emerald-base relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-40 right-10 w-32 h-32 bg-sage-glow/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-luxe-gold/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-luxe-gold mb-6 tracking-wide">
              Featured Projects
            </h2>
            <div className="w-24 h-0.5 bg-sage-glow mx-auto mb-8"></div>
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              A showcase of my recent work, featuring innovative solutions and
              cutting-edge technologies.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="space-y-16 mb-16">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <div
                  key={project.title}
                  className={`group animate-on-scroll flex flex-col ${index % 2 === 0
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                    } gap-8 lg:gap-12 items-center`}
                >
                  {/* Image */}
                  <div className="lg:w-1/2 relative overflow-hidden rounded-2xl bg-emerald-primary/10 border border-emerald-primary/20 group-hover:border-sage-glow/30 transition-all duration-500">
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-base/80 via-transparent to-sage-glow/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-1/2 space-y-6">
                    <h3 className="text-3xl font-bold text-text-primary group-hover:text-sage-glow transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-lg text-text-secondary leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-emerald-primary/20 text-sage-glow text-sm rounded-full border border-emerald-primary/30 hover:border-sage-glow/50 transition-colors duration-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4 pt-4">
                      <a
                        href={project.live}
                        className="flex items-center space-x-2 px-6 py-3 bg-luxe-gold text-emerald-base rounded-full hover:bg-sage-glow transition-all duration-300 hover:shadow-lg hover:shadow-luxe-gold/20 hover:scale-105 font-medium"
                      >
                        <span>View Live</span>
                        <ExternalLink size={16} />
                      </a>
                      <a
                        href={project.github}
                        className="flex items-center space-x-2 px-6 py-3 border border-emerald-primary text-text-primary hover:border-sage-glow hover:text-sage-glow rounded-full transition-all duration-300 font-medium"
                      >
                        <span>Code</span>
                        <Github size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Other Projects Horizontal Scroll */}
          <div className="relative">
            {/* Scroll buttons */}
            {/* Left Arrow */}
            <div className="relative group flex items-center">
              {/* Left Arrow */}
              <button
                onClick={() => scroll('left')}
                className="hidden md:flex absolute -left-24 top-1/2 transform -translate-y-1/2 z-10
               bg-emerald-primary/30 p-3 rounded-full backdrop-blur-sm
               hover:bg-sage-glow/70 hover:scale-110
               shadow-md hover:shadow-xl hover:shadow-sage-glow/50
               opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                <ChevronLeft size={28} className="text-sage-glow/80" />
              </button>

              {/* Scrollable Row */}
              <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-4 w-full"
              >
                {/* project cards */}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => scroll('right')}
                className="hidden md:flex absolute -right-24 top-1/2 transform -translate-y-1/2 z-10
               bg-emerald-primary/30 p-3 rounded-full backdrop-blur-sm
               hover:bg-sage-glow/70 hover:scale-110
               shadow-md hover:shadow-xl hover:shadow-sage-glow/50
               opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                <ChevronRight size={28} className="text-sage-glow/80" />
              </button>
            </div>



            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-4"
            >
              {projects
                .filter((project) => !project.featured)
                .map((project) => (
                  <div
                    key={project.title}
                    className="min-w-[500px] max-w-md flex-shrink-0 group bg-emerald-primary/10 backdrop-blur-sm border border-emerald-primary/20 rounded-2xl overflow-hidden hover:border-sage-glow/30 transition-all duration-500 hover:shadow-xl hover:shadow-sage-glow/10"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-base/80 via-transparent to-transparent"></div>
                    </div>
                    <div className="p-6 space-y-4">
                      <h3 className="text-xl font-semibold text-text-primary group-hover:text-sage-glow transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-text-secondary leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-emerald-primary/20 text-sage-glow text-xs rounded-full border border-emerald-primary/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-4">
                        <div className="flex space-x-3">
                          {/* <a
                            href={project.live}
                            className="text-sage-glow hover:text-luxe-gold transition-colors duration-300"
                            title="View Live"
                          >
                            <ExternalLink size={18} />
                          </a> */}
                          {/* <a
                            href={project.github}
                            className="text-sage-glow hover:text-luxe-gold transition-colors duration-300"
                            title="View Code"
                          > 
                            
                            <Github size={20} />
                          </a> */}

                          <a
                            href={project.github}
                            className="flex items-center space-x-2 px-6 py-3 border border-emerald-primary text-text-primary hover:border-sage-glow hover:text-sage-glow rounded-full transition-all duration-300 font-medium"
                          >
                            <span>Code</span>
                            <Github size={18} />
                          </a>


                        </div>
                        <ArrowRight
                          className="text-text-secondary group-hover:text-sage-glow group-hover:translate-x-1 transition-all duration-300"
                          size={18}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
