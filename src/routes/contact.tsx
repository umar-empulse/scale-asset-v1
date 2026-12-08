
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  emailUrl,
  formattedWhatsAppNumber,
  whatsappUrl,
} from "@/data/site";

const PHONE_LINK = "tel:+919945957372";

const inputClass =
  "w-full rounded-xl border border-[#e3e5e3] bg-[#f8f9f8] px-4 py-3.5 text-sm text-[#252927] outline-none transition-all placeholder:text-[#a0a5a2] hover:border-[#b9bfbb] focus:border-[#555e58] focus:bg-white focus:ring-2 focus:ring-[#555e58]/10";

const labelClass =
  "mb-2.5 block text-[11px] font-medium tracking-[0.16em] text-[#727a75]";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = String(formData.get("fullName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const propertyInterest = String(
      formData.get("propertyInterest") ?? ""
    );
    const budget = String(formData.get("budget") ?? "");
    const message = String(formData.get("message") ?? "").trim();

    const whatsappMessage = `
Hello Scale Asset,

I would like to enquire about a property.

CUSTOMER DETAILS
Name: ${fullName}
Phone: ${phone}
Email: ${email}

PROPERTY REQUIREMENTS
Property Interest: ${propertyInterest}
Budget: ${budget}

MESSAGE
${message}

Please contact me regarding this enquiry.
Thank you.
    `.trim();

    const whatsappLink = new URL(whatsappUrl);
    whatsappLink.searchParams.set("text", whatsappMessage);

    window.open(
      whatsappLink.toString(),
      "_blank",
      "noopener,noreferrer"
    );

    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#f3f4f2] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <div className="mb-12 max-w-2xl sm:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#737b75]" />
            <span className="text-[11px] font-medium tracking-[0.25em] text-[#707873]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="font-serif text-4xl leading-tight tracking-tight text-[#202522] sm:text-5xl lg:text-6xl">
            Let's find your
            <span className="block italic text-[#858e87]">
              next address.
            </span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#737a75] sm:text-base">
            Whether you're looking to buy, sell or invest,
            we're here to help you find the right property.
          </p>
        </div>

        {/* MAIN CONTACT LAYOUT */}
        <div className="grid overflow-hidden rounded-2xl border border-[#e1e4e1] bg-white shadow-[0_20px_70px_rgba(25,35,29,0.06)] lg:grid-cols-[1.65fr_0.85fr]">

          {/* LEFT: ENQUIRY FORM */}
          <div className="p-6 sm:p-9 lg:p-12">

            <div className="mb-9">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#858e87]">
                PROPERTY ENQUIRY
              </span>

              <h3 className="mt-2 font-serif text-2xl text-[#252b27] sm:text-3xl">
                Tell us what you're looking for
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#858b87]">
                Share a few details and our team will get in touch.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">

                {/* NAME */}
                <div>
                  <label htmlFor="full-name" className={labelClass}>
                    FULL NAME <span className="text-[#858e87]">*</span>
                  </label>

                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Enter your name"
                    className={inputClass}
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    PHONE NUMBER <span className="text-[#858e87]">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+91"
                    className={inputClass}
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label htmlFor="email" className={labelClass}>
                    EMAIL ADDRESS <span className="text-[#858e87]">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* PROPERTY INTEREST */}
                <div>
                  <label
                    htmlFor="property-interest"
                    className={labelClass}
                  >
                    PROPERTY INTEREST
                  </label>

                  <div className="relative">
                    <select
                      id="property-interest"
                      name="propertyInterest"
                      defaultValue="Residential Apartment"
                      required
                      className={`${inputClass} appearance-none pr-11`}
                      onChange={() => setSubmitted(false)}
                    >
                      <option>Residential Apartment</option>
                      <option>Residential Sites</option>
                      <option>Villa</option>
                      <option>Villa Sites</option>
                      <option>Commercial Property</option>
                      <option>Commercial Land</option>
                      <option>Agricultural Land</option>
                      <option>Property Investment</option>
                      <option>Other</option>
                    </select>

                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#737a75]"
                    />
                  </div>
                </div>

                {/* BUDGET */}
                <div className="sm:col-span-2">
                  <label htmlFor="budget" className={labelClass}>
                    YOUR BUDGET
                  </label>

                  <div className="relative">
                    <select
                      id="budget"
                      name="budget"
                      defaultValue="₹50 Lakhs – ₹1 Crore"
                      className={`${inputClass} appearance-none pr-11`}
                      onChange={() => setSubmitted(false)}
                    >
                      <option>Below ₹50 Lakhs</option>
                      <option>₹50 Lakhs – ₹1 Crore</option>
                      <option>₹1 Crore – ₹2 Crores</option>
                      <option>₹2 Crores – ₹5 Crores</option>
                      <option>Above ₹5 Crores</option>
                      <option>Open to Discussion</option>
                    </select>

                    <ChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[#737a75]"
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>
                    ADDITIONAL DETAILS
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    rows={4}
                    placeholder="Tell us about your preferred location, requirements or any questions..."
                    className={`${inputClass} min-h-32 resize-y leading-6`}
                    onChange={() => setSubmitted(false)}
                  />
                </div>
              </div>

              {/* FORM ACTIONS */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">

                <button
                  type="submit"
                  className="group inline-flex min-h-13 items-center justify-center gap-4 rounded-full bg-[#202522] px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#414a44] hover:shadow-lg"
                >
                  Send Enquiry

                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </button>

                <a
                  href={PHONE_LINK}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#dfe2df] px-6 py-3.5 text-sm font-medium text-[#343b36] transition-colors hover:border-[#858e87] hover:bg-[#f5f6f4]"
                >
                  <Phone className="size-4" />
                  Request Callback
                </a>
              </div>

              {/* FEEDBACK */}
              {submitted && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#dce8df] bg-[#f1f7f2] p-4 text-sm leading-6 text-[#42634b]"
                >
                  <Check className="mt-1 size-4 shrink-0" />

                  <p>
                    Your enquiry is ready in WhatsApp. Please review
                    the details and press Send to share them with Scale Asset.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* RIGHT: CONTACT INFORMATION */}
          <aside className="relative flex flex-col justify-between overflow-hidden bg-[#202522] p-7 text-white sm:p-10 lg:p-12">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full border border-white/10" />

            <div className="relative z-10">

              <span className="text-[11px] font-medium tracking-[0.22em] text-[#aeb8b1]">
                CONTACT INFORMATION
              </span>

              <h3 className="mt-5 max-w-xs font-serif text-3xl leading-snug sm:text-4xl">
                Let's start a conversation.
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-[#b6bdb8]">
                Have a property in mind? Connect with our team
                and let's explore the possibilities together.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-12 space-y-7">

                <a
                  href={PHONE_LINK}
                  className="group flex items-start gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#c4ccc6] transition-colors group-hover:bg-white/10">
                    <Phone className="size-5" />
                  </span>

                  <span className="min-w-0 pt-1">
                    <span className="block text-[10px] tracking-[0.18em] text-[#9ca69f]">
                      CALL US
                    </span>

                    <span className="mt-2 block wrap-break-word text-sm text-white">
                      {formattedWhatsAppNumber}
                    </span>
                  </span>
                </a>

                <a
                  href={emailUrl}
                  className="group flex items-start gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#c4ccc6] transition-colors group-hover:bg-white/10">
                    <Mail className="size-5" />
                  </span>

                  <span className="min-w-0 pt-1">
                    <span className="block text-[10px] tracking-[0.18em] text-[#9ca69f]">
                      EMAIL US
                    </span>

                    <span className="mt-2 block break-all text-sm text-white">
                      scaleasset.realtors@gmail.com
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#c4ccc6]">
                    <MapPin className="size-5" />
                  </span>

                  <span className="pt-1">
                    <span className="block text-[10px] tracking-[0.18em] text-[#9ca69f]">
                      OUR LOCATION
                    </span>

                    <span className="mt-2 block text-sm leading-6 text-white">
                      Bangalore, Karnataka, India
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* WHATSAPP CTA */}
            <div className="relative z-10 mt-14 border-t border-white/15 pt-7">
              <p className="mb-4 text-sm text-[#b6bdb8]">
                Prefer a quick conversation?
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/25 px-6 py-4 text-sm font-medium text-white transition-all hover:border-white hover:bg-white hover:text-[#202522]"
              >
                Chat with us on WhatsApp
                <ArrowUpRight className="size-4" />
              </a>

              <p className="mt-7 text-[10px] tracking-[0.16em] text-[#929c95]">
                SCALE ASSET · REAL ESTATE PARTNER
              </p>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}
