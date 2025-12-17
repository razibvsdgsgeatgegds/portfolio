import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Code2, User, FolderGit2, Mail, Home } from 'lucide-react';
import { cn } from 'src/lib/utils';

const navItems = [
  { name: 'Home', icon: Home, path: '/' },
  { name: 'About', icon: User, path: '/about' },
  { name: 'Projects', icon: FolderGit2, path: '/projects' },
  { name: 'Contact', icon: Mail, path: '/contact' },
];

export default function Navbar() {
  return (
    <motion.div 
      initial={{ y: -100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 z-50"
    >
      <div className="flex items-center gap-1 p-2 rounded-full border border-white/10 bg-zinc-900/80 backdrop-blur-xl shadow-2xl shadow-black/50">
        <NavLink 
          to="/"
          className="mr-4 ml-4 text-white font-bold tracking-tighter flex items-center gap-2 hover:text-indigo-400 transition-colors"
        >
          <Code2 className="w-5 h-5 text-indigo-500" />
          <span className="hidden sm:block">Razi.Dev</span>
        </NavLink>
        
        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => cn(
                "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                isActive 
                  ? "text-white bg-white/10 shadow-inner"
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:block">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}