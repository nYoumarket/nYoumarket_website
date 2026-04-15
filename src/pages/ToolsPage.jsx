import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";

/* ── ROI Calculator logic ── */
function useROI() {
  const [spend, setSpend] = useState("");
  const [revenue, setRevenue] = useState("");
  const [duration, setDuration] = useState("1 month");
  const [channel, setChannel] = useState("Google Ads");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const s = parseFloat(spend) || 0;
    const r = parseFloat(revenue) || 0;
    if (s <= 0) return;
    setResult({
      roi: (((r - s) / s) * 100).toFixed(1) + "%",
      net: "$" + (r - s).toLocaleString(),
      cpp: "$" + (s / r).toFixed(2),
    });
  };

  return {
    spend,
    setSpend,
    revenue,
    setRevenue,
    duration,
    setDuration,
    channel,
    setChannel,
    result,
    calculate,
  };
}

/* ── Subject line tester logic ── */
function useSLT() {
  const [subject, setSubject] = useState("");
  const [result, setResult] = useState(null);

  const analyse = () => {
    const s = subject.trim();
    if (!s) return;
    const len = s.length;
    const hasEmoji = /\p{Emoji}/u.test(s);
    const hasPowerWords = /free|you|now|new|secret|proven|results/i.test(s);
    const hasQuestion = s.includes("?");
    let score = 50;
    if (len >= 30 && len <= 50) score += 15;
    else if (len < 20 || len > 70) score -= 10;
    if (hasEmoji) score += 5;
    if (hasPowerWords) score += 15;
    if (hasQuestion) score += 10;
    score = Math.max(10, Math.min(100, score));
    setResult({
      score,
      grade:
        score >= 80
          ? "🟢 Excellent"
          : score >= 60
            ? "🟡 Good"
            : "🔴 Needs work",
      length: len + " chars",
      hasEmoji: hasEmoji ? "Yes ✓" : "No",
    });
  };

  return { subject, setSubject, result, analyse };
}

const TOOL_CARDS = [
  {
    href: "#roi-tool",
    icon: "🧮",
    iconBg: "#e6ecff",
    name: "Marketing ROI Calculator",
    type: "Calculator",
    desc: "Calculate your return on investment for any campaign in seconds. See ROI %, net profit, and cost-per-dollar-earned.",
    usage: "Used 14,200 times",
  },
  {
    href: "#slt-tool",
    icon: "📧",
    iconBg: "#fff0ed",
    name: "Email Subject Line Tester",
    type: "Email Tool",
    desc: "Score your email subject lines for open rate potential. Analyses length, sentiment, power words, and spam triggers.",
    usage: "Used 7,400 times",
  },
  {
    href: "#",
    icon: "🔑",
    iconBg: "#e3f5ee",
    name: "Keyword Difficulty Checker",
    type: "SEO Tool",
    desc: "Estimate keyword difficulty and search intent for any query. Get content recommendations based on SERP analysis.",
    usage: "Used 9,800 times",
  },
  {
    href: "#",
    icon: "🧪",
    iconBg: "#fff4e5",
    name: "A/B Test Calculator",
    type: "Statistics Tool",
    desc: "Determine statistical significance for your split tests. Know if your result is reliable before declaring a winner.",
    usage: "Used 5,200 times",
  },
  {
    href: "#",
    icon: "📱",
    iconBg: "#f3e8ff",
    name: "Social Posting Planner",
    type: "Planning Tool",
    desc: "Generate a weekly posting plan for any platform. Get an optimised schedule with content prompts for your audience timezone.",
    usage: "Used 4,100 times",
  },
  {
    href: "#",
    icon: "📊",
    iconBg: "#e0f7f0",
    name: "Ad Budget Planner",
    type: "Paid Ads Tool",
    desc: "Allocate your advertising budget across channels. Get a recommended channel mix with expected results per platform.",
    usage: "Used 3,600 times",
  },
];

