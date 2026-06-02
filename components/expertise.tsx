export default function Expertise() {
  return (
    <section className="py-40 container mx-auto max-w-[1280px] px-8" id="expertise">
      <div className="text-center mb-20">
        <h2 className="font-[Sora] text-[32px] mb-4 text-[#e5e2e3]">Core Expertise</h2>
        <div className="h-1 w-20 bg-[#d0bcff] mx-auto rounded-full"></div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {/* Frontend */}
        <div className="glass-card p-8 rounded-xl flex flex-col gap-6">
          <div className="p-4 bg-[rgba(160,120,255,0.1)] rounded-lg w-fit">
            <span className="material-symbols-outlined text-[#d0bcff] text-4xl">terminal</span>
          </div>
          <div>
            <h3 className="font-[Sora] text-[18px] font-bold mb-2 text-[#e5e2e3]">Frontend Engineering</h3>
            <p className="text-[#cbc3d7] font-[Inter] mb-6 text-[16px]">Building pixel-perfect, accessible, and performant user interfaces using React, Next.js, and Tailwind CSS.</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">React</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">TypeScript</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">Framer Motion</span>
          </div>
        </div>
        
        {/* Backend */}
        <div className="glass-card p-8 rounded-xl flex flex-col gap-6">
          <div className="p-4 bg-[rgba(160,120,255,0.1)] rounded-lg w-fit">
            <span className="material-symbols-outlined text-[#d0bcff] text-4xl">database</span>
          </div>
          <div>
            <h3 className="font-[Sora] text-[18px] font-bold mb-2 text-[#e5e2e3]">Backend &amp; APIs</h3>
            <p className="text-[#cbc3d7] font-[Inter] mb-6 text-[16px]">Designing robust microservices, GraphQL APIs, and high-concurrency server architectures with Node.js.</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">Node.js</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">PostgreSQL</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">Redis</span>
          </div>
        </div>
        
        {/* Cloud & DevOps */}
        <div className="glass-card p-8 rounded-xl flex flex-col gap-6">
          <div className="p-4 bg-[rgba(160,120,255,0.1)] rounded-lg w-fit">
            <span className="material-symbols-outlined text-[#d0bcff] text-4xl">cloud_done</span>
          </div>
          <div>
            <h3 className="font-[Sora] text-[18px] font-bold mb-2 text-[#e5e2e3]">Cloud &amp; DevOps</h3>
            <p className="text-[#cbc3d7] font-[Inter] mb-6 text-[16px]">Automating infrastructure and deployment pipelines using AWS, Docker, and CI/CD best practices.</p>
          </div>
          <div className="flex flex-wrap gap-2 mt-auto">
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">AWS</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">Kubernetes</span>
            <span className="px-3 py-1 border border-[rgba(255,255,255,0.1)] rounded-full font-[JetBrains_Mono] text-[10px] text-[#cbc3d7] uppercase">Terraform</span>
          </div>
        </div>
      </div>
    </section>
  )
}
