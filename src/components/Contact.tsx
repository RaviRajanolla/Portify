import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    emailjs.init('lQaOaBGM0QKZm3jYu'); // Public Key

    // Scroll animation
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneClick = (number: string) => window.open(`tel:${number}`);
  const handleWhatsAppClick = (number: string, message: string) =>
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.send(
      'service_fg8t91f',       // Service ID
      'template_wguduk6',      // Correct Template ID
      {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      },
      'lQaOaBGM0QKZm3jYu'     // Public Key
    )
      .then(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 3000);
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        setIsSubmitting(false);
        setSubmitStatus('error');
      });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: '', onClick: () => window.open('mailto:ravikumar63964@gmail.com') },
    { icon: Phone, label: 'Phone', value: '', onClick: () => handlePhoneClick('+917702114099') },
    { icon: MessageCircle, label: 'WhatsApp', value: '', onClick: () => handleWhatsAppClick('917702114099', 'Hello Ravi, I want to connect with you') },
    { icon: MapPin, label: 'Location', value: 'Hyderabad, India', onClick: undefined }
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/RaviRajanolla', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/contactravir/', label: 'LinkedIn' }
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-emerald-base relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-64 h-64 bg-sage-glow/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-20 w-48 h-48 bg-luxe-gold/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10" ref={sectionRef}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 lg:mb-20 animate-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-luxe-gold mb-6 tracking-wide">Let's Work Together</h2>
            <div className="w-24 h-0.5 bg-sage-glow mx-auto mb-8"></div>
            <p className="text-lg lg:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can create something amazing together.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="space-y-8 animate-on-scroll">
              <h3 className="text-2xl font-bold text-text-primary mb-6">Get In Touch</h3>


              <p className="text-text-secondary leading-relaxed mb-8">
                Whether you're looking to build a new application, improve an existing system,
                or just want to chat about technology, I'm always excited to connect.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div key={info.label} onClick={info.onClick} className="cursor-pointer flex items-center space-x-4 p-4 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl hover:border-sage-glow/30 hover:bg-emerald-primary/20 transition-all duration-300 group">
                    <div className="p-3 bg-sage-glow/10 rounded-lg group-hover:bg-sage-glow/20 transition-colors duration-300">
                      <info.icon className="w-5 h-5 text-sage-glow group-hover:text-luxe-gold transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary uppercase tracking-wider">{info.label}</p>
                      <p className="text-text-primary font-medium group-hover:text-sage-glow transition-colors duration-300">
                        {info.value || <span className="text-text-secondary italic">{info.label === 'Email' ? 'Click to Email' : info.label === 'Phone' ? 'Click to Call' : info.label === 'WhatsApp' ? 'Click to Chat' : ''}</span>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-text-primary mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a key={social.label} href={social.href} className="p-3 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl hover:border-sage-glow/30 hover:bg-sage-glow/20 transition-all duration-300 group hover:scale-110" aria-label={social.label} target="_blank" rel="noopener noreferrer">
                      <social.icon className="w-5 h-5 text-sage-glow group-hover:text-luxe-gold transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="animate-on-scroll">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-3 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl focus:border-sage-glow focus:ring-1 focus:ring-sage-glow text-text-primary placeholder-text-secondary transition-colors duration-300" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-3 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl focus:border-sage-glow focus:ring-1 focus:ring-sage-glow text-text-primary placeholder-text-secondary transition-colors duration-300" placeholder="your@email.com" />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-text-secondary mb-2">Subject</label>
                  <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className="w-full px-4 py-3 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl focus:border-sage-glow focus:ring-1 focus:ring-sage-glow text-text-primary placeholder-text-secondary transition-colors duration-300" placeholder="What's this about?" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={6} className="w-full px-4 py-3 bg-emerald-primary/10 border border-emerald-primary/20 rounded-xl focus:border-sage-glow focus:ring-1 focus:ring-sage-glow text-text-primary placeholder-text-secondary transition-colors duration-300 resize-none" placeholder="Tell me about your project..." />
                </div>

                <button type="submit" disabled={isSubmitting} className={`w-full flex items-center justify-center space-x-2 px-8 py-4 bg-luxe-gold text-emerald-base rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-luxe-gold/20 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed ${submitStatus === 'success' ? 'bg-green-600' : ''}`}>
                  {isSubmitting ? <><div className="w-5 h-5 border-2 border-emerald-base border-t-transparent rounded-full animate-spin"></div><span>Sending...</span></> : submitStatus === 'success' ? <span>Message Sent!</span> : <><span>Send Message</span><Send size={18} /></>}
                </button>
                {submitStatus === 'error' && <p className="text-red-500 mt-2">Something went wrong. Please try again.</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
