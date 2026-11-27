"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  MAILERLITE_FORM_ACTION,
  MAILERLITE_FORM_CONTAINER_ID,
  MAILERLITE_FORM_ID,
  MAILERLITE_FORM_TRACKING_URL,
  MAILERLITE_RECAPTCHA_SITE_KEY,
} from "@/lib/submit-consultation";

type Fields = { fullName: string; email: string; whatsapp: string; businessName: string; url: string; message: string };
const initial: Fields = { fullName: "", email: "", whatsapp: "", businessName: "", url: "", message: "" };
const externalScripts = new Map<string, Promise<void>>();

declare global {
  interface Window {
    ml_webform_success_49138889?: () => void;
  }
}

function loadScript(id: string, src: string): Promise<void> {
  const existingLoad = externalScripts.get(id);
  if (existingLoad) return existingLoad;

  const promise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null;
    if (existing?.dataset.loaded === "true") {
      resolve();
      return;
    }

    const script = existing ?? document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => {
      externalScripts.delete(id);
      script.remove();
      reject(new Error("MailerLite script failed to load."));
    };
    if (!existing) document.head.appendChild(script);
  });

  externalScripts.set(id, promise);
  return promise;
}

function validate(values: Fields): Partial<Fields> {
  const errors: Partial<Fields> = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.whatsapp.trim()) errors.whatsapp = "Please enter your WhatsApp number.";
  else {
    const number = values.whatsapp.replace(/[\s()-]/g, "");
    if (!/^(?:\+?977)?9[678]\d{8}$/.test(number)) errors.whatsapp = "Enter a valid Nepal mobile number, with or without +977.";
  }
  if (!values.businessName.trim()) errors.businessName = "Please enter your business name.";
  if (!values.url.trim()) errors.url = "Please enter your website or Facebook page.";
  else {
    try {
      const parsed = new URL(values.url);
      if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname.includes(".")) throw new Error();
    } catch {
      errors.url = "Enter a valid website or Facebook page URL.";
    }
  }
  if (!values.message.trim()) errors.message = "Please tell us a little about your business or goals.";
  return errors;
}

