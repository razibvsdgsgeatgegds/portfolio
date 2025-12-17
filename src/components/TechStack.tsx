import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, Server, Layout, Box, Terminal, 
  Cpu, Layers, Code2, Workflow, Globe2 
} from 'lucide-react';

const techs = [
  { name: 'React', icon: Code2 },
  { name: 'Next.js', icon: Layers },
  { name: 'TypeScript', icon: Terminal },
  { name: 'Node.js', icon: Server },
  { name: 'PostgreSQL', icon: Database },
  { name: 'Tailwind', icon: Layout },
  { name: 'GraphQL', icon: Workflow },
  { name: 'Solidity', icon: Box },
  { name: 'Web3', icon: Globe2 },
  { name: 'Docker', icon: Cpu },
];

export default function TechStack() {
  return (
    <section id="stack" className="py-20 bg-zinc-950 overflow-hidden border-y border-white/5">
      <div className="relative flex">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
        
        <motion.div 
          className="flex gap-16 py-4"
          animate={{ x: "-50%" }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 20 
          }}
        >
          {[...techs, ...techs, ...techs].map((tech, index) => (
            <div key={index} className="flex items-center gap-3 text-zinc-400 min-w-max">
              <tech.icon className="w-8 h-8 text-zinc-600" />
              <span className="text-xl font-semibold tracking-wide">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}