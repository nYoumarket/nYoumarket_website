import { Link } from "react-router-dom";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Newsletter strip */}
        <div className="footer-nl">
          <div className="footer-nl-left">
            <div className="footer-nl-title">
              The new market starts with you.
            </div>
            <div className="footer-nl-sub">
              Join 50,000+ entrepreneurs and marketers growing smarter with AI.
            </div>
          </div>
          <NewsletterForm
            inputClass="footer-nl-input"
            wrapClass="footer-nl-form nl-form-wrap"
          />
        </div>

        {/* Grid */}
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-name">
              n<span>You</span>Market
            </div>
            <div className="footer-brand-tag">
              "The new market starts with you."
            </div>
            <p className="footer-brand-desc">
              The most trusted AI marketing platform for entrepreneurs.
              Practical guides, honest reviews, and free tools — updated weekly.
            </p>
            <div className="footer-social">
              <div className="footer-social-btn">𝕏</div>
              <div className="footer-social-btn">in</div>
              <div className="footer-social-btn">▶</div>
              <div className="footer-social-btn">📧</div>
            </div>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Top Topics</div>
            <Link to="/category" className="footer-link">
              SEO &amp; Search
            </Link>
            <Link to="/category" className="footer-link">
              Content Marketing
            </Link>
            <Link to="/category" className="footer-link">
              Email Marketing
            </Link>
            <Link to="/category" className="footer-link">
              Paid Advertising
            </Link>
            <Link to="/category" className="footer-link">
              Social Media
            </Link>
            <Link to="/category" className="footer-link">
              AI for Marketers
            </Link>
            <Link to="/category" className="footer-link">
              CRO &amp; Growth
            </Link>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Free Tools</div>
            <Link to="/tools" className="footer-link">
              ROI Calculator
            </Link>
            <Link to="/tools" className="footer-link">
              Keyword Checker
            </Link>
            <Link to="/tools" className="footer-link">
              Email Subject Tester
            </Link>
            <Link to="/tools" className="footer-link">
              A/B Test Calculator
            </Link>
            <Link to="/tools" className="footer-link">
              Ad Budget Planner
            </Link>
            <Link to="/tools" className="footer-link">
              All Tools →
            </Link>
          </div>

          <div className="footer-col">
            <div className="footer-col-title">Company</div>
            <a href="#" className="footer-link">
              About nYouMarket
            </a>
            <a href="#" className="footer-link">
              Write for Us
            </a>
            <a href="#" className="footer-link">
              Advertise
            </a>
            <a href="#" className="footer-link">
              Affiliate Disclosure
            </a>
            <a href="#" className="footer-link">
              Contact
            </a>
            <div className="footer-col-title" style={{ marginTop: "16px" }}>
              Legal
            </div>
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
            <a href="#" className="footer-link">
              Terms of Service
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">
            © 2025 nYouMarket by LookOnline's Team. All rights reserved.
          </span>
          <span className="footer-disclosure">
            Affiliate disclosure: We earn commissions from some tool links. This
            never affects our editorial independence or recommendations.
          </span>
        </div>
      </div>
    </footer>
  );
}