export function ConsultationForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [loading, setLoading] = useState(false);
  const [mailerLiteReady, setMailerLiteReady] = useState(false);
  const [status, setStatus] = useState("Connecting to MailerLite…");
  const pendingTimeout = useRef<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    const onMailerLiteSuccess = () => {
      if (pendingTimeout.current !== null) window.clearTimeout(pendingTimeout.current);
      window.sessionStorage.setItem("samishConsultationSubmissionConfirmed", "true");
      setLoading(false);
      setStatus("");
      router.push("/thank-you");
    };

    window.ml_webform_success_49138889 = onMailerLiteSuccess;

    void (async () => {
      try {
        await loadScript("mailerLiteRecaptcha", "https://www.google.com/recaptcha/api.js");
        await loadScript("mailerLiteWebforms", "https://groot.mailerlite.com/js/w/webforms.min.js?v83147fa8ce2d95cb73ece7f28b469519");
        if (!active) return;
        setMailerLiteReady(true);
        setStatus("");
        void fetch(MAILERLITE_FORM_TRACKING_URL).catch(() => undefined);
      } catch {
        if (active) setStatus("MailerLite couldn’t load. Please refresh and try again, or contact us on WhatsApp.");
      }
    })();

    return () => {
      active = false;
      if (pendingTimeout.current !== null) window.clearTimeout(pendingTimeout.current);
      if (window.ml_webform_success_49138889 === onMailerLiteSuccess) delete window.ml_webform_success_49138889;
    };
  }, [router]);

  function update(field: keyof Fields, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) setErrors(validate(next));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (!mailerLiteReady || loading) {
      event.preventDefault();
      return;
    }

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length) {
      event.preventDefault();
      setErrors(nextErrors);
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      setStatus("Please review the highlighted fields.");
      return;
    }

    setErrors({});
    setLoading(true);
    setStatus("Sending your details to MailerLite…");
    pendingTimeout.current = window.setTimeout(() => {
      setLoading(false);
      setStatus("MailerLite hasn’t confirmed the submission. Please try again or contact us on WhatsApp.");
      pendingTimeout.current = null;
    }, 30000);
  }

  const field = (name: keyof Fields, label: string, placeholder: string, type: string, mailerLiteName: string, mailerLiteClass: string, autoComplete = "off") => (
    <div className={`field ml-form-fieldRow${errors[name] ? " ml-error" : ""}`}>
      <div className={`ml-field-group ml-field-${mailerLiteClass} ml-validate-required${name === "email" ? " ml-validate-email" : ""}`}>
        <label htmlFor={name}>{label}<span className="required"> *</span></label>
        <input
          id={name}
          className="form-control"
          name={mailerLiteName}
          type={type}
          data-inputmask=""
          value={values[name]}
          onChange={(event) => update(name, event.target.value)}
          placeholder={placeholder}
          required
          aria-required="true"
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          autoComplete={autoComplete}
        />
        {errors[name] && <span className="field-error" id={`${name}-error`} role="alert">{errors[name]}</span>}
      </div>
    </div>
  );

  return (
    <div id={MAILERLITE_FORM_CONTAINER_ID} className={`ml-form-embedContainer ml-subscribe-form ml-subscribe-form-${MAILERLITE_FORM_ID}`}>
      <div className="ml-form-embedWrapper embedForm">
        <div className="ml-form-embedBody ml-form-embedBodyDefault row-form">
          <form className="consultation-form ml-block-form" action={MAILERLITE_FORM_ACTION} data-code="" method="post" target="_blank" onSubmit={onSubmit} noValidate>
            <div className="form-grid ml-form-formContent">
              {field("fullName", "Full name", "Your name", "text", "fields[name]", "name", "name")}
              {field("email", "Email address", "you@example.com", "email", "fields[email]", "email", "email")}
              {field("whatsapp", "WhatsApp number", "+977 98XXXXXXXX", "tel", "fields[phone]", "phone", "tel")}
              {field("businessName", "Business name", "Your business", "text", "fields[company]", "company")}
              <div className="field full-span ml-form-fieldRow">
                <div className={`ml-field-group ml-field-website_or_facebook_page ml-validate-required${errors.url ? " ml-error" : ""}`}>
                  <label htmlFor="url">Website or Facebook page<span className="required"> *</span></label>
                  <input id="url" className="form-control" name="fields[website_or_facebook_page]" type="url" value={values.url} onChange={(event) => update("url", event.target.value)} placeholder="https://" required aria-required="true" aria-invalid={!!errors.url} aria-describedby={errors.url ? "url-error" : undefined} autoComplete="url" />
                  {errors.url && <span className="field-error" id="url-error" role="alert">{errors.url}</span>}
                </div>
              </div>
              <div className="field full-span ml-form-fieldRow">
                <div className={`ml-field-group ml-field-anything_you_want_to_tell_us ml-validate-required${errors.message ? " ml-error" : ""}`}>
                  <label htmlFor="message">Anything you want to tell us?<span className="required"> *</span></label>
                  <textarea id="message" className="form-control" name="fields[anything_you_want_to_tell_us]" value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell us a little about your business, goals, or marketing questions." rows={4} maxLength={1024} required aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
                  {errors.message && <span className="field-error" id="message-error" role="alert">{errors.message}</span>}
                </div>
              </div>
            </div>

            <p className="privacy-note">We respect your privacy. Your information will only be used to contact you about your consultation.</p>
            <div className="ml-form-recaptcha ml-validate-required">
              <div className="g-recaptcha" data-sitekey={MAILERLITE_RECAPTCHA_SITE_KEY} />
            </div>
            <input type="hidden" name="ml-submit" value="1" />
            <input type="hidden" name="anticsrf" value="true" />
            <div className="ml-form-embedSubmit">
              <button className="button button-primary submit-button primary" type="submit" disabled={!mailerLiteReady || loading} aria-busy={loading}>
                {loading ? "SENDING YOUR REQUEST…" : mailerLiteReady ? "BOOK YOUR FREE STRATEGY CONSULTATION" : "CONNECTING TO MAILERLITE…"}<span aria-hidden="true">↗</span>
              </button>
            </div>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </form>
          <div className="ml-form-successBody row-success" style={{ display: "none" }}>
            <div className="ml-form-successContent"><h4>Thank you for your interest!</h4><p>We’ve received your details and will contact you soon about your consultation.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
