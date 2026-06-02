export default function Journey() {
  const experiences = [
    {
      year: "2022 - PRESENT",
      title: "Senior Full-Stack Developer",
      company: "InnovateX Corp",
      description: "Leading the migration to microservices architecture, improving system uptime by 35% and mentoring junior engineers.",
      side: "left"
    },
    {
      year: "2020 - 2022",
      title: "Full-Stack Developer",
      company: "TechFlow Solutions",
      description: "Developed and maintained high-traffic e-commerce platform handling 1M+ daily users, optimized database queries by 45%.",
      side: "right"
    },
    {
      year: "2019 - 2020",
      title: "Junior Developer",
      company: "StartupHub",
      description: "Built responsive web applications using React and Node.js, collaborated with product and design teams.",
      side: "left"
    }
  ]

  return (
    <section className="py-40 container mx-auto max-w-[1280px] px-8" id="journey">
      <div className="text-center mb-20">
        <h2 className="font-[Sora] text-[32px] mb-4 text-[#e5e2e3]">Career Journey</h2>
        <div className="h-1 w-20 bg-[#d0bcff] mx-auto rounded-full"></div>
      </div>
      <div className="max-w-3xl mx-auto space-y-0 relative">
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-[rgba(255,255,255,0.1)]"></div>
        
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 gap-16 mb-16">
            <div className="md:text-right md:pr-8">
              <span className="font-[JetBrains_Mono] text-[#d0bcff]">{exp.year}</span>
            </div>
            <div className="relative glass-card p-6 rounded-lg md:ml-8">
              <div className="absolute -left-3 md:-left-11 top-6 w-6 h-6 rounded-full bg-black border-4 border-[#d0bcff] shadow-[0_0_10px_rgba(208,188,255,0.5)]"></div>
              <h4 className="font-bold text-lg mb-1 text-[#e5e2e3]">{exp.title}</h4>
              <p className="text-[#d0bcff] font-[Inter] text-sm mb-4">{exp.company}</p>
              <p className="text-[#cbc3d7] text-sm">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
