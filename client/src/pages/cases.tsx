import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { caseStudies } from "@/data/cases";

export function CasesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(caseStudies.map((cs) => cs.category)));
  const filtered = selectedCategory
    ? caseStudies.filter((cs) => cs.category === selectedCategory)
    : caseStudies;

  return (
    <Layout>
      <section className="pt-32 sm:pt-44 pb-20 md:pb-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-4" style={{ color: "var(--text)" }}>
            Case Studies
          </h1>
          <p className="text-[15px] leading-relaxed mb-10 max-w-[600px]" style={{ color: "var(--text-muted)" }}>
            Real outcomes from real projects. Here's how I've helped companies move from scattered messaging to tight positioning and from passive users to active champions.
          </p>

          <div className="flex flex-wrap gap-2 mb-12">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                selectedCategory === null
                  ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]"
                  : "border-[var(--border-color)] hover:border-[var(--text-muted)]"
              }`}
              style={{
                color: selectedCategory === null ? "var(--accent)" : "var(--text-muted)",
              }}
            >
              All ({caseStudies.length})
            </button>
            {categories.map((cat) => {
              const count = caseStudies.filter((cs) => cs.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    selectedCategory === cat
                      ? "border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_10%,transparent)]"
                      : "border-[var(--border-color)] hover:border-[var(--text-muted)]"
                  }`}
                  style={{
                    color: selectedCategory === cat ? "var(--accent)" : "var(--text-muted)",
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((cs) => (
              <Link key={cs.slug} href={`/cases/${cs.slug}`}>
                <div className="group bg-white dark:bg-[#18181b] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                  <div className="p-6 border-b border-[var(--border-color)]">
                    <div className="flex items-center gap-3 mb-4">
                      <img
                        src={`https://www.rabiaahmed.me/images/companies-dark/${cs.slug}.svg`}
                        alt={cs.company}
                        className="h-[28px] w-auto theme-logo"
                      />
                      <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
                        {cs.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-bold mb-3 group-hover:opacity-80 transition-opacity" style={{ color: "var(--text)" }}>
                      {cs.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cs.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-3 py-1 rounded-full"
                          style={{ backgroundColor: "var(--bg-accent)", color: "var(--text-muted)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h4 className="text-[11px] font-bold tracking-wider uppercase mb-1" style={{ color: "var(--text-muted)" }}>
                        Challenge
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                        {cs.challenge}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold tracking-wider uppercase mb-1" style={{ color: "var(--text-muted)" }}>
                        Results
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                        {cs.results}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-color)]">
                      <div className="grid grid-cols-3 gap-3">
                        {cs.metrics.slice(0, 3).map((m) => (
                          <div key={m.label} className="text-center">
                            <div className="text-lg font-bold" style={{ color: "var(--text)" }}>{m.value}</div>
                            <div className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>{m.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-[var(--border-color)] flex items-center justify-between" style={{ backgroundColor: "color-mix(in srgb, var(--bg-accent) 30%, transparent)" }}>
                    <span className="text-sm font-medium" style={{ color: "var(--text)" }}>View full case study</span>
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-full transition-all group-hover:translate-x-1"
                      style={{ backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
