import { createContext, useContext, useReducer, useEffect } from "react";

const BlogContext = createContext(null);

// Initial seed posts so the blog page isn't empty on first load
const SEED_POSTS = [
  {
    id: "1",
    title: "The Complete Keyword Research Guide for 2025",
    excerpt:
      "Learn how to find the right keywords, understand searcher intent, and map them to content that ranks.",
    category: "SEO",
    tagColor: "var(--primary)",
    emoji: "🔍",
    author: "Arjun Mehta",
    date: "Jan 2025",
    readTime: "8 min read",
    level: "Beginner",
    featured: false,
  },
  {
    id: "2",
    title: "10 Best Email Marketing Tools Compared (2025)",
    excerpt:
      "An in-depth comparison of the top email marketing platforms covering features, pricing, and deliverability.",
    category: "Email",
    tagColor: "var(--accent)",
    emoji: "📧",
    author: "Sofia Lane",
    date: "Feb 2025",
    readTime: "12 min read",
    level: "Intermediate",
    featured: false,
  },
  {
    id: "3",
    title: "ChatGPT for SEO: A Practical Guide with 20 Prompts",
    excerpt:
      "Everything you need to leverage ChatGPT for your SEO workflow — from research to content creation.",
    category: "AI Marketing",
    tagColor: "#7c3aed",
    emoji: "🤖",
    author: "Marcus Tay",
    date: "Mar 2025",
    readTime: "10 min read",
    level: "Intermediate",
    featured: true,
  },
];

// Load persisted posts from localStorage on first render
function loadPosts() {
  try {
    const stored = localStorage.getItem("nyoumarket_posts");
    return stored ? JSON.parse(stored) : SEED_POSTS;
  } catch {
    return SEED_POSTS;
  }
}

function savePosts(posts) {
  try {
    localStorage.setItem("nyoumarket_posts", JSON.stringify(posts));
  } catch {
    console.warn("localStorage unavailable");
  }
}

function blogReducer(state, action) {
  let next;
  switch (action.type) {
    case "ADD_POST":
      next = [{ ...action.payload, id: String(Date.now()) }, ...state];
      break;
    case "UPDATE_POST":
      next = state.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      );
      break;
    case "DELETE_POST":
      next = state.filter((p) => p.id !== action.id);
      break;
    default:
      return state;
  }
  savePosts(next);
  return next;
}

export function BlogProvider({ children }) {
  const [posts, dispatch] = useReducer(blogReducer, null, loadPosts);

  const addPost = (post) => dispatch({ type: "ADD_POST", payload: post });
  const updatePost = (post) => dispatch({ type: "UPDATE_POST", payload: post });
  const deletePost = (id) => dispatch({ type: "DELETE_POST", id });
  const getPost = (id) => posts.find((p) => p.id === id);

  return (
    <BlogContext.Provider
      value={{ posts, addPost, updatePost, deletePost, getPost }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error("useBlog must be used inside BlogProvider");
  return ctx;
}
