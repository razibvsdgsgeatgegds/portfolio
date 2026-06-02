export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Nexus Analytics",
      description: "Real-time enterprise dashboard with predictive AI modeling.",
      category: "01 / DASHBOARD",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrUR1PrV6LnLY7WB1C1o1a_69R0hVPXu_WlDvZVH6qVvCs0jUKB3OJQ7UEy1_l26dbk1OqZ4NsLkqSbN3zl0fP2V9OA2gfz6xSitNoVHwfXYXPmsvA0jX446wxqULTtZocQlbce3eiL4JmnhURorW4umBjNSH0BtmS8fhrkltm1-YJy48kgJ7zgTnaj9pwnl9H3p4BwWbYvQ56hnKPHRit0e_d_RQaEMi6qh7J78pTM62oaJhgZZ6j0ljLpRLfy4s9cV_juMH_X2E",
      link: "#"
    },
    {
      id: 2,
      title: "Aether E-Com",
      description: "High-performance headless commerce engine for luxury brands.",
      category: "02 / PLATFORM",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaY_HcGIKor0NT0ZsuOKpnbPP8GA-1lVPSex-83V2-vUfyy-j9yxSmDsBAoDOy-Bp6MznlpfqghXUsI0O_C4R3oRKlRMBASxlSv_kwi5S6gXbzaSbHH_sk9G-dRx5GdNEOszY74lQNGJbKeFZv7o0IP9mxdy-TjyBlTR879b4hCAa7Gk0Z8bdF62CRILkSk_lN7xK4PChHtIY19SxxVVrQzjoWfqmB3W0Yt-UhP3Dbvtv09WElXU3QdpI6AODlWd5e394dDratLkQ",
      link: "#"
    },
    {
      id: 3,
      title: "Cloud Sentinel",
      description: "Automated security monitoring and compliance for AWS nodes.",
      category: "03 / DEVOPS",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6L6ih-1EQofpiXFd9SIDNftB-gQ8bNTzGOgHvaKHME9F6TmUuJ6jbQbfYiZbAY7kAno33AeIOxvMZ3wRY3ZoGlBLw4zCIXanho0JXHyuP7XhJXOrG6CkmuH1ygTs-fO2D6eE_X1aCY7T82H0Nea7XH_iEkGk3OJBRydEkcx3-pJNNo-2sX2M_Cg1Qgu4EeJ9H28rgPWd3iXMBR1i8anIi3wzEQw7Pl9p9JTuvxYFiLo844Y3NsE0y8n8mkJIOIWi0_BlOBnQidxc",
      link: "#"
    }
  ]

  return (
    <section className="py-40 bg-[#0e0e0f]" id="projects">
      <div className="container mx-auto max-w-[1280px] px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="font-[Sora] text-[32px] mb-4 text-[#e5e2e3]">Featured Projects</h2>
            <p className="text-[#cbc3d7] font-[Inter]">Selected works that showcase complex problem solving, high-end design, and technical depth.</p>
          </div>
          <a className="font-[JetBrains_Mono] text-[#d0bcff] flex items-center gap-2 group" href="#">
            VIEW ALL PROJECTS <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="glass-card rounded-xl overflow-hidden group">
              <div className="h-64 overflow-hidden relative">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={project.title} src={project.image} />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
              </div>
              <div className="p-8">
                <h3 className="font-[Sora] text-[18px] font-bold mb-2 text-[#e5e2e3]">{project.title}</h3>
                <p className="text-[#cbc3d7] font-[Inter] mb-6 text-[14px]">{project.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-[JetBrains_Mono] text-[12px] text-[#d0bcff]">{project.category}</span>
                  <span className="material-symbols-outlined text-[#cbc3d7] group-hover:text-[#d0bcff] transition-colors">open_in_new</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
