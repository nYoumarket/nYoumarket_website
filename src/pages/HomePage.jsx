import { useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsletterSection from "../components/NewsletterSection";
import ArticleCard from "../components/ArticleCard";
import CategoryCard from "../components/CategoryCard";
import NewsletterForm from "../components/NewsletterForm";
import StatCounter from "../components/StatCounter";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useMetricBars } from "../hooks/useMetricBars";

const CATEGORIES = [
  {
    icon: "🔍",
    name: "SEO & Search",
    count: "48 articles · 6 guides",
    bg: "#e6ecff",
    delay: 0,
  },
  {
    icon: "✍️",
    name: "Content Marketing",
    count: "36 articles · 5 guides",
    bg: "#e0f7f0",
    delay: 60,
  },
  {
    icon: "📧",
    name: "Email Marketing",
    count: "29 articles · 4 guides",
    bg: "#fff0ed",
    delay: 120,
  },
  {
    icon: "💰",
    name: "Paid Advertising",
    count: "31 articles · 5 guides",
    bg: "#fff4e5",
    delay: 180,
  },
  {
    icon: "📱",
    name: "Social Media",
    count: "27 articles · 4 guides",
    bg: "#f3e8ff",
    delay: 0,
  },
  {
    icon: "📊",
    name: "Analytics & Data",
    count: "22 articles · 3 guides",
    bg: "#e3f5ee",
    delay: 60,
  },
  {
    icon: "🤖",
    name: "AI for Marketers",
    count: "18 articles · 2 guides",
    bg: "#fdeaea",
    delay: 120,
  },
  {
    icon: "🚀",
    name: "CRO & Growth",
    count: "24 articles · 3 guides",
    bg: "#f0efe9",
    delay: 180,
  },
];

const FEATURED_POSTS = [
  {
    id: "1",
    title: "The Complete Keyword Research Guide for 2025",
    category: "SEO",
    tagColor: "var(--primary)",
    emoji: "🔍",
    date: "Jan 2025",
    readTime: "8 min read",
    level: "Beginner",
  },
  {
    id: "2",
    title: "10 Best Email Marketing Tools Compared (2025)",
    category: "Email",
    tagColor: "var(--accent)",
    emoji: "📧",
    date: "Feb 2025",
    readTime: "12 min read",
    level: "Intermediate",
    thumbBg: "var(--paper-3)",
  },
  {
    id: "3",
    title: "ChatGPT for SEO: A Practical Guide with 20 Prompts",
    category: "AI Marketing",
    tagColor: "#7c3aed",
    emoji: "🤖",
    date: "Mar 2025",
    readTime: "10 min read",
    level: "Intermediate",
    thumbBg: "#f3e8ff",
  },
];

