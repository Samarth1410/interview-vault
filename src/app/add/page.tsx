"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const categories = ["DSA", "AI", "Aptitude", "Resume-Based"];

const languages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "C",
  "Go",
  "Rust",
  "SQL",
  "Other",
];

export default function AddQuestionPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "DSA",
    questionText: "",
    idealSolution: "",
    myAnswer: "",
    hasCode: false,
    language: "Python",
    code: "",
  });

  const update = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.questionText.trim() || !form.idealSolution.trim()) {
      setToast("Please fill all required fields");
      setTimeout(() => setToast(""), 3000);
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const q = await res.json();
        router.push(`/question/${q._id}`);
      } else {
        setToast("Failed to save. Please try again.");
        setTimeout(() => setToast(""), 3000);
      }
    } catch {
      setToast("Network error. Please try again.");
      setTimeout(() => setToast(""), 3000);
    }
    setSaving(false);
  };

  return (
    <div className="page-enter max-w-2xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-vault-muted hover:text-vault-blue text-sm font-medium transition-colors mb-5"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back home
      </Link>

      <h1 className="font-display font-bold text-3xl text-vault-slate mb-1">Add New Question</h1>
      <p className="text-vault-muted text-sm mb-8">Record an interview question for future review</p>

      <div className="space-y-5">
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-vault-slate mb-2">
            Category <span className="text-vault-danger">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => update("category", cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  form.category === cat
                    ? "bg-vault-blue text-white shadow-sm"
                    : "bg-vault-white border border-vault-border text-vault-muted hover:border-vault-blue/40 hover:text-vault-slate"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-vault-slate mb-2">
            Question Title <span className="text-vault-danger">*</span>
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g., Reverse a linked list"
            className="w-full px-4 py-3 rounded-xl border border-vault-border bg-vault-white text-sm placeholder:text-vault-muted/50"
          />
        </div>

        {/* Question Text */}
        <div>
          <label className="block text-sm font-medium text-vault-slate mb-2">
            Actual Question <span className="text-vault-danger">*</span>
          </label>
          <textarea
            value={form.questionText}
            onChange={(e) => update("questionText", e.target.value)}
            placeholder="Write the full interview question as asked..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-vault-border bg-vault-white text-sm placeholder:text-vault-muted/50 resize-y"
          />
        </div>

        {/* Ideal Solution */}
        <div>
          <label className="block text-sm font-medium text-vault-slate mb-2">
            Correct / Ideal Solution <span className="text-vault-danger">*</span>
          </label>
          <textarea
            value={form.idealSolution}
            onChange={(e) => update("idealSolution", e.target.value)}
            placeholder="Write the correct or ideal answer..."
            rows={5}
            className="w-full px-4 py-3 rounded-xl border border-vault-border bg-vault-white text-sm placeholder:text-vault-muted/50 resize-y"
          />
        </div>

        {/* My Answer */}
        <div>
          <label className="block text-sm font-medium text-vault-slate mb-2">
            What I Answered <span className="text-vault-muted text-xs font-normal">(optional)</span>
          </label>
          <textarea
            value={form.myAnswer}
            onChange={(e) => update("myAnswer", e.target.value)}
            placeholder="What did you actually answer in the interview?"
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-vault-border bg-vault-white text-sm placeholder:text-vault-muted/50 resize-y"
          />
        </div>

        {/* Code Toggle */}
        <div className="bg-vault-white rounded-2xl border border-vault-border p-5">
          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => update("hasCode", !form.hasCode)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                form.hasCode ? "bg-vault-blue" : "bg-vault-border"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  form.hasCode ? "translate-x-5" : ""
                }`}
              />
            </div>
            <span className="text-sm font-medium text-vault-slate">Add Code Snippet</span>
          </label>

          {form.hasCode && (
            <div className="mt-4 space-y-4 page-enter">
              <div>
                <label className="block text-sm font-medium text-vault-slate mb-2">Language</label>
                <select
                  value={form.language}
                  onChange={(e) => update("language", e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-vault-border bg-vault-white text-sm"
                >
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-vault-slate mb-2">Code</label>
                <textarea
                  value={form.code}
                  onChange={(e) => update("code", e.target.value)}
                  placeholder="Paste your code here..."
                  rows={10}
                  className="w-full px-4 py-3 rounded-xl border border-vault-border bg-[#1e293b] text-[#e2e8f0] text-sm font-mono placeholder:text-slate-500 resize-y"
                  spellCheck={false}
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="bg-vault-blue text-white px-8 py-3 rounded-xl font-display font-semibold text-sm hover:bg-vault-deep transition-colors shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Save Question
              </>
            )}
          </button>
          <Link
            href="/"
            className="text-vault-muted hover:text-vault-slate text-sm font-medium transition-colors"
          >
            Cancel
          </Link>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-vault-slate text-white px-5 py-3 rounded-xl shadow-lg text-sm toast-enter z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
