import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CHAPTERS = [
  { num: 1, title: "What is SEO?",              sub: "Foundations & mindset",       time: "12 min", done: false },
  { num: 2, title: "Keyword Research",          sub: "Finding the right terms",     time: "18 min", done: true  },
  { num: 3, title: "On-Page SEO",               sub: "Optimise every page",         time: "20 min", done: false },
  { num: 4, title: "Technical SEO",             sub: "Site health & speed",         time: "25 min", done: false },
  { num: 5, title: "Link Building",             sub: "Earn authority & trust",      time: "22 min", done: false },
  { num: 6, title: "Content Strategy",          sub: "Create what ranks",           time: "16 min", done: false },
  { num: 7, title: "AI & the Future of SEO",   sub: "SGE, ChatGPT, Perplexity",    time: "14 min", done: false },
];

const CHAPTER_DATA = {
  1: {
    h2: "What is SEO — and why does it matter for your business?",
    intro: "SEO (Search Engine Optimisation) is the practice of improving your website so it appears higher in search results. When done well, it brings a consistent stream of targeted, free traffic — without paying for every click. For businesses with limited ad budgets, it's the highest-ROI long-term channel.",
    paras: [
      "Unlike paid ads that stop delivering the moment your budget runs out, SEO compounds over time. A well-optimised page can rank and generate traffic for years. For nYouMarket, SEO is the primary growth engine — it's how we reach 50,000+ marketers every month without a paid acquisition budget.",
      "In 2025, SEO has become more complex with AI-powered search features (Google SGE, Perplexity, ChatGPT search), but the fundamentals remain constant: create content that genuinely helps people, build a technically healthy website, and earn trust through quality links.",
    ],
    takeaways: [
      "SEO = free, compounding organic traffic from search engines",
      "The 3 pillars: technical health, relevant content, authoritative links",
      "Google's goal is to rank the most helpful, trustworthy content (E-E-A-T)",
      "Results typically begin showing at 3–6 months of consistent effort",
      "AI search is changing behaviour — but helpful content still wins",
    ],
    cards: [
      { num: "01", tag: "SEO · Foundations",     title: "What is SEO? A Plain-English Guide for Beginners",               desc: "Covers how search engines work, what ranking factors matter, and how to set realistic expectations for your SEO timeline.",               time: "8 min read",  level: "Beginner"     },
      { num: "02", tag: "SEO · Keyword Research", title: "How to Do Keyword Research: Step-by-Step Guide for 2025",        desc: "Find the exact keywords your audience searches for, assess difficulty and intent, and map them to your content plan.",                  time: "14 min read", level: "Beginner"     },
      { num: "03", tag: "SEO · Technical",        title: "Technical SEO Checklist: 47 Things to Fix on Your Site Today",  desc: "The complete technical audit checklist — covering crawlability, Core Web Vitals, schema, structured data, and mobile-first indexing.", time: "18 min read", level: "Advanced"     },
      { num: "04", tag: "SEO · AI",               title: "SEO in the Age of AI: How to Rank with Google SGE and Beyond",  desc: "How generative AI is changing search results, what it means for your traffic, and how to adapt your content strategy for 2025.",       time: "12 min read", level: "Intermediate" },
    ],
    prevLabel: "Guide overview",
    prevTitle: "All SEO Guides →",
    nextLabel: "Next chapter →",
    nextTitle: "Keyword Research",
  },
};

// Fallback data for chapters 2–7
const FALLBACK_CHAPTER = (c) => ({
  h2: c.title + " — Chapter overview",
  intro: "This chapter dives deep into " + c.title.toLowerCase() + ". Coming soon with full article content.",
  paras: ["Work through the chapter cards below to complete this section."],
  takeaways: ["Key takeaway 1 for " + c.title, "Key takeaway 2"],
  cards: [],
  prevLabel: "Previous chapter",
  prevTitle: CHAPTERS[c.num - 2]?.title || "← Back",
  nextLabel: "Next chapter →",
  nextTitle: CHAPTERS[c.num]?.title || "Done",
});

