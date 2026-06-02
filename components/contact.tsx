export default function Contact() {
  return (
    <section id="contact" className="py-40 container mx-auto max-w-[1280px] px-8">
      <div className="space-y-4 mb-12">
        <h2 className="font-[Sora] text-[32px] text-[#e5e2e3]">Get In Touch</h2>
        <p className="text-[#cbc3d7] font-[Inter]">Have a question or want to work together? Let&apos;s connect!</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#e5e2e3]">Name</label>
            <input type="text" placeholder="Your name" className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-[#e5e2e3] placeholder-[#958ea0] focus:outline-none focus:border-[#d0bcff] focus:ring-1 focus:ring-[#d0bcff]" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#e5e2e3]">Email</label>
            <input type="email" placeholder="your.email@example.com" className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-[#e5e2e3] placeholder-[#958ea0] focus:outline-none focus:border-[#d0bcff] focus:ring-1 focus:ring-[#d0bcff]" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#e5e2e3]">Subject</label>
            <input type="text" placeholder="What is this about?" className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-[#e5e2e3] placeholder-[#958ea0] focus:outline-none focus:border-[#d0bcff] focus:ring-1 focus:ring-[#d0bcff]" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-[#e5e2e3]">Message</label>
            <textarea placeholder="Tell me more..." rows={6} className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-[#e5e2e3] placeholder-[#958ea0] focus:outline-none focus:border-[#d0bcff] focus:ring-1 focus:ring-[#d0bcff] resize-none"></textarea>
          </div>
          <button className="w-full px-6 py-3 bg-[#d0bcff] hover:bg-[#a078ff] text-[#3c0091] font-semibold rounded-lg transition-colors">Send Message</button>
        </div>

        <div className="space-y-8">
          <div className="glass-card rounded-xl p-8">
            <h3 className="text-xl font-bold text-[#e5e2e3] mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-[rgba(208,188,255,0.1)] text-[#d0bcff] flex-shrink-0">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="text-sm text-[#cbc3d7]">Email</p>
                  <a href="mailto:razi@architect.io" className="text-[#e5e2e3] hover:text-[#d0bcff] font-semibold">razi@architect.io</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
