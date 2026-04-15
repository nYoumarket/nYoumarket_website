import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsletterSection from "../components/NewsletterSection";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useBlog } from "../context/BlogContext";

const FILTERS = [
  "All",
  "SEO",
  "Content",
  "Email",
  "Paid Ads",
  "Social",
  "Analytics",
  "AI Tools",
  "CRO",
];

const POPULAR = [
  "The Complete SEO Checklist for 2025",
  "How to Write Headlines That Convert",
  "Building an Email List from Scratch",
  "Understanding GA4: A Visual Guide",
  "AI Tools Every Marketer Should Know",
];

export default function BlogPage() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  const { posts } = useBlog();

  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  // When search/filter is active, search all posts; otherwise show featured separately
  const isFiltered = search.trim() || activeFilter !== "All";

  const allFiltered = posts.filter((p) => {
    const matchFilter =
      activeFilter === "All" ||
      p.category?.toLowerCase().includes(activeFilter.toLowerCase());
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const featured = !isFiltered
    ? posts.find((p) => p.featured) || posts[0]
    : null;
  const filtered = isFiltered
    ? allFiltered
    : posts.filter((p) => p.id !== featured?.id);

  return (
    <div ref={pageRef}>
      <Navbar />

      {/* Page hero */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-eyebrow">200+ articles</div>
          <h1>The AI Marketing Blog</h1>
          <p>
            Practitioner-written guides, tool reviews, case studies, and
            deep-dives. Updated weekly. No fluff.
          </p>
          <div className="search-input-wrap">
            <span className="search-ico">🔍</span>
            <input
              className="input"
              placeholder="Search articles…"
              aria-label="Search articles"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Blog layout */}
      <div className="blog-layout">
        <main className="blog-main">
          {/* Filter tabs */}
          <div className="blog-filter-bar">
            <div className="filter-group">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter-btn${activeFilter === f ? " active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Featured post */}
          {featured && (
            <Link to={`/blog/${featured.id}`} className="featured-post">
              <div className="feat-thumb">
                <div className="feat-thumb-bg" />
                <span style={{ position: "relative", fontSize: "52px" }}>
                  {featured.emoji || "🤖"}
                </span>
              </div>
              <div className="feat-body">
                <div className="feat-eyebrow">
                  ⭐ Editor's Pick · {featured.category}
                </div>
                <div className="feat-title">{featured.title}</div>
                <div className="feat-excerpt">{featured.excerpt}</div>
                <div className="feat-meta">
                  <span>📅 {featured.date}</span>
                  <span>⏱ {featured.readTime}</span>
                  <span>👤 {featured.author}</span>
                </div>
                <div style={{ marginTop: "16px" }}>
                  <span className="btn btn-primary btn-sm">Read article →</span>
                </div>
              </div>
            </Link>
          )}

          {/* Article grid */}
          <div className="article-grid-2">
            {filtered.map((post, i) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="card article-card"
                data-reveal
                data-delay={i * 60}
              >
                <div
                  className="article-thumb"
                  style={post.thumbBg ? { background: post.thumbBg } : {}}
                >
                  <div className="article-thumb-overlay" />
                  {post.emoji || "📄"}
                </div>
                <div className="article-body">
                  <div className="article-tag">
                    <span
                      className="tag"
                      style={{
                        color: post.tagColor || "var(--primary)",
                        borderColor: post.tagColor || "var(--primary)",
                      }}
                    >
                      {post.category}
                    </span>
                  </div>
                  <div className="article-title">{post.title}</div>
                  <div className="article-meta">
                    <span>{post.readTime}</span>
                    <span className="meta-dot" />
                    <span>{post.level}</span>
                    <span className="meta-dot" />
                    <span>{post.date}</span>
                  </div>
                </div>
              </Link>
            ))}
            {filtered.length === 0 && (
              <p style={{ color: "var(--ink-5)", padding: "20px 0" }}>
                No articles found.
              </p>
            )}
          </div>
        </main>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          <div className="sidebar-widget">
            <div className="sw-title">Newsletter</div>
            <div className="sw-nl-box">
              <div className="sw-nl-title">Get weekly deep-dives</div>
              <div className="sw-nl-sub">
                AI marketing tactics delivered to your inbox every Tuesday.
              </div>
              <input
                className="sw-input"
                type="email"
                placeholder="your@email.com"
              />
              <button
                className="btn btn-primary btn-sm"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Subscribe free
              </button>
            </div>
          </div>

          <div className="sidebar-widget">
            <div className="sw-title">Popular Posts</div>
            {POPULAR.map((title, i) => (
              <div key={i} className="popular-post">
                <div className="pp-num">0{i + 1}</div>
                <div className="pp-title">{title}</div>
              </div>
            ))}
          </div>

          <div className="sidebar-widget">
            <div className="tool-promo-box">
              <div className="tpb-title">🔧 Free Marketing Tools</div>
              <div className="tpb-sub">
                ROI calculator, subject line tester, A/B test calculator &amp;
                more.
              </div>
              <Link
                to="/tools"
                className="btn btn-primary btn-sm"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Try for free →
              </Link>
            </div>
          </div>

          <div className="sidebar-widget">
            <div className="sw-title">Browse Categories</div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              {[
                { name: "SEO & Search", count: 48, badge: "badge-paper" },
                { name: "AI for Marketers", count: 18, badge: "badge-primary" },
                { name: "Email Marketing", count: 29, badge: "badge-paper" },
                { name: "Paid Advertising", count: 31, badge: "badge-paper" },
              ].map((c) => (
                <Link
                  key={c.name}
                  to="/category"
                  className="btn btn-outline btn-sm"
                  style={{ justifyContent: "space-between" }}
                >
                  {c.name}
                  <span className={`badge ${c.badge}`}>{c.count}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
