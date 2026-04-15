import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useBlog } from "../../context/BlogContext";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { posts } = useBlog();
  const navigate = useNavigate();

  const handleViewSite = () => {
    logout();
    navigate("/");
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
          <Link to="/admin" className="admin-nav-link active">
            📊 Dashboard
          </Link>
          <Link to="/admin/blog" className="admin-nav-link">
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

      {/* Main content */}
      <main className="admin-main">
        <div className="admin-page-header">
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-sub">
            Welcome back, {user?.username}. Here's your content overview.
          </p>
        </div>

        {/* Stats */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div
              className="admin-stat-icon"
              style={{ background: "var(--primary-3)" }}
            >
              📝
            </div>
            <div>
              <div className="admin-stat-val">{posts.length}</div>
              <div className="admin-stat-label">Total Posts</div>
            </div>
          </div>
          <div className="admin-stat-card">
            <div
              className="admin-stat-icon"
              style={{ background: "var(--green-bg)" }}
            >
              ✅
            </div>
            <div>
              <div className="admin-stat-val">
                {posts.filter((p) => p.featured).length}
              </div>
              <div className="admin-stat-label">Featured Posts</div>
            </div>
          </div>
          <div className="admin-stat-card">
            <div
              className="admin-stat-icon"
              style={{ background: "var(--amber-bg)" }}
            >
              📂
            </div>
            <div>
              <div className="admin-stat-val">
                {[...new Set(posts.map((p) => p.category))].length}
              </div>
              <div className="admin-stat-label">Categories</div>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-icon" style={{ background: "#f3e8ff" }}>
              🔧
            </div>
            <div>
              <div className="admin-stat-val">2</div>
              <div className="admin-stat-label">Live Tools</div>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="admin-section">
          <div className="admin-section-title">Quick Actions</div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link to="/admin/blog" className="btn btn-primary">
              + New Post
            </Link>
            <Link to="/markdown" className="btn btn-outline">
              📄 MD Viewer
            </Link>
            <Link to="/blog" className="btn btn-outline">
              View Blog →
            </Link>
          </div>
        </div>

        {/* Recent posts table */}
        <div className="admin-section">
          <div className="admin-section-title">Recent Posts</div>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Author</th>
                  <th>Date</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.slice(0, 10).map((post) => (
                  <tr key={post.id}>
                    <td>
                      <Link
                        to={`/blog/${post.id}`}
                        style={{
                          color: "var(--primary)",
                          fontWeight: 500,
                          fontSize: "13px",
                        }}
                      >
                        {post.title.length > 50
                          ? post.title.slice(0, 50) + "…"
                          : post.title}
                      </Link>
                    </td>
                    <td>
                      <span className="badge badge-paper">{post.category}</span>
                    </td>
                    <td style={{ fontSize: "13px", color: "var(--ink-4)" }}>
                      {post.author || "—"}
                    </td>
                    <td style={{ fontSize: "13px", color: "var(--ink-5)" }}>
                      {post.date || "—"}
                    </td>
                    <td>{post.featured ? "⭐" : "—"}</td>
                    <td>
                      <Link
                        to="/admin/blog"
                        className="btn btn-outline btn-sm"
                        style={{ fontSize: "11px", padding: "4px 10px" }}
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: "center",
                        color: "var(--ink-5)",
                        padding: "24px",
                      }}
                    >
                      No posts yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