export default function GuidePage() {
  const [activeChapter, setActiveChapter] = useState(1);

  const chapter = CHAPTERS[activeChapter - 1];
  const data = CHAPTER_DATA[activeChapter] || FALLBACK_CHAPTER(chapter);
  const progressPct = Math.round((activeChapter / CHAPTERS.length) * 100);

  return (
    <div>
      <div className="progress-bar" style={{ width: progressPct + "%" }} />
      <Navbar />

      {/* ── Guide Hero ── */}
      <section className="guide-hero">
        <div className="guide-hero-inner">
          <div className="breadcrumb" style={{ marginBottom: "16px" }}>
            <Link to="/" style={{ color: "rgba(255,255,255,0.4)" }}>Home</Link>
            <span className="breadcrumb-sep" style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
            <span style={{ color: "rgba(255,255,255,0.4)" }}>Guides</span>
            <span className="breadcrumb-sep" style={{ color: "rgba(255,255,255,0.2)" }}>›</span>
            <span style={{ color: "rgba(255,255,255,0.55)" }}>SEO Guide</span>
          </div>
          <div className="guide-eyebrow">Ultimate Guide · 7 Chapters</div>
          <h1 className="guide-h1">The Complete SEO Guide for <em>2025</em></h1>
          <p className="guide-sub">
            Everything you need to grow organic traffic — from understanding how Google works to building a full AI-powered SEO system. Written for marketers, not developers.
          </p>
          <div className="guide-meta-row">
            <div className="guide-meta-item">📅 Updated <strong>March 2025</strong></div>
            <div className="guide-meta-item">⏱ <strong>90 min</strong> total reading time</div>
            <div className="guide-meta-item">✍️ By <strong>Arjun Mehta</strong></div>
            <div className="guide-meta-item">👁 <strong>42,100</strong> reads this month</div>
          </div>
          <div className="guide-progress-wrap">
            <div className="guide-progress-label">Your progress: Chapter {activeChapter} of {CHAPTERS.length}</div>
            <div className="guide-progress-bar">
              <div className="guide-progress-fill" style={{ width: progressPct + "%" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Guide Layout ── */}
      <div className="guide-layout">

        {/* Chapter nav sidebar */}
        <aside className="guide-nav-col">
          <div className="guide-nav-heading">Chapters</div>

          {CHAPTERS.map((c) => (
            <div
              key={c.num}
              className={"guide-nav-item" + (activeChapter === c.num ? " active" : "")}
              onClick={() => setActiveChapter(c.num)}
            >
              <div className="guide-nav-num">{c.num.toString().padStart(2, "0")}</div>
              <div>
                <div className="guide-nav-text">{c.title}</div>
                <div className="guide-nav-sub">{c.sub}</div>
              </div>
              {c.done && <div className="guide-nav-done">✓</div>}
            </div>
          ))}

          <div className="guide-nav-promo">
            <div className="guide-nav-promo-title">🔑 Free SEO Audit</div>
            <div className="guide-nav-promo-sub">Check your site's SEO health in 60 seconds. No login required.</div>
            <Link to="/tools" className="btn btn-sm" style={{ background: "#fff", color: "var(--ink)" }}>Run free audit →</Link>
          </div>
        </aside>

        {/* Chapter body */}
        <main className="guide-body-col">
          <div className="guide-chapter-tag">Chapter {activeChapter} of {CHAPTERS.length}</div>
          <h2 className="guide-chapter-h2">{data.h2}</h2>
          <div className="guide-chapter-intro">{data.intro}</div>
          {data.paras.map((p, i) => (
            <p key={i} className="guide-chapter-p">{p}</p>
          ))}

          {/* Takeaway box */}
          <div className="takeaway-box">
            <div className="takeaway-title">✦ Chapter {activeChapter} Takeaways</div>
            {data.takeaways.map((t, i) => (
              <div key={i} className="takeaway-item">{t}</div>
            ))}
          </div>

          {/* Chapter article cards */}
          {data.cards.length > 0 && (
            <>
              <div className="chapter-cards-title">Continue deeper — full chapter articles</div>
              {data.cards.map((card, i) => (
                <Link key={i} to="/blog/1" className="chapter-card">
                  <div className="chapter-card-num">{card.num}</div>
                  <div className="chapter-card-body">
                    <div className="chapter-card-tag">{card.tag}</div>
                    <div className="chapter-card-title">{card.title}</div>
                    <div className="chapter-card-desc">{card.desc}</div>
                    <div className="chapter-card-meta">
                      <span className="chapter-card-read">{card.time}</span>
                      <span className={"badge badge-" + (card.level === "Beginner" ? "green" : card.level === "Advanced" ? "red" : "amber")}>
                        {card.level}
                      </span>
                    </div>
                  </div>
                  <div className="chapter-card-arrow">Read →</div>
                </Link>
              ))}
            </>
          )}

          {/* Chapter nav bar */}
          <div className="chapter-nav-bar">
            <div>
              <div className="chapter-nav-label">← {data.prevLabel}</div>
              <div
                className="chapter-nav-title"
                onClick={() => activeChapter > 1 && setActiveChapter(a => a - 1)}
              >
                {data.prevTitle}
              </div>
            </div>
            {activeChapter < CHAPTERS.length && (
              <div style={{ textAlign: "right" }}>
                <div className="chapter-nav-label">{data.nextLabel}</div>
                <div className="chapter-nav-title" onClick={() => setActiveChapter(a => a + 1)}>
                  {data.nextTitle}
                </div>
              </div>
            )}
          </div>
        </main>

      </div>

      <Footer />
    </div>
  );
}
