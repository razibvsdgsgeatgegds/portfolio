export default function Marquee() {
  return (
    <section className="py-24 border-y border-[rgba(255,255,255,0.1)] overflow-hidden bg-[#0e0e0f]">
      <div className="flex whitespace-nowrap gap-12 animate-marquee">
        <span className="font-[Sora] text-[32px] opacity-20 tracking-widest">DREAM / BUILD / BREAK</span>
        <span className="font-[Sora] text-[32px] opacity-20 tracking-widest">DREAM / BUILD / BREAK</span>
        <span className="font-[Sora] text-[32px] opacity-20 tracking-widest">DREAM / BUILD / BREAK</span>
        <span className="font-[Sora] text-[32px] opacity-20 tracking-widest">DREAM / BUILD / BREAK</span>
      </div>
    </section>
  )
}
