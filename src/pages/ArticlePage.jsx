import { useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useBlog } from "../context/BlogContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const DEFAULT_BODY = `
<p class="article-intro">
  This guide walks you through a proven, step-by-step keyword research process used by top-ranking sites. 
  Updated for 2025 with AI-era search considerations.
</p>

<h2 class="article-h2" id="what-is">What is keyword research?</h2>
<p class="article-p">
  Keyword research is the process of finding words and phrases that your target audience types into search engines. 
  Understanding exactly how people search — and why — is the foundation of any successful SEO strategy.
</p>

<h2 class="article-h2" id="why-matters">Why it matters for SEO</h2>
<p class="article-p">
  Without keyword research, you're guessing what content to create. With it, every piece you publish is a deliberate 
  answer to a real question real people are asking. That's how you earn rankings that last.
</p>

<h2 class="article-h2" id="step-1">Step 1: Start with seed keywords</h2>
<p class="article-p">
  Seed keywords are broad terms that describe your niche. If you run an email marketing tool, seeds might include 
  "email marketing", "newsletter software", or "email automation".
</p>

<h2 class="article-h2" id="step-2">Step 2: Use keyword research tools</h2>
<p class="article-p">
  Tools like Ahrefs, SEMrush, and free options like Google Search Console can expand your seed list and show you 
  search volume, keyword difficulty, and traffic potential for each term.
</p>

<h2 class="article-h2" id="step-3">Step 3: Analyse search intent</h2>
<p class="article-p">
  Search intent is the "why" behind a query. Is the searcher looking to learn (informational), buy (transactional), 
  or find a specific site (navigational)? Your content must match intent to rank.
</p>

<h2 class="article-h2" id="step-4">Step 4: Map keywords to pages</h2>
<p class="article-p">
  Assign each target keyword to one page on your site. Avoid cannibalisation — two pages competing for the same 
  keyword will split authority and likely rank neither well.
</p>
`;

const TOC = [
  { id: "what-is", label: "What is keyword research?" },
  { id: "why-matters", label: "Why it matters for SEO" },
  { id: "step-1", label: "Step 1: Seed keywords", sub: true },
  { id: "step-2", label: "Step 2: Keyword tools" },
  { id: "step-3", label: "Step 3: Analyse intent" },
  { id: "step-4", label: "Step 4: Map to pages" },
];

export default function ArticlePage() {
  const { id } = useParams();
  const { getPost } = useBlog();
  const post = getPost(id);
  const pageRef = useRef(null);
  const [activeToc, setActiveToc] = useState("what-is");
  useScrollReveal(pageRef);

  if (!post) {
    return (
      <div ref={pageRef}>
        <Navbar />
        <div style={{ textAlign: "center", padding: "120px 20px" }}>
          <h2 className="section-title">Article not found</h2>
          <Link
            to="/blog"
            className="btn btn-primary"
            style={{ marginTop: "20px" }}
          >
            ← Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const scrollTo = (id) => {
    setActiveToc(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={pageRef}>
      {/* Reading progress bar */}
      <ReadingProgress />
      <Navbar />

      <div className="article-page-wrap">
        <div className="article-layout">
          {/* TOC */}
          <aside className="article-toc">
            <div className="toc-heading">On this page</div>
            {TOC.map((t) => (
              <a
                key={t.id}
                className={`toc-item${t.sub ? " sub" : ""}${activeToc === t.id ? " active" : ""}`}
                onClick={() => scrollTo(t.id)}
                style={{ cursor: "pointer" }}
              >
                {t.label}
              </a>
            ))}
            <div className="toc-share">
              <div className="toc-share-title">Share</div>
              <div className="share-btns">
                <button className="share-btn">𝕏</button>
                <button className="share-btn">in</button>
                <button
                  className="share-btn"
                  onClick={() =>
                    navigator.clipboard?.writeText(window.location.href)
                  }
                >
                  🔗
                </button>
              </div>
            </div>
          </aside>

          {/* Article body */}
          <article className="article-body">
            <div className="breadcrumb article-breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-sep">›</span>
              <Link to="/category">{post.category}</Link>
              <span className="breadcrumb-sep">›</span>
              <span>{post.title.slice(0, 40)}…</span>
            </div>

            <div className="article-tag-line">{post.category} · Guide</div>
            <h1 className="article-h1">{post.title}</h1>

            <div className="article-meta-bar">
              <div className="meta-author">
                <div className="avatar">
                  {(post.author || "AM").slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="meta-author-name">
                    {post.author || "Editorial Team"}
                  </div>
                  <div className="meta-author-role">nYouMarket Staff</div>
                </div>
              </div>
              <div className="meta-sep" />
              <div className="meta-item">📅 {post.date}</div>
              <div className="meta-sep" />
              <div className="meta-item">⏱ {post.readTime}</div>
              <div className="meta-sep" />
              <span
                className={`badge badge-${post.level === "Beginner" ? "green" : post.level === "Advanced" ? "red" : "amber"}`}
              >
                {post.level}
              </span>
            </div>

            {/* Article content — render stored body or default */}
            <div
              dangerouslySetInnerHTML={{ __html: post.body || DEFAULT_BODY }}
            />
          </article>

          {/* Right sidebar */}
          <aside className="article-sidebar">
            <div className="sidebar-widget" style={{ padding: "20px" }}>
              <div className="sw-title">Related</div>
              <Link
                to="/blog"
                className="popular-post"
                style={{
                  display: "flex",
                  gap: "10px",
                  padding: "10px 0",
                  borderBottom: "1px solid var(--paper-2)",
                }}
              >
                <div className="pp-num">01</div>
                <div className="pp-title">
                  10 Best Email Marketing Tools (2025)
                </div>
              </Link>
              <Link
                to="/blog"
                className="popular-post"
                style={{ display: "flex", gap: "10px", padding: "10px 0" }}
              >
                <div className="pp-num">02</div>
                <div className="pp-title">
                  ChatGPT for SEO: 20 Practical Prompts
                </div>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}

/* Tiny reading-progress bar that animates on scroll */
function ReadingProgress() {
  const [width, setWidth] = useState(0);
  if (typeof window !== "undefined") {
    window.onscroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      if (total > 0) setWidth((window.scrollY / total) * 100);
    };
  }
  return <div className="progress-bar" style={{ width: `${width}%` }} />;
}
