import React from 'react';
import { SpotlightCard } from 'src/components/ui/SpotlightCard';
import { Code, Cpu, Globe, Rocket, User } from 'lucide-react';
import { PageWrapper } from 'src/components/ui/PageWrapper';

export default function AboutPage() {
  return (
    <PageWrapper className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            <User size={14} />
            <span>Who Am I?</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Beyond the <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">Code</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            I'm a builder, explorer, and problem solver. My mission is to create digital experiences that feel like magic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Large Bio Card */}
          <SpotlightCard className="md:col-span-2 row-span-1 md:row-span-2">
            <div className="p-8 h-full flex flex-col justify-center">
              <Globe className="w-12 h-12 text-indigo-500 mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">Global Perspective</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">
                I am Muhammad Razi, a passionate Full Stack Developer with a knack for building scalable web applications and decentralized solutions. 
                My journey spans from crafting pixel-perfect UIs to architecting secure smart contracts. I bridge the gap between complex backend logic and intuitive frontend design.
              </p>
            </div>
          </SpotlightCard>

          {/* Stat Card 1 */}
          <SpotlightCard>
            <div className="p-8 flex flex-col items-center justify-center h-full text-center">
              <Code className="w-10 h-10 text-purple-500 mb-4" />
              <span className="text-5xl font-black text-white">3+</span>
              <span className="text-zinc-500 mt-2">Years Experience</span>
            </div>
          </SpotlightCard>

          {/* Stat Card 2 */}
          <SpotlightCard>
            <div className="p-8 flex flex-col items-center justify-center h-full text-center">
              <Rocket className="w-10 h-10 text-pink-500 mb-4" />
              <span className="text-5xl font-black text-white">20+</span>
              <span className="text-zinc-500 mt-2">Projects Delivered</span>
            </div>
          </SpotlightCard>

          {/* Focus Card */}
          <SpotlightCard className="md:col-span-3">
            <div className="p-8 flex flex-col md:flex-row items-center gap-8 h-full">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">Technical Focus</h3>
                <p className="text-zinc-400">
                  Specializing in the MERN stack, Next.js, and Blockchain technologies (Solidity, Web3.js). 
                  I am obsessed with performance optimization and clean architecture.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <Cpu className="w-8 h-8 text-indigo-400" />
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <Code className="w-8 h-8 text-purple-400" />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </PageWrapper>
  );
}