export default function HomePage() {
  const pageRef = useRef(null);
  const cardRef = useRef(null);
  useScrollReveal(pageRef);
  useMetricBars(cardRef);

  return (
    <div ref={pageRef}>
      <Navbar />

      {/* ══════ HERO ══════ */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              Trusted by 50,000+ marketers
            </div>
            <h1 className="hero-h1">
              Master <em>AI marketing</em> —<br />
              <span className="underline-accent">one system</span> at a time
            </h1>
            <p className="hero-sub">
              Actionable, research-backed strategies covering SEO, content,
              email, paid ads, and AI tools. Built for entrepreneurs, not
              theorists.
            </p>
            <div className="hero-form-wrap">
              <div className="hero-email-form nl-form-wrap">
                <NewsletterForm
                  inputClass="input"
                  wrapClass="hero-email-form nl-form-wrap"
                  buttonText="Get Free Access →"
                />
              </div>
              <p className="hero-trust-note">
                <strong>Free forever.</strong> Weekly deep-dives · No spam ·
                Unsubscribe anytime
              </p>
            </div>
          </div>

          {/* Stats card */}
          <div className="hero-visual" ref={cardRef}>
            <div className="hero-stats-card">
              <div className="hero-ai-badge">
                <span className="ai-dot" /> AI-Powered Insights
              </div>
              <div className="hero-card-label">Your growth at a glance</div>
              <div className="metric-row">
                <div className="metric-info">
                  <div className="metric-name">Organic Traffic</div>
                  <div className="metric-bar">
                    <div
                      className="metric-fill metric-fill-blue"
                      data-width="68%"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
                <div className="metric-val">+34.2%</div>
              </div>
              <div className="metric-row">
                <div className="metric-info">
                  <div className="metric-name">Email Open Rate</div>
                  <div className="metric-bar">
                    <div
                      className="metric-fill metric-fill-green"
                      data-width="85%"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
                <div className="metric-val">42.8%</div>
              </div>
              <div className="metric-row">
                <div className="metric-info">
                  <div className="metric-name">Conversion Rate</div>
                  <div className="metric-bar">
                    <div
                      className="metric-fill metric-fill-amber"
                      data-width="36%"
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
                <div className="metric-val neutral">3.6%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          <span className="trust-bar-label">Featured in</span>
          <div className="trust-logos">
            {[
              "SEARCHENGINEJOURNAL",
              "HUBSPOT",
              "MOZ",
              "SEMRUSH",
              "AHREFS",
              "BACKLINKO",
            ].map((l) => (
              <span key={l} className="trust-logo">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════ CATEGORIES ══════ */}
      <section className="section-categories">
        <div className="section-categories-inner">
          <div data-reveal>
            <div className="section-eyebrow">Browse by topic</div>
            <div className="section-header-row">
              <h2 className="section-title">
                Every channel,
                <br />
                <em>deeply covered</em>
              </h2>
              <Link to="/category" className="btn btn-outline">
                View all categories →
              </Link>
            </div>
            <p className="section-sub">
              From beginner foundations to advanced AI tactics — organised by
              channel so you can go deep on what matters most.
            </p>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c) => (
              <CategoryCard key={c.name} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════ FEATURED ARTICLES ══════ */}
      <section className="section-articles">
        <div className="section-articles-inner">
          <div className="section-header-row" data-reveal>
            <div>
              <div className="section-eyebrow">Latest from the blog</div>
              <h2 className="section-title">
                Read by <em>50,000+</em> marketers
              </h2>
            </div>
            <Link to="/blog" className="btn btn-outline">
              View all articles →
            </Link>
          </div>
          <div className="article-grid">
            {FEATURED_POSTS.map((p, i) => (
              <ArticleCard key={p.id} post={p} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════ STATS ══════ */}
      <section className="section-stats">
        <div className="section-stats-inner">
          <StatCounter
            value={50}
            suffix="K+"
            label="Newsletter subscribers"
            delay={0}
          />
          <StatCounter value={235} label="In-depth articles" delay={80} />
          <StatCounter
            value={10}
            suffix="+"
            label="Free marketing tools"
            delay={160}
          />
          <StatCounter value={4.8} label="Avg. article rating" delay={240} />
        </div>
      </section>

      {/* ══════ AI SECTION ══════ */}
      <section className="section-ai">
        <div className="section-ai-inner">
          <div className="ai-text" data-reveal>
            <div className="section-eyebrow">AI-native by design</div>
            <h2 className="section-title">
              Marketing intelligence
              <br />
              <em>for the AI era</em>
            </h2>
            <p className="section-sub">
              We don't retrofit old advice with AI. Every system, guide, and
              tool is built from the ground up for the way marketing works
              today.
            </p>
            <div className="ai-features">
              {[
                {
                  icon: "🧠",
                  title: "AI Leverage Frameworks",
                  desc: "Learn to use AI as a strategic multiplier — not a replacement for smart thinking.",
                },
                {
                  icon: "⚡",
                  title: "Practical Growth Systems",
                  desc: "No theory for its own sake. Every tactic can be actioned within a week.",
                },
                {
                  icon: "🔄",
                  title: "Continuously Updated",
                  desc: "Living systems that evolve alongside the tools and platforms you use.",
                },
              ].map((f) => (
                <div key={f.title} className="ai-feat">
                  <div className="ai-feat-icon">{f.icon}</div>
                  <div>
                    <div className="ai-feat-title">{f.title}</div>
                    <div className="ai-feat-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "28px" }}>
              <Link to="/blog" className="btn btn-ghost btn-lg">
                Explore AI guides →
              </Link>
            </div>
          </div>

          <div className="ai-visual-side" data-reveal data-delay="200">
            <div className="ai-code-card">
              <div className="ai-code-header">
                <div className="code-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="code-title">nyoumarket-ai-audit.js</span>
              </div>
              <div className="ai-code-body">
                <div className="code-line">
                  <span className="code-comment">// AI-powered site audit</span>
                </div>
                <div className="code-line">
                  <span className="code-key">const</span>{" "}
                  <span className="code-val">audit</span> ={" "}
                  <span className="code-key">await</span> nYou.
                  <span className="code-val">analyze</span>
                  {"({"}
                </div>
                <div className="code-line" style={{ paddingLeft: "16px" }}>
                  <span className="code-key">url</span>:{" "}
                  <span className="code-str">'yourdomain.com'</span>,
                </div>
                <div className="code-line" style={{ paddingLeft: "16px" }}>
                  <span className="code-key">depth</span>:{" "}
                  <span className="code-str">'comprehensive'</span>,
                </div>
                <div className="code-line" style={{ paddingLeft: "16px" }}>
                  <span className="code-key">aiModel</span>:{" "}
                  <span className="code-str">'gpt-4-turbo'</span>
                </div>
                <div className="code-line">{"}" + ")"}</div>
                <div className="code-result">
                  <div className="result-tag">✓ Analysis complete</div>
                  <div className="code-line" style={{ margin: 0 }}>
                    <span className="code-key">SEO Score:</span>{" "}
                    <span className="result-data">87/100 (+12)</span>
                  </div>
                  <div className="code-line" style={{ margin: 0 }}>
                    <span className="code-key">Issues Found:</span>{" "}
                    <span className="result-data">14 → 3</span>
                  </div>
                  <div className="code-line" style={{ margin: 0 }}>
                    <span className="code-key">Opportunities:</span>{" "}
                    <span className="result-data">23 quick wins</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
