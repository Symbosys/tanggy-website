"use client";

import { LegalDocumentLayout, type LegalTopic } from "./LegalDocumentLayout";

const POLICY_TOPICS: LegalTopic[] = [
  { id: "important-info", label: "Important Information" },
  { id: "introduction", label: "1. Introduction" },
  { id: "about-tanggy", label: "2. About Tanggy & Company" },
  { id: "definitions", label: "3. Definitions" },
  { id: "role-of-company", label: "4. Role of the Company" },
  { id: "personal-data", label: "5. Personal Data We Collect" },
  { id: "purposes", label: "6. Purposes of Use" },
  { id: "lawful-basis", label: "7. Lawful Basis & Consent" },
  { id: "consent-management", label: "8. Consent Management" },
  { id: "cookies", label: "9. Cookies & Technologies" },
  { id: "other-tracking", label: "10. Other Website Tracking" },
  { id: "location-info", label: "11. Location Information" },
  { id: "sharing-disclosure", label: "12. Sharing & Disclosure" },
  { id: "third-party", label: "13. Third-Party Websites" },
  { id: "data-processors", label: "14. Data Processors & Safeguards" },
  { id: "international-transfers", label: "15. International Data Transfers" },
  { id: "data-retention", label: "16. Data Retention" },
  { id: "data-deletion", label: "17. Data Deletion & Anonymisation" },
  { id: "privacy-rights", label: "18. Privacy Rights & Requests" },
  { id: "childrens-data", label: "19. Children's Personal Data" },
  { id: "data-security", label: "20. Data Security" },
  { id: "data-breach", label: "21. Data Breach & Incidents" },
  { id: "marketing", label: "22. Marketing Communications" },
  { id: "automated-processing", label: "23. Automated Processing" },
  { id: "user-responsibilities", label: "24. User Responsibilities" },
  { id: "grievance-contact", label: "25. Grievance Redressal" },
  { id: "changes", label: "26. Changes to This Policy" },
  { id: "applicable-law", label: "27. Applicable Law" },
  { id: "declaration", label: "28. Declaration" },
];

