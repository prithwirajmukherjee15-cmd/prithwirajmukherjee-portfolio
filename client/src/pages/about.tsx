import { Layout } from "@/components/layout/Layout";

export function AboutPage() {
  return (
    <Layout>
      <section className="pt-32 sm:pt-44 pb-20 md:pb-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <p className="text-[12px] font-semibold tracking-[0.15em] uppercase mb-4" style={{ color: "var(--accent)" }}>About Rabia</p>
          <p className="text-[15px] mb-6" style={{ color: "var(--text-muted)" }}>Hi! I'm Rabia.</p>

          <h1 className="font-serif text-[36px] md:text-[48px] lg:text-[56px] font-bold leading-[1.1] tracking-tight max-w-[800px] mb-8" style={{ color: "var(--text)" }}>
            Product Marketer, Web Marketer, and Your Customer's Seat at the Table
          </h1>

          <div className="max-w-[640px] space-y-5 text-[15px] leading-relaxed mb-10" style={{ color: "var(--text-muted)" }}>
            <p>
              Thanks for stopping by. I'm on a mission to show the world that product marketers with non-traditional backgrounds make big impacts.
            </p>
            <p>
              Running a digital marketing agency along with my experience in SEO, CX, web and general marketing positions me to be an astute product marketer. My fresh MBA doesn't hurt either. Excited to share my ideas and insights with you!
            </p>
            <p className="text-[14px] italic">Also a product marketer or career pivoter?</p>
            <p className="text-[14px]">
              Join me on my journey via my weekly newsletter, Astray thoughts.👇
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mb-16">
            <a
              href="mailto:biaahmedy@gmail.com?subject=Astray%20Thoughts%20Newsletter&body=Hi%20Rabia%2C%20I%E2%80%99d%20love%20to%20join%20your%20newsletter!"
              className="btn-primary"
            >
              Get Astray Thoughts
            </a>
            <a
              href="https://linkedin.com/in/rabia-ahmed-khan"
              target="_blank"
              rel="noreferrer"
              className="btn-neutral"
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden max-w-[600px] mb-20">
            <img
              src="https://www.rabiaahmed.me/images/people/rabia-ahmed.jpg"
              alt="Rabia smiling and chatting at a conference"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28" style={{ backgroundColor: "var(--bg-accent)" }}>
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <p className="text-[16px] md:text-[18px] font-medium leading-relaxed mb-10" style={{ color: "var(--text)" }}>
            It's not enough to have a great product — someone has to translate its brilliance into something users can feel. That's where I come in.
          </p>

          <div className="space-y-5 text-[15px] leading-relaxed mb-16" style={{ color: "var(--text-muted)" }}>
            <p>
              I help early-stage teams bridge the gap between what they've built and the people who'll care about it. That often means jumping in before the strategy exists — mapping user flows, rewriting onboarding, shaping GTM and quietly fixing the friction no one's named yet.
            </p>
            <p>
              It's equal parts research, pattern recognition and storytelling — three things I've spent years practicing.
            </p>
          </div>

          <h2 className="font-serif text-[24px] md:text-[30px] font-bold mb-8" style={{ color: "var(--text)" }}>
            Here's what I rely on most:
          </h2>
          <div className="space-y-6 mb-16">
            {[
              { title: "Observe what's not working.", desc: "(Ask questions, read behavior, skip assumptions.)" },
              { title: "Name what makes it matter.", desc: "(Turn features into benefits and benefits into belief.)" },
              { title: "Make it move.", desc: "(Copy, comms, onboarding, whatever's blocking adoption.)" },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-2 h-2 rounded-full mt-2.5" style={{ backgroundColor: "var(--accent)" }} />
                <div>
                  <p className="text-[15px] font-semibold" style={{ color: "var(--text)" }}>{item.title}</p>
                  <p className="text-[14px]" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed mb-16" style={{ color: "var(--text-muted)" }}>
            <p>
              I've worked in chaotic startup environments, launched without designers and built GTM plans off Miro boards and DMs. I've led marketing from "we haven't launched yet" to "we need users who pay," and I've done it with one tab open to PostHog and another to Figma.
            </p>
            <p>
              But what drives me most isn't the stack — it's the spark that happens when something finally clicks. When a founder hears their story the right way. When a product stops needing to explain itself. When users start showing up without being asked.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <h2 className="font-serif text-[24px] md:text-[30px] font-bold mb-6" style={{ color: "var(--text)" }}>
            A little outside the browser:
          </h2>
          <div className="space-y-5 text-[15px] leading-relaxed mb-10" style={{ color: "var(--text-muted)" }}>
            <p>
              I live in Islamabad with a head full of tabs and a to-do list that always includes "go outside". I don't always manage it — but when I do, you'll find me walking tree-lined streets, writing through my phone notes or daydreaming about cities I haven't met yet.
            </p>
            <p>
              Also: I'm deeply curious, permanently caffeinated and endlessly rooting for underdog ideas.
            </p>
          </div>
          <p className="text-[15px] font-medium mb-8" style={{ color: "var(--text)" }}>
            Thanks for reading — now I'd love to learn about <em>you</em>.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:biaahmedy@gmail.com"
              className="btn-neutral"
            >
              biaahmedy@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/rabia-ahmed-khan"
              target="_blank"
              rel="noreferrer"
              className="btn-neutral"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
