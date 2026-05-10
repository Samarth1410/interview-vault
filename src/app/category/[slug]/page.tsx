"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Question {
  _id: string;
  title: string;
  category: string;
  questionText: string;
  createdAt: string;
  hasCode: boolean;
}

const categoryMeta: Record<string, { label: string; gradient: string }> = {
  DSA: { label: "Data Structures & Algorithms", gradient: "from-blue-500 to-cyan-400" },
  AI: { label: "Artificial Intelligence & ML", gradient: "from-purple-500 to-pink-400" },
  Aptitude: { label: "Logical & Quantitative Reasoning", gradient: "from-amber-500 to-orange-400" },
  "Resume-Based": { label: "Project & Experience Questions", gradient: "from-emerald-500 to-teal-400" },
};

export default function CategoryPage() {
  const params = useParams();
  const slug = decodeURIComponent(params.slug as string);
  const meta = categoryMeta[slug] || { label: slug, gradient: "from-gray-400 to-gray-500" };

  const [questions, setQuestions] = useState<Question[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams({ category: slug });
        if (search) queryParams.set("search", search);
        const res = await fetch(`/api/questions?${queryParams}`);
        const data = await res.json();
        setQuestions(Array.isArray(data) ? data : []);
      } catch {
        setQuestions([]);
      }
      setLoading(false);
    };

    const debounce = setTimeout(fetchQuestions, 300);
    return () => clearTimeout(debounce);
  }, [slug, search]);

  return (
    <div className="page-enter">
      {/* Header */}
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-vault-muted hover:text-vault-blue text-sm font-medium transition-colors mb-4">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to categories
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div className={`inline-block px-3 py-1 rounded-lg bg-gradient-to-r ${meta.gradient} text-white text-xs font-semibold mb-2`}>
              {slug}
            </div>
            <h1 className="font-display font-bold text-3xl text-vault-slate">{meta.label}</h1>
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-vault-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-72 pl-10 pr-4 py-2.5 rounded-xl border border-vault-border bg-vault-white text-sm placeholder:text-vault-muted/60"
            />
          </div>
        </div>
      </div>

      {/* Question List */}
      {loading ? (
        <div className="flex flex-col items-center py-20 text-vault-muted">
          <div className="w-8 h-8 border-2 border-vault-blue/30 border-t-vault-blue rounded-full animate-spin" />
          <p className="mt-3 text-sm">Loading questions...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-vault-ice flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A90E2" strokeWidth="1.8" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </div>
          <p className="text-vault-muted text-lg font-display font-medium">No questions yet</p>
          <p className="text-vault-muted/60 text-sm mt-1">Add your first {slug} question to get started</p>
          <Link
            href="/add"
            className="inline-flex items-center gap-2 mt-5 bg-vault-blue text-white px-5 py-2.5 rounded-xl font-display font-medium text-sm hover:bg-vault-deep transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add Question
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {questions.map((q, i) => (
            <Link key={q._id} href={`/question/${q._id}`}>
              <div
                className="bg-vault-white rounded-2xl border border-vault-border p-5 hover:border-vault-blue/30 hover:bg-vault-ice/30 transition-all cursor-pointer group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-vault-slate group-hover:text-vault-blue transition-colors truncate">
                      {q.title}
                    </h3>
                    <p className="text-vault-muted text-sm mt-1 line-clamp-2">{q.questionText}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-vault-muted/70">
                        {new Date(q.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      {q.hasCode && (
                        <span className="text-xs bg-vault-ice text-vault-blue px-2 py-0.5 rounded-md font-mono">
                          {"</>"}
                        </span>
                      )}
                    </div>
                  </div>
                  <svg className="text-vault-muted group-hover:text-vault-blue transition-colors mt-1 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
