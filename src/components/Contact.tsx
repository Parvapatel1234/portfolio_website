"use client";

import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Touch</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Currently looking for internship opportunities where I can contribute to exciting machine learning projects and grow as a developer.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-card border border-border p-8 rounded-3xl shadow-lg relative overflow-hidden h-full">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent"></div>
              
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <a href="mailto:parva972008@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50 mb-1">Email</p>
                    <p className="font-medium group-hover:text-primary transition-colors break-all">parva972008@gmail.com</p>
                  </div>
                </a>

                <a href="tel:6351068503" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50 mb-1">Phone</p>
                    <p className="font-medium group-hover:text-accent transition-colors">+91 6351068503</p>
                  </div>
                </a>

                <a href="https://github.com/Parvapatel1234" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-border text-foreground/70 flex items-center justify-center shrink-0 group-hover:bg-foreground group-hover:text-background transition-all">
                    <Github size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50 mb-1">GitHub</p>
                    <p className="font-medium group-hover:text-foreground transition-colors break-all">github.com/Parvapatel1234</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/parva-patel-129b5b368" target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50 mb-1">LinkedIn</p>
                    <p className="font-medium group-hover:text-primary transition-colors break-all">linkedin.com/in/parva-patel-129b5b368</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 group-hover:bg-purple-500 group-hover:text-white transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/50 mb-1">Location</p>
                    <p className="font-medium">Surat, India</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form className="bg-card border border-border p-8 rounded-3xl shadow-lg space-y-6 relative group">
              {/* Subtle hover glow effect for the form */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-[1.6rem] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200 pointer-events-none"></div>
              
              <div className="relative z-10 grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground/80">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground/80">Your Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2 relative z-10">
                <label htmlFor="subject" className="text-sm font-medium text-foreground/80">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  placeholder="Internship Opportunity"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              <div className="space-y-2 relative z-10">
                <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                <textarea 
                  id="message" 
                  rows={5}
                  placeholder="Hello Parva, I'd like to talk about..."
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="button"
                className="relative z-10 w-full md:w-auto px-8 py-4 rounded-xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
