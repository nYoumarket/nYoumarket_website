import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useBlog } from "../../context/BlogContext";

const EMPTY_FORM = {
  title: "",
  excerpt: "",
  category: "",
  tagColor: "var(--primary)",
  emoji: "📄",
  author: "",
  date: "",
  readTime: "",
  level: "Beginner",
  featured: false,
  body: "",
};

const LEVELS = ["Beginner", "Intermediate", "Advanced"];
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

export default function AdminBlogCMS() {
  const { user, logout } = useAuth();
  const { posts, addPost, updatePost, deletePost } = useBlog();
  const navigate = useNavigate();

  const handleViewSite = () => {
    logout();
    navigate("/");
  };

  const [view, setView] = useState("list"); // 'list' | 'edit'
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [saved, setSaved] = useState(false);

  const openNew = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setView("edit");
  };

  const openEdit = (post) => {
    setForm({ ...EMPTY_FORM, ...post });
    setEditingId(post.id);
    setView("edit");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSave = () => {
    if (!form.title.trim()) return;

    if (editingId) {
      updatePost({ ...form, id: editingId });
    } else {
      addPost(form);
    }

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setView("list");
    }, 1200);
  };

  const handleDelete = (id) => {
    deletePost(id);
    setConfirmDel(null);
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
          <Link to="/admin/blog" className="admin-nav-link active">
            📝 Blog CMS
          </Link>
          <Link to="/admin/markdown" className="admin-nav-link">
            📄 MD Viewer
          </Link>
          <div
            className="admin-nav-link"
            style={{ cursor: "pointer" }}
            onClick={handleViewSite}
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
      <main className="admin-main">
        {view === "list" ? (
          <>
            <div className="admin-page-header">
              <div>
                <h1 className="admin-page-title">Blog CMS</h1>
                <p className="admin-page-sub">
                  Create, edit, and manage all blog posts.
                </p>
              </div>
              <button className="btn btn-primary" onClick={openNew}>
                + New Post
              </button>
            </div>

            {/* Posts table */}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Level</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id}>
                      <td>
                        <span
                          style={{
                            fontWeight: 500,
                            fontSize: "13px",
                            color: "var(--ink)",
                          }}
                        >
                          {post.title.length > 55
                            ? post.title.slice(0, 55) + "…"
                            : post.title}
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-paper">
                          {post.category}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`badge badge-${post.level === "Beginner" ? "green" : post.level === "Advanced" ? "red" : "amber"}`}
                        >
                          {post.level}
                        </span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        {post.featured ? "⭐" : "—"}
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "6px" }}>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => openEdit(post)}
                          >
                            Edit
                          </button>
                          {confirmDel === post.id ? (
                            <>
                              <button
                                className="btn btn-sm"
                                style={{
                                  background: "var(--red)",
                                  color: "#fff",
                                  border: "none",
                                }}
                                onClick={() => handleDelete(post.id)}
                              >
                                Confirm
                              </button>
                              <button
                                className="btn btn-outline btn-sm"
                                onClick={() => setConfirmDel(null)}
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              className="btn btn-sm"
                              style={{
                                background: "var(--red-bg)",
                                color: "var(--red)",
                                border: "1px solid var(--red-bg)",
                              }}
                              onClick={() => setConfirmDel(post.id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {posts.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        style={{
                          textAlign: "center",
                          color: "var(--ink-5)",
                          padding: "32px",
                        }}
                      >
                        No posts yet. Click "New Post" to get started.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <>
            <div className="admin-page-header">
              <div>
                <h1 className="admin-page-title">
                  {editingId ? "Edit Post" : "New Post"}
                </h1>
                <p className="admin-page-sub">
                  Fill in the fields below and click Save.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  className="btn btn-outline"
                  onClick={() => setView("list")}
                >
                  ← Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSave}
                  style={saved ? { background: "var(--green)" } : {}}
                >
                  {saved ? "✓ Saved!" : "Save Post"}
                </button>
              </div>
            </div>

            <div className="admin-form-grid">
              {/* Left column */}
              <div className="admin-form-main">
                <div className="admin-form-field">
                  <label>Post Title *</label>
                  <input
                    className="input"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Enter a compelling title…"
                  />
                </div>

                <div className="admin-form-field">
                  <label>Excerpt / Description</label>
                  <textarea
                    className="input"
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    placeholder="Short summary shown in cards and meta descriptions…"
                    rows={3}
                    style={{ resize: "vertical" }}
                  />
                </div>

                <div className="admin-form-field">
                  <label>Body Content (HTML)</label>
                  <textarea
                    className="input"
                    name="body"
                    value={form.body}
                    onChange={handleChange}
                    placeholder="Full article HTML content…"
                    rows={12}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "12.5px",
                      resize: "vertical",
                    }}
                  />
                </div>
              </div>

              {/* Right column */}
              <div className="admin-form-side">
                <div className="admin-side-card">
                  <div className="admin-side-title">Post Settings</div>

                  <div className="admin-form-field">
                    <label>Category</label>
                    <select
                      className="input"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                    >
                      <option value="">Select category…</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-form-field">
                    <label>Difficulty Level</label>
                    <select
                      className="input"
                      name="level"
                      value={form.level}
                      onChange={handleChange}
                    >
                      {LEVELS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-form-field">
                    <label>Author Name</label>
                    <input
                      className="input"
                      name="author"
                      value={form.author}
                      onChange={handleChange}
                      placeholder="e.g. Arjun Mehta"
                    />
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <div className="admin-form-field">
                      <label>Publish Date</label>
                      <input
                        className="input"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        placeholder="e.g. Apr 2025"
                      />
                    </div>
                    <div className="admin-form-field">
                      <label>Read Time</label>
                      <input
                        className="input"
                        name="readTime"
                        value={form.readTime}
                        onChange={handleChange}
                        placeholder="e.g. 8 min read"
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px",
                    }}
                  >
                    <div className="admin-form-field">
                      <label>Emoji Icon</label>
                      <input
                        className="input"
                        name="emoji"
                        value={form.emoji}
                        onChange={handleChange}
                        placeholder="🔍"
                      />
                    </div>
                    <div className="admin-form-field">
                      <label>Tag Colour</label>
                      <input
                        className="input"
                        name="tagColor"
                        value={form.tagColor}
                        onChange={handleChange}
                        placeholder="var(--primary)"
                      />
                    </div>
                  </div>

                  <div
                    className="admin-form-field"
                    style={{ marginTop: "4px" }}
                  >
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="featured"
                        checked={form.featured}
                        onChange={handleChange}
                        style={{ width: "16px", height: "16px" }}
                      />
                      Mark as Featured (Editor's Pick)
                    </label>
                  </div>
                </div>

                {/* Preview card */}
                <div className="admin-side-card" style={{ marginTop: "16px" }}>
                  <div className="admin-side-title">Card Preview</div>
                  <div
                    className="card article-card"
                    style={{ pointerEvents: "none", cursor: "default" }}
                  >
                    <div
                      className="article-thumb"
                      style={{
                        minHeight: "80px",
                        fontSize: "24px",
                        background: "var(--paper-2)",
                      }}
                    >
                      <div className="article-thumb-overlay" />
                      {form.emoji || "📄"}
                    </div>
                    <div className="article-body" style={{ padding: "14px" }}>
                      <div className="article-tag">
                        <span
                          className="tag"
                          style={{
                            color: form.tagColor || "var(--primary)",
                            borderColor: form.tagColor || "var(--primary)",
                          }}
                        >
                          {form.category || "Category"}
                        </span>
                      </div>
                      <div
                        className="article-title"
                        style={{ fontSize: "13px" }}
                      >
                        {form.title || "Post title will appear here…"}
                      </div>
                      <div
                        className="article-meta"
                        style={{ fontSize: "10px", marginTop: "6px" }}
                      >
                        <span>{form.readTime || "— min read"}</span>
                        <span className="meta-dot" />
                        <span>{form.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
