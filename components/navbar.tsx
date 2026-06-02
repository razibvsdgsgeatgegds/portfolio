export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-4 bg-[rgba(255,255,255,0.03)] backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded-full mt-4 mx-auto w-[95%] max-w-[1280px] shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all duration-200">
      <div className="font-[Sora] text-[32px] tracking-tighter text-[#e5e2e3] font-semibold">ARCHITECT.IO</div>
      <nav className="hidden md:flex items-center gap-8">
        <a className="font-[Inter] text-[14px] text-[#cbc3d7] hover:text-[#d0bcff] transition-all duration-200" href="#expertise">Expertise</a>
        <a className="font-[Inter] text-[14px] text-[#cbc3d7] hover:text-[#d0bcff] transition-all duration-200" href="#projects">Projects</a>
        <a className="font-[Inter] text-[14px] text-[#cbc3d7] hover:text-[#d0bcff] transition-all duration-200" href="#journey">Journey</a>
        <a className="font-[Inter] text-[14px] text-[#cbc3d7] hover:text-[#d0bcff] transition-all duration-200" href="#contact">Contact</a>
      </nav>
      <button className="bg-[#6d3bd7] text-[#e5e2e3] px-6 py-2 rounded-full font-[Inter] text-[14px] hover:scale-[1.05] transition-transform duration-200">Resume</button>
    </header>
  )
}
