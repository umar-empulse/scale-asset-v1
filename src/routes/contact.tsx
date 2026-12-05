
import { useState, type SyntheticEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  emailUrl,
  formattedWhatsAppNumber,
  whatsappUrl,
} from "@/data/site";

const PHONE_LINK = "tel:+919945957372";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);


  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = String(formData.get("fullName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const propertyInterest = String(
      formData.get("propertyInterest") ?? "",
    );
    const budget = String(formData.get("budget") ?? "");
    const message = String(formData.get("message") ?? "").trim();

    const whatsappMessage = `
      Hello Scale Asset,

      I would like to enquire about a property.

      *CUSTOMER DETAILS*
      Name: ${fullName}
      Phone: ${phone}
      Email: ${email}

      *PROPERTY REQUIREMENTS*
      Property Interest: ${propertyInterest}
      Budget: ${budget}

      *MESSAGE*
      ${message}

      Please contact me regarding this enquiry.

      Thank you.
     `.trim();

    const whatsappLink = new URL(whatsappUrl);
    whatsappLink.searchParams.set("text", whatsappMessage);

    window.open(
      whatsappLink.toString(),
      "_blank",
      "noopener,noreferrer",
    );

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="contact-reference-page"
    >
      {/* Contact heading */}
      <div className="contact-reference-intro site-container">
        <span className="reference-eyebrow">
          <span />
          CONTACT
        </span>

        <h2>
          Let's find your <em>next address</em>
        </h2>
      </div>

      {/* Contact content */}
      <div className="contact-reference-section">
        <div className="site-container contact-reference-grid">

          {/* LEFT: CONTACT FORM */}
          <div className="reference-form-column">
            <form onSubmit={handleSubmit}>
              <div className="reference-form-grid">

                {/* Name */}
                <div className="reference-field">
                  <label htmlFor="full-name">NAME</label>

                  <Input
                    id="full-name"
                    name="fullName"
                    autoComplete="name"
                    required
                    placeholder="Your full name"
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* Phone */}
                <div className="reference-field">
                  <label htmlFor="phone">PHONE</label>

                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+91"
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* Email */}
                <div className="reference-field">
                  <label htmlFor="email">EMAIL</label>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@email.com"
                    onChange={() => setSubmitted(false)}
                  />
                </div>

                {/* Property Interest */}
                <div className="reference-field">
                  <label htmlFor="property-interest">
                    PROPERTY INTEREST
                  </label>

                  <select
                    id="property-interest"
                    name="propertyInterest"
                    defaultValue="Residential Apartment"
                    required
                    onChange={() => setSubmitted(false)}
                  >
                    <option>Residential Apartment</option>
                    <option>Residential Sites</option>
                    <option>Villa</option>
                    <option>Villa Sites</option>
                    <option>Commercial Property</option>
                    <option>Commercial Land</option>
                    <option>Property Investment</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="reference-field reference-full-width">
                  <label htmlFor="budget">BUDGET</label>

                  <select
                    id="budget"
                    name="budget"
                    defaultValue="₹50 Lakhs – ₹1 Crore"
                    onChange={() => setSubmitted(false)}
                  >
                    <option>Below ₹50 Lakhs</option>
                    <option>₹50 Lakhs – ₹1 Crore</option>
                    <option>₹1 Crore – ₹2 Crores</option>
                    <option>₹2 Crores – ₹5 Crores</option>
                    <option>Above ₹5 Crores</option>
                    <option>Open to Discussion</option>
                  </select>
                </div>

                {/* Message */}
                <div className="reference-field reference-full-width">
                  <label htmlFor="message">MESSAGE</label>

                  <Textarea
                    id="message"
                    name="message"
                    required
                    minLength={10}
                    placeholder="Tell us what you are looking for..."
                    onChange={() => setSubmitted(false)}
                  />
                </div>

              </div>

              {/* Form actions */}
              <div className="reference-form-actions">

                <Button
                  type="submit"
                  className="reference-primary-button"
                >
                  Send Enquiry
                  <ArrowUpRight aria-hidden="true" />
                </Button>

                <Button
                  asChild
                  type="button"
                  variant="outline"
                  className="reference-secondary-button"
                >
                  <a href={PHONE_LINK}>
                    Request Callback
                  </a>
                </Button>

                <Button
                  asChild
                  className="reference-whatsapp-button"
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </Button>

              </div>

              {/* Submission feedback */}
              {submitted && (
                <p className="reference-form-feedback" role="status">
                  <Check aria-hidden="true" />
                  Your enquiry is ready in WhatsApp. Please review the
                  details and press Send to share it with Scale Asset.
                </p>
              )}
            </form>
          </div>

          {/* RIGHT: CONTACT DETAILS */}
          <div className="reference-contact-column">

            <div className="reference-contact-card">

              {/* Phone */}
              <a
                href={PHONE_LINK}
                className="reference-contact-item"
              >
                <Phone aria-hidden="true" />
                <span>{formattedWhatsAppNumber}</span>
              </a>

              {/* Email */}
              <a
                href={emailUrl}
                className="reference-contact-item"
              >
                <Mail aria-hidden="true" />
                <span>scaleasset.realtors@gmail.com</span>
              </a>

              {/* Location */}
              <div className="reference-contact-item">
                <MapPin aria-hidden="true" />
                <span>Bangalore, Karnataka, India</span>
              </div>

            </div>

            {/* Google Maps can be integrated here later */}

          </div>

        </div>
      </div>
    </section>
  );
}