export default function ToolsPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  const roi = useROI();
  const slt = useSLT();

  return (
    <div ref={pageRef}>
      <Navbar />

      {/* Page Hero */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-eyebrow">
            Zero friction · No login required
          </div>
          <h1>Free Marketing Tools</h1>
          <p>
            10+ free calculators, checkers, and generators to help you plan,
            measure, and optimise your AI marketing. No signup required.
          </p>
        </div>
      </div>

      {/* Tool directory cards */}
      <div className="tools-page-wrap">
        <div className="section-eyebrow" style={{ marginBottom: "8px" }}>
          All tools
        </div>
        <div className="tools-grid" data-reveal>
          {TOOL_CARDS.map((tool) => (
            <a key={tool.name} href={tool.href} className="card tool-card">
              <div className="tool-header">
                <div className="tool-icon" style={{ background: tool.iconBg }}>
                  {tool.icon}
                </div>
                <div>
                  <div className="tool-name">{tool.name}</div>
                  <div className="tool-type">{tool.type}</div>
                </div>
              </div>
              <div className="tool-desc">{tool.desc}</div>
              <div className="tool-footer">
                <div className="tool-usage">{tool.usage}</div>
                <div className="tool-cta">Try free →</div>
              </div>
            </a>
          ))}
        </div>

        <div className="divider" style={{ margin: "0 0 48px" }} />

        {/* ROI Calculator */}
        <div className="tool-wrap" id="roi-tool" data-reveal>
          <div className="tool-title-row">
            <div className="tool-title-icon" style={{ background: "#e6ecff" }}>
              🧮
            </div>
            <div>
              <div className="tool-title">Marketing ROI Calculator</div>
              <div className="tool-subtitle">
                Free · No login · Instant results
              </div>
            </div>
          </div>
          <div className="tool-form">
            <div className="tool-form-bar">
              <div className="tool-form-bar-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="tool-form-bar-url">
                nyoumarket.com/tools/roi-calculator
              </span>
            </div>
            <div className="tool-form-inner">
              <div className="field-grid">
                <div className="field">
                  <label>Total Campaign Spend ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 5,000"
                    min="0"
                    value={roi.spend}
                    onChange={(e) => roi.setSpend(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Revenue Generated ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 18,000"
                    min="0"
                    value={roi.revenue}
                    onChange={(e) => roi.setRevenue(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Campaign Duration</label>
                  <select
                    value={roi.duration}
                    onChange={(e) => roi.setDuration(e.target.value)}
                  >
                    <option>1 month</option>
                    <option>3 months</option>
                    <option>6 months</option>
                    <option>12 months</option>
                  </select>
                </div>
                <div className="field">
                  <label>Channel</label>
                  <select
                    value={roi.channel}
                    onChange={(e) => roi.setChannel(e.target.value)}
                  >
                    <option>Google Ads</option>
                    <option>Email Marketing</option>
                    <option>SEO / Organic</option>
                    <option>Social Media Ads</option>
                    <option>Content Marketing</option>
                  </select>
                </div>
              </div>
              <button
                className="btn btn-primary btn-lg"
                onClick={roi.calculate}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Calculate ROI →
              </button>

              {roi.result && (
                <div
                  className="result-panel"
                  style={{ display: "block", marginTop: "16px" }}
                >
                  <div className="result-grid">
                    <div className="result-item">
                      <div className="r-val">{roi.result.roi}</div>
                      <div className="r-label">Marketing ROI</div>
                    </div>
                    <div className="result-item">
                      <div className="r-val">{roi.result.net}</div>
                      <div className="r-label">Net Profit</div>
                    </div>
                    <div className="result-item">
                      <div className="r-val">{roi.result.cpp}</div>
                      <div className="r-label">Cost per $1 Revenue</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Email Subject Line Tester */}
        <div className="tool-wrap" id="slt-tool" data-reveal>
          <div className="tool-title-row">
            <div className="tool-title-icon" style={{ background: "#fff0ed" }}>
              📧
            </div>
            <div>
              <div className="tool-title">Email Subject Line Tester</div>
              <div className="tool-subtitle">
                Free · No login · Instant analysis
              </div>
            </div>
          </div>
          <div className="tool-form">
            <div className="tool-form-bar">
              <div className="tool-form-bar-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="tool-form-bar-url">
                nyoumarket.com/tools/subject-line-tester
              </span>
            </div>
            <div className="tool-form-inner">
              <div className="field" style={{ marginBottom: "16px" }}>
                <label>Your email subject line</label>
                <input
                  type="text"
                  placeholder="e.g. You're leaving money on the table (here's how to fix it)"
                  value={slt.subject}
                  onChange={(e) => slt.setSubject(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && slt.analyse()}
                />
              </div>
              <button
                className="btn btn-primary btn-lg"
                onClick={slt.analyse}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Analyse Subject Line →
              </button>

              {slt.result && (
                <div
                  className="slt-panel"
                  style={{ display: "block", marginTop: "16px" }}
                >
                  <div className="slt-score-row">
                    <div className="slt-score-num">{slt.result.score}</div>
                    <div>
                      <div className="slt-score-label">{slt.result.grade}</div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "var(--ink-5)",
                          marginTop: "3px",
                        }}
                      >
                        Score out of 100
                      </div>
                    </div>
                  </div>
                  <div className="slt-details">
                    <div className="slt-detail">
                      <strong>Length</strong>
                      <span>{slt.result.length}</span>
                    </div>
                    <div className="slt-detail">
                      <strong>Tip</strong>
                      <span>Keep 30–50 chars for best open rates</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
