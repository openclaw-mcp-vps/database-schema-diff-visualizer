export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Database Tools
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Visualize Database Schema{" "}
          <span className="text-[#58a6ff]">Differences</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload SQL dumps or connection strings and instantly see every added, removed, and modified table, column, index, and constraint across your environments.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-lg transition-colors duration-200"
        >
          Get Access — $34/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>

        {/* Visual diff preview */}
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149]"></span>
            <span className="w-3 h-3 rounded-full bg-[#d29922]"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950]"></span>
            <span className="ml-2 text-[#8b949e] text-xs">schema_diff — production vs staging</span>
          </div>
          <div className="space-y-1">
            <p className="text-[#8b949e]">  TABLE users</p>
            <p className="text-[#3fb950]">+   column: last_login_at TIMESTAMP</p>
            <p className="text-[#3fb950]">+   index: idx_users_last_login</p>
            <p className="text-[#f85149]">-   column: legacy_token VARCHAR(255)</p>
            <p className="text-[#8b949e]">  TABLE orders</p>
            <p className="text-[#d29922]">~   column: status ENUM → VARCHAR(50)</p>
            <p className="text-[#3fb950]">+   TABLE audit_logs (new)</p>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-t border-[#21262d] bg-[#161b22]">
        <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "⚡", title: "Instant Comparison", desc: "Paste two SQL dumps and get a full diff in seconds" },
            { icon: "🔍", title: "Deep Analysis", desc: "Tables, columns, indexes, constraints, and foreign keys" },
            { icon: "📤", title: "Export Reports", desc: "Download diffs as HTML, JSON, or Markdown" }
          ].map((f) => (
            <div key={f.title}>
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$34<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to manage schema drift</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited schema comparisons",
              "Connect unlimited environments",
              "Tables, columns, indexes & constraints",
              "Export diffs as HTML / JSON / Markdown",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Start Now — $34/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "What databases are supported?",
              a: "PostgreSQL, MySQL, MariaDB, and SQLite. Simply paste a SQL dump or provide a connection string and the tool handles the rest."
            },
            {
              q: "Is my connection string stored?",
              a: "No. Connection strings and SQL dumps are processed in-memory and never persisted to disk or any database."
            },
            {
              q: "Can I compare more than two environments?",
              a: "Yes. You can load multiple schemas and compare any two at a time — perfect for dev, staging, and production workflows."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} DB Schema Diff Visualizer. All rights reserved.
      </footer>
    </main>
  )
}
