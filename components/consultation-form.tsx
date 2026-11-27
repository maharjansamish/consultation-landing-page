"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export function ConsultationForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formReady, setFormReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  const redirected = useRef(false);
  const router = useRouter();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateReadyState = () => {
      const successMessage = container.querySelector<HTMLElement>(".ml-form-successBody, .row-success");
      const successVisible = successMessage && getComputedStyle(successMessage).display !== "none" && getComputedStyle(successMessage).visibility !== "hidden" && successMessage.getClientRects().length > 0;

      if (successVisible && !redirected.current) {
        redirected.current = true;
        window.sessionStorage.setItem("samishConsultationSubmissionConfirmed", "true");
        router.push("/thank-you");
        return;
      }

      if (container.querySelector("form, iframe")) {
        setFormReady(true);
        setLoadError("");
      }
    };

    const observer = new MutationObserver(updateReadyState);
    observer.observe(container, { childList: true, attributes: true, characterData: true, subtree: true });
    updateReadyState();

    const timeout = window.setTimeout(() => {
      if (!container.querySelector("form, iframe")) {
        setLoadError("The consultation form could not load. Please refresh or contact us on WhatsApp.");
      }
    }, 15000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="consultation-form mailerlite-form-shell">
      <div className="ml-embedded" data-form="lLBgY6" ref={containerRef} />
      {!formReady && !loadError && <p className="form-status" role="status">Loading the secure consultation form…</p>}
      {loadError && <p className="form-status form-error" role="alert">{loadError}</p>}
    </div>
  );
}
