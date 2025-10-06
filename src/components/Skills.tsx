import React from 'react';
import { motion } from 'framer-motion';
import {
  Code, Database, Globe, Settings, Coffee, Layers, Server,
  Zap, FileCode, Palette, Monitor, Brain, Cpu, BarChart3,
  Wrench, Boxes, Repeat, Activity
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Globe,
      skills: [
        { name: 'ReactJS', icon: Zap, color: 'text-cyan-400' },
        { name: 'Angular', icon: Code, color: 'text-red-400' },
        { name: 'JavaScript', icon: FileCode, color: 'text-yellow-400' },
        { name: 'TypeScript', icon: FileCode, color: 'text-blue-500' },
        { name: 'HTML5', icon: Monitor, color: 'text-red-500' },
        { name: 'CSS3', icon: Palette, color: 'text-blue-400' }
      ],
    },
    {
      title: 'Backend',
      icon: Server,
      skills: [
        { name: 'Java', icon: Coffee, color: 'text-red-600' },
        { name: 'Spring Boot', icon: Layers, color: 'text-green-500' },
        { name: 'REST APIs', icon: Server, color: 'text-blue-400' },
        { name: 'Spring Data JPA', icon: Database, color: 'text-green-600' }
      ],
    },
    {
      title: 'Database & Tools',
      icon: Database,
      skills: [
        { name: 'MySQL', icon: Database, color: 'text-blue-500' },
        { name: 'MongoDB', icon: Database, color: 'text-green-500' },
        { name: 'Postman', icon: Settings, color: 'text-orange-500' },
        { name: 'Tomcat', icon: Server, color: 'text-red-500' }
      ],
    },
    {
      title: 'IDEs & Editors',
      icon: Settings,
      skills: [
        { name: 'STS (Spring Tool Suite)', icon: Settings, color: 'text-green-400' },
        { name: 'VS Code', icon: Code, color: 'text-blue-500' },
        { name: 'Eclipse', icon: Code, color: 'text-purple-500' },
        { name: 'GitHub Desktop', icon: Code, color: 'text-blue-400' }
      ],
    },
    {
      title: 'AI & Data',
      icon: Brain,
      skills: [

        { name: 'LLM & Fine-Tuning', icon: Cpu, color: 'text-pink-500' },
        { name: 'Prompt Engineering', icon: Brain, color: 'text-purple-500' },
        { name: 'Embeddings', icon: BarChart3, color: 'text-blue-500' },
        { name: 'Pre-Training & RLHF', icon: Zap, color: 'text-green-400' },
        { name: 'Data Analysis', icon: Activity, color: 'text-blue-500' },
        { name: 'AI Tools', icon: Settings, color: 'text-green-400' }
      ],
    },
    {
      title: 'Supportive Technologies',
      icon: Wrench,
      skills: [
        { name: 'Bootstrap', icon: Boxes, color: 'text-purple-400' },
        { name: 'Tailwind CSS', icon: Palette, color: 'text-blue-400' },
        { name: 'Redux', icon: Repeat, color: 'text-red-400' },
        { name: 'Canva', icon: Palette, color: 'text-pink-400' },
        { name: 'Lucid', icon: Monitor, color: 'text-purple-400' }
      ],
    }
  ];

  // Motion Variants
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <section id="skills" className="py-20 bg-emerald-moss/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-base via-emerald-moss to-emerald-base opacity-50"></div>
      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-luxe-gold mb-6 tracking-wide">
            Technical Skills
          </h2>
          <div className="w-24 h-0.5 bg-sage-glow mx-auto mb-8"></div>
          <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Comprehensive expertise across the full development stack and AI engineering.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              className="group relative bg-emerald-primary/10 backdrop-blur-sm border border-emerald-primary/20 rounded-2xl p-6 hover:border-sage-glow/30 hover:shadow-xl hover:shadow-sage-glow/10 hover:-translate-y-2 transition-all duration-500"
              variants={cardVariants}
            >
              {/* Category Icon */}
              <div className="flex items-center justify-center w-16 h-16 bg-sage-glow/10 rounded-lg mb-6 mx-auto group-hover:bg-sage-glow/20 transition-colors duration-300">
                <category.icon className="w-8 h-8 text-sage-glow group-hover:text-luxe-gold transition-colors duration-300" />
              </div>

              {/* Category Title */}
              <h3 className="text-xl font-semibold text-center text-white mb-4 group-hover:text-sage-glow transition-colors duration-300">
                {category.title}
              </h3>

              {/* Skills */}
              <motion.div className="flex flex-wrap justify-center gap-3" variants={containerVariants}>
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    className="flex items-center bg-emerald-primary/20 text-sage-glow px-3 py-1 rounded-full text-sm font-medium shadow-sm cursor-pointer transition-colors duration-300 hover:bg-emerald-primary/30 hover:text-luxe-gold"
                    variants={skillVariants}
                    whileHover={{ y: -5, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <skill.icon className={`w-5 h-5 mr-2 ${skill.color} transition-colors duration-300`} />
                    {skill.name}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
