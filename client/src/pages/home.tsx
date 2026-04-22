import { useState } from "react";
import { Link } from "wouter";
import { TerminalBio } from "@/components/TerminalBio";
import { Layout } from "@/components/layout/Layout";
import { CompanyMarquee } from "@/components/CompanyMarquee";
import { caseStudies } from "@/data/cases";
import { stackTools } from "@/data/stack";
import { testimonials } from "@/data/testimonials";
import { faqItems } from "@/data/faq";

const STACK_ICONS: Record<string, string> = {
  "Google Analytics 4": "ga", "Airtable": "airtable", "Apollo": "apollo",
  "Figma": "figma", "Google Marketplace": "google", "HubSpot": "hubspot",
  "Loom": "loom", "Marketo": "marketo", "Notion": "notion", "OpenAI": "openai",
  "PostHog": "posthog", "SEMrush": "SEM", "Zapier": "zapier",
  "Tag Manager": "tag-manager", "Lemlist": "lemlist", "SQL": "sql",
  "Screaming Frog": "screaming-frog", "Retool": "retool", "WordPress": "wordpress",
};

const valueProps = [
  { icon: "mail", text: "Need someone who thrives in chaos – I learn new stacks on day 1 and execute fast." },
  { icon: "chat", text: "Investors want proof, not promises – I craft metrics stories that close rounds." },
  { icon: "pulse", text: "Launches stall behind engineering backlog – I ship scrappy GTM plays that deliver value now." },
  { icon: "scale", text: "Users love the demo but leave by day 7 – I rebuild onboarding and add data-backed nudges." },
];

const categories = [
  { label: "User Adoption", desc: "Solutions for products struggling with early traction and user engagement" },
  { label: "Discoverability", desc: "Strategies for products lost in crowded markets needing visibility" },
  { label: "Developer Experience", desc: "Improvements for technical products with friction in the developer journey" },
  { label: "Conversion", desc: "Tactics for products with traffic but struggling to convert users" },
];

