"use client";

import Link from "next/link";
import { LegalDocumentLayout, type LegalTopic } from "./LegalDocumentLayout";

const TERMS_TOPICS: LegalTopic[] = [
  { id: "important-info", label: "Important Information" },
  { id: "introduction", label: "1. Introduction & Acceptance" },
  { id: "about-tanggy", label: "2. About Tanggy & Website" },
  { id: "definitions", label: "3. Definitions" },
  { id: "eligibility", label: "4. Eligibility & Lawful Use" },
  { id: "website-content", label: "5. Website Content & Info" },
  { id: "no-ordering", label: "6. No Online Ordering" },
  { id: "enquiries", label: "7. Enquiries & Communications" },
  { id: "intellectual-property", label: "8. Intellectual Property" },
  { id: "user-conduct", label: "9. User Conduct & Prohibited Use" },
  { id: "third-party-links", label: "10. Third-Party Links & Services" },
  { id: "privacy-data", label: "11. Privacy & Personal Data" },
  { id: "availability-security", label: "12. Availability & Security" },
  { id: "disclaimers", label: "13. Disclaimers" },
  { id: "limitation-liability", label: "14. Limitation of Liability" },
  { id: "indemnity", label: "15. Indemnity" },
  { id: "suspension", label: "16. Suspension of Access" },
  { id: "force-majeure", label: "17. Force Majeure" },
  { id: "changes", label: "18. Changes to These Terms" },
  { id: "governing-law", label: "19. Governing Law & Jurisdiction" },
  { id: "severability", label: "20. Severability" },
  { id: "entire-agreement", label: "21. Entire Agreement" },
  { id: "contact-info", label: "22. Company & Contact Info" },
];

