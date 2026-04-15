import { Link } from "react-router-dom";

/**
 * Blog article card — used on HomePage and BlogPage.
 */
export default function ArticleCard({ post, delay = 0 }) {
  const {
    id,
    title,
    category,
    tagColor,
    emoji,
    date,
    readTime,
    level,
    thumbBg,
  } = post;

  return (
    <Link
      to={`/blog/${id}`}
      className="card article-card"
      data-reveal
      data-delay={delay}
    >
      <div
        className="article-thumb"
        style={thumbBg ? { background: thumbBg } : {}}
      >
        <div className="article-thumb-overlay" />
        {emoji}
      </div>
      <div className="article-body">
        <div className="article-tag">
          <span
            className="tag"
            style={{ color: tagColor, borderColor: tagColor }}
          >
            {category}
          </span>
        </div>
        <div className="article-title">{title}</div>
        <div className="article-meta">
          <span>{readTime}</span>
          <span className="meta-dot" />
          <span>{level}</span>
          <span className="meta-dot" />
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}
