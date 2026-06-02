import Link from "next/link"

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 font-semibold">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mt-4">Privacy Policy</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Privacy Policy</h2>
            <p className="text-slate-300">
              Your privacy is important to me. This privacy policy explains how I collect, use, disclose, and safeguard
              your information when you visit my portfolio website.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Information I Collect</h3>
            <p className="text-slate-300">
              When you submit the contact form, I collect your name, email address, subject, and message. This
              information is used solely to respond to your inquiry.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">How I Use Your Information</h3>
            <ul className="list-disc list-inside space-y-2 text-slate-300">
              <li>To respond to your inquiries and provide customer support</li>
              <li>To improve and optimize my website</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Data Security</h3>
            <p className="text-slate-300">
              I implement appropriate technical and organizational measures to protect your personal data against
              unauthorized access, alteration, disclosure, or destruction.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-white mb-3">Contact Me</h3>
            <p className="text-slate-300">
              If you have any questions about this privacy policy, please contact me through the contact form on my
              website.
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
