export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <span className="font-bold text-xl">Flowtrack</span>
        <a href="#cta" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Sign Up
        </a>
      </nav>

      <header className="max-w-4xl mx-auto text-center px-6 py-24">
        <p className="uppercase tracking-wide text-indigo-600 font-semibold mb-4">Project Management</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">Ship projects without the chaos</h1>
        <p className="text-lg text-slate-600 mb-10">Plan sprints, assign tasks, and track progress in one clean workspace built for fast-moving teams.</p>
        <a href="#cta" className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition">
          Start Free Trial
        </a>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-8">
        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Sprint Planning</h3>
          <p className="text-slate-600">Organize work into sprints with drag-and-drop boards.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Team Visibility</h3>
          <p className="text-slate-600">See who is working on what, in real time.</p>
        </div>

        <div className="p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-lg mb-2">Automated Reports</h3>
          <p className="text-slate-600">Weekly progress reports sent straight to your inbox.</p>
        </div>
      </section>

      <section id="cta" className="bg-indigo-600 text-white text-center px-6 py-20">
        <h2 className="text-3xl font-bold mb-4">Bring your team into one workspace</h2>
        <p className="mb-8 text-indigo-100">No credit card required. Cancel anytime.</p>
        <a href="#" className="inline-block bg-white text-indigo-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-100 transition">
          Start Free Trial
        </a>
      </section>

      <footer className="text-center py-8 text-slate-400 text-sm">
        © 2026 Flowtrack. All rights reserved.
      </footer>
    </div>
  )
}
