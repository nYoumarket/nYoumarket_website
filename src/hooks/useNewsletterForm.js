import { useState, useCallback } from "react";

/**
 * Shared newsletter form logic used across multiple components.
 * Validates the email and triggers a brief success state.
 */
export function useNewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // 'idle' | 'success' | 'error'

  const submit = useCallback(() => {
    if (!email.includes("@")) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 1500);
      return;
    }
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 3500);
  }, [email]);

  return { email, setEmail, status, submit };
}
