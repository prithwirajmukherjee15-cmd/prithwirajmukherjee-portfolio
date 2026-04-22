const companies = [
  "pullflow", "coperniq", "xord", "patchcrafts", "lucidbee",
  "eternaexchange", "ehsanoptics", "cashflowapp", "blockapex",
  "alchemy", "a51", "novon", "expedite", "metiscore",
];

const BASE = "https://www.rabiaahmed.me/images/companies-dark";

export function CompanyMarquee() {
  const logos = [...companies, ...companies];

  return (
    <section className="overflow-hidden mt-4 py-6">
      <div className="max-w-7xl mx-auto">
        <h4 className="text-sm font-medium sm:text-sm text-center mb-8 uppercase" style={{ color: "var(--text-muted)" }}>
          Relied upon by a fresh generation of companies
        </h4>
        <div className="h-10">
          <div
            className="w-full inline-flex flex-nowrap overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent 0, black 128px, black calc(100% - 128px), transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0, black 128px, black calc(100% - 128px), transparent 100%)",
            }}
          >
            <ul className="flex items-center h-full marquee-track">
              {logos.map((name, i) => (
                <li key={i} className="mx-2 sm:mx-4 flex items-center h-16 shrink-0">
                  <img
                    src={`${BASE}/${name}.svg`}
                    alt={name}
                    className="theme-logo h-full w-auto object-contain"
                    draggable={false}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
