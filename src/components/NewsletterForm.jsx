import { useNewsletterForm } from "../hooks/useNewsletterForm";

/**
 * Reusable newsletter subscription form.
 * Used in the hero, footer, sidebar, and newsletter section.
 */
export default function NewsletterForm({
  inputClass = "input",
  wrapClass = "nl-form-wrap",
  buttonText = "Subscribe →",
}) {
  const { email, setEmail, status, submit } = useNewsletterForm();

  return (
    <div className={wrapClass}>
      <input
        className={inputClass}
        type="email"
        placeholder="your@email.com"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        style={status === "error" ? { borderColor: "var(--red)" } : {}}
      />
      <button
        className="btn btn-primary nl-submit"
        onClick={submit}
        style={status === "success" ? { background: "var(--green)" } : {}}
      >
        {status === "success" ? "✓ You're in!" : buttonText}
      </button>
    </div>
  );
}
