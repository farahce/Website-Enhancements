import { FormEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "YOUR_PUBLIC_KEY";

type Toast = { type: "success" | "error"; message: string } | null;

const CONTACT_INFO = [
  {
    icon: FaLocationDot,
    label: "Address",
    value: "Nablus, Palestine",
    href: "https://maps.google.com/?q=Nablus%2C%20Palestine",
  },
  {
    icon: FaPhone,
    label: "Phone",
    value: "+970 92 367 588",
    href: "tel:+97092367588",
  },
  {
    icon: FaEnvelope,
    label: "Email",
    value: "info@gfa-ps.com",
    href: "mailto:info@gfa-ps.com",
  },
] as const;

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [toast, setToast] = useState<Toast>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setSending(true);
    setToast(null);

    try {
      const missingConfig =
        EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
        EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID" ||
        EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY";

      if (missingConfig) {
        setToast({
          type: "error",
          message:
            "Email delivery is not configured yet. Add the VITE_EMAILJS_* values to activate the form.",
        });
        return;
      }

      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      );

      setToast({ type: "success", message: "Your message has been sent successfully." });
      form.reset();
    } catch {
      setToast({
        type: "error",
        message: "Message delivery failed. Please try again or use the direct contact details.",
      });
    } finally {
      setSending(false);
      window.setTimeout(() => setToast(null), 6000);
    }
  }

  const inputClass =
    "w-full rounded-[22px] border border-gfa-line bg-gfa-panel/60 px-4 py-3.5 text-gfa-text outline-none transition placeholder:text-gfa-muted/70 focus:border-gfa-glow focus:ring-2 focus:ring-gfa-glow/15";

  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card panel-border soft-surface p-8 sm:p-10"
          >
            <span className="eyebrow">Contact us</span>
            <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
              Let&apos;s make the next move feel more professional.
            </h2>
            <p className="mt-5 text-lg leading-8 text-gfa-muted">
              If you want a serious technology partner, this is where the conversation starts.
              Reach out for consulting, delivery, or a stronger digital presence.
            </p>

            <div className="mt-8 space-y-4">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    className="glass-card panel-border flex items-start gap-4 p-5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-gfa-panel text-gfa-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.24em] text-gfa-muted">
                        {item.label}
                      </span>
                      <span className="mt-2 block text-lg text-gfa-text">{item.value}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="glass-card panel-border p-8 sm:p-10"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="full_name" className="mb-2 block text-sm font-medium text-gfa-muted">
                    Full name
                  </label>
                  <input id="full_name" name="user_name" type="text" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gfa-muted">
                    Email address
                  </label>
                  <input id="email" name="user_email" type="email" required className={inputClass} />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gfa-muted">
                  Phone number
                </label>
                <input id="phone" name="user_phone" type="tel" className={inputClass} />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gfa-muted">
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className={`${inputClass} min-h-[150px] resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="rounded-full bg-gfa-text px-6 py-4 text-sm font-bold uppercase tracking-[0.24em] text-white disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send message"}
              </button>
            </form>
          </motion.div>
        </div>

        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className={`fixed bottom-6 left-1/2 z-[60] w-[min(92%,520px)] -translate-x-1/2 rounded-[22px] border px-5 py-4 text-center text-sm font-semibold backdrop-blur-xl ${
                toast.type === "success"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
