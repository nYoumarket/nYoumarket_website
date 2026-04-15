import { Link } from "react-router-dom";

/**
 * Category card — used on Home page categories section.
 */
export default function CategoryCard({ icon, name, count, bg, delay = 0 }) {
  return (
    <Link
      to="/category"
      className="card cat-card"
      data-reveal
      data-delay={delay}
    >
      <div className="cat-icon" style={{ background: bg }}>
        {icon}
      </div>
      <div className="cat-name">{name}</div>
      <div className="cat-count">{count}</div>
      <span className="cat-arrow">Explore →</span>
    </Link>
  );
}
