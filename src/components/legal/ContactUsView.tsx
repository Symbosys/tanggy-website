"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { LegalDocumentLayout, type LegalTopic } from "./LegalDocumentLayout";

const CONTACT_TOPICS: LegalTopic[] = [
  { id: "hear-from-you", label: "We'd Love to Hear From You" },
  { id: "general-enquiries", label: "General Enquiries" },
  { id: "feedback-customer", label: "Feedback & Customer Enquiries" },
  { id: "vendor-business", label: "Vendor & Business Enquiries" },
  { id: "tech-collaboration", label: "Technology & Collaboration" },
  { id: "privacy-protection", label: "Privacy & Data Protection" },
  { id: "grievance-redressal", label: "Grievance Redressal" },
  { id: "contact-form", label: "Contact Form" },
  { id: "talk-to-us", label: "Talk To Us" },
  { id: "connecting", label: "Connecting With You" },
];

export function ContactUsView() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [category, setCategory] = useState("General Enquiry");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(`[${category}] ${subject}`);
    const mailBody = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\nMobile: ${mobile || "N/A"}\nCategory: ${category}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:talktous@clanurban.in?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  return (
    <LegalDocumentLayout
      title="Contact Us"
      entity="Clan Urban (OPC) Private Limited"
      effectiveDate="Ranchi, Jharkhand, India"
      dateLabel="Registered Office"
      grievanceEmail="talktous@clanurban.in"
      topics={CONTACT_TOPICS}
    >
      <section
        id="hear-from-you"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">
          We&apos;d Love to Hear From You
        </h2>
        <p className="mt-3">
          Tanggy is a consumer-focused food brand owned and operated by Clan Urban (OPC) Private Limited. We value communication and welcome questions, feedback, suggestions and business enquiries relating to the Tanggy brand. Whether you are a visitor, customer, food business, vendor or potential business collaborator, please use the contact details below. Tanggy is a brand of the Company and is not a separate legal entity.
        </p>
      </section>

      <section id="general-enquiries" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          General Enquiries About Tanggy
        </h2>
        <p className="mt-3">
          For information about Tanggy, its food-related content, brand activities, website information or general enquiries, please contact:
        </p>
        <div className="mt-3 space-y-1.5">
          <p>
            <strong className="text-brand-text">Email:</strong>{" "}
            <a
              href="mailto:talktous@clanurban.in"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              talktous@clanurban.in
            </a>
          </p>
          <p>
            <strong className="text-brand-text">Company:</strong> Clan Urban (OPC) Private Limited (owner and operator of the Tanggy brand)
          </p>
        </div>
      </section>

      <section id="feedback-customer" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          Feedback and Customer Enquiries
        </h2>
        <p className="mt-3">
          We welcome feedback, suggestions and questions about the Tanggy brand and information published on this website. Please note that the current Tanggy website is intended to provide brand and food-related information. It does not currently accept or process online food orders, payments, delivery bookings or refund requests. If any ordering or transaction facility is introduced in the future, the applicable process and terms will be displayed separately. For feedback or general customer enquiries, email{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>{" "}
          and include a clear subject line with sufficient details.
        </p>
      </section>

      <section id="vendor-business" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          Vendor, Restaurant and Business Enquiries
        </h2>
        <p className="mt-3">
          Food businesses, vendors, restaurants and other organisations interested in discussing a potential association, content collaboration, business proposal or other opportunity relating to Tanggy may contact us at:
        </p>
        <p className="mt-3">
          <strong className="text-brand-text">Email:</strong>{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>
        </p>
        <p className="mt-3">
          Please include your business name, contact details and a brief description of your proposal. Any association will be subject to separate discussion and written terms, where applicable.
        </p>
      </section>

      <section id="tech-collaboration" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          Technology and Corporate Collaboration
        </h2>
        <p className="mt-3">
          For technology partnerships, software services, strategic collaborations, media enquiries or other corporate proposals concerning Tanggy or the Company&apos;s business activities, please write to{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>
          .
        </p>
      </section>

      <section id="privacy-protection" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          Privacy and Data Protection
        </h2>
        <p className="mt-3">
          For questions about personal information, privacy, consent, correction or deletion requests, or other data protection matters relating to this website, please contact{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>
          . Please also refer to the{" "}
          <Link
            href="/privacy-policy"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            Tanggy Privacy Policy &amp; Data Protection Notice
          </Link>{" "}
          for details about how personal information may be collected, used, stored and protected.
        </p>
      </section>

      <section id="grievance-redressal" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          Grievance Redressal
        </h2>
        <p className="mt-3">
          If you have a formal complaint concerning the Tanggy website, its published content, communications or handling of personal information, you may write to:
        </p>
        <p className="mt-3">
          <strong className="text-brand-text">Grievance Email:</strong>{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>
        </p>
        <p className="mt-3">
          Please describe the issue clearly and provide relevant details so that the Company can review and respond in accordance with applicable law and its published policies.
        </p>
      </section>

      <section
        id="contact-form"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm/60 p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">Contact Form</h2>
        <p className="mt-2">
          Submit an enquiry by providing the following information:
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-brand-text">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-brand-text">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-brand-text">
                Mobile Number (Optional)
              </label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-brand-text">
                Enquiry Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Feedback & Customer Enquiry">Feedback &amp; Customer Enquiry</option>
                <option value="Vendor & Business Enquiry">Vendor &amp; Business Enquiry</option>
                <option value="Technology & Corporate Collaboration">Technology &amp; Corporate Collaboration</option>
                <option value="Privacy & Data Protection">Privacy &amp; Data Protection</option>
                <option value="Grievance Redressal">Grievance Redressal</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-brand-text">
              Subject *
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief subject of your enquiry"
              className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-brand-text">
              Message *
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text outline-none transition-colors focus:border-brand-primary"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark"
          >
            Send Enquiry
          </button>

          {submitted && (
            <p className="text-sm font-medium text-brand-accent">
              Your email client has been opened with your enquiry details for{" "}
              talktous@clanurban.in.
            </p>
          )}
        </form>

        <p className="mt-4 text-xs leading-relaxed text-brand-text-muted">
          By submitting an enquiry, you acknowledge the applicable{" "}
          <Link
            href="/privacy-policy"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            Privacy Policy &amp; Data Protection Notice
          </Link>
          . Where separate consent is required for a particular purpose, it will be requested through an appropriate mechanism. Please do not submit passwords, OTPs, payment card credentials or unnecessary sensitive personal information through the contact form.
        </p>
      </section>

      <section
        id="talk-to-us"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-white p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">Talk To Us</h2>
        <p className="mt-3 font-bold text-brand-text">TANGGY</p>
        <div className="mt-2 space-y-1.5">
          <p>
            <strong className="text-brand-text">Registered Office:</strong> Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand 834002, India
          </p>
          <p>
            <strong className="text-brand-text">Company Website:</strong>{" "}
            <a
              href="https://www.clanurban.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              www.clanurban.in
            </a>
          </p>
          <p>
            <strong className="text-brand-text">Email:</strong>{" "}
            <a
              href="mailto:talktous@clanurban.in"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              talktous@clanurban.in
            </a>
          </p>
        </div>
      </section>

      <section id="connecting" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          We Look Forward to Connecting With You
        </h2>
        <p className="mt-3">
          Whether you would like to share feedback, ask a question or explore a business collaboration, we welcome your message.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
