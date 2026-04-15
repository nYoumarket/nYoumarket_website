import { useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";

const CATEGORIES = [
  {
    icon: "🔍",
    name: "SEO & Search",
    articles: 48,
    guides: 6,
    bg: "#e6ecff",
    desc: "Master search engine optimisation from technical foundations to AI-powered content strategies.",
  },
  {
    icon: "✍️",
    name: "Content Marketing",
    articles: 36,
    guides: 5,
    bg: "#e0f7f0",
    desc: "Build and scale a content operation that drives compounding organic growth.",
  },
  {
    icon: "📧",
    name: "Email Marketing",
    articles: 29,
    guides: 4,
    bg: "#fff0ed",
    desc: "High-converting email funnels, automations, and list-building strategies.",
  },
  {
    icon: "💰",
    name: "Paid Advertising",
    articles: 31,
    guides: 5,
    bg: "#fff4e5",
    desc: "Google Ads, Meta, LinkedIn — full-funnel paid strategies that convert.",
  },
  {
    icon: "📱",
    name: "Social Media",
    articles: 27,
    guides: 4,
    bg: "#f3e8ff",
    desc: "Organic growth tactics across every major platform.",
  },
  {
    icon: "📊",
    name: "Analytics & Data",
    articles: 22,
    guides: 3,
    bg: "#e3f5ee",
    desc: "GA4, attribution modelling, and data-driven decision making.",
  },
  {
    icon: "🤖",
    name: "AI for Marketers",
    articles: 18,
    guides: 2,
    bg: "#fdeaea",
    desc: "Practical AI frameworks for every marketing channel.",
  },
  {
    icon: "🚀",
    name: "CRO & Growth",
    articles: 24,
    guides: 3,
    bg: "#f0efe9",
    desc: "Conversion rate optimisation, A/B testing, and growth hacking.",
  },
];

export default function CategoryPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <Navbar />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-eyebrow">8 topics</div>
          <h1>Browse by Category</h1>
          <p>
            Every major marketing channel, covered in depth. Pick your focus and
            go deep.
          </p>
        </div>
      </div>

      <div
        style={{
          maxWidth: "var(--max-w)",
          margin: "0 auto",
          padding: "48px var(--space-6) 80px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
            gap: "20px",
          }}
        >
          {CATEGORIES.map((c, i) => (
            <Link
              key={c.name}
              to="/blog"
              className="card"
              style={{ padding: "28px", cursor: "pointer" }}
              data-reveal
              data-delay={i * 50}
            >
              <div
                className="cat-icon"
                style={{
                  background: c.bg,
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  marginBottom: "16px",
                }}
              >
                {c.icon}
              </div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "15px",
                  color: "var(--ink)",
                  marginBottom: "4px",
                }}
              >
                {c.name}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--ink-5)",
                  marginBottom: "12px",
                }}
              >
                {c.articles} articles · {c.guides} guides
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--ink-4)",
                  lineHeight: 1.6,
                }}
              >
                {c.desc}
              </div>
              <div
                style={{
                  marginTop: "16px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--primary)",
                }}
              >
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
