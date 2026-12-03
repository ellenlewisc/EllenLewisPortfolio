"use client";
import { useState } from "react";
import NightGarden from "../components/nightGarden";
import { MailIcon } from "../components/icons";
import { socialLinks } from "../components/socialLinks";

const emptyForm = { name: "", email: "", message: "" };

const fieldClass =
  "mt-2 block w-full rounded-xl border border-[#e3cfc4] bg-white/80 px-4 py-3 text-base text-lead transition-[border-color,box-shadow] duration-150 placeholder:text-lead-soft/60 focus:border-rose focus:shadow-[0_0_0_3px_rgba(217,112,140,.25)] focus:outline-none disabled:opacity-60";

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Read before disabling the inputs, since disabled fields are excluded from FormData
    const body = new URLSearchParams(new FormData(e.currentTarget)).toString();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!response.ok) throw new Error(`Form submission failed with status ${response.status}`);

      setSubmitStatus({ type: "success", message: "Thanks for reaching out. I’ll get back to you soon." });
      setFormData(emptyForm);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus({ type: "error", message: "Something went wrong sending your message. Please try again, or email hello@ellenlewis.dev." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden pt-[350px] pb-[clamp(72px,10vw,120px)] text-moon"
      style={{ background: "radial-gradient(80% 90% at 70% 0%, #1f3a2b 0%, #13221a 65%)" }}
    >
      <NightGarden id="contact" />

      <div className="wrap relative grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <div>
          <h1 className="display text-[clamp(2.8rem,6vw,4.6rem)] leading-none font-[460] tracking-[-0.02em]">Get in touch</h1>
          <p className="mt-5 max-w-[36ch] text-[1.15rem] leading-[1.6] text-moon-soft">
            Have a question about something here? Send me a message and I’ll get back to you.
          </p>

          <ul className="mt-8 flex flex-col gap-1">
            <li>
              <a href="mailto:hello@ellenlewis.dev" className="inline-flex min-h-11 items-center gap-3 font-medium text-moon-soft transition-colors duration-150 hover:text-lantern">
                <MailIcon className="h-5 w-5" />
                hello@ellenlewis.dev
              </a>
            </li>
            {socialLinks.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 font-medium text-moon-soft transition-colors duration-150 hover:text-lantern"
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-10 rounded-[48px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(255,217,160,.2),transparent_100%)]" />
          <form
            name="contact"
            onSubmit={handleSubmit}
            className="relative flex flex-col gap-5 rounded-[22px] bg-paper p-6 text-lead shadow-[0_0_0_1px_rgba(255,217,160,.35),0_40px_80px_-30px_rgba(0,0,0,.6)] md:rounded-[28px] md:p-10"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />

            <div aria-live="polite">
              {submitStatus && (
                <p
                  role={submitStatus.type === "error" ? "alert" : "status"}
                  className={`enter rounded-xl px-4 py-3 font-medium ${submitStatus.type === "success" ? "bg-[#e6f0de] text-fern" : "bg-blush text-rose-deep"}`}
                >
                  {submitStatus.message}
                </p>
              )}
            </div>

            <label className="block font-semibold">
              Name
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                maxLength={100}
                autoComplete="name"
                className={fieldClass}
              />
            </label>
            <label className="block font-semibold">
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                maxLength={254}
                autoComplete="email"
                spellCheck={false}
                className={fieldClass}
              />
            </label>
            <label className="block font-semibold">
              Message
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting}
                maxLength={2000}
                rows={6}
                className={`${fieldClass} resize-y`}
              />
            </label>

            <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="btn self-stretch sm:self-start">
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
            <p className="text-sm text-lead-soft">Your details are only used to reply to your message.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
