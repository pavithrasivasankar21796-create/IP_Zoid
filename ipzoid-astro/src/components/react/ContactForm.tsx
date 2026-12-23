import { useEffect, useRef, useState, type SubmitEvent } from "react";

interface Props {
  endpoint: string;
  serviceOptions: string[];
  industryOptions: string[];
  confirmation: string;
}

type Errors = Partial<Record<"full_name" | "email" | "phone" | "service" | "message" | "consent", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{7,20}$/;

const field =
  "w-full rounded-2xl border border-line bg-parchment px-4 py-3.5 text-[0.98rem] text-ink outline-none transition " +
  "placeholder:text-muted/70 focus:border-saffron focus:bg-white focus:ring-4 focus:ring-saffron/15";
const errField = " border-red-500/70";
const labelCls = "mb-2 block text-[0.85rem] font-bold text-navy";

export default function ContactForm({ endpoint, serviceOptions, industryOptions, confirmation }: Props) {
  const started = useRef(Date.now());
  const [service, setService] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-select a service from ?service=… (used by CTA buttons across the site)
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted) {
      const match = serviceOptions.find((o) => o.toLowerCase() === wanted.toLowerCase());
      if (match) setService(match);
    }
  }, [serviceOptions]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (!get("full_name")) e.full_name = "Please enter your full name.";
    if (!EMAIL_RE.test(get("email"))) e.email = "Please enter a valid email address.";
    if (!PHONE_RE.test(get("phone"))) e.phone = "Please enter a valid contact number.";
    if (!get("service")) e.service = "Please select the service you require.";
    if (!get("message")) e.message = "Please describe your requirement.";
    if (!data.get("consent")) e.consent = "Please confirm to continue.";
    return e;
  }

  async function onSubmit(ev: SubmitEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);

    // Spam protection: honeypot + minimum time on page. Bots get a silent "success".
    if (String(data.get("company_website") ?? "") !== "" || Date.now() - started.current < 3000) {
      setStatus("sent");
      return;
    }

    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    if (!endpoint) {
      console.warn("IPZOID: PUBLIC_FORM_ENDPOINT is not set — the enquiry was not sent.");
      setStatus("sent");
      return;
    }

    data.delete("company_website");
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const clear = (k: keyof Errors) => errors[k] && setErrors((prev) => ({ ...prev, [k]: undefined }));
  const Err = ({ k }: { k: keyof Errors }) =>
    errors[k] ? <p className="mt-1.5 text-[0.82rem] font-semibold text-red-700" role="alert">{errors[k]}</p> : null;

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-center px-4 py-14 text-center outline-none">
        <span className="ms grid size-20 place-items-center rounded-full bg-tint text-[44px] text-saffron">task_alt</span>
        <h3 className="mt-6 text-3xl">Enquiry Received</h3>
        <p className="mt-3 max-w-md">{confirmation}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <div>
        <label className={labelCls} htmlFor="full_name">Full Name <span className="text-amber">*</span></label>
        <input id="full_name" name="full_name" autoComplete="name" className={field + (errors.full_name ? errField : "")} onInput={() => clear("full_name")} aria-invalid={!!errors.full_name} />
        <Err k="full_name" />
      </div>
      <div>
        <label className={labelCls} htmlFor="company">Company / Organisation Name</label>
        <input id="company" name="company" autoComplete="organization" className={field} />
      </div>
      <div>
        <label className={labelCls} htmlFor="email">Business Email Address <span className="text-amber">*</span></label>
        <input id="email" name="email" type="email" autoComplete="email" className={field + (errors.email ? errField : "")} onInput={() => clear("email")} aria-invalid={!!errors.email} />
        <Err k="email" />
      </div>
      <div>
        <label className={labelCls} htmlFor="phone">Contact Number <span className="text-amber">*</span></label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field + (errors.phone ? errField : "")} onInput={() => clear("phone")} aria-invalid={!!errors.phone} />
        <Err k="phone" />
      </div>
      <div>
        <label className={labelCls} htmlFor="country">Country</label>
        <input id="country" name="country" autoComplete="country-name" className={field} />
      </div>
      <div>
        <label className={labelCls} htmlFor="industry">Industry</label>
        <select id="industry" name="industry" className={field} defaultValue="">
          <option value="">Select industry</option>
          {industryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="service">Service Required <span className="text-amber">*</span></label>
        <select id="service" name="service" className={field + (errors.service ? errField : "")} value={service}
          onChange={(e) => { setService(e.target.value); clear("service"); }} aria-invalid={!!errors.service}>
          <option value="">Select a service</option>
          {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Err k="service" />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls} htmlFor="message">Brief Description of Your Requirement <span className="text-amber">*</span></label>
        <textarea id="message" name="message" rows={5} className={field + " resize-y" + (errors.message ? errField : "")} onInput={() => clear("message")} aria-invalid={!!errors.message} />
        <Err k="message" />
      </div>

      {/* Honeypot – hidden from people, filled by bots */}
      <div className="absolute -left-[10000px] size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[0.9rem]">
          <input type="checkbox" name="consent" className="mt-1 size-[18px] shrink-0 accent-saffron" onChange={() => clear("consent")} />
          <span>I agree that IPZOID may use the details provided to respond to my enquiry, as described in the <a className="font-bold text-amber underline" href="/privacy-policy">Privacy Policy</a>.</span>
        </label>
        <Err k="consent" />
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Submitting…" : <>Submit Enquiry <span className="ms">send</span></>}
        </button>
      </div>
      {status === "failed" && (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-[0.92rem] font-semibold text-red-800 sm:col-span-2" role="alert">
          Your enquiry could not be sent. Please try again, or contact us on WhatsApp.
        </p>
      )}
    </form>
  );
}
