export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-400" />
          <div className="font-semibold">Multi-Cloud Cost Optimizer</div>
        </div>
        <nav className="flex items-center gap-2 text-sm">
          <a className="btn" href="/">Dashboard</a>
          <a className="btn" href="/explorer">Explorer</a>
          <a className="btn" href="/recommendations">Recommendations</a>
          <a className="btn" href="/tags">Tags</a>
          <a className="btn" href="/settings">Settings</a>
        </nav>
      </div>
    </header>
  );
}