function CaseCard({ cs }: { cs: typeof caseStudies[0] }) {
  const [howOpen, setHowOpen] = useState(false);
  const logoBase = "https://www.rabiaahmed.me/images/companies-dark";

  return (
    <div className="group bg-white dark:bg-[#18181b] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      <div className="relative pt-6 pl-6 pr-6 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3 mb-4">
          <img
            src={`${logoBase}/${cs.slug}.svg`}
            alt={cs.company}
            className="h-[28px] w-auto theme-logo"
          />
          <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "var(--accent)" }}>
            {cs.category}
          </span>
        </div>
        <h3 className="font-serif text-xl md:text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>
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
      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {[
              { label: "Challenge", content: cs.challenge },
              { label: "Approach", content: cs.approach },
              { label: "Action", content: cs.action },
              { label: "Results", content: cs.results },
              { label: "Key Learning", content: cs.keyLearning },
            ].map(({ label, content }) => (
              <div key={label}>
                <h4 className="text-[11px] font-bold tracking-wider uppercase mb-1" style={{ color: "var(--text-muted)" }}>
                  {label}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {content}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl" style={{ backgroundColor: "var(--bg-accent)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold tracking-wider uppercase" style={{ color: "var(--text-muted)" }}>
                  Impact Metrics
                </span>
                <span className="text-[11px] font-medium" style={{ color: "var(--accent)" }}>Verified by company</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="text-xl font-bold" style={{ color: "var(--text)" }}>{m.value}</div>
                    <div className="text-[10px] mt-1" style={{ color: "var(--text-muted)" }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border-l-4" style={{ backgroundColor: "var(--bg-accent)", borderLeftColor: "var(--accent)" }}>
              <p className="text-sm italic leading-relaxed mb-2" style={{ color: "var(--text-muted)" }}>
                &ldquo;{cs.quote.text}&rdquo;
              </p>
              <p className="text-xs font-medium" style={{ color: "var(--text)" }}>
                {cs.quote.author}, <span style={{ color: "var(--text-muted)" }}>{cs.quote.role}</span>
              </p>
            </div>

            <details
              open={howOpen}
              onToggle={(e) => setHowOpen((e.target as HTMLDetailsElement).open)}
            >
              <summary className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>How I did it</span>
                <svg
                  className={`h-5 w-5 transition-transform ${howOpen ? "rotate-180" : ""}`}
                  style={{ color: "var(--text-muted)" }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="mt-3 pl-4 text-sm" style={{ color: "var(--text-muted)" }}>
                <ul className="list-disc space-y-2">
                  {cs.howIDidIt.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </details>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-[var(--border-color)]" style={{ backgroundColor: "color-mix(in srgb, var(--bg-accent) 30%, transparent)" }}>
        <Link href={`/cases/${cs.slug}`} className="flex items-center justify-between w-full text-sm font-medium">
          <span style={{ color: "var(--text)" }}>View full case study</span>
          <span
            className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
            style={{ backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)", color: "var(--accent)" }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  );
}

function CalEmbed() {
  return (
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
  );
}

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  return (
    <Layout>
      <section id="home" className="relative overflow-hidden scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
          <div className="relative pt-32 sm:pt-44 flex flex-col items-center text-center">
            <h1 className="leading-tight">
              <span className="inline-flex items-center pb-4 gap-2 text-4xl sm:text-5xl md:text-4xl lg:text-6xl" style={{ color: "var(--text)" }}>
                Hi, I'm&nbsp;Prithwiraj
                <span className="group inline-block">
                  <img
                    src="/manus-storage/Screenshot2026-04-22at16.44.55_50d32bbb.png"
                    loading="lazy"
                    width={70}
                    height={70}
                    alt="Prithwiraj portrait"
                    className="size-12 ml-2 rounded-xl md:size-16 hover:scale-150 duration-300 hover:rotate-6 rotate-2 ease-in-out"
                  />
                </span>
              </span>
              <br />
              <span className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-4xl" style={{ color: "var(--text-muted)" }}>
                Product marketer for AI and developer tools.
              </span>
            </h1>

            <p className="mt-8 max-w-xl mx-auto text-lg" style={{ color: "var(--text-muted)" }}>
              Helping B2B & B2C companies unlock meaningful insights, sharpen their positioning, and scale confidently, with practical marketing expertise.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-y-4 gap-x-6">
              <Link href="/contact" className="btn-primary">Schedule&nbsp;eCoffee ☕</Link>
              <Link href="/about" className="btn-neutral">View my playbook&nbsp;💪🏽</Link>
            </div>

            <div className="mt-12 w-full">
              <CompanyMarquee />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 xl:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-4" style={{ color: "var(--text)" }}>
                You need answers, not more dashboards, why founders reach out to me?
              </h2>
              <p className="mt-6" style={{ color: "var(--text-muted)" }}>
                I translate noise into "do this next" so the team moves in one direction.
              </p>
              <ul className="mt-8 divide-y space-y-0" style={{ borderColor: "var(--border-color)" }}>
                {valueProps.map((prop, i) => (
                  <li key={i} className="py-3 flex items-center gap-3 border-t first:border-t" style={{ borderColor: "var(--border-color)", color: "var(--text)" }}>
                    <svg className="size-5 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                    <span className="text-sm">{prop.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center lg:justify-end">
              <TerminalBio />
            </div>
          </div>
        </div>
      </section>

      <section id="cases" className="py-24">
        <div className="md:w-3/4 lg:w-2/3 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl text-center">
          <div className="inline-flex items-center justify-center p-2 rounded-full mb-4" style={{ backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)" }}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-6 h-6" style={{ color: "var(--accent)" }} viewBox="0 0 24 24">
              <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-xl font-bold md:text-4xl lg:text-4xl mb-4" style={{ color: "var(--text)" }}>
            Let's talk outcomes
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-muted)" }}>
            Solutions to common challenges in product adoption, visibility, and conversion
          </p>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(({ label, desc }) => (
              <div
                key={label}
                className="bg-white dark:bg-[#18181b] rounded-xl p-6 border text-center transition-all hover:shadow-md"
                style={{ borderColor: "color-mix(in srgb, var(--border-color) 30%, transparent)" }}
              >
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text)" }}>{label}</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudies.map((cs) => (
              <CaseCard key={cs.slug} cs={cs} />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/cases" className="btn-secondary inline-flex items-center gap-2">
            See more proof of work
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L21 10.5m0 0l-3.75 3.75M21 10.5H3" />
            </svg>
          </Link>
        </div>
      </section>

      <CompanyMarquee />

      <div className="py-12 text-center">
        <Link href="/contact" className="btn-secondary inline-flex items-center gap-2">
          Discuss your project
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
        </Link>
      </div>

      <section className="py-20 md:py-28 border-t" style={{ borderColor: "var(--border-color)" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold" style={{ color: "var(--text)" }}>
              What powers my <span style={{ color: "var(--text-muted)" }}>playbook</span>
            </h2>
            <p className="mt-6 text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>
              Every tool here earns its place. If it doesn't move metrics or speed up execution, it's not in the stack.
            </p>
          </div>

          <div className="mt-12 relative">
            <div className="space-y-3">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {stackTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 shadow-md transition duration-300 ease-in-out rounded-lg p-3 sm:p-4 border"
                    style={{ backgroundColor: "var(--bg)", borderColor: "var(--border-color)" }}
                  >
                    <img
                      src={`https://www.rabiaahmed.me/images/stack/${tool.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.svg`}
                      alt={tool.name}
                      className="w-6 h-6 sm:w-8 sm:h-8 object-cover"
                      loading="lazy"
                    />
                    <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible absolute z-10 w-48 text-xs sm:text-sm bg-gray-800 text-white rounded p-2 bottom-full mb-2 left-1/2 transform -translate-x-1/2 transition-opacity duration-300 pointer-events-none">
                      {tool.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" style={{ backgroundColor: "var(--bg-accent)" }}>
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-[28px] md:text-[36px] font-bold leading-tight mb-2" style={{ color: "var(--text)" }}>
            The answers to the most<br />
            <span className="line-through" style={{ color: "var(--text-muted)", textDecorationColor: "var(--accent)" }}>popular</span>{" "}
            frequent questions
          </h2>
          <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>
            Can't find your answer? Send an{" "}
            <a href="mailto:biaahmedy@gmail.com" className="underline" style={{ color: "var(--accent)" }}>email</a>{" "}
            and I will get back to you.
          </p>
          <div className="space-y-0 divide-y" style={{ borderColor: "var(--border-color)" }}>
            {faqItems.map((item, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left"
                >
                  <span className="text-[15px] font-medium pr-4" style={{ color: "var(--text)" }}>{item.question}</span>
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-lg transition-transform duration-200"
                    style={{ borderColor: "var(--border-color)", color: "var(--text-muted)", transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)" }}
                  >
                    +
                  </span>
                </button>
                {openFaq === i && (
                  <div className="pb-5 pr-12">
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-6 mb-10 overflow-x-auto pb-2">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIdx(i)}
                className={`flex-shrink-0 flex items-center gap-3 px-4 py-2 rounded-full transition-all border ${
                  testimonialIdx === i
                    ? "border-[var(--accent)]"
                    : "border-transparent hover:bg-[var(--bg-accent)]"
                }`}
                style={testimonialIdx === i ? { backgroundColor: "color-mix(in srgb, var(--accent) 10%, transparent)" } : {}}
              >
                <div
                  className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-[14px] font-bold"
                  style={{ backgroundColor: "color-mix(in srgb, var(--accent) 20%, transparent)", color: "var(--text)" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>{t.name}</p>
                  <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>{t.role.split("@")[0] || t.role.slice(0, 30)}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="max-w-[800px]">
            <div className="text-[32px] font-serif mb-2" style={{ color: "color-mix(in srgb, var(--accent) 30%, transparent)" }}>&ldquo;</div>
            <blockquote className="text-[17px] md:text-[19px] leading-relaxed mb-6 font-serif italic" style={{ color: "var(--text)" }}>
              {testimonials[testimonialIdx].text}
            </blockquote>
            <div>
              <p className="text-[14px] font-semibold" style={{ color: "var(--text)" }}>{testimonials[testimonialIdx].name}</p>
              <p className="text-[13px]" style={{ color: "var(--text-muted)" }}>{testimonials[testimonialIdx].role}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-4" style={{ color: "var(--text)" }}>
              Your product deserves traction. Let's make it happen.
            </h2>
            <p className="text-base" style={{ color: "var(--text-muted)" }}>
              Book a free intro call and let's explore how I can help.
            </p>
          </div>
          <CalEmbed />
        </div>
      </section>
    </Layout>
  );
}
