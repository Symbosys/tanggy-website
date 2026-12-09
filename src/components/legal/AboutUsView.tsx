"use client";

import { LegalDocumentLayout, type LegalTopic } from "./LegalDocumentLayout";

const ABOUT_TOPICS: LegalTopic[] = [
  { id: "building-experiences", label: "Building Better Experiences" },
  { id: "who-we-are", label: "Who We Are" },
  { id: "business-verticals", label: "Our Business Verticals" },
  { id: "vision-mission", label: "Our Vision and Mission" },
  { id: "technology-approach", label: "Our Technology Approach" },
  { id: "our-commitment", label: "Our Commitment" },
  { id: "building-for-india", label: "Building for India" },
  { id: "our-journey", label: "Our Journey" },
  { id: "build-together", label: "Let's Build Together" },
  { id: "company-info", label: "Company Information" },
];

export function AboutUsView() {
  return (
    <LegalDocumentLayout
      title="About Us"
      entity="Clan Urban (OPC) Private Limited"
      effectiveDate="19 October 2026"
      dateLabel="Established"
      grievanceEmail="talktous@clanurban.in"
      topics={ABOUT_TOPICS}
    >
      <section
        id="building-experiences"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
      >
        <p className="text-sm font-semibold italic text-brand-primary">
          Connecting Businesses. Empowering Communities. Building Digital Experiences.
        </p>
        <h2 className="mt-2 text-xl font-bold text-brand-text">
          Building Better Food and Digital Commerce Experiences
        </h2>
        <p className="mt-3">
          Clan Urban (OPC) Private Limited is an India-based, technology-driven company focused on building digital platforms and business solutions that simplify how people discover, access and experience food and related services. We believe technology can make everyday services more accessible, convenient and organised by connecting consumers, businesses and service partners through efficient digital ecosystems. Through our operating brands, including Clan Fresh and Tanggy, we aim to develop customer-focused food and commerce experiences supported by technology, operational efficiency and reliable service delivery.
        </p>
      </section>

      <section id="who-we-are" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Who We Are</h2>
        <p className="mt-3">
          Clan Urban brings traditional businesses and modern technology together. We focus on developing digital platforms that connect customers with food businesses, vendors, restaurants and service partners. Our approach combines technology, business operations and customer experience to create practical solutions for the evolving needs of India&apos;s food and digital commerce markets. We aim to build scalable business models that support local businesses while making products and services easier for customers to discover and access. Clan Urban (OPC) Private Limited is the legal entity that owns and operates its business brands. Tanggy is one of the consumer-facing brands of Clan Urban (OPC) Private Limited; it is a brand of the Company and not a separate legal entity.
        </p>
      </section>

      <section id="business-verticals" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Our Business Verticals</h2>

        <h3 className="mt-4 text-base font-bold text-brand-text">
          CLAN FRESH &mdash; Fresh Food. Smarter Access.
        </h3>
        <p className="mt-2">
          Clan Fresh focuses on making fresh food products more accessible through a technology-enabled platform connecting customers with local food vendors and delivery services. Its approach is centred on convenience, product availability, vendor connectivity and organised delivery operations.
        </p>

        <h3 className="mt-5 text-base font-bold text-brand-text">
          TANGGY &mdash; Celebrating Food, Taste and Tradition.
        </h3>
        <p className="mt-2">
          Tanggy is a consumer-focused food brand of Clan Urban (OPC) Private Limited, built around local and traditional food experiences. The brand aims to bring regional food choices, familiar flavours and popular food offerings closer to consumers through a modern digital presence.
        </p>
      </section>

      <section id="vision-mission" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Our Vision and Mission</h2>
        <p className="mt-3">
          To build a trusted and scalable technology-driven business ecosystem that connects consumers, local businesses and service partners across India. We envision a future where technology simplifies access to everyday products and services while creating opportunities for local businesses to grow.
        </p>
        <p className="mt-3">Our mission is to:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-6">
          <li>Develop accessible and user-friendly digital platforms.</li>
          <li>Connect consumers with local vendors and food businesses.</li>
          <li>Support local businesses through technology and digital reach.</li>
          <li>Improve service coordination and operational efficiency.</li>
          <li>Build reliable customer experiences.</li>
          <li>Encourage innovation and responsible business practices.</li>
          <li>Expand our business ecosystem across emerging Indian markets.</li>
        </ul>
      </section>

      <section id="technology-approach" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Our Technology Approach</h2>
        <p className="mt-3">
          Technology is central to how we build and operate our business ecosystem. We focus on developing and improving digital systems that support:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-6">
          <li>Customer applications and digital interfaces.</li>
          <li>Vendor and restaurant partner platforms.</li>
          <li>Delivery partner applications.</li>
          <li>Business administration and management systems.</li>
          <li>Order and service management.</li>
          <li>Payment and transaction coordination.</li>
          <li>Operational reporting and analytics.</li>
          <li>Data protection and information security.</li>
        </ul>
        <p className="mt-3">
          Our objective is to use technology not merely as a digital interface, but as a foundation for efficient and scalable business operations.
        </p>
      </section>

      <section id="our-commitment" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Our Commitment</h2>
        <p className="mt-3">
          At Clan Urban, we believe sustainable growth comes from responsible operations, transparency and continuous improvement. We are committed to:
        </p>
        <div className="mt-3 space-y-2.5">
          <p>
            <strong className="text-brand-text">Customer Experience:</strong> Creating simple, accessible and convenient digital experiences.
          </p>
          <p>
            <strong className="text-brand-text">Business Partnerships:</strong> Building meaningful relationships with vendors, restaurants and service partners.
          </p>
          <p>
            <strong className="text-brand-text">Technology and Innovation:</strong> Continuously improving our digital infrastructure and operational capabilities.
          </p>
          <p>
            <strong className="text-brand-text">Trust and Transparency:</strong> Maintaining clear business practices and responsible communication.
          </p>
          <p>
            <strong className="text-brand-text">Data Protection:</strong> Respecting user privacy and implementing appropriate information security safeguards.
          </p>
          <p>
            <strong className="text-brand-text">Quality and Responsibility:</strong> Encouraging responsible food handling, service standards and operational practices across our business ecosystem.
          </p>
        </div>
      </section>

      <section id="building-for-india" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Building for India</h2>
        <p className="mt-3">
          India&apos;s food and commerce sectors are evolving rapidly. Local businesses, regional food providers and consumers increasingly need accessible digital solutions. Clan Urban aims to contribute to this transformation by building technology-enabled business models that connect local supply with consumer demand. Our focus is on developing scalable solutions, strengthening business partnerships and creating meaningful digital experiences across emerging markets.
        </p>
      </section>

      <section id="our-journey" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Our Journey</h2>
        <p className="mt-3">
          Clan Urban was established on 19 October 2026 with the objective of developing technology-driven business opportunities and building a connected digital commerce ecosystem. Since its inception, the Company&apos;s focus has been on developing its business platforms, operational capabilities and consumer-facing brands. We believe in growing through continuous learning, innovation, execution and long-term business relationships.
        </p>
      </section>

      <section id="build-together" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-brand-text">Let&apos;s Build Together</h2>
        <p className="mt-3">
          We welcome customers, vendors, restaurants, delivery partners, technology providers and business collaborators who share our vision of building better digital commerce experiences. Whether you are looking to explore our brands, become a business partner or collaborate with us, we would be glad to connect.
        </p>
      </section>

      <section
        id="company-info"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">Company Information</h2>
        <p className="mt-3 font-bold text-brand-text">CLAN URBAN (OPC) PRIVATE LIMITED</p>
        <div className="mt-2 space-y-1.5">
          <p>
            Website:{" "}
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
            Email:{" "}
            <a
              href="mailto:talktous@clanurban.in"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              talktous@clanurban.in
            </a>
          </p>
          <p>
            Registered Office: Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand 834002, India
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
