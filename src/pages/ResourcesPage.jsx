import { useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";

const RESOURCES = [
  {
    category: "Frameworks",
    items: [
      {
        icon: "📋",
        title: "Content Calendar Template",
        desc: "Plan 12 months of content in 1 hour. Google Sheets format.",
        badge: "Free",
        badgeClass: "badge-green",
      },
      {
        icon: "📊",
        title: "SEO Audit Checklist",
        desc: "67-point technical and on-page SEO audit template.",
        badge: "Free",
        badgeClass: "badge-green",
      },
      {
        icon: "📧",
        title: "Email Swipe File",
        desc: "50 high-converting subject lines and email templates.",
        badge: "Free",
        badgeClass: "badge-green",
      },
    ],
  },
  {
    category: "Guides & Playbooks",
    items: [
      {
        icon: "🔍",
        title: "SEO Playbook 2025",
        desc: "Step-by-step system for ranking in the AI search era.",
        badge: "PDF",
        badgeClass: "badge-primary",
      },
      {
        icon: "🚀",
        title: "Growth Hacking Playbook",
        desc: "Proven growth loops from 50+ case studies.",
        badge: "PDF",
        badgeClass: "badge-primary",
      },
      {
        icon: "🤖",
        title: "AI Marketing Starter Kit",
        desc: "Tools, prompts, and workflows for AI-native marketing.",
        badge: "PDF",
        badgeClass: "badge-primary",
      },
    ],
  },
  {
    category: "Tools",
    items: [
      {
        icon: "📈",
        title: "ROI Calculator",
        desc: "Instantly calculate the return on your marketing spend.",
        badge: "Free Tool",
        badgeClass: "badge-amber",
      },
      {
        icon: "✉️",
        title: "Subject Line Tester",
        desc: "Score and improve your email subject lines.",
        badge: "Free Tool",
        badgeClass: "badge-amber",
      },
      {
        icon: "🧪",
        title: "A/B Test Calculator",
        desc: "Determine statistical significance of your experiments.",
        badge: "Free Tool",
        badgeClass: "badge-amber",
      },
    ],
  },
];

export default function ResourcesPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef}>
      <Navbar />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-eyebrow">Templates · Guides · Tools</div>
          <h1>Free Resources</h1>
          <p>
            Everything you need to implement what you learn — templates,
            checklists, calculators, and playbooks.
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
        {RESOURCES.map((section, si) => (
          <div key={section.category} style={{ marginBottom: "56px" }}>
            <div className="section-eyebrow" style={{ marginBottom: "24px" }}>
              {section.category}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
                gap: "16px",
              }}
            >
              {section.items.map((item, i) => (
                <div
                  key={item.title}
                  className="card"
                  style={{ padding: "24px", cursor: "pointer" }}
                  data-reveal
                  data-delay={i * 60}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "14px",
                    }}
                  >
                    <div style={{ fontSize: "28px" }}>{item.icon}</div>
                    <span className={`badge ${item.badgeClass}`}>
                      {item.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "var(--ink)",
                      marginBottom: "6px",
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      color: "var(--ink-4)",
                      lineHeight: 1.6,
                      marginBottom: "16px",
                    }}
                  >
                    {item.desc}
                  </div>
                  <button className="btn btn-outline btn-sm">
                    Download free →
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}
