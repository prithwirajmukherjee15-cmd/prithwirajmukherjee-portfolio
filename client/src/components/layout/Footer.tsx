import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="overflow-hidden" style={{ backgroundColor: "var(--bg)" }}>
      <div className="px-8 md:px-12 py-12 max-w-2xl mx-auto">
        <div className="flex flex-col gap-8">
          <div className="pt-6 border-t" style={{ borderColor: "var(--border-color)" }}>
            <div className="space-y-6">
              <h3 className="text-base lg:text-xl font-semibold" style={{ color: "var(--text)" }}>Connect</h3>
              <ul className="flex flex-row gap-4 lg:gap-6">
                <li>
                  <a href="https://medium.com/@biaahmed" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity" style={{ color: "var(--text-muted)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75S24 8.83 24 12z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/biaahmedly/" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity" style={{ color: "var(--text-muted)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/rabia-ahmed-khan" target="_blank" rel="noreferrer" className="hover:opacity-80 transition-opacity" style={{ color: "var(--text-muted)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-base lg:text-xl font-semibold" style={{ color: "var(--text)" }}>Navigation</h3>
              <ul className="mt-4 text-xs uppercase flex flex-col gap-2 lg:flex-row" style={{ color: "var(--text-muted)" }}>
                <li><Link href="/cases" className="hover:opacity-80 transition-opacity">Work</Link></li>
                <li><Link href="/about" className="hover:opacity-80 transition-opacity">About</Link></li>
                <li><Link href="/contact" className="hover:opacity-80 transition-opacity">Contact</Link></li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="text-base lg:text-xl font-semibold" style={{ color: "var(--text)" }}>Resources</h3>
              <ul className="mt-4 text-xs uppercase flex flex-col gap-2 lg:flex-row" style={{ color: "var(--text-muted)" }}>
                <li><span>Notion Career Template (Coming soon)</span></li>
                <li><span>GTM motion templates (Coming soon)</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 md:px-12 py-12 max-w-2xl mx-auto space-y-6">
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Personality checksum: ENTP · fueled by smoothies, contrarian ideas, and an endless curiosity for how things grow.
          <br /><br />
          © Proudly designed, coded and written by{" "}
          <a href="https://www.linkedin.com/in/rabia-ahmed-khan/" target="_blank" rel="noreferrer" className="hover:opacity-80" style={{ color: "var(--text)" }}>
            Rabia Ahmed
          </a>.
          <br /><br />
          Built with{" "}
          <a href="https://astro.build/" target="_blank" rel="noreferrer" className="hover:opacity-80" style={{ color: "var(--text)" }}>
            Astro
          </a>{" "}☕ and 💛.
        </p>
      </div>

      <svg className="w-full lg:-mx-4 -mb-4 lg:-mb-6" viewBox="0 0 1585 372" xmlns="http://www.w3.org/2000/svg">
        <text
          x="50%"
          y="88%"
          textAnchor="middle"
          fontFamily="Crimson Text, serif"
          fontSize="260"
          className="fill-[#f0f0ed] dark:fill-[#2c2c2c]"
        >
          Rabia Ahmed
        </text>
      </svg>
    </footer>
  );
}
