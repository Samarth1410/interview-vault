"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

interface Question {
  _id: string;
  title: string;
  category: string;
  questionText: string;
  idealSolution: string;
  myAnswer: string;
  hasCode: boolean;
  language: string;
  code: string;
  createdAt: string;
}

const gradients: Record<string, string> = {
  DSA: "from-blue-500 to-cyan-400",
  AI: "from-purple-500 to-pink-400",
  Aptitude: "from-amber-500 to-orange-400",
  "Resume-Based": "from-emerald-500 to-teal-400",
};

export default function QuestionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    fetch(`/api/questions/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setQuestion(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    await fetch(`/api/questions/${id}`, { method: "DELETE" });
    router.push(question ? `/category/${question.category}` : "/");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center py-32 text-vault-muted">
        <div className="w-8 h-8 border-2 border-vault-blue/30 border-t-vault-blue rounded-full animate-spin" />
        <p className="mt-3 text-sm">Loading question...</p>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="text-center py-32">
        <p className="text-vault-muted text-lg">Question not found</p>
        <Link href="/" className="text-vault-blue text-sm mt-2 inline-block hover:underline">
          Go home
        </Link>
      </div>
    );
  }

  const gradient = gradients[question.category] || "from-gray-400 to-gray-500";

  return (
    <div className="page-enter max-w-3xl mx-auto">
      {/* Back + Meta */}
      <Link
        href={`/category/${question.category}`}
        className="inline-flex items-center gap-1.5 text-vault-muted hover:text-vault-blue text-sm font-medium transition-colors mb-5"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to {question.category}
      </Link>

      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className={`inline-block px-3 py-1 rounded-lg bg-gradient-to-r ${gradient} text-white text-xs font-semibold mb-3`}>
            {question.category}
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-vault-slate leading-tight">
            {question.title}
          </h1>
          <p className="text-vault-muted text-sm mt-2">
            Added {new Date(question.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Question */}
      <Section
        title="Question"
        icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        }
        accentColor="border-l-vault-blue"
      >
        <p className="whitespace-pre-wrap leading-relaxed">{question.questionText}</p>
      </Section>

      {/* Ideal Solution */}
      <Section
        title="Ideal Solution"
        icon={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        }
        accentColor="border-l-vault-success"
      >
        <p className="whitespace-pre-wrap leading-relaxed">{question.idealSolution}</p>
      </Section>

      {/* My Answer */}
      {question.myAnswer && (
        <Section
          title="What I Answered"
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          }
          accentColor="border-l-amber-400"
        >
          <p className="whitespace-pre-wrap leading-relaxed">{question.myAnswer}</p>
        </Section>
      )}

      {/* Code */}
      {question.hasCode && question.code && (
        <Section
          title={`Code${question.language ? ` — ${question.language}` : ""}`}
          icon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          }
          accentColor="border-l-purple-400"
        >
          <div className="code-block">
            <pre className="overflow-x-auto"><code>{question.code}</code></pre>
          </div>
        </Section>
      )}

      {/* Delete */}
      <div className="mt-10 pt-6 border-t border-vault-border">
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="text-sm text-vault-muted hover:text-vault-danger transition-colors flex items-center gap-1.5"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Delete this question
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm text-vault-danger font-medium">Are you sure?</span>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-sm bg-vault-danger text-white px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {deleting ? "Deleting..." : "Yes, delete"}
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="text-sm text-vault-muted hover:text-vault-slate transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  accentColor,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  accentColor: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`bg-vault-white rounded-2xl border border-vault-border ${accentColor} border-l-4 p-5 sm:p-6 mb-4`}>
      <div className="flex items-center gap-2 mb-3 text-vault-muted">
        {icon}
        <h2 className="font-display font-semibold text-sm uppercase tracking-wider">{title}</h2>
      </div>
      <div className="text-vault-slate">{children}</div>
    </div>
  );
}
