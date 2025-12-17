import React from 'react';
import { motion } from 'framer-motion';
import { Meteors } from './ui/Meteors';
import { TextReveal } from './ui/TextReveal';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-zinc-950 text-white pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950 to-zinc-950" />
      <Meteors number={30} />
      
      <div className="z-10 text-center max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-6 inline-block rounded-full bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400 border border-indigo-500/20"
        >
          Full Stack Developer & Web3 Specialist
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          <TextReveal text="Muhammad Razi" className="justify-center" />
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-2xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Crafting unimaginable digital experiences with modern web technologies and blockchain innovation.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/projects" className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-zinc-200 transition-colors flex items-center gap-2">
            View Work <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-4 px-6">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5 hover:border-white/20">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}