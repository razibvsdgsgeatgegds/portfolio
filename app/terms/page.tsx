import Link from "next/link"

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 font-semibold">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">Terms & Conditions</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Terms & Conditions</h2>
            <p className="text-slate-300">
              Please read these terms and conditions carefully before using my website. By accessing and using this
              website, you accept and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Use License</h3>
            <p className="text-slate-300">
              Permission is granted to temporarily download one copy of the materials (information or software) on my
              website for personal, non-commercial transitory viewing only. This is the grant of a license, not a
              transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-300 mt-3">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Disclaimer</h3>
            <p className="text-slate-300">
              The materials on my website are provided on an &apos;as is&apos; basis. I make no warranties, expressed or
              implied, and hereby disclaim and negate all other warranties including, without limitation, implied
              warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of
              intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Limitations</h3>
            <p className="text-slate-300">
              In no event shall my company or its suppliers be liable for any damages (including, without limitation,
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability
              to use the materials on my website.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Accuracy of Materials</h3>
            <p className="text-slate-300">
              The materials appearing on my website could include technical, typographical, or photographic errors. I
              do not warrant that any of the materials on my website are accurate, complete, or current.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Links</h3>
            <p className="text-slate-300">
              I have not reviewed all of the sites linked to my website and am not responsible for the contents of any
              such linked site. The inclusion of any link does not imply endorsement by me of the site. Use of any such
              linked website is at the user&apos;s own risk.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Modifications</h3>
            <p className="text-slate-300">
              I may revise these terms of service for my website at any time without notice. By using this website, you
              are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Governing Law</h3>
            <p className="text-slate-300">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction
              where I reside, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <p className="text-slate-400 text-sm">Last updated: {new Date().getFullYear()}</p>
          </section>
        </div>
      </main>
    </div>
  )
}
