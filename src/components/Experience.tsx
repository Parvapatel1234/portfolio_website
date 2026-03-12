"use client";

import { motion } from "framer-motion";
import { Users, Award, Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Managerial Committee",
      org: "Sparsh Fest",
      date: "2024 - Present",
      description: "Leading comprehensive event management strategies, ensuring seamless execution of one of the largest cultural festivals at SVNIT.",
      icon: <Users className="w-5 h-5" />,
    },
    {
      role: "Sponsorship Committee",
      org: "Mindbend Fest",
      date: "2024 - Present",
      description: "Driving corporate relations and securing vital sponsorships for SVNIT's premier technical festival.",
      icon: <Briefcase className="w-5 h-5" />,
    }
  ];

  const certifications = [
    "Complete Python Bootcamp (2025)",
    "Deloitte Cyber, Technology & Data Analytics Job Simulations",
    "Ultimate Job Ready Data Science Course"
  ];

  return (
    <section id="experience" className="py-24 bg-card/30 border-y border-border">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Leadership & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500">Experience</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Combining technical acumen with strong leadership and event management capabilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Leadership Timeline */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-primary" /> Core Positions
            </h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 text-primary group-hover:scale-110 group-hover:text-primary group-hover:border-primary/50 transition-all">
                    {exp.icon}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow group-hover:border-primary/30 ml-4 md:ml-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                       <h4 className="font-bold text-lg text-foreground">{exp.role}</h4>
                       <span className="text-xs font-semibold px-2 py-1 bg-primary/10 text-primary rounded-full shrink-0 mt-2 sm:mt-0">{exp.date}</span>
                    </div>
                    <div className="text-sm font-medium text-accent mb-3">{exp.org}</div>
                    <p className="text-sm text-foreground/70 leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
             <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Award className="text-accent" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="bg-card border border-border p-5 rounded-2xl flex items-start gap-4 hover:border-accent/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground group-hover:text-accent transition-colors">{cert}</h4>
                    <p className="text-sm text-foreground/50 mt-1">Professional Verification</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
