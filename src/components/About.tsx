"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Database, Rocket, Lightbulb, ChartBar } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Brain className="w-6 h-6 text-primary" />,
      title: "Machine Learning",
      description: "Building predictive models and working with embeddings, regression, and model evaluation."
    },
    {
      icon: <Database className="w-6 h-6 text-accent" />,
      title: "Data Analysis",
      description: "Extracting insights using statistical methods, probability, and hypothesis testing."
    },
    {
      icon: <Code2 className="w-6 h-6 text-purple-400" />,
      title: "Python Development",
      description: "Proficient in NumPy, Pandas, Scikit-learn, and creating end-to-end intelligent applications."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me</span>
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            I am a B.Tech Mechanical Engineering student at SVNIT (Expected 2029) with a profound passion for Artificial Intelligence. My journey bridges the analytical rigor of engineering with the limitless possibilities of Data Science.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="w-14 h-14 bg-background rounded-full flex items-center justify-center mb-6 shadow-md border border-border group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Education Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 bg-gradient-to-r from-card to-background border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 bg-background border border-border rounded-full flex items-center justify-center shadow-inner relative">
                <Rocket className="w-12 h-12 text-primary absolute animate-bounce" style={{ animationDuration: '3s' }} />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Sardar Vallabhbhai National Institute of Technology, Surat</h3>
              <p className="text-xl text-primary font-medium mb-4">B.Tech – Mechanical Engineering <span className="text-foreground/50 opacity-50 ml-2">|</span> <span className="text-foreground text-sm font-normal ml-2">2029 Expected</span></p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <div className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium">
                  CGPA: 8.36
                </div>
                <div className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium">
                  Class XII: 95%
                </div>
                <div className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium">
                  Class X: 95.4%
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
