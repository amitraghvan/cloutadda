"use client";

import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Mail, Phone, Send, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/companyData";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { BreadcrumbNav } from "@/components/seo/BreadcrumbNav";

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  description?: string;
}

const SERVICES_OPTIONS = [
  "Not sure yet",
  "Social Media Marketing",
  "PR & Meme Marketing",
  "Influencer Marketing",
  "Social Events Marketing",
  "Branded Podcasting",
  "Brand Activations & Experiences",
  "Integrated Multi-Channel Campaign",
];

export function ContactFormClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Not sure yet",
    budget: "",
    description: "",
  });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("service");
    if (param && SERVICES_OPTIONS.includes(param)) {
      setFormData((prev) => ({ ...prev, service: param }));
    }
  }, []);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.company.trim()) errs.company = "Please enter your company or brand name.";
    if (!formData.description.trim()) {
      errs.description = "Please share a quick note on your goals.";
    }
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    setTimeout(() => {
      try {
        const mailSubject = encodeURIComponent(
          `Project Inquiry from ${formData.name} (${formData.company})`,
        );
        const mailBody = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nService: ${formData.service}\nBudget: ${formData.budget || "Not specified"}\n\nProject Scope:\n${formData.description}`,
        );
        window.location.href = `mailto:${COMPANY_INFO.generalEmail}?subject=${mailSubject}&body=${mailBody}`;
        setSubmitted(true);
      } catch {
        setSubmitError(
          `Could not open your email client automatically. Please email us at ${COMPANY_INFO.generalEmail}.`,
        );
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  const inputBaseClass =
    "w-full rounded-2xl border bg-[#F1F1F1] px-4 py-3.5 text-sm text-[#050505] placeholder-[#888888] transition-colors focus:bg-white focus:border-[#050505] focus:outline-none";

  return (
    <section className="py-10 sm:py-16 bg-[#F4F4F4]">
      <div className="page-shell space-y-6">
        <BreadcrumbNav
          items={[
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <Reveal variant="fade-up" className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] bg-white border border-[#E3E3E3] p-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F8D1E0] px-3.5 py-1 text-xs font-bold text-[#050505]">
                  <span className="h-2 w-2 rounded-full bg-[#E91E63]" />
                  <span>Contact Us</span>
                </span>
                <span className="font-handwritten text-xl text-[#E91E63]">Say hello!</span>
              </div>

              <h1 className="text-section-display text-[#050505]">
                Let&apos;s Make Something Happen.
              </h1>

              <p className="text-body-copy text-[#666666]">
                Have a campaign in mind, a brand to build or an experience to create? Let&apos;s
                talk.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#050505] text-white p-6 space-y-2">
              <span className="text-xs font-semibold text-[#25E6C1]">General Enquiries</span>
              <a
                href={`mailto:${COMPANY_INFO.generalEmail}`}
                className="block font-display text-xl sm:text-2xl font-bold text-white hover:text-[#E91E63] transition-colors"
              >
                {COMPANY_INFO.generalEmail}
              </a>
              <p className="text-xs text-white/65">
                Campaign briefs, creator partnerships, events, and media inquiries.
              </p>
            </div>

            <div className="space-y-4">
              {COMPANY_INFO.contacts.map((c, idx) => (
                <div
                  key={c.name}
                  className="rounded-[24px] bg-white border border-[#E3E3E3] p-6 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-[#050505]">{c.name}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold text-[#050505] ${
                        idx === 0 ? "bg-[#FFF2BF]" : "bg-[#BDF8EB]"
                      }`}
                    >
                      Direct Contact
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#666666]">{c.role}</p>
                  <div className="pt-2 flex flex-col gap-1.5 text-sm font-medium">
                    <a
                      href={`mailto:${c.email}`}
                      className="inline-flex items-center gap-2 text-[#E91E63] hover:underline"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span>{c.email}</span>
                    </a>
                    <a
                      href={`tel:${c.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 text-[#050505] hover:text-[#E91E63] transition-colors"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#666666]" />
                      <span>{c.phone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Column: White Form Card */}
          <Reveal variant="fade-up" delay={0.1} className="lg:col-span-7">
            <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#E3E3E3] p-7 sm:p-10 shadow-[0_8px_28px_rgba(0,0,0,0.05)]">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="h-16 w-16 rounded-full bg-[#BDF8EB] flex items-center justify-center text-[#050505] mx-auto">
                    <CheckCircle2 className="h-8 w-8 text-[#E91E63]" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050505]">
                    Inquiry Ready to Send
                  </h2>
                  <p className="text-sm sm:text-base text-[#666666] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#050505]">{formData.name}</strong>. Your
                    mail client was opened to deliver your brief for{" "}
                    <strong className="text-[#050505]">{formData.company}</strong> to{" "}
                    <span className="font-semibold text-[#E91E63]">
                      {COMPANY_INFO.generalEmail}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        service: "Not sure yet",
                        budget: "",
                        description: "",
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#050505] px-6 py-3 text-xs font-semibold text-white hover:bg-[#E91E63] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#E3E3E3] pb-4">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050505]">
                      Start a Project
                    </h2>
                    <p className="text-sm text-[#666666] mt-1">
                      Tell us what you&apos;re building and we&apos;ll respond within 24 hours.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-[#E91E63] bg-[#F8D1E0] p-4 text-sm text-[#050505]"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold text-[#050505] block mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        aria-invalid={!!errors.name}
                        className={`${inputBaseClass} ${
                          errors.name ? "border-[#E91E63]" : "border-[#E3E3E3]"
                        }`}
                      />
                      {errors.name && (
                        <span className="text-xs font-medium text-[#E91E63] mt-1.5 block">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold text-[#050505] block mb-2"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="rahul@company.com"
                        aria-invalid={!!errors.email}
                        className={`${inputBaseClass} ${
                          errors.email ? "border-[#E91E63]" : "border-[#E3E3E3]"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-xs font-medium text-[#E91E63] mt-1.5 block">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="text-xs font-semibold text-[#050505] block mb-2"
                      >
                        Company / Brand Name *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Acme Brands"
                        aria-invalid={!!errors.company}
                        className={`${inputBaseClass} ${
                          errors.company ? "border-[#E91E63]" : "border-[#E3E3E3]"
                        }`}
                      />
                      {errors.company && (
                        <span className="text-xs font-medium text-[#E91E63] mt-1.5 block">
                          {errors.company}
                        </span>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="text-xs font-semibold text-[#050505] block mb-2"
                      >
                        Service Required
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={`${inputBaseClass} border-[#E3E3E3]`}
                      >
                        {SERVICES_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="text-xs font-semibold text-[#050505] block mb-2"
                    >
                      Project Budget (Optional)
                    </label>
                    <input
                      id="contact-budget"
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g. ₹2L - ₹10L / Flexible"
                      className={`${inputBaseClass} border-[#E3E3E3]`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="text-xs font-semibold text-[#050505] block mb-2"
                    >
                      Project Scope &amp; Goals *
                    </label>
                    <textarea
                      id="contact-description"
                      rows={4}
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Tell us about your brand, campaign goals, target audience, or event idea..."
                      aria-invalid={!!errors.description}
                      className={`${inputBaseClass} resize-none ${
                        errors.description ? "border-[#E91E63]" : "border-[#E3E3E3]"
                      }`}
                    />
                    {errors.description && (
                      <span className="text-xs font-medium text-[#E91E63] mt-1.5 block">
                        {errors.description}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="h-14 w-full rounded-full bg-[#050505] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(5,5,5,0.14)] transition-all duration-200 hover:bg-[#E91E63] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <span>Preparing Inquiry...</span>
                    ) : (
                      <>
                        <span>SEND INQUIRY</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-[#888888] text-center">
                    Inquiries route directly to{" "}
                    <span className="font-semibold text-[#050505]">
                      {COMPANY_INFO.generalEmail}
                    </span>
                    .
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
