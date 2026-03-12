"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Animated Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[128px] opacity-50 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[128px] opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[128px] opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          >


            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight mb-4">
              Hi, I&apos;m <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Parva Patel</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl text-foreground/80 font-medium mb-6">
              AI/ML Engineer & Data Scientist
            </h2>
            
            <p className="text-lg text-foreground/60 max-w-xl mb-10 leading-relaxed">
              Transforming complex data into intelligent solutions. B.Tech in Mechanical Engineering student at SVNIT, passionate about Deep Learning, Machine Learning, and building impactful AI applications.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a 
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 transition-all hover:gap-4 hover:shadow-lg hover:shadow-primary/20"
              >
                View Projects
                <ArrowRight size={20} />
              </a>
              <a 
                href="/resume.pdf"
                target="_blank"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-medium border border-border bg-card/50 hover:bg-border/50 backdrop-blur-sm flex items-center justify-center gap-2 transition-all"
              >
                Download Resume
                <Download size={20} />
              </a>
            </div>

            <div className="flex items-center gap-5 mt-10">
              <a href="https://github.com/Parvapatel1234" target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-foreground transition-colors p-2 hover:bg-card rounded-lg">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/parva-patel-129b5b368" target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-lg">
                <Linkedin size={24} />
              </a>
            </div>
          </motion.div>

          {/* Image/Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 relative w-full max-w-md lg:max-w-lg aspect-square"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-[2rem] blur-3xl opacity-50 rotate-12"></div>
            
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full h-full p-2 bg-gradient-to-tr from-border to-card/50 rounded-[2.5rem] backdrop-blur-xl border border-border/50 overflow-hidden shadow-2xl"
            >
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-card/80">
                <Image
                  src="/photo.png"
                  alt="Parva Patel"
                  fill
                  className="object-cover object-center filter brightness-110 contrast-105"
                  priority
                />
                
                {/* Overlay gradient for better blending */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              </div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border shadow-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                AI
              </div>
              <div>
                <p className="text-sm font-bold">Machine Learning</p>
                <p className="text-xs text-foreground/60">Specialist</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
              className="absolute -top-6 -right-6 bg-card/80 backdrop-blur-md p-4 rounded-2xl border border-border shadow-xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                Data
              </div>
              <div>
                <p className="text-sm font-bold">Data Science</p>
                <p className="text-xs text-foreground/60">Enthusiast</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
