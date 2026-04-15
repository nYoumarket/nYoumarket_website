import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { BlogProvider } from "./context/BlogContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import ArticlePage from "./pages/ArticlePage";
import GuidePage from "./pages/GuidePage";
import ToolsPage from "./pages/ToolsPage";
import CategoryPage from "./pages/CategoryPage";
import ResourcesPage from "./pages/ResourcesPage";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBlogCMS from "./pages/admin/AdminBlogCMS";
import AdminMarkdownPage from "./pages/admin/AdminMarkdownPage";
import MarkdownRendererPage from "./pages/MarkdownRendererPage";

export default function App() {
  return (
    <AuthProvider>
      <BlogProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<ArticlePage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/category" element={<CategoryPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/markdown" element={<MarkdownRendererPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected admin routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/blog"
              element={
                <ProtectedRoute>
                  <AdminBlogCMS />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/markdown"
              element={
                <ProtectedRoute>
                  <AdminMarkdownPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </BlogProvider>
    </AuthProvider>
  );
}
