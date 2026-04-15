import NewsletterForm from "./NewsletterForm";

/**
 * Standalone newsletter section — reused on multiple pages.
 */
export default function NewsletterSection() {
  return (
    <section
      className="section-newsletter"
      id="newsletter"
      style={{ paddingTop: "80px" }}
    >
      <div className="section-newsletter-inner">
        <div className="nl-card" data-reveal>
          <div className="nl-card-left">
            <div className="nl-kicker">Weekly intelligence</div>
            <h2 className="nl-card-title">
              The AI marketing deep-dive
              <br />
              your competitors aren't reading
            </h2>
            <p className="nl-card-sub">
              Actionable tactics, tool reviews &amp; real case studies — every
              Tuesday. 50,000+ subscribers.
            </p>
          </div>
          <div className="nl-card-right nl-form-wrap">
            <div className="nl-card-form">
              <NewsletterForm
                inputClass="nl-card-input"
                wrapClass="nl-card-form"
                buttonText="Subscribe free"
              />
            </div>
            <p className="nl-proof">
              ✓ Free forever &nbsp;·&nbsp; No spam &nbsp;·&nbsp; Unsubscribe
              anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
