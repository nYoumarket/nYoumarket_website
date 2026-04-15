import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAuth } from "../../context/AuthContext";
import { useBlog } from "../../context/BlogContext";

const SAMPLE_MD = `# Getting Started with AI Marketing

Welcome to **nYouMarket**. This is a sample markdown document demonstrating the renderer.

## What You'll Learn

- How to integrate AI into your marketing stack
- Practical prompts for every channel
- Frameworks that scale with your team

## Setting Up Your First AI Workflow

Here's a simple starting prompt you can use today:

\`\`\`
You are an expert marketing strategist.
Analyse the following URL: [your-url]
Provide:
1. Top 3 content gaps
2. Quick-win keyword opportunities
3. Recommended content types
\`\`\`

## Key Metrics to Track

| Metric           | Target   | Tool     |
|------------------|----------|----------|
| Organic Traffic  | +20% MoM | GA4      |
| Email Open Rate  | >40%     | Klaviyo  |
| Conversion Rate  | >3%      | Hotjar   |

## Next Steps

1. Complete the **SEO Guide** (7 chapters)
2. Run the **ROI Calculator** for your current spend
3. Subscribe to the **weekly newsletter**

> "The new market starts with you." — nYouMarket
`;

const MD_COMPONENTS = {
  h1: ({ children }) => <h1 className="md-h1">{children}</h1>,
  h2: ({ children }) => <h2 className="md-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="md-h3">{children}</h3>,
  p: ({ children }) => <p className="md-p">{children}</p>,
  ul: ({ children }) => <ul className="md-ul">{children}</ul>,
  ol: ({ children }) => <ol className="md-ol">{children}</ol>,
  li: ({ children }) => <li className="md-li">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="md-blockquote">{children}</blockquote>
  ),
  code: ({ inline, children }) =>
    inline ? (
      <code className="md-code-inline">{children}</code>
    ) : (
      <pre className="md-pre">
        <code className="md-code-block">{children}</code>
      </pre>
    ),
  table: ({ children }) => (
    <div className="md-table-wrap">
      <table className="md-table">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="md-th">{children}</th>,
  td: ({ children }) => <td className="md-td">{children}</td>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="md-link"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
};

const CATEGORIES = [
  "SEO",
  "Content",
  "Email",
  "Paid Ads",
  "Social",
  "Analytics",
  "AI Tools",
  "CRO",
];

