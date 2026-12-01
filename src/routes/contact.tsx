import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { emailUrl, formattedWhatsAppNumber, whatsappUrl } from "@/data/site";
import { PageHeading, SiteLayout } from "@/components/site/site-shell";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <SiteLayout>
      <main id="main-content">
        <section className="page-intro site-container">
          <PageHeading
            eyebrow="Contact Scale Asset"
            title="Let’s start with a conversation."
            description="Have a project in mind, or looking for the right real-estate partner? We’d be glad to hear what you are considering."
          />
        </section>
        <section className="contact-section section-pad">
          <div className="site-container contact-grid">
            <div className="contact-details">
              <span className="eyebrow">Get in touch</span>
              <h2>Good things begin with a thoughtful conversation.</h2>
              <p>
                Reach us directly on WhatsApp, or leave a note using the form. The form is a
                front-end preview and does not send or store messages.
              </p>
              <a
                className="contact-whatsapp-link"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="value-icon">
                  <MessageCircle aria-hidden="true" />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>{formattedWhatsAppNumber}</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="contact-placeholder">
                <span className="eyebrow">Additional details</span>
                <p>
                  <a className="contact-email-link" href={emailUrl}>
                    {`scaleasset.realtors@gmail.com`}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </p>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="full-name">Full name</label>
                <Input
                  id="full-name"
                  name="fullName"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  onChange={() => setSubmitted(false)}
                />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="name@example.com"
                    onChange={() => setSubmitted(false)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone number</label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Optional"
                    onChange={() => setSubmitted(false)}
                  />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="service">Interested service</label>
                <select id="service" name="service" defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Real Estate Development</option>
                  <option>Property Investment</option>
                  <option>Project Planning</option>
                  <option>Property Consultation</option>
                  <option>Asset Management</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="message">Your message</label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  placeholder="Tell us a little about what you have in mind..."
                  onChange={() => setSubmitted(false)}
                />
              </div>
              <div className="form-submit-row">
                <Button type="submit">
                  Prepare message <ArrowUpRight aria-hidden="true" />
                </Button>
                <span>We’ll only use these details to respond to your enquiry.</span>
              </div>
              {submitted ? (
                <p className="form-feedback" role="status">
                  <Check aria-hidden="true" /> Your message is ready. This preview does not send it
                  yet—please contact us on WhatsApp.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
