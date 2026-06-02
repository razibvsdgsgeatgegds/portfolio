export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black border-t border-[rgba(255,255,255,0.1)] py-12 mt-24">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-[#e5e2e3] mb-2">ARCHITECT.IO</h3>
            <p className="text-[#cbc3d7]">Architecting Scalable Digital Ecosystems</p>
          </div>
          <div>
            <h4 className="font-semibold text-[#e5e2e3] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#expertise" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Expertise</a></li>
              <li><a href="#projects" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Projects</a></li>
              <li><a href="#journey" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Journey</a></li>
              <li><a href="#contact" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-[#e5e2e3] mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-[#cbc3d7] hover:text-[#d0bcff] transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[rgba(255,255,255,0.1)] pt-8">
          <p className="text-center text-[#958ea0] text-sm">
            &copy; {currentYear} Muhammad Razi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
