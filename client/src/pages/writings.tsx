import { Layout } from "@/components/layout/Layout";

export function WritingsPage() {
  return (
    <Layout>
      <section className="pt-32 sm:pt-44 pb-20 md:pb-28">
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text)" }}>
            Thoughts
          </h1>
          <p className="text-[15px] leading-relaxed mb-10" style={{ color: "var(--text-muted)" }}>
            Notes on product marketing, growth, and things I'm learning along the way.
          </p>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Coming soon — stay tuned.</p>
        </div>
      </section>
    </Layout>
  );
}
