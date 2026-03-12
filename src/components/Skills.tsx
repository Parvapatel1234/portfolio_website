"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Core Technologies & Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "Git", level: 85 },
        { name: "NumPy", level: 88 },
        { name: "Pandas", level: 90 },
        { name: "Matplotlib & Seaborn", level: 85 },
        { name: "Scikit-learn", level: 80 },
      ],
      color: "from-blue-500 to-primary"
    },
    {
      title: "Machine Learning",
      skills: [
        { name: "Regression", level: 90 },
        { name: "Embeddings", level: 85 },
        { name: "Model Evaluation", level: 88 },
        { name: "Bias-Variance", level: 80 },
      ],
      color: "from-purple-500 to-accent"
    },
    {
      title: "Statistics & Data",
      skills: [
        { name: "Probability", level: 85 },
        { name: "Hypothesis Testing", level: 80 },
        { name: "Data Preprocessing", level: 92 },
      ],
      color: "from-green-400 to-emerald-600"
    },
  ];

  const tools = ["VS Code", "Jupyter", "Git", "GitHub"];

  return (
    <section id="skills" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-heading font-bold mb-4"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
          </motion.h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, encompassing machine learning algorithms, data analysis, and software development practices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 lg:gap-16 gap-12">
          {/* Skill Bars */}
          <div className="space-y-12">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-bold border-l-4 border-primary pl-4">{category.title}</h3>
                <div className="space-y-5">
                  {category.skills.map((skill, idx2) => (
                    <div key={idx2} className="space-y-2">
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span>{skill.name}</span>
                        <span className="text-foreground/50">{skill.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border/50">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + (idx2 * 0.1), ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools & Environment */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center gap-8 relative"
          >
             <div className="bg-card border border-border p-8 rounded-3xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                </div>
               <h3 className="text-2xl font-bold mb-6 relative z-10">Tools & Environments</h3>
               <div className="flex flex-wrap gap-4 relative z-10">
                 {tools.map((tool, idx) => (
                   <motion.div 
                     key={idx}
                     whileHover={{ scale: 1.05, y: -5 }}
                     className="px-6 py-3 bg-background border border-border rounded-xl font-medium shadow-sm hover:shadow-primary/20 hover:border-primary/50 transition-all cursor-default flex items-center gap-2"
                   >
                     {tool}
                   </motion.div>
                 ))}
               </div>

               <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                   <span className="animate-pulse w-2 h-2 rounded-full bg-primary inline-block"></span>
                   Currently Learning
                 </h4>
                 <p className="text-sm text-foreground/70 leading-relaxed">
                   Continuously expanding my knowledge in Deep Learning architectures, Neural Networks, and Advanced NLP applications. Deeply interested in Generative AI.
                 </p>
               </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
