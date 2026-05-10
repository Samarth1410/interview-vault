import Link from "next/link";

const categories = [
  {
    name: "DSA",
    slug: "DSA",
    description: "Data Structures & Algorithms",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    name: "AI",
    slug: "AI",
    description: "Artificial Intelligence & ML",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.95-1.4 3.57-3.25 3.92L12 22" />
        <path d="M12 2a4 4 0 0 0-4 4c0 1.95 1.4 3.57 3.25 3.92" />
        <path d="M9 12h6" />
        <path d="M8 16h8" />
      </svg>
    ),
    gradient: "from-purple-500 to-pink-400",
  },
  {
    name: "Aptitude",
    slug: "Aptitude",
    description: "Logical & Quantitative Reasoning",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    gradient: "from-amber-500 to-orange-400",
  },
  {
    name: "Resume-Based",
    slug: "Resume-Based",
    description: "Project & Experience Questions",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    gradient: "from-emerald-500 to-teal-400",
  },
];

export default function HomePage() {
  return (
    <div className="page-enter">
      {/* Hero */}
      <div className="text-center mt-8 mb-12">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-vault-slate tracking-tight leading-tight">
          Your Interview
          <br />
          <span className="text-vault-blue">Question Vault</span>
        </h1>
        <p className="mt-4 text-vault-muted text-lg max-w-md mx-auto leading-relaxed">
          Store, organize, and review past interview questions for your next big opportunity.
        </p>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/category/${cat.slug}`}>
            <div className="card-lift bg-vault-white rounded-2xl border border-vault-border p-6 cursor-pointer group">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-white mb-4 shadow-sm`}>
                {cat.icon}
              </div>
              <h2 className="font-display font-bold text-xl text-vault-slate group-hover:text-vault-blue transition-colors">
                {cat.name}
              </h2>
              <p className="text-vault-muted text-sm mt-1.5 leading-relaxed">
                {cat.description}
              </p>
              <div className="mt-4 flex items-center text-vault-blue text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                View questions
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="ml-1">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats strip */}
      <div className="mt-14 text-center">
        <div className="inline-flex items-center gap-2 bg-vault-ice/60 rounded-full px-5 py-2.5 text-sm text-vault-muted">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          Lightweight · Serverless · Always Available
        </div>
      </div>
    </div>
  );
}
