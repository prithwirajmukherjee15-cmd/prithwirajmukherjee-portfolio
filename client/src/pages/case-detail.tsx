import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { caseStudies } from "@/data/cases";

interface CaseDetailPageProps {
  slug: string;
}

export function CaseDetailPage({ slug }: CaseDetailPageProps) {
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);

  if (!caseStudy) {
    return (
      <Layout>
        <div className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
          <h1 className="font-serif text-[36px] font-bold mb-4" style={{ color: "var(--text)" }}>Case not found</h1>
          <Link href="/cases" className="btn-primary">Back to cases</Link>
        </div>
      </Layout>
    );
  }

  const currentIdx = caseStudies.findIndex((cs) => cs.slug === slug);
  const prevCase = currentIdx > 0 ? caseStudies[currentIdx - 1] : null;
  const nextCase = currentIdx < caseStudies.length - 1 ? caseStudies[currentIdx + 1] : null;

  return (
    <Layout>
      <article className="pt-32 sm:pt-44 pb-20 md:pb-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={`https://www.rabiaahmed.me/images/companies-dark/${caseStudy.slug}.svg`}
                alt={caseStudy.company}
                className="h-[32px] w-auto theme-logo"
              />
              <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
                {caseStudy.category}
              </span>
            </div>
            <h1 className="font-serif text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text)" }}>
              {caseStudy.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-6">
              {caseStudy.tags.map((tag) => (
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

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>Challenge</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{caseStudy.challenge}</p>
              </section>

              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>Approach</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{caseStudy.approach}</p>
              </section>

              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>Action</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{caseStudy.action}</p>
              </section>

              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>Results</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{caseStudy.results}</p>
              </section>

              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>Key Learning</h2>
                <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{caseStudy.keyLearning}</p>
              </section>

              <section>
                <h2 className="text-[18px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text)" }}>How I Did It</h2>
                <ul className="space-y-3">
                  {caseStudy.howIDidIt.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-2" style={{ backgroundColor: "var(--accent)" }} />
                      <span className="text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="md:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="p-4 rounded-xl border" style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)" }}>
                  <h3 className="text-[11px] font-bold tracking-wider uppercase mb-4" style={{ color: "var(--text-muted)" }}>Impact Metrics</h3>
                  <div className="space-y-4">
                    {caseStudy.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-2xl font-bold" style={{ color: "var(--text)" }}>{m.value}</div>
                        <div className="text-[12px] mt-1" style={{ color: "var(--text-muted)" }}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl border-l-4" style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)", borderLeftColor: "var(--accent)" }}>
                  <p className="text-[13px] italic leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
                    &ldquo;{caseStudy.quote.text}&rdquo;
                  </p>
                  <p className="text-[12px] font-medium" style={{ color: "var(--text)" }}>
                    {caseStudy.quote.author}
                  </p>
                  <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
                    {caseStudy.quote.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-b py-8" style={{ borderColor: "var(--border-color)" }}>
            <div className="flex items-center justify-between">
              {prevCase ? (
                <Link href={`/cases/${prevCase.slug}`} className="flex items-center gap-2 group">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform" style={{ color: "var(--accent)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                  <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Previous</span>
                </Link>
              ) : (
                <div />
              )}
              <Link href="/cases" className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                ← Back to cases
              </Link>
              {nextCase ? (
                <Link href={`/cases/${nextCase.slug}`} className="flex items-center gap-2 group">
                  <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Next</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 transition-transform" style={{ color: "var(--accent)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5L15.75 12l-7.5 7.5" />
                  </svg>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </div>
      </article>

      <section className="py-20 md:py-28 text-center">
        <div className="max-w-[600px] mx-auto px-6">
          <h2 className="font-serif text-[28px] md:text-[36px] font-bold mb-4" style={{ color: "var(--text)" }}>
            Ready to work together?
          </h2>
          <p className="text-[15px] mb-8" style={{ color: "var(--text-muted)" }}>
            Let's discuss how I can help your product reach its full potential.
          </p>
          <Link href="/contact" className="btn-primary">Schedule a call</Link>
        </div>
      </section>
    </Layout>
  );
}
