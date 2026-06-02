export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0 parallax-hero z-0" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBfaDGktV_6wlGwz041aiyt-idkGfoYF5ybjfhFRiv-SEUqv07McGbtHcex7NDD-sYGnzVNecEqW9QAi9kg_HvNnOFFM5v9Ai1aaujv58RhcVUbIUqsgz6kvEwGGTfsJHFWG3ykat8L_-ssFNFnuoPQxoPQ5QOYkTn_araiCP-WNizkTchdB5sIZiAt_RYwpwsrdKD8qdU4wnh6bkYWdkUwnMPD6yHNcLnTMHjpfdc7Nwuqic1z0fRp1jyNjdaEKnkmH7RgboPTzd8')", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15}}></div>
      <div className="container mx-auto max-w-[1280px] px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass-card rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#d0bcff] animate-pulse"></span>
            <span className="font-[JetBrains_Mono] text-[14px] text-[#d0bcff]">AVAILABLE FOR NEW PROJECTS</span>
          </div>
          <h1 className="font-[Sora] text-[40px] md:text-[72px] leading-tight">
            Hi, I&apos;m <span className="text-[#d0bcff] text-glow">Muhammad Razi</span>
          </h1>
          <p className="font-[Inter] text-[18px] text-[#cbc3d7] max-w-lg">
            Architecting Scalable Digital Ecosystems. Senior Full-Stack Developer specializing in high-performance cloud architectures and fluid user experiences.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a className="bg-[#d0bcff] text-[#3c0091] px-8 py-4 rounded-lg font-[Inter] text-[14px] hover:bg-[#a078ff] transition-colors duration-200" href="#projects">View Work</a>
            <a className="border border-[rgba(255,255,255,0.1)] px-8 py-4 rounded-lg font-[Inter] text-[14px] hover:border-[#d0bcff] transition-colors duration-200" href="#contact">Contact Me</a>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute inset-0 bg-[#d0bcff] opacity-20 blur-[100px] rounded-full group-hover:opacity-30 transition-opacity"></div>
          <img alt="Muhammad Razi" className="relative z-10 w-full max-w-md mx-auto rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 transform group-hover:scale-[1.02]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlEVnTmD80HSgACTwrsDan_UvJT2cL_PO75BgChm1iaMSME8wq-YBJ5AutALsUMkBOojHhsdkjCZ5SyBmJBHJADJEwnj_YeQZPvvsHlEoOaDjv52dbHCJ_6IvLY-LxPD26K8_Yg5y5QduJyhHvqoh2V-16HhpyBerqaIDj0ILIb2Bw9ghrsgDAh1DmeVh2FznmPwpB1zsYJJN3ktfCAeXOWPlNMjoLuM4ZbVLGWUrgq-PdeywtkT_Fid7QY-934nPa3djOKYtX8sI" />
        </div>
      </div>
    </section>
  )
}
