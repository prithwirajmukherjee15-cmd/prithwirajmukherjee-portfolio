import { Layout } from "@/components/layout/Layout";

export function ContactPage() {
  return (
    <Layout>
      <section className="pt-32 sm:pt-44 pb-20 md:pb-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-[36px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-6" style={{ color: "var(--text)" }}>
            Let's chat over coffee ☕
          </h1>
          <p className="text-[15px] leading-relaxed mb-10 max-w-[600px]" style={{ color: "var(--text-muted)" }}>
            Whether you're building something new, scaling an existing product, or need a fresh perspective on your GTM strategy, I'm here to help. Book a time that works for you.
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="space-y-8">
              <div>
                <h3 className="text-[14px] font-bold tracking-wider uppercase mb-3" style={{ color: "var(--text)" }}>What we'll discuss</h3>
                <ul className="space-y-2 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: "var(--accent)" }} />
                    <span>Your product vision and current challenges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: "var(--accent)" }} />
                    <span>How to stand out from competitors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: "var(--accent)" }} />
                    <span>Strategies to boost user engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full mt-1.5" style={{ backgroundColor: "var(--accent)" }} />
                    <span>Potential next steps and collaboration options</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[14px] font-bold tracking-wider uppercase mb-3" style={{ color: "var(--text)" }}>Quick facts</h3>
                <ul className="space-y-2 text-[14px]" style={{ color: "var(--text-muted)" }}>
                  <li>
                    <strong style={{ color: "var(--text)" }}>Experience:</strong> 7+ years in B2B SaaS, DevTools, and Web3
                  </li>
                  <li>
                    <strong style={{ color: "var(--text)" }}>Timezone:</strong> PKT (UTC+5) — but I work with global teams
                  </li>
                  <li>
                    <strong style={{ color: "var(--text)" }}>Availability:</strong> Currently open to fractional/advisory roles
                  </li>
                  <li>
                    <strong style={{ color: "var(--text)" }}>Call duration:</strong> 30 or 45 minutes — you choose
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border" style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)" }}>
                <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>
                  <strong style={{ color: "var(--text)" }}>Not ready to talk yet?</strong> No problem. Drop me an{" "}
                  <a href="mailto:biaahmedy@gmail.com" className="underline" style={{ color: "var(--accent)" }}>
                    email
                  </a>{" "}
                  or connect on{" "}
                  <a href="https://linkedin.com/in/rabia-ahmed-khan" target="_blank" rel="noreferrer" className="underline" style={{ color: "var(--accent)" }}>
                    LinkedIn
                  </a>
                  . I'm always happy to chat about marketing, growth, or just life in tech.
                </p>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full rounded-xl overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
                <iframe
                  src="https://cal.com/rabia-ahmed/chat?embed=true&layout=month_view&hideBranding=true"
                  frameBorder="0"
                  allowFullScreen
                  className="w-full"
                  style={{ minHeight: 600, border: "none" }}
                  title="Schedule a call with Rabia Ahmed"
                />
              </div>
            </div>
          </div>

          <div className="border-t pt-12" style={{ borderColor: "var(--border-color)" }}>
            <h3 className="text-[18px] font-bold mb-6" style={{ color: "var(--text)" }}>Other ways to reach me</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="mailto:biaahmedy@gmail.com"
                className="p-6 rounded-xl border hover:shadow-md transition-all"
                style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)" }}
              >
                <h4 className="font-semibold mb-2" style={{ color: "var(--text)" }}>Email</h4>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>biaahmedy@gmail.com</p>
              </a>
              <a
                href="https://linkedin.com/in/rabia-ahmed-khan"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-xl border hover:shadow-md transition-all"
                style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)" }}
              >
                <h4 className="font-semibold mb-2" style={{ color: "var(--text)" }}>LinkedIn</h4>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>@rabia-ahmed-khan</p>
              </a>
              <a
                href="https://twitter.com/biaahmedly"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-xl border hover:shadow-md transition-all"
                style={{ backgroundColor: "var(--bg-accent)", borderColor: "var(--border-color)" }}
              >
                <h4 className="font-semibold mb-2" style={{ color: "var(--text)" }}>Twitter/X</h4>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>@biaahmedly</p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