export function PrivacyPolicyView() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy & Data Protection Notice"
      entity="Clan Urban (OPC) Private Limited"
      effectiveDate="08 December 2026"
      grievanceEmail="talktous@clanurban.in"
      topics={POLICY_TOPICS}
    >
            <section
              id="important-info"
              className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
            >
              <h2 className="text-xl font-bold text-brand-text">
                Important Brand and Company Information
              </h2>
              <p className="mt-3">
                Tanggy is a consumer-facing brand owned and operated by Clan Urban (OPC) Private Limited (referred to in this Policy as the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;). References to &ldquo;Tanggy&rdquo; mean the Tanggy brand, its website and digital presence operated by the Company. Tanggy is not a separate legal entity. This Policy is prepared for Tanggy&apos;s current informational website and related digital communications. The website may present information about local and traditional food offerings, food categories, brand information and ways to contact or enquire with Tanggy. The website does not currently itself accept or process food orders or payments. If ordering, payment, delivery or other transactional features are introduced, this Policy and the relevant user notices will be updated before those features are launched, as required by law.
              </p>
            </section>

            <section id="introduction" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">1. Introduction</h2>
              <p className="mt-3">
                Clan Urban (OPC) Private Limited is committed to respecting the privacy and protecting the personal data of individuals who visit or interact with Tanggy&apos;s website and digital channels. This Privacy Policy and Data Protection Notice explains what information may be collected, why it may be used, how it may be protected, when it may be shared and how individuals may exercise applicable privacy rights.
              </p>
              <p className="mt-3">This Policy applies, as relevant, to:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>Visitors and users of the Tanggy website and digital pages;</li>
                <li>Individuals who submit an enquiry, feedback, review or contact form;</li>
                <li>Individuals who communicate with Tanggy through email, telephone or other published contact channels;</li>
                <li>Business representatives, prospective partners, suppliers or service providers who contact Tanggy or the Company; and</li>
                <li>Other individuals whose personal data is processed in connection with Tanggy&apos;s website or related business communications.</li>
              </ul>
              <p className="mt-3">
                Access to this Policy does not itself constitute consent to optional processing. Where consent is required by applicable law, the Company will seek it through an appropriate affirmative mechanism.
              </p>
            </section>

            <section id="about-tanggy" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">2. About Tanggy and the Company</h2>
              <p className="mt-3">
                Tanggy is a brand of Clan Urban (OPC) Private Limited. Tanggy&apos;s current digital presence is intended to provide information about the brand and local or traditional food offerings, and to enable visitors to contact the brand or submit enquiries. The Company may use a website, content management tools, hosting infrastructure, analytics or security tools, email and communication systems, and other technology services to operate and maintain Tanggy&apos;s digital presence.
              </p>
              <p className="mt-3 font-medium text-brand-text">
                Legal entity: Clan Urban (OPC) Private Limited, Registered office: Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand &ndash; 834002, India.
              </p>
            </section>

            <section id="definitions" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">3. Definitions</h2>
              <div className="mt-3 space-y-2.5">
                <p>&ldquo;Personal Data&rdquo; means information about an individual who is identifiable by or in relation to that information, as defined under applicable law.</p>
                <p>&ldquo;Data Principal&rdquo; or &ldquo;individual&rdquo; means the person to whom personal data relates, where that terminology applies under law.</p>
                <p>&ldquo;Data Fiduciary&rdquo; means the person or entity that determines the purpose and means of processing personal data under applicable data protection law.</p>
                <p>&ldquo;Data Processor&rdquo; means a person or entity that processes personal data on behalf of the Company.</p>
                <p>&ldquo;Processing&rdquo; includes collection, recording, organisation, storage, use, disclosure, sharing, updating, erasure or destruction of personal data.</p>
                <p>&ldquo;Cookies&rdquo; and &ldquo;tracking technologies&rdquo; include browser identifiers, pixels, tags, analytics scripts, web beacons, local storage and similar technologies.</p>
              </div>
            </section>

            <section id="role-of-company" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">4. Role of the Company</h2>
              <p className="mt-3">
                For personal data processed to operate Tanggy&apos;s website, respond to enquiries, manage communications, maintain security and conduct the Company&apos;s own business activities, Clan Urban (OPC) Private Limited will generally determine the purposes and means of processing and act as the Data Fiduciary, where that concept applies. The Company may engage third-party service providers to process information on its behalf. Such providers will be expected to act only on authorised instructions and subject to appropriate safeguards and contractual arrangements. The Company&apos;s role for any future service or third-party arrangement will depend on the actual activity and applicable agreements.
              </p>
            </section>

            <section id="personal-data" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">5. Personal Data We May Collect</h2>
              <p className="mt-3">
                The information collected depends on how an individual interacts with Tanggy. The Company does not intend to collect information that is unnecessary for the relevant purpose.
              </p>

              <h3 className="mt-4 text-base font-semibold text-brand-text">5.1 Information provided directly</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>Name and contact details, such as mobile number or email address, if submitted;</li>
                <li>The content of enquiries, messages, feedback, complaints or other communications;</li>
                <li>Business or organisation details where an individual contacts Tanggy in a professional capacity; and</li>
                <li>Any other information an individual voluntarily includes in a form or communication.</li>
              </ul>

              <h3 className="mt-4 text-base font-semibold text-brand-text">5.2 Website and device information</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>IP address and approximate network or location information derived from it;</li>
                <li>Browser type and version, device type and operating system;</li>
                <li>Pages or content viewed, date and time of access, referral source and interaction data;</li>
                <li>Cookie preferences, technical error information and website performance data; and</li>
                <li>Security, diagnostic and server log information.</li>
              </ul>

              <h3 className="mt-4 text-base font-semibold text-brand-text">5.3 Information from service providers</h3>
              <p className="mt-2">
                The Company may receive limited technical, analytics, security or communication information from providers that support the website, where enabled and permitted. The Company will use such information for the purposes described in this Policy and subject to applicable requirements.
              </p>

              <h3 className="mt-4 text-base font-semibold text-brand-text">5.4 Information not currently collected for Tanggy website transactions</h3>
              <p className="mt-2">
                Tanggy&apos;s website does not currently accept food orders or payments. Accordingly, the current website is not intended to collect payment card details, payment credentials, order histories, delivery addresses for fulfilment, rider location data or vendor settlement details for Tanggy transactions. If the Company introduces transactional functionality, it will provide appropriate disclosures and update this Policy.
              </p>
            </section>

            <section id="purposes" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">6. Purposes for Which We Use Information</h2>
              <p className="mt-3">The Company may process personal data, as permitted by law, for the following purposes:</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>To operate, display, maintain and improve Tanggy&apos;s website and digital content;</li>
                <li>To respond to enquiries, requests, feedback and complaints;</li>
                <li>To communicate information requested by an individual and manage business correspondence;</li>
                <li>To maintain website availability, diagnose errors and improve performance;</li>
                <li>To protect the website, users and the Company against fraud, spam, misuse and security threats;</li>
                <li>To understand aggregate website usage and measure content or campaign performance, where enabled and lawfully configured;</li>
                <li>To send brand updates or promotional communications where permitted and, where required, with consent; and</li>
                <li>To comply with applicable legal obligations, respond to lawful requests and establish, exercise or defend legal claims.</li>
              </ul>
            </section>

            <section id="lawful-basis" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">7. Lawful Basis and Consent</h2>
              <p className="mt-3">
                The Company will process personal data only where an applicable legal basis permits it. Depending on the activity and the law in force, this may include an individual&apos;s consent, processing for a legally recognised legitimate or permitted use, compliance with a legal obligation, or another basis expressly allowed by applicable law. Where consent is required, the Company will provide relevant information about the data, purpose and manner of processing and how consent may be withdrawn. Silence, inactivity or continued browsing will not be treated as consent where affirmative consent is legally required.
              </p>
            </section>

            <section id="consent-management" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">8. Consent Management and Withdrawal</h2>
              <p className="mt-3">
                Where processing is based on consent, an individual may withdraw consent through the mechanism made available for that purpose or by contacting the Company at the details in this Policy. The Company may maintain records of consent and withdrawal, including the relevant purpose and date, where appropriate.
              </p>
              <p className="mt-3">
                Withdrawal will not affect the lawfulness of processing carried out before withdrawal. After withdrawal, the Company will stop or restrict the relevant processing as required by law, unless another lawful basis permits continued processing. Some website features may not function if the information or permission is necessary for them.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">9. Cookies and Similar Technologies</h2>
              <p className="mt-3">
                Tanggy&apos;s website may use cookies and similar technologies to support essential functionality, remember preferences, maintain security and, where enabled, understand website performance or measure marketing.
              </p>

              <h3 className="mt-4 text-base font-semibold text-brand-text">9.1 Types of cookies</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>
                  <strong className="text-brand-text">Strictly necessary cookies:</strong> support essential website operation, security, session management and preference storage.
                </li>
                <li>
                  <strong className="text-brand-text">Functional cookies:</strong> remember choices such as language or display preferences.
                </li>
                <li>
                  <strong className="text-brand-text">Analytics and performance cookies:</strong> help understand traffic, navigation, usage patterns and technical performance.
                </li>
                <li>
                  <strong className="text-brand-text">Marketing or advertising cookies:</strong> where enabled, help measure campaign interactions, conversions or advertising frequency.
                </li>
              </ul>
              <p className="mt-3">
                Optional analytics, functional or marketing cookies will be activated only in accordance with applicable consent requirements and the choices presented through the website&apos;s cookie controls. The actual cookies used will depend on the website&apos;s configuration.
              </p>

              <h3 className="mt-4 text-base font-semibold text-brand-text">9.2 Managing cookie preferences</h3>
              <p className="mt-2">
                Where a cookie preference tool is implemented, visitors may be offered options such as accepting all cookies, rejecting optional cookies or managing categories. Visitors may also control or delete cookies through browser settings. Blocking certain cookies may affect website functionality.
              </p>
            </section>

            <section id="other-tracking" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">10. Other Website Tracking and Technical Technologies</h2>
              <p className="mt-3">
                Depending on the website configuration, the Company may use pixels, web beacons, analytics scripts, tags, local or session storage and server logs for website functionality, security, troubleshooting, aggregate measurement and authorised campaign measurement.
              </p>
              <p className="mt-3">
                Server logs may record information such as IP address, access time, requested page, browser or operating system details, response status and security events. The Company will not knowingly permit unauthorised or undisclosed tracking scripts to collect personal data. Optional tracking technologies will respect applicable consent requirements and user preferences.
              </p>
            </section>

            <section id="location-info" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">11. Location Information</h2>
              <p className="mt-3">
                The current Tanggy informational website does not require continuous or background GPS location access to browse its content. A visitor may voluntarily provide a location or area in an enquiry so that the Company can understand the request or respond appropriately. If a future Tanggy feature requires device location, the Company will explain the purpose and request the relevant device permission where required. Location collection will be limited to what is reasonably necessary and permitted by law.
              </p>
            </section>

            <section id="sharing-disclosure" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">12. Sharing and Disclosure of Personal Data</h2>
              <p className="mt-3">
                The Company may share limited personal data where necessary for the purposes described in this Policy, including with:
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>Website hosting, cloud infrastructure and technical maintenance providers;</li>
                <li>Email, messaging, contact-form and customer communication providers;</li>
                <li>Security, anti-spam, analytics and website performance providers, where used;</li>
                <li>Professional advisers, auditors or consultants who are subject to confidentiality obligations;</li>
                <li>Governmental, regulatory, law-enforcement or other authorities where disclosure is required by law or valid legal process; and</li>
                <li>A successor or relevant party in connection with a proposed or completed restructuring, merger, acquisition or transfer, subject to applicable law and safeguards.</li>
              </ul>
              <p className="mt-3">
                The Company will seek to limit sharing to information reasonably necessary for the relevant purpose and apply appropriate contractual, confidentiality and security safeguards. The Company does not knowingly sell personal data to third parties for their independent commercial use.
              </p>
            </section>

            <section id="third-party" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">13. Third-Party Websites and Services</h2>
              <p className="mt-3">
                Tanggy&apos;s website may contain links to third-party websites, social media pages or services. Those third parties operate under their own privacy policies and terms. The Company does not control independent websites and is not responsible for their privacy practices. Visitors should review the relevant third-party notices before providing information to them.
              </p>
            </section>

            <section id="data-processors" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">14. Data Processors and Service Provider Safeguards</h2>
              <p className="mt-3">
                Where a service provider processes personal data on behalf of the Company, the Company will take appropriate steps, proportionate to the nature of the service and information, to require that the provider:
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>Processes personal data only for authorised purposes and on documented instructions;</li>
                <li>Maintains confidentiality and restricts access to authorised personnel;</li>
                <li>Implements appropriate technical and organisational security measures;</li>
                <li>Notifies the Company of relevant security incidents as required by contract or law; and</li>
                <li>Returns or deletes information when the engagement ends or when required, subject to lawful retention obligations.</li>
              </ul>
            </section>

            <section id="international-transfers" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">15. International Data Transfers</h2>
              <p className="mt-3">
                Some service providers may store or process information outside India depending on their infrastructure and service arrangements. Where personal data is transferred outside India, the Company will comply with applicable Indian legal requirements, including restrictions, conditions or government notifications in force, and will implement appropriate safeguards where required.
              </p>
            </section>

            <section id="data-retention" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">16. Data Retention</h2>
              <p className="mt-3">
                The Company will retain personal data only for as long as reasonably necessary for the purpose for which it was collected, subject to applicable legal, regulatory, accounting, security and dispute-resolution requirements. Retention may depend on the type of information, the nature of the enquiry or relationship, legal obligations and applicable limitation periods. The Company will establish and apply appropriate retention periods for relevant categories of information.
              </p>
            </section>

            <section id="data-deletion" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">17. Data Deletion and Anonymisation</h2>
              <p className="mt-3">
                When personal data is no longer required for a lawful purpose, the Company will take appropriate steps to delete, erase or anonymise it, subject to legal retention requirements. This may include removing information from active systems, deleting unnecessary enquiry records, disabling accounts where relevant and applying deletion schedules to backups. Certain records may be retained where permitted or required by law.
              </p>
            </section>

            <section id="privacy-rights" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">18. Privacy Rights and How to Make a Request</h2>
              <p className="mt-3">
                Subject to applicable law and its commencement, individuals may have rights in relation to their personal data, which may include:
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-6">
                <li>The right to obtain information about personal data being processed and related processing activities;</li>
                <li>The right to request correction or completion of inaccurate or incomplete personal data;</li>
                <li>The right to request erasure where legal conditions are met and retention is not otherwise required;</li>
                <li>The right to withdraw consent where processing is based on consent;</li>
                <li>The right to raise a grievance through the Company&apos;s grievance mechanism; and</li>
                <li>The right to nominate another person where recognised under applicable law.</li>
              </ul>
              <p className="mt-3">
                To submit a privacy request, contact the Company using the grievance email in Section 25. The Company may request reasonable information to verify identity and authority. Requests will be handled within timelines prescribed by applicable law.
              </p>
            </section>

            <section id="childrens-data" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">19. Children&apos;s Personal Data</h2>
              <p className="mt-3">
                Tanggy&apos;s website is not intended to knowingly solicit personal data from children in circumstances where parental or lawful guardian consent is required. Where applicable law requires verifiable parental or guardian consent, the Company will implement an appropriate mechanism before processing the relevant personal data. The Company will not knowingly undertake tracking, behavioural monitoring or targeted advertising directed at children where prohibited by law.
              </p>
            </section>

            <section id="data-security" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">20. Data Security</h2>
              <p className="mt-3">
                The Company will implement reasonable technical and organisational safeguards, appropriate to the nature of the information and risks, to protect personal data against unauthorised access, use, alteration, disclosure, loss or destruction. Depending on the systems used, safeguards may include access controls, privileged-account protection, encryption where appropriate, secure authentication, hosting and database security, backups, logging, vulnerability remediation, confidentiality obligations and secure deletion procedures.
              </p>
              <p className="mt-3">
                No website, system or method of electronic transmission can be guaranteed to be completely secure. Individuals should use care when transmitting personal information and should contact the Company if they suspect misuse of information submitted to Tanggy.
              </p>
            </section>

            <section id="data-breach" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">21. Data Breach and Security Incidents</h2>
              <p className="mt-3">
                The Company will maintain appropriate procedures to identify, assess, contain and respond to suspected or actual personal data breaches and other security incidents. These may include unauthorised access, accidental disclosure, loss of a device, compromise of a database or exposure of access credentials.
              </p>
              <p className="mt-3">
                Depending on the incident and applicable law, the Company may investigate and document the incident, take containment and corrective measures, preserve relevant evidence, and notify affected individuals or authorities within the applicable timelines and manner.
              </p>
            </section>

            <section id="marketing" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">22. Marketing and Commercial Communications</h2>
              <p className="mt-3">
                The Company may send responses to enquiries and communications that an individual has requested. Tanggy may also send brand news, updates or promotional communications where permitted by applicable law and, where required, after obtaining consent. Individuals may opt out of promotional communications through an unsubscribe or preference mechanism, or by contacting the Company. Opting out of promotional messages will not prevent essential replies to an active enquiry or other communications that may lawfully be sent.
              </p>
            </section>

            <section id="automated-processing" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">23. Automated Processing and Analytics</h2>
              <p className="mt-3">
                The Company may use analytics and automated tools to understand website performance, detect spam or misuse, maintain security and improve digital content. Tanggy&apos;s current informational website is not intended to make decisions about individuals that produce legal or similarly significant effects. If such processing is introduced, the Company will assess and comply with applicable legal requirements and provide any required notice.
              </p>
            </section>

            <section id="user-responsibilities" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">24. User Responsibilities</h2>
              <p className="mt-3">
                Individuals should provide accurate information when contacting Tanggy, avoid submitting unnecessary personal or sensitive information through general enquiry forms, keep their email and communication accounts secure, and notify the Company if they believe information submitted to Tanggy has been misused.
              </p>
            </section>

            <section id="grievance-contact" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">25. Grievance Redressal and Contact</h2>
              <p className="mt-3">
                For privacy questions, requests, complaints or concerns relating to Tanggy or the processing of personal data by Clan Urban (OPC) Private Limited, please contact:
              </p>
              <p className="mt-3 font-semibold text-brand-text">
                Grievance Email:{" "}
                <a
                  href="mailto:talktous@clanurban.in"
                  className="text-brand-primary underline-offset-4 hover:underline"
                >
                  talktous@clanurban.in
                </a>
              </p>
              <p className="mt-3">
                The Company will review and address grievances within the timelines prescribed by applicable law and communicate the outcome or next steps through an appropriate channel.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">26. Changes to This Privacy Policy</h2>
              <p className="mt-3">
                The Company may update this Policy to reflect changes in Tanggy&apos;s website, business operations, technologies, data practices, service providers or applicable laws. The revised Policy will be published on the relevant Tanggy website page with an updated effective date or version. Where required by law, the Company will provide notice or obtain fresh consent for material changes. Visitors are encouraged to review this Policy periodically.
              </p>
            </section>

            <section id="applicable-law" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">27. Applicable Law</h2>
              <p className="mt-3">
                This Policy will be interpreted in accordance with the laws of India, including, as relevant and to the extent in force and applicable, the Information Technology Act, 2000; the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011; the Digital Personal Data Protection Act, 2023 and rules, commencement notifications and directions issued under it; and applicable consumer, e-commerce, cybersecurity and other sector-specific requirements.
              </p>
              <p className="mt-3">
                The application of individual provisions will depend on their commencement, applicability and the Company&apos;s actual activities. Nothing in this Policy is intended to exclude or restrict any statutory right available to an individual.
              </p>
            </section>

            <section id="declaration" className="scroll-mt-28">
              <h2 className="text-xl font-bold text-brand-text">28. Declaration</h2>
              <p className="mt-3">
                Clan Urban (OPC) Private Limited, as the owner and operator of the Tanggy brand, publishes this Privacy Policy and Data Protection Notice to explain the collection, use, processing, storage, sharing and protection of personal data in connection with Tanggy&apos;s current informational website and related communications. The Company will review its data practices periodically and maintain safeguards in accordance with applicable legal requirements. This Policy should be read together with any applicable website terms, notices and consent choices.
              </p>
            </section>
    </LegalDocumentLayout>
  );
}
