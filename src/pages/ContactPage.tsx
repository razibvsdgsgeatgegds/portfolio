import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import { PageWrapper } from 'src/components/ui/PageWrapper';
import { Input } from 'src/components/ui/Input';
import { TextArea } from 'src/components/ui/TextArea';
import { Meteors } from 'src/components/ui/Meteors';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate network request without Supabase
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStatus('success');
    // Reset after showing success
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <PageWrapper className="min-h-screen pt-24 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-zinc-950 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/20 via-transparent to-purple-900/20 pointer-events-none" />
      <Meteors number={20} />

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 z-10">
        
        {/* Left Side: Info */}
        <div className="flex flex-col justify-center space-y-8">
          <div>
             <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-6"
            >
              <Mail size={14} />
              <span>Get in Touch</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6"
            >
              Let's build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                something epic.
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-zinc-400 text-lg max-w-md"
            >
              Whether you have a groundbreaking idea or just want to chat about tech, I'm always open to new opportunities and collaborations.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 rounded-full bg-white/5 border border-white/10">
                <Mail className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Email Me</p>
                <p className="text-lg font-medium">razi@example.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 rounded-full bg-white/5 border border-white/10">
                <MapPin className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Location</p>
                <p className="text-lg font-medium">Islamabad, Pakistan</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4"
          >
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20" />
          <form 
            onSubmit={handleSubmit}
            className="relative bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 rounded-2xl space-y-6 shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Name" name="name" required />
              <Input label="Email" name="email" type="email" required />
            </div>
            <Input label="Subject" name="subject" required />
            <TextArea label="Tell me about your project..." name="message" required />
            
            <button 
              type="submit" 
              disabled={status !== 'idle'}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:shadow-lg hover:shadow-indigo-500/25 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden relative"
            >
              <div className="relative z-10 flex items-center gap-2">
                {status === 'loading' ? (
                  <span className="animate-pulse">Sending...</span>
                ) : status === 'success' ? (
                  <><CheckCircle2 /> Message Sent!</>
                ) : (
                  <><Send size={18} /> Send Message</>
                )}
              </div>
            </button>
          </form>
        </motion.div>
      </div>
    </PageWrapper>
  );
}