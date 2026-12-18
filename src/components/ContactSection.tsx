"use client";

import { FormEvent, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { getWhatsAppHref, siteConfig } from "@/config/site";

const projectTypeOptions = [
  "Residential Interiors",
  "Commercial Interiors",
  "Architectural Design",
  "Space Planning",
  "Turnkey Interior Solutions",
  "Renovation & Remodeling",
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
}

const initialForm: FormState = {
  fullName: "",
  phone: "",
  email: "",
  projectType: projectTypeOptions[0],
  budget: "",
  details: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const whatsappHref = getWhatsAppHref();

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!phoneDigits || phoneDigits.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.projectType) {
      nextErrors.projectType = "Please select a project type.";
    }
    if (!form.details.trim() || form.details.trim().length < 15) {
      nextErrors.details =
        "Please share a few details about your space (at least 15 characters).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage("");

    if (!validate()) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        message?: string;
        errors?: Partial<Record<keyof FormState, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatus("error");
        setServerMessage(
          data.message ||
            "We could not record your inquiry. Please verify your entries and try again."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.id || "");
      setServerMessage(
        data.message ||
          "Your project inquiry has been recorded by the studio system."
      );
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error occurred while submitting your inquiry. Please try again."
      );
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#FAF9F6] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        {/* Heading */}
        <div className="max-w-3xl pb-14 border-b border-[#292A27]/12">
          <Reveal>
            <p className="font-ui-label text-[11px] font-medium uppercase tracking-[0.28em] text-[#B6A48D]">
              INQUIRIES &amp; STUDIO VISIT
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-editorial mt-4 text-3xl sm:text-4xl lg:text-5xl font-extralight uppercase leading-[1.16] tracking-[0.1em] sm:tracking-[0.12em] text-[#292A27]">
              Let&apos;s Create Something{" "}
              <span className="text-[#77736B]">Extraordinary.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#77736B]">
              Have a space in mind? Let&apos;s discuss how thoughtful design can
              transform it.
            </p>
          </Reveal>
        </div>

        {/* Two-Column Layout: Business Info + Map | Contact Form */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Address, Channels, Google Map */}
          <div className="lg:col-span-5 space-y-10">
            <Reveal>
              <div className="space-y-6">
                <div>
                  <p className="font-ui-label text-[10px] font-medium uppercase tracking-[0.26em] text-[#B6A48D]">
                    Studio Address
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-normal text-[#292A27]">
                    {siteConfig.name}
                  </h3>
                  <div className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-[#77736B]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#B6A48D] mt-1"
                      strokeWidth={1.5}
                    />
                    <address className="not-italic">
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.line3}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.state}{" "}
                      {siteConfig.address.postalCode},{" "}
                      {siteConfig.address.country}.
                    </address>
                  </div>
                </div>

                {/* Configurable Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-y border-[#292A27]/12 py-6">
                  <div>
                    <p className="font-ui-label flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#77736B]">
                      <Phone className="h-3.5 w-3.5 text-[#B6A48D]" />
                      <span>Telephone</span>
                    </p>
                    {siteConfig.contact.phone ? (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                        className="mt-2 block text-sm font-medium text-[#292A27] hover:text-[#77736B] transition-colors"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    ) : (
                      <p className="mt-2 text-xs text-[#77736B]">
                        Configurable in{" "}
                        <code className="text-[#292A27]">
                          src/config/site.ts
                        </code>
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="font-ui-label flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#77736B]">
                      <Mail className="h-3.5 w-3.5 text-[#B6A48D]" />
                      <span>Email</span>
                    </p>
                    {siteConfig.contact.email ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-2 block text-sm font-medium text-[#292A27] hover:text-[#77736B] transition-colors break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-2 text-xs text-[#77736B]">
                        Configurable in{" "}
                        <code className="text-[#292A27]">
                          src/config/site.ts
                        </code>
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp Inquiry CTA */}
                <div>
                  {whatsappHref ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-[#292A27] bg-[#F5F3EE] px-6 py-3.5 font-ui-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#292A27] transition-all duration-300 hover:bg-[#292A27] hover:text-[#FAF9F6]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#B6A48D] group-hover:text-[#FAF9F6]" />
                      <span>WhatsApp Studio Inquiry</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setWhatsappNotice((v) => !v)}
                        className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 border border-[#292A27]/30 bg-[#F5F3EE] px-6 py-3.5 font-ui-label text-[11px] font-medium uppercase tracking-[0.2em] text-[#292A27] transition-colors hover:border-[#292A27]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#B6A48D]" />
                        <span>WhatsApp Inquiry</span>
                      </button>
                      {whatsappNotice && (
                        <p className="text-xs leading-relaxed text-[#77736B]">
                          WhatsApp direct link activates once{" "}
                          <code className="text-[#292A27]">
                            NEXT_PUBLIC_WHATSAPP_NUMBER
                          </code>{" "}
                          or{" "}
                          <code className="text-[#292A27]">
                            siteConfig.contact.whatsappNumber
                          </code>{" "}
                          is configured. Please use the project inquiry form
                          alongside.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Google Maps Embed */}
            <Reveal delay={0.12}>
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#292A27]/12 bg-[#D8D0C4]">
                  <iframe
                    title="DOMUS ARCHITECTS Studio Location — Model Town, Ludhiana"
                    src={siteConfig.googleMaps.embedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0 grayscale-[35%] contrast-[0.95]"
                    allowFullScreen
                  />
                </div>
                <a
                  href={siteConfig.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-ui-label text-[10px] font-medium uppercase tracking-[0.22em] text-[#77736B] hover:text-[#292A27] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#F5F3EE] border border-[#292A27]/12 p-7 sm:p-10 lg:p-12 space-y-6"
              >
                <div className="border-b border-[#292A27]/12 pb-5">
                  <p className="font-ui-label text-[10px] uppercase tracking-[0.26em] text-[#B6A48D]">
                    PROJECT BRIEF
                  </p>
                  <h3 className="font-editorial mt-1.5 text-2xl sm:text-3xl font-light text-[#292A27]">
                    Request a Consultation
                  </h3>
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-[#292A27]/25 bg-[#FAF9F6] p-4 text-sm text-[#292A27]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#292A27] mt-0.5" />
                    <div>
                      <p className="font-medium">{serverMessage}</p>
                      {referenceId && (
                        <p className="mt-1 font-ui-label text-[10px] uppercase tracking-[0.2em] text-[#77736B]">
                          Reference ID: {referenceId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {status === "error" && serverMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-[#8B3A3A]/35 bg-[#FAF9F6] p-4 text-sm text-[#6E2626]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <p>{serverMessage}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                    >
                      Full Name <span className="text-[#B6A48D]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] placeholder:text-[#77736B]/60 focus:border-[#292A27] focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                    >
                      Phone Number <span className="text-[#B6A48D]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+91 00000 00000"
                      className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] placeholder:text-[#77736B]/60 focus:border-[#292A27] focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                    >
                      Email Address <span className="text-[#B6A48D]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="name@domain.com"
                      className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] placeholder:text-[#77736B]/60 focus:border-[#292A27] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Project Type */}
                  <div>
                    <label
                      htmlFor="projectType"
                      className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                    >
                      Project Type <span className="text-[#B6A48D]">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm({ ...form, projectType: e.target.value })
                      }
                      className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] focus:border-[#292A27] focus:outline-none transition-colors"
                    >
                      {projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-[#8B3A3A]">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Approximate Budget (Optional) */}
                <div>
                  <label
                    htmlFor="budget"
                    className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                  >
                    Approximate Budget{" "}
                    <span className="text-[#77736B]">(Optional)</span>
                  </label>
                  <input
                    id="budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                    placeholder="e.g. Estimated project range or scope"
                    className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] placeholder:text-[#77736B]/60 focus:border-[#292A27] focus:outline-none transition-colors"
                  />
                </div>

                {/* Project Details */}
                <div>
                  <label
                    htmlFor="details"
                    className="font-ui-label block text-[10px] font-medium uppercase tracking-[0.22em] text-[#292A27]"
                  >
                    Project Details <span className="text-[#B6A48D]">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    required
                    value={form.details}
                    onChange={(e) =>
                      setForm({ ...form, details: e.target.value })
                    }
                    placeholder="Tell us about your property location, approximate area, timeline, and architectural aspirations..."
                    className="mt-2 w-full border border-[#292A27]/20 bg-[#FAF9F6] px-4 py-3 text-sm text-[#292A27] placeholder:text-[#77736B]/60 focus:border-[#292A27] focus:outline-none transition-colors resize-y"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs text-[#8B3A3A]">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#292A27] px-9 py-4 font-ui-label text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF9F6] transition-all duration-300 hover:bg-[#B6A48D] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>
                      {status === "submitting"
                        ? "Submitting Inquiry..."
                        : "Submit Inquiry"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