export function TermsConditionsView() {
  return (
    <LegalDocumentLayout
      title="Terms & Conditions"
      entity="Clan Urban (OPC) Private Limited"
      effectiveDate="08 December 2026"
      grievanceEmail="talktous@clanurban.in"
      topics={TERMS_TOPICS}
    >
      <section
        id="important-info"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">
          Important Brand and Legal Entity Information
        </h2>
        <p className="mt-3">
          Tanggy is a brand owned and operated by Clan Urban (OPC) Private Limited (referred to in these Terms as the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;). Tanggy is a brand name and is not a separate legal entity. Any reference to &ldquo;Tanggy&rdquo; in these Terms means the Tanggy brand, its website and the digital content or communications made available by the Company. These Terms apply to Tanggy&apos;s current informational website. The website provides brand information and information about local and traditional food offerings. It does not currently accept or process food orders, payments, bookings or delivery requests. If the Company introduces such features in future, additional or revised terms will be published and presented before those services are made available.
        </p>
      </section>

      <section id="introduction" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          1. Introduction and Acceptance
        </h2>
        <p className="mt-3">
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern access to and use of the Tanggy website and the content, features and communication facilities made available through it by Clan Urban (OPC) Private Limited. By accessing or using the Tanggy website, you agree to comply with these Terms and applicable laws. If you do not agree, please discontinue use of the website. Where affirmative acceptance is required for a particular feature, the Company may obtain acceptance through a checkbox, button, electronic confirmation or another appropriate mechanism.
        </p>
        <p className="mt-3">
          These Terms should be read together with the{" "}
          <Link
            href="/privacy-policy"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            Tanggy Privacy Policy &amp; Data Protection Notice
          </Link>{" "}
          and any additional notice that applies to a specific feature. If a specific written agreement applies to a separate business relationship, that agreement will govern the subject it expressly covers, to the extent legally permissible.
        </p>
      </section>

      <section id="about-tanggy" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          2. About Tanggy and the Website
        </h2>
        <p className="mt-3">
          Tanggy is a consumer-facing brand of Clan Urban (OPC) Private Limited. Its website is intended to provide information about the Tanggy brand, local and traditional food offerings, food categories, brand updates and ways to contact or send enquiries to the Company. The website may contain informational pages, photographs, descriptions, articles, contact details, enquiry forms and links to third-party websites or social media pages. The website is not currently an online ordering, payment, restaurant booking or delivery platform. The Company may update, modify, suspend or discontinue website content or features for business, technical, security, maintenance or legal reasons.
        </p>
      </section>

      <section id="definitions" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">3. Definitions</h2>
        <div className="mt-3 space-y-2.5">
          <p>&ldquo;Tanggy&rdquo; means the brand owned and operated by Clan Urban (OPC) Private Limited.</p>
          <p>&ldquo;Company&rdquo; means Clan Urban (OPC) Private Limited, the legal entity that owns and operates the Tanggy brand and website.</p>
          <p>&ldquo;Website&rdquo; means the Tanggy website and the pages, content and features made available through it.</p>
          <p>&ldquo;User&rdquo; or &ldquo;you&rdquo; means any person who accesses or uses the Website.</p>
          <p>&ldquo;Content&rdquo; means text, photographs, graphics, logos, designs, descriptions, videos, articles and other material displayed on or made available through the Website.</p>
          <p>&ldquo;Personal Data&rdquo; means personal data as defined under applicable data protection law.</p>
          <p>&ldquo;Third-Party Services&rdquo; means websites, platforms, tools or services operated by persons other than the Company.</p>
        </div>
      </section>

      <section id="eligibility" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          4. Eligibility and Lawful Use
        </h2>
        <p className="mt-3">
          You may use the Website only for lawful purposes and in accordance with these Terms. If you submit information or communicate with the Company on behalf of a business or another person, you confirm that you are authorised to do so. You must provide accurate and non-misleading information when using contact or enquiry facilities. The Website is not intended to be used to submit unlawful, abusive, fraudulent, harmful or infringing material.
        </p>
      </section>

      <section id="website-content" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          5. Website Content and Information
        </h2>
        <p className="mt-3">
          The Company endeavours to keep the Website&apos;s content informative and reasonably current. Information about food categories, traditional dishes, products, ingredients, availability, prices or other offerings may be general, illustrative or subject to change. Unless expressly stated otherwise, content on the Website is provided for general information and brand communication. It is not an offer capable of acceptance to purchase a product, a confirmation of product availability, or a guarantee that a particular food item or service is available in a particular location.
        </p>
        <p className="mt-3">
          Photographs and visual representations are illustrative. Actual appearance, portion, colour, presentation or other characteristics may vary. Any specific product, ingredient, allergen, price, availability or food-safety information should be confirmed with the relevant seller or responsible business before relying on it. The Company may correct, update, remove or restrict content that it reasonably considers inaccurate, outdated, misleading, unlawful, infringing or inappropriate.
        </p>
      </section>

      <section id="no-ordering" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          6. No Online Ordering or Transaction Through the Current Website
        </h2>
        <p className="mt-3">
          The current Tanggy Website is informational. It does not presently provide a facility to place or confirm food orders, make payments, book deliveries, track orders or request refunds through the Website. A description, photograph, menu reference, price indication, contact detail or other content on the Website must not be interpreted as confirmation that an item is available for sale through the Website or that the Company has accepted an order. If a user contacts the Company to make an enquiry, the enquiry does not itself create a purchase contract or guarantee supply. Any future transaction, if offered, will be governed by the terms and disclosures specifically presented for that transaction.
        </p>
      </section>

      <section id="enquiries" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          7. Enquiries and Communications
        </h2>
        <p className="mt-3">
          The Website may provide contact details or enquiry facilities. By submitting an enquiry, you authorise the Company to use the information you provide to understand, respond to and manage that enquiry. You should submit only information relevant to your enquiry and should not send passwords, payment credentials, government identity documents or other sensitive information through a general contact form unless the Company specifically requests it through an appropriate secure process.
        </p>
        <p className="mt-3">
          The Company may decline to respond to messages that are abusive, unlawful, spam, irrelevant or appear to involve fraud or misuse. Submission of an enquiry does not create an obligation on the Company to provide a product, service, quotation or business relationship.
        </p>
      </section>

      <section id="intellectual-property" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          8. Intellectual Property and Brand Ownership
        </h2>
        <p className="mt-3">
          Unless otherwise stated, the Tanggy name and branding, Website design, logos, visual identity, text, graphics, photographs, layout, software and other content are owned by Clan Urban (OPC) Private Limited or used by it under licence. No ownership or licence is transferred to you by accessing the Website. Subject to applicable law, you may view and use Website content for personal, non-commercial and informational purposes.
        </p>
        <p className="mt-3">Without prior written permission from the Company, you must not:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-6">
          <li>Copy, reproduce, republish or commercially exploit Website content;</li>
          <li>Use the Tanggy name, logo, brand identity or other Company marks in a way that suggests sponsorship, affiliation or approval;</li>
          <li>Modify, distribute, sell, publicly display or create derivative works from protected content, except as permitted by law;</li>
          <li>Remove copyright, trademark or other proprietary notices;</li>
          <li>Reverse engineer, decompile or attempt to extract source code, except to the extent such restriction is prohibited by law; or</li>
          <li>Use Company intellectual property in a misleading, unlawful or infringing manner.</li>
        </ul>
        <p className="mt-3">
          Third-party names, trademarks, logos and content appearing on the Website remain the property of their respective owners.
        </p>
      </section>

      <section id="user-conduct" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          9. User Conduct and Prohibited Activities
        </h2>
        <p className="mt-3">When using the Website, you must not:</p>
        <ol className="mt-2 list-decimal space-y-1.5 pl-6">
          <li>Use the Website for any unlawful, fraudulent or misleading purpose;</li>
          <li>Submit false identity, contact or enquiry information;</li>
          <li>Attempt unauthorised access to the Website, its hosting environment or related systems;</li>
          <li>Introduce malware, malicious code or harmful content;</li>
          <li>Interfere with the security, operation or availability of the Website;</li>
          <li>Scrape, harvest or extract Website data through unauthorised automated means;</li>
          <li>Use the Website to transmit spam, threats, harassment, defamatory material or content that infringes another person&apos;s rights;</li>
          <li>Impersonate another person or falsely claim an association with Tanggy or the Company; or</li>
          <li>Circumvent technical restrictions or misuse any contact or enquiry facility.</li>
        </ol>
        <p className="mt-3">
          The Company may investigate suspected misuse and take proportionate action, including restricting access, removing submitted material where applicable or reporting unlawful conduct to the appropriate authorities.
        </p>
      </section>

      <section id="third-party-links" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          10. Third-Party Links and Services
        </h2>
        <p className="mt-3">
          The Website may include links to third-party websites, social media pages, maps or other external services for convenience or information. Such links do not necessarily constitute an endorsement, approval or guarantee by the Company.
        </p>
        <p className="mt-3">
          Third-party services are operated independently and may be governed by their own terms, privacy policies and practices. The Company does not control independent third-party websites and is not responsible for their content, availability, security or privacy practices, except to the extent responsibility is imposed by applicable law.
        </p>
      </section>

      <section id="privacy-data" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          11. Privacy and Personal Data
        </h2>
        <p className="mt-3">
          The Company&apos;s collection and processing of personal data in connection with the Tanggy Website are described in the separate{" "}
          <Link
            href="/privacy-policy"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            Tanggy Privacy Policy &amp; Data Protection Notice
          </Link>
          .
        </p>
        <p className="mt-3">
          The Privacy Policy explains, among other things, what information may be collected, the purposes of processing, use of cookies and similar technologies, sharing with service providers, retention, security measures and how applicable privacy rights may be exercised.
        </p>
        <p className="mt-3">
          By using the Website, you acknowledge that you have been given access to the Privacy Policy. Where consent is required by applicable law, the Company will obtain it through an appropriate mechanism. Mere access to or continued browsing of the Website will not be treated as consent where affirmative consent is legally required.
        </p>
      </section>

      <section id="availability-security" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          12. Website Availability and Security
        </h2>
        <p className="mt-3">
          The Company takes reasonable steps to maintain the Website&apos;s availability and security. However, uninterrupted or error-free access cannot be guaranteed. The Website may be temporarily unavailable due to maintenance, network or hosting interruptions, software issues, cybersecurity events, third-party outages or circumstances beyond the Company&apos;s reasonable control.
        </p>
        <p className="mt-3">
          The Company may take steps to maintain, update, secure or restore the Website and may suspend access where reasonably necessary for maintenance, security, operational or legal reasons.
        </p>
        <p className="mt-3">
          Users must not attempt to bypass security controls or interfere with the Website&apos;s technical systems.
        </p>
      </section>

      <section id="disclaimers" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          13. Disclaimers and Informational Purpose
        </h2>
        <p className="mt-3">
          To the extent permitted by applicable law, Website content is provided on an informational basis and without a guarantee that it will be complete, current, uninterrupted or suitable for every user&apos;s particular purpose.
        </p>
        <p className="mt-3">
          The Company takes reasonable care in preparing and maintaining content but does not warrant that every description, image, reference or external link will always be free from error. Users should independently verify information that is important to their decisions.
        </p>
        <p className="mt-3">
          Nothing in these Terms excludes or limits any representation, warranty, duty or consumer right that cannot lawfully be excluded or limited.
        </p>
      </section>

      <section id="limitation-liability" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          14. Limitation of Liability
        </h2>
        <p className="mt-3">
          To the extent permitted by applicable law, the Company will not be liable for indirect or consequential loss that is not reasonably foreseeable and arises from circumstances outside the Company&apos;s legal responsibility.
        </p>
        <p className="mt-3">Nothing in these Terms shall:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-6">
          <li>Exclude or limit liability that cannot legally be excluded or limited;</li>
          <li>Restrict statutory consumer or privacy rights;</li>
          <li>Remove any remedy available under applicable law;</li>
          <li>Exclude liability for fraud, wilful misconduct or other matters where exclusion is prohibited; or</li>
          <li>Relieve the Company of obligations arising from its own acts, omissions or legal role.</li>
        </ul>
        <p className="mt-3">
          The Company&apos;s responsibility in any particular matter will be assessed in light of the actual facts, its role and applicable law.
        </p>
      </section>

      <section id="indemnity" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">15. Indemnity</h2>
        <p className="mt-3">
          To the extent permitted by applicable law, a user may be responsible for losses, claims or liabilities arising directly from that user&apos;s unlawful conduct, fraud, wilful misconduct or material breach of these Terms. Nothing in this clause requires a consumer to indemnify the Company for matters for which the Company is legally responsible or restricts any right that cannot lawfully be restricted.
        </p>
      </section>

      <section id="suspension" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          16. Suspension or Restriction of Access
        </h2>
        <p className="mt-3">
          The Company may suspend, restrict or block access to the Website or a particular feature where reasonably necessary due to suspected fraud, security threats, unlawful activity, material breach of these Terms, misuse of the Website or a legal or regulatory direction. Where appropriate and legally permissible, the Company may provide notice or an opportunity to address the issue. Any action will be proportionate to the circumstances and will not remove accrued statutory rights.
        </p>
      </section>

      <section id="force-majeure" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">17. Force Majeure</h2>
        <p className="mt-3">
          The Company will not be responsible for delay or failure to perform an obligation where the delay or failure is caused by events beyond its reasonable control, including natural disasters, extreme weather, public health emergencies, government restrictions, civil disturbances, war, terrorism, major telecommunications or infrastructure failures, widespread power or network outages or comparable events. The Company will take reasonable steps to minimise disruption and restore affected Website services. This clause does not remove obligations that cannot legally be excluded.
        </p>
      </section>

      <section id="changes" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          18. Changes to These Terms
        </h2>
        <p className="mt-3">
          The Company may revise these Terms to reflect changes in the Tanggy brand, Website content or features, business operations, technology, security requirements or applicable laws.
        </p>
        <p className="mt-3">
          The revised Terms will be published on the Tanggy Website with an updated effective date or version. Where required by law, the Company will provide appropriate notice or obtain fresh acceptance. Users are encouraged to review these Terms periodically.
        </p>
      </section>

      <section id="governing-law" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          19. Governing Law and Jurisdiction
        </h2>
        <p className="mt-3">
          These Terms will be governed by the laws of India. Subject to applicable consumer protection laws and the jurisdiction of competent statutory authorities, disputes arising in connection with these Terms will be subject to the jurisdiction of competent courts in Ranchi, Jharkhand. Nothing in this clause restricts a consumer from exercising a statutory right to approach a competent Consumer Commission or other authority.
        </p>
      </section>

      <section id="severability" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">20. Severability</h2>
        <p className="mt-3">
          If any provision of these Terms is held invalid, unlawful or unenforceable, the remaining provisions will continue to apply to the extent legally permissible. The affected provision will be interpreted or modified only to the extent necessary to make it enforceable, where legally permitted.
        </p>
      </section>

      <section id="entire-agreement" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          21. Entire Agreement
        </h2>
        <p className="mt-3">
          These Terms, together with the Tanggy Privacy Policy &amp; Data Protection Notice and any applicable notices displayed for specific Website features, constitute the terms governing use of the Tanggy Website. These public Website Terms do not replace a separate written agreement entered into by Clan Urban (OPC) Private Limited with a vendor, supplier, business partner, service provider or other contracting party. Any future ordering, payment, delivery or other transactional service will be subject to additional or revised terms presented for that service.
        </p>
      </section>

      <section id="contact-info" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">
          22. Company and Contact Information
        </h2>
        <p className="mt-3">
          For questions, concerns or communications relating to these Terms or the Tanggy Website, please contact:
        </p>
        <p className="mt-3 font-semibold text-brand-text">
          Grievance / Contact Email:{" "}
          <a
            href="mailto:talktous@clanurban.in"
            className="text-brand-primary underline-offset-4 hover:underline"
          >
            talktous@clanurban.in
          </a>
        </p>
        <p className="mt-2 font-medium text-brand-text">
          Registered Office: Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand &ndash; 834002, India
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
