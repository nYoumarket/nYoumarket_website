import { useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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

| Metric           | Target   | Tool       |
|------------------|----------|------------|
| Organic Traffic  | +20% MoM | GA4        |
| Email Open Rate  | >40%     | Klaviyo    |
| Conversion Rate  | >3%      | Hotjar     |

## Next Steps

1. Complete the **SEO Guide** (7 chapters)
2. Run the **ROI Calculator** for your current spend
3. Subscribe to the **weekly newsletter**

> "The new market starts with you." — nYouMarket
`;

export default function MarkdownRendererPage() {
  const [markdown, setMarkdown] = useState(SAMPLE_MD);
  const [fileName, setFileName] = useState("sample.md");
  const [tab, setTab] = useState("preview"); // 'preview' | 'source'

  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.endsWith(".md") && !file.name.endsWith(".markdown")) {
      alert("Please upload a .md or .markdown file.");
      return;
    }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setMarkdown(ev.target.result);
    reader.readAsText(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setMarkdown(ev.target.result);
    reader.readAsText(file);
  }, []);

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div>
      <Navbar />

      <div className="page-hero">
        <div className="page-hero-inner">
          <div className="section-eyebrow">Documentation Viewer</div>
          <h1>Markdown Renderer</h1>
          <p>
            Upload any{" "}
            <code
              style={{
                background: "var(--paper-3)",
                padding: "1px 6px",
                borderRadius: "4px",
                fontSize: "13px",
              }}
            >
              .md
            </code>{" "}
            file and render it as formatted HTML — just like Docusaurus.
          </p>
        </div>
      </div>

      <div className="md-renderer-wrap">
        {/* Upload zone */}
        <div
          className="md-upload-zone"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => document.getElementById("md-file-input").click()}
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
            id="md-file-input"
            type="file"
            accept=".md,.markdown"
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
        </div>

        {/* Tabs */}
        <div className="tool-tabs">
          <button
            className={`tool-tab${tab === "preview" ? " active" : ""}`}
            onClick={() => setTab("preview")}
          >
            👁 Preview
          </button>
          <button
            className={`tool-tab${tab === "source" ? " active" : ""}`}
            onClick={() => setTab("source")}
          >
            📝 Source
          </button>
        </div>

        {/* Preview */}
        {tab === "preview" && (
          <div className="md-preview">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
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
                code: ({ inline, className, children }) =>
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
              }}
            >
              {markdown}
            </ReactMarkdown>
          </div>
        )}

        {/* Source */}
        {tab === "source" && (
          <div className="md-source">
            <textarea
              className="md-source-editor"
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              spellCheck={false}
            />
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
