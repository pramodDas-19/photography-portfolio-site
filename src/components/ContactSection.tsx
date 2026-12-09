"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

interface ContactSectionProps {
  eventType: string;
  onEventTypeChange: (value: string) => void;
}

const EVENT_TYPE_OPTIONS = [
  "Wedding & Reception",
  "Engagement Session",
  "Corporate Event",
  "Birthday Celebration",
  "Concert & Live Event",
  "Private Celebration",
];

export function ContactSection({
  eventType,
  onEventTypeChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, email address, and event details.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          eventType,
          eventDate,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send your enquiry. Please try again.");
      } else {
        setSubmittedRef(data.referenceId || "CONFIRMED");
        setName("");
        setEmail("");
        setPhone("");
        setEventDate("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error while sending your enquiry. Please try WhatsApp or email.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappMessage
  )}`;

  return (
    <section
      id="contact"
      className="relative bg-charcoal-light py-24 sm:py-32 lg:py-40 border-t border-gold/20"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left Editorial Contact & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.34em] text-gold mb-4">
                05 / Private Booking &amp; Commissions
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-ivory">
                Let&apos;s Make Your Next Event{" "}
                <span className="italic text-gold-light">Unforgettable.</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-white/75 font-light">
                Share the date, setting, and vision of your celebration. Our
                studio responds personally to every commission enquiry within
                twenty-four hours.
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-gold/20 pt-8">
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-gold bg-gold/10 px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-ivory transition-all hover:bg-gold hover:text-charcoal focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <MessageCircle className="h-4 w-4 text-gold group-hover:text-charcoal" />
                  <span>WhatsApp Studio</span>
                </a>

                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 border border-ivory/20 px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-ivory/85 transition-colors hover:border-gold hover:text-gold focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{siteConfig.contact.instagramHandle}</span>
                </a>
              </div>

              <div className="pt-2 space-y-2 text-sm text-white/75 font-light">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-ivory hover:text-gold transition-colors"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                  {siteConfig.contact.studioAddress}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 border border-gold/20 bg-charcoal p-7 sm:p-10 lg:p-12"
          >
            {submittedRef ? (
              <div className="flex flex-col items-start justify-center py-12">
                <CheckCircle2 className="h-10 w-10 text-gold mb-5" />
                <h3 className="font-serif text-3xl sm:text-4xl text-ivory">
                  Enquiry Received
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-grey font-light">
                  Thank you for reaching out to {siteConfig.brandName}. Your
                  booking reference is{" "}
                  <span className="text-gold font-medium">{submittedRef}</span>.
                  We will review availability and reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-8 border border-ivory/20 px-6 py-3 text-xs uppercase tracking-[0.22em] text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                    >
                      Full Name <span className="text-gold">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ananya Kapoor"
                      className="w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory placeholder:text-grey/45 focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                    >
                      Email Address <span className="text-gold">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ananya@example.com"
                      className="w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory placeholder:text-grey/45 focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98201 44890"
                      className="w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory placeholder:text-grey/45 focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                    >
                      Event Date
                    </label>
                    <input
                      id="enquiry-date"
                      name="eventDate"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory [color-scheme:dark] focus:border-gold focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-event-type"
                    className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                  >
                    Event Type <span className="text-gold">*</span>
                  </label>
                  <select
                    id="enquiry-event-type"
                    name="eventType"
                    value={eventType}
                    onChange={(e) => onEventTypeChange(e.target.value)}
                    className="w-full border-b border-ivory/20 bg-charcoal-light py-3 text-sm text-ivory focus:border-gold focus:outline-none transition-colors"
                  >
                    {EVENT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-charcoal">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] uppercase tracking-[0.24em] text-grey mb-2"
                  >
                    Tell Us About Your Celebration{" "}
                    <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Venue, approximate guest count, photography & film preferences..."
                    className="w-full resize-none border-b border-ivory/20 bg-transparent py-3 text-sm text-ivory placeholder:text-grey/45 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs text-red-400 border-l-2 border-red-400 pl-3 py-1"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-charcoal transition-all hover:bg-gold-light disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
                  >
                    <span>{submitting ? "Sending Enquiry..." : "Submit Enquiry"}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
