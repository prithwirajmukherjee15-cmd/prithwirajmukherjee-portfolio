import { useState, useEffect } from "react";
import { useLocation } from "wouter";

const terminalLines = [
  { text: "> launching rabia.exe...", delay: 60 },
  { text: "> loading growth modules...", delay: 60 },
  { text: "> boot sequence complete.", delay: 60 },
  { text: "", delay: 0 },
  { text: "[ rabia ahmed ]", delay: 40 },
  { text: 'alias: "biaahmed"', delay: 40 },
  { text: "base: working globally", delay: 40 },
  { text: "mission: make products impossible to ignore", delay: 30 },
  { text: "experience: 7+ yrs   |   B2B SaaS & DevTools + Web3", delay: 30 },
  { text: "promoted: Content Marketer → Head of Marketing in 4 months", delay: 30 },
  { text: "projects:  Pullflow • Metis AI • Eterna • Alchemy • CashFlowApp", delay: 25 },
  { text: "skills_loaded: HubSpot GA4 Mixpanel Figma Retool SQL Storytelling", delay: 25 },
  { text: "next_objective: Find a founder or team chasing breakout traction", delay: 25 },
  { text: "", delay: 0 },
  { text: "", delay: 0 },
  { text: '> type "start" to chat over coffee ☕', delay: 40 },
];

export function TerminalBio() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [, setLocation] = useLocation();
  const [inputVal, setInputVal] = useState("");

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  useEffect(() => {
    if (currentLine >= terminalLines.length) return;

    const line = terminalLines[currentLine];

    if (line.text === "") {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => [...prev, ""]);
        setCurrentLine((prev) => prev + 1);
        setCurrentChar(0);
      }, 100);
      return () => clearTimeout(timeout);
    }

    if (currentChar < line.text.length) {
      const timeout = setTimeout(() => {
        setCurrentChar((prev) => prev + 1);
      }, line.delay);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setVisibleLines((prev) => [...prev, line.text]);
      setCurrentLine((prev) => prev + 1);
      setCurrentChar(0);
    }, 300);
    return () => clearTimeout(timeout);
  }, [currentLine, currentChar]);

  const currentText =
    currentLine < terminalLines.length
      ? terminalLines[currentLine].text.slice(0, currentChar)
      : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim().toLowerCase() === "start") {
      setLocation("/contact");
    } else {
      setInputVal("");
    }
  };

  return (
    <div className="relative w-full max-w-[520px] rounded-xl overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
      <div className="flex gap-2 py-6 px-4" style={{ backgroundColor: "var(--bg-accent)" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-[#f87171]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#a3e635]" />
      </div>
      <div className="p-5 font-mono text-[13px] leading-[1.7] min-h-[340px]" style={{ backgroundColor: "var(--bg-accent)" }}>
        <pre className="whitespace-pre-wrap">
          <code style={{ color: "var(--text)" }}>
            {visibleLines.map((line, i) => (
              <span key={i}>
                {line.startsWith(">") ? (
                  <span style={{ color: "var(--accent)" }}>{line}</span>
                ) : line.startsWith("[") ? (
                  <span className="font-bold" style={{ color: "var(--text)" }}>{line}</span>
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>{line}</span>
                )}
                {"\n"}
              </span>
            ))}
            {currentLine < terminalLines.length && (
              <>
                {currentText.startsWith(">") ? (
                  <span style={{ color: "var(--accent)" }}>{currentText}</span>
                ) : currentText.startsWith("[") ? (
                  <span className="font-bold" style={{ color: "var(--text)" }}>{currentText}</span>
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>{currentText}</span>
                )}
                <span
                  className="inline-block w-[8px] h-[16px] ml-[2px] align-middle"
                  style={{
                    backgroundColor: showCursor ? "var(--text)" : "transparent",
                  }}
                />
              </>
            )}
          </code>
        </pre>
        {currentLine >= terminalLines.length && (
          <form onSubmit={handleSubmit}>
            <div className="mx-0 mt-4">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="text-sm px-2 font-mono w-full rounded-xl p-2 border"
                style={{
                  backgroundColor: "var(--bg)",
                  borderColor: "var(--border-color)",
                  color: "var(--text)",
                }}
                placeholder="type 'start' to chat over coffee"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
