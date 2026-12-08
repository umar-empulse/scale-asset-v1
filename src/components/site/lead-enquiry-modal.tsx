
import { useEffect, type FormEvent } from "react";
import { ArrowRight, MessageCircle, X } from "lucide-react";

import { whatsappUrl } from "@/data/site";

type LeadEnquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

export function LeadEnquiryModal({
  open,
  onClose,
}: LeadEnquiryModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const interest = String(
      formData.get("propertyInterest") ?? "",
    );

    const message = [
      "Hello Scale Asset,",
      "",
      "I am interested in exploring property opportunities.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Property Interest: ${interest}`,
      "",
      "Please share more details.",
    ].join("\n");

    const whatsappLink = new URL(whatsappUrl);
    whatsappLink.searchParams.set("text", message);

    window.open(
      whatsappLink.toString(),
      "_blank",
      "noopener,noreferrer",
    );

    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-modal-title"
        className="relative my-auto max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto border border-white/10 bg-[#111512] p-5 shadow-2xl sm:max-h-[calc(100dvh-2.5rem)] sm:p-7 lg:p-8"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute right-3 top-3 flex size-9 items-center justify-center border border-white/10 text-white/60 transition-colors hover:border-primary/50 hover:text-primary sm:right-4 sm:top-4"
        >
          <X className="size-4" />
        </button>

        {/* Heading */}
        <div className="pr-10">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-primary">
            Explore Scale Asset
          </span>

          <h2
            id="lead-modal-title"
            className="mt-3 font-display text-3xl font-medium leading-tight text-foreground sm:text-4xl"
          >
            Find a property that{" "}
            <em className="font-normal text-primary">
              fits your vision.
            </em>
          </h2>

          <p className="mt-2 max-w-md text-xs leading-6 text-muted-foreground sm:text-sm">
            Share your requirements and let our team help you
            explore suitable properties.
          </p>
        </div>

        {/* Enquiry form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
            <div className="space-y-1.5 sm:col-span-2">
              <label
                htmlFor="lead-name"
                className="text-[0.65rem] font-medium uppercase tracking-wider text-foreground/80"
              >
                Full name
              </label>

              <input
                id="lead-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                required
                className="h-11 w-full border border-white/10 bg-white/3 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="lead-phone"
                className="text-[0.65rem] font-medium uppercase tracking-wider text-foreground/80"
              >
                Phone number
              </label>

              <input
                id="lead-phone"
                name="phone"
                type="tel"
                placeholder="+91"
                autoComplete="tel"
                pattern="[+]?[0-9\s-]{10,15}"
                title="Enter a valid phone number"
                required
                className="h-11 w-full border border-white/10 bg-white/3 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="lead-email"
                className="text-[0.65rem] font-medium uppercase tracking-wider text-foreground/80"
              >
                Email address
              </label>

              <input
                id="lead-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="h-11 w-full border border-white/10 bg-white/3 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="lead-interest"
              className="text-[0.65rem] font-medium uppercase tracking-wider text-foreground/80"
            >
              Property interest
            </label>

            <select
              id="lead-interest"
              name="propertyInterest"
              defaultValue=""
              required
              className="h-11 w-full border border-white/10 bg-[#171c18] px-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary"
            >
              <option value="" disabled>
                Select property type
              </option>
              <option value="Residential Apartment">Residential Apartment</option>
              <option value="Residential Plots">Residential Plots</option>
              <option value="Villa">Villa</option>
              <option value="Villa Sites">Villa Sites</option>
              <option value="Commercial Property">Commercial Property</option>
              <option value="Commercial Land">Commercial Land</option>
              <option value="Agricultural Land">Agricultural Land</option>
              <option value="Investment Property">Investment Property</option>
            </select>
          </div>

          <button
            type="submit"
            className="flex h-11 w-full items-center justify-center gap-2.5 bg-whatsapp px-5 text-sm font-semibold text-whatsapp-foreground transition-colors hover:brightness-110"
          >
            <MessageCircle className="size-4" />
            Continue on WhatsApp
            <ArrowRight className="size-4" />
          </button>

          <p className="text-center text-[0.65rem] leading-5 text-muted-foreground">
            Your enquiry details will be shared through WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
}
