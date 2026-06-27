import { useState, type FormEvent, type ReactNode } from "react";
import { Check } from "lucide-react";
import { useT } from "../i18n/I18nContext";

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-blue focus:bg-white focus:ring-2 focus:ring-blue/15";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-muted">{label}</span>
      {children}
    </label>
  );
}

/**
 * Lead-capture enquiry form. Client-side only — shows a success state but does
 * not transmit. INTEGRATION POINT: wire `submit()` to a real endpoint
 * (e.g. Formspree, an email service, or an in-house handler) where marked.
 */
export default function EnquiryForm({ onDone }: { onDone?: () => void }) {
  const t = useT();
  const f = t.contact.form;
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || !message) {
      setError(true);
      return;
    }
    setError(false);
    // --- INTEGRATION POINT -------------------------------------------------
    // Replace the line below with a POST to your form endpoint, e.g.:
    //   await fetch("/api/enquiry", { method: "POST", body: data });
    // ----------------------------------------------------------------------
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex min-h-[18rem] flex-col items-center justify-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Check className="h-8 w-8" strokeWidth={2.4} />
        </span>
        <p className="mt-5 max-w-sm text-base font-medium text-ink/75">{f.success}</p>
        <button
          type="button"
          onClick={() => (onDone ? onDone() : setSent(false))}
          className="mt-6 text-sm font-semibold text-blue hover:underline"
        >
          {onDone ? t.common.close : f.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={f.name}>
          <input name="name" required className={inputClass} placeholder={f.namePlaceholder} />
        </Field>
        <Field label={f.company}>
          <input name="company" className={inputClass} placeholder={f.companyPlaceholder} />
        </Field>
        <Field label={f.email}>
          <input name="email" type="email" required className={inputClass} placeholder={f.emailPlaceholder} />
        </Field>
        <Field label={f.phone}>
          <input name="phone" className={inputClass} placeholder={f.phonePlaceholder} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={f.type}>
          <select name="type" className={inputClass} defaultValue={f.types[0]}>
            {f.types.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>
        <Field label={f.subject}>
          <input name="subject" className={inputClass} placeholder={f.subjectPlaceholder} />
        </Field>
      </div>
      <Field label={f.message}>
        <textarea name="message" required rows={4} className={`${inputClass} resize-y`} placeholder={f.messagePlaceholder} />
      </Field>
      {error && <p className="text-sm font-medium text-red">{f.error}</p>}
      <button
        type="submit"
        className="w-full rounded-full bg-grad-cta px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red/20 transition-transform hover:-translate-y-0.5"
      >
        {f.submit}
      </button>
    </form>
  );
}
