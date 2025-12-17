import React from 'react';
import { TiltCard } from 'src/components/ui/TiltCard';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { PageWrapper } from 'src/components/ui/PageWrapper';

const projects = [
  {
    title: "World Estate",
    description: "A premium real estate platform built with Next.js and Chakra UI. Features immersive property tours and real-time agent chat.",
    tech: ["Next.js", "Chakra UI", "Firebase"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Bridge Protocol",
    description: "Decentralized bridge application powered by Wormhole. Enables seamless asset transfer between EVM chains.",
    tech: ["Solidity", "React", "Web3.js"],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Apollo Graph",
    description: "High-performance GraphQL API designed for scalability. Handles complex data relationships with sub-millisecond latency.",
    tech: ["Node.js", "Apollo", "Redis"],
    color: "from-emerald-500 to-green-500"
  },
  {
    title: "Crypto Dash",
    description: "Real-time cryptocurrency dashboard tracking top 100 assets with interactive charts and portfolio management tools.",
    tech: ["React", "D3.js", "CoinGecko API"],
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Neon Chat",
    description: "Cyberpunk-themed chat application with end-to-end encryption and ephemeral messaging features.",
    tech: ["Socket.io", "Express", "MongoDB"],
    color: "from-pink-500 to-rose-500"
  },
  {
    title: "Task Flow",
    description: "Collaborative project management tool for remote teams, featuring kanban boards and automated sprint reporting.",
    tech: ["Vue.js", "Firebase", "Tailwind"],
    color: "from-indigo-500 to-blue-600"
  }
];

export default function ProjectsPage() {
  return (
    <PageWrapper className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
             <Sparkles size={14} />
             <span>Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
            Selected Works
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            A collection of projects that define my journey in software engineering. Each one addresses a unique problem with a creative solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[450px]">
          {projects.map((project, idx) => (
            <div key={idx} className="h-full">
              <TiltCard>
                <div className="p-8 flex flex-col h-full justify-between bg-zinc-900/80 backdrop-blur-sm">
                  <div>
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${project.color} mb-6 opacity-80 blur-[2px]`} />
                    <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                    <p className="text-zinc-400 mb-6 line-clamp-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md border border-white/10 bg-white/5 text-zinc-300 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mt-8 pt-6 border-t border-white/5">
                    <button className="p-2 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors">
                      <Github size={18} />
                    </button>
                    <button className="p-2 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}