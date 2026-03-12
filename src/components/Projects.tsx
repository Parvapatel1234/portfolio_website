"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Activity, Target } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "RAG-Based AI Assistant",
      description: "A semantic search assistant navigating over 1000 YouTube videos intelligently using advanced embeddings.",
      techStack: ["Python", "Transformers", "Vector DB", "RAG"],
      achievements: [
        "Implemented intelligent chunking strategies.",
        "Built vector-based similarity retrieval system.",
        "Enhanced recommendation relevance significantly."
      ],
      link: "#",
      github: "https://github.com/Parvapatel1234",
    },
    {
      title: "House Price Prediction Model",
      description: "End-to-end Machine Learning regression pipeline utilizing a comprehensive Kaggle dataset to forecast housing prices with high accuracy.",
      techStack: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
      achievements: [
        "Achieved 90% accuracy on test data.",
        "Performed rigorous Exploratory Data Analysis (EDA).",
        "Executed complex feature engineering and model validation."
      ],
      link: "#",
      github: "https://github.com/Parvapatel1234",
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-40 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-40 left-0 w-72 h-72 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Showcasing advanced machine learning implementations and intelligent systems I&apos;ve developed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="group relative bg-card border border-border rounded-3xl p-8 hover:shadow-2xl hover:border-primary/50 transition-all overflow-hidden flex flex-col h-full"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-inner">
                    <Activity size={24} />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noreferrer" className="p-2 text-foreground/50 hover:text-foreground bg-background rounded-full border border-border transition-colors">
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-foreground/70 mb-6 flex-grow">{project.description}</p>

                <div className="space-y-4 mb-8">
                  <h4 className="text-sm font-bold tracking-wider text-foreground/50 uppercase flex items-center gap-2">
                    <Target size={14} /> Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {project.achievements.map((item, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
