"use client";

import { useEffect, useRef, useState } from "react";

export function ConsultationForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [formReady, setFormReady] = useState(false);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateReadyState = () => {
      if (container.childElementCount > 0) {
        setFormReady(true);
        setLoadError("");
      }
    };

    const observer = new MutationObserver(updateReadyState);
    observer.observe(container, { childList: true, attributes: true, characterData: true, subtree: true });
    updateReadyState();

    const timeout = window.setTimeout(() => {
      if (container.childElementCount === 0) {
        setLoadError("The consultation form could not load. Please refresh or contact us on WhatsApp.");
      }
    }, 15000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="consultation-form sender-form-shell">
      <div className="sender-form-field" data-sender-form-id="da8910c9222685faj5B" style={{ textAlign: "left" }} ref={containerRef} />
      {!formReady && !loadError && <p className="form-status" role="status">Loading the secure consultation form…</p>}
      {loadError && <p className="form-status form-error" role="alert">{loadError}</p>}
    </div>
  );
}