export default function AdminMarkdownPage() {
  const { user, logout } = useAuth();
  const { addPost } = useBlog();

  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  const [fileName, setFileName] = useState("sample.md");
  const [tab, setTab] = useState("preview");

  // Publish-to-blog form state
  const [postTitle, setPostTitle] = useState("");
  const [postCategory, setPostCategory] = useState("SEO");
  const [postExcerpt, setPostExcerpt] = useState("");
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith(".md") && !file.name.endsWith(".markdown")) {
      alert("Please upload a .md or .markdown file.");
      return;
    }
    setFileName(file.name);
    // Auto-fill title from filename
    const nameWithoutExt = file.name
      .replace(/\.(md|markdown)$/, "")
      .replace(/[-_]/g, " ");
    setPostTitle(nameWithoutExt);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setMarkdown(ev.target.result);
      // Auto-extract first heading as title if title is empty
      const firstH1 = ev.target.result.match(/^#\s+(.+)/m);
      if (firstH1) setPostTitle(firstH1[1]);
    };
    reader.readAsText(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setMarkdown(ev.target.result);
      const firstH1 = ev.target.result.match(/^#\s+(.+)/m);
      if (firstH1) setPostTitle(firstH1[1]);
    };
    reader.readAsText(file);
  }, []);

  const handleSaveAndPublish = () => {
    if (!postTitle.trim()) {
      alert("Please enter a post title before publishing.");
      return;
    }
    setSaveStatus("saving");

    // Build a simple HTML body from the markdown source placeholder
    const newPost = {
      title: postTitle.trim(),
      excerpt:
        postExcerpt.trim() ||
        markdown
          .split("\n")
          .find((l) => l && !l.startsWith("#"))
          ?.trim() ||
        "",
      category: postCategory,
      tagColor: "var(--primary)",
      emoji: "📄",
      author: user?.username || "Admin",
      date: new Date().toLocaleDateString("en-GB", {
        month: "short",
        year: "numeric",
      }),
      readTime:
        Math.max(1, Math.ceil(markdown.split(" ").length / 200)) + " min read",
      level: "Intermediate",
      featured: false,
      // Store raw markdown as body — ArticlePage can render it
      body: `<div class="md-body-from-markdown">${markdownToSimpleHtml(markdown)}</div>`,
      markdownSource: markdown,
    };

    setTimeout(() => {
      addPost(newPost);
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus("idle"), 3000);
    }, 500);
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          n<span>You</span>Market
          <span className="logo-sub">Admin Panel</span>
        </div>
        <nav className="admin-nav">
          <Link to="/admin" className="admin-nav-link">
            📊 Dashboard
          </Link>
          <Link to="/admin/blog" className="admin-nav-link">
            📝 Blog CMS
          </Link>
          <Link to="/admin/markdown" className="admin-nav-link active">
            📄 MD Viewer
          </Link>
          <div
            className="admin-nav-link"
            style={{ cursor: "pointer" }}
            onClick={() => {
              logout();
              window.location.href = "/";
            }}
          >
            🌐 View Site
          </div>
        </nav>
        <div className="admin-sidebar-footer">
          <div className="admin-user">
            <div className="avatar">
              {user?.username?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  color: "var(--ink)",
                }}
              >
                {user?.username}
              </div>
              <div style={{ fontSize: "11px", color: "var(--ink-5)" }}>
                Administrator
              </div>
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main" style={{ overflowY: "auto" }}>
        <div className="admin-page-header">
          <div>
            <h1 className="admin-page-title">
              Markdown Viewer &amp; Publisher
            </h1>
            <p className="admin-page-sub">
              Upload a .md file, preview it, then save it as a blog post.
            </p>
          </div>
        </div>

        <div className="md-admin-layout">
          {/* Left: Upload + Editor */}
          <div className="md-admin-main">
            {/* Upload zone */}
            <div
              className="md-upload-zone"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => document.getElementById("md-admin-input").click()}
            >
              <div className="md-upload-icon">📄</div>
              <div className="md-upload-title">
                Drop a <strong>.md</strong> file here or click to browse
              </div>
              <div className="md-upload-sub">
                Supports: Headings · Paragraphs · Code blocks · Tables · Lists ·
                Blockquotes
              </div>
              {fileName && <div className="md-file-badge">📎 {fileName}</div>}
              <input
                id="md-admin-input"
                type="file"
                accept=".md,.markdown"
                onChange={handleFileUpload}
                style={{ display: "none" }}
              />
            </div>

            {/* Preview / Source tabs */}
            <div className="md-tab-group">
              <button
                className={"md-tab" + (tab === "preview" ? " active" : "")}
                onClick={() => setTab("preview")}
              >
                <span className="md-tab-icon">👁</span> Preview
              </button>
              <button
                className={"md-tab" + (tab === "source" ? " active" : "")}
                onClick={() => setTab("source")}
              >
                <span className="md-tab-icon">✏️</span> Source
              </button>
            </div>

            {tab === "preview" && (
              <div className="md-preview">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={MD_COMPONENTS}
                >
                  {markdown}
                </ReactMarkdown>
              </div>
            )}

            {tab === "source" && (
              <textarea
                className="md-source-editor"
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                spellCheck={false}
              />
            )}
          </div>

          {/* Right: Publish panel */}
          <div className="md-admin-side">
            <div className="admin-side-card">
              <div className="admin-side-title">Publish to Blog</div>

              <div className="admin-form-field">
                <label>Post Title *</label>
                <input
                  className="input"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  placeholder="Enter post title…"
                />
              </div>

              <div className="admin-form-field">
                <label>Category</label>
                <select
                  className="input"
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-field">
                <label>Excerpt (optional)</label>
                <textarea
                  className="input"
                  rows={3}
                  value={postExcerpt}
                  onChange={(e) => setPostExcerpt(e.target.value)}
                  placeholder="Short description shown in blog cards…"
                  style={{ resize: "vertical" }}
                />
              </div>

              <button
                className="btn btn-primary"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  ...(saveStatus === "saved"
                    ? { background: "var(--green)" }
                    : {}),
                }}
                onClick={handleSaveAndPublish}
                disabled={saveStatus === "saving"}
              >
                {saveStatus === "saving" && "Saving…"}
                {saveStatus === "saved" && "✓ Published to Blog!"}
                {saveStatus === "idle" && "Save & Publish to Blog →"}
              </button>

              {saveStatus === "saved" && (
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--green)",
                    textAlign: "center",
                    marginTop: "8px",
                  }}
                >
                  Post added!{" "}
                  <Link
                    to="/blog"
                    style={{ color: "var(--primary)", fontWeight: 600 }}
                  >
                    View Blog →
                  </Link>
                </div>
              )}
            </div>

            <div className="admin-side-card" style={{ marginTop: "16px" }}>
              <div className="admin-side-title">File Info</div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--ink-4)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div>
                  <strong style={{ color: "var(--ink-3)" }}>File:</strong>{" "}
                  {fileName}
                </div>
                <div>
                  <strong style={{ color: "var(--ink-3)" }}>Words:</strong>{" "}
                  {markdown.split(/\s+/).filter(Boolean).length}
                </div>
                <div>
                  <strong style={{ color: "var(--ink-3)" }}>Est. read:</strong>{" "}
                  {Math.max(1, Math.ceil(markdown.split(" ").length / 200))} min
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/** Simple markdown → HTML for blog body storage (basic headings, paragraphs) */
function markdownToSimpleHtml(md) {
  return md
    .replace(/^### (.+)$/gm, '<h3 class="article-h2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="article-h2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="article-h1">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /`(.+?)`/g,
      '<code style="font-family:var(--font-mono);background:var(--paper-3);padding:2px 5px;border-radius:3px;font-size:12px">$1</code>',
    )
    .replace(/^> (.+)$/gm, '<blockquote class="article-intro">$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li class="md-li">$1</li>')
    .replace(/\n\n/g, '</p><p class="article-p">')
    .replace(/^(?!<[h|l|b])(.+)$/gm, (m) =>
      m.startsWith("<") ? m : `<p class="article-p">${m}</p>`,
    );
}
