"use client";

import Link from "next/link";
import { LegalDocumentLayout, type LegalTopic } from "./LegalDocumentLayout";

type FaqItem = {
  q: string;
  a: string;
};

type FaqCategory = {
  id: string;
  label: string;
  heading: string;
  items: FaqItem[];
};

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "about-tanggy",
    label: "1. About Tanggy",
    heading: "1. About Tanggy",
    items: [
      {
        q: "1. What is Tanggy?",
        a: "Tanggy is a consumer-facing food brand of Clan Urban (OPC) Private Limited. Through the Tanggy website and app, customers can discover and order food products and meals made available on the platform, subject to location-wise serviceability and availability. Tanggy is a brand and is not a separate legal entity.",
      },
      {
        q: "2. Which products can I order through Tanggy?",
        a: "The product categories may include chicken, fish, mutton and baked food, along with other food items or meals displayed on the website or app. Products, cuts, sizes, preparation options and availability may vary by location, vendor, stock and time of order.",
      },
      {
        q: "3. Where does Tanggy deliver?",
        a: "Delivery is available only in serviceable locations shown on the Tanggy website or app at the time of ordering. Enter your delivery address or use the location option, where supported, to check availability.",
      },
      {
        q: "4. Does Tanggy operate its own stores or processing facilities?",
        a: "Orders may be fulfilled through approved or registered vendors and delivery partners associated with Clan Urban. The fulfilment method for a particular order depends on the location and product. Customers should not assume that every order is prepared or stored at a company-owned facility.",
      },
    ],
  },
  {
    id: "account-ordering",
    label: "2. Account, Ordering & Availability",
    heading: "2. Account, Ordering and Availability",
    items: [
      {
        q: "5. Do I need an account to place an order?",
        a: "You may be required to register or sign in using the details and verification process made available on the Tanggy website or app. Please ensure that your account information is accurate and kept up to date.",
      },
      {
        q: "6. How do I place an order through the Tanggy website?",
        a: "Visit the Tanggy website, select your delivery location, browse the available products, choose the required quantity or listed product option, add items to your cart, review the order summary and complete checkout using an available payment method. An order is treated as confirmed only after the website displays confirmation or otherwise communicates successful acceptance.",
      },
      {
        q: "7. Can I also place an order through the Tanggy App?",
        a: "Yes. Where the app ordering facility is available, you can sign in, select your delivery location, browse products, add items to your cart and complete checkout. The products and service options shown may vary by platform and location.",
      },
      {
        q: "8. Can I order more than one quantity of an item?",
        a: "Yes, where stock and applicable quantity limits permit. Adjust the quantity in your cart before checkout. The website or app may restrict quantities for stock, operational or safety reasons.",
      },
      {
        q: "9. Why has an item in my cart become unavailable?",
        a: "Adding an item to your cart does not reserve stock. Availability can change before checkout because of stock levels, vendor confirmation, serviceability or other operational conditions. If an item is unavailable, remove it or choose an available alternative.",
      },
      {
        q: "10. Can I schedule an order for a later time?",
        a: "Scheduled ordering will be available only where the Tanggy website or app displays a date or time-slot option. A selected slot remains subject to confirmation and operational availability.",
      },
      {
        q: "11. Can I send orders to multiple addresses?",
        a: "A separate order may be required for each delivery address. The website or app will show the address options supported for your account and location.",
      },
      {
        q: "12. How can I view my previous orders?",
        a: "Sign in to your Tanggy account and open the Orders or order-history section, where available. Order records may also be accessible through confirmation messages sent to your registered contact details.",
      },
      {
        q: "13. Can Tanggy accept bulk or event orders?",
        a: "Bulk orders may be considered subject to product availability, location, lead time and quantity. Please email talktous@clanurban.in with the products, quantities, delivery address and required date.",
      },
    ],
  },
  {
    id: "pricing-weight-offers",
    label: "3. Pricing, Weight & Offers",
    heading: "3. Pricing, Weight and Offers",
    items: [
      {
        q: "14. Are the prices inclusive of GST?",
        a: "Applicable taxes and charges will be shown in the product listing, cart or final invoice, as applicable. The final payable amount is the amount displayed at checkout before you confirm payment. Please review the tax and charge details shown before placing an order.",
      },
      {
        q: "15. Why may the final amount differ from an indicative product price?",
        a: "Where a product is sold by actual weight, the final amount may depend on the packed or delivered net weight and the pricing method disclosed on the product page. Any estimated weight, permissible variation, price adjustment and customer approval process should be shown clearly before the order is placed. If the website or app offers fixed-weight packs, the displayed pack price will apply.",
      },
      {
        q: "16. What do gross weight and net weight mean?",
        a: "Gross weight generally refers to the weight before specified cleaning or preparation. Net weight is the weight of the product supplied after the stated preparation. The product page or order details should specify which weight is used for pricing. Product-specific definitions should be checked where cleaning, cutting or trimming changes the supplied weight.",
      },
      {
        q: "17. Are delivery charges applicable?",
        a: "Delivery charges, small-order fees, handling charges or other applicable fees, if any, will be displayed in the cart or checkout before payment. Any free-delivery offer applies only according to its stated eligibility, validity, location and minimum-order conditions.",
      },
      {
        q: "18. How do coupons and promotional offers work?",
        a: "Each offer is subject to its stated terms, including validity, eligible products, minimum order value, user eligibility, location and usage limits. Unless an offer expressly permits it, promotional codes cannot be combined with other offers. Discounts apply only to eligible items or amounts.",
      },
      {
        q: "19. Can I apply multiple coupons to one order?",
        a: "The Tanggy website or app will indicate whether offers can be combined. If no combination is expressly permitted, only one coupon or promotional offer may be applied to an order.",
      },
    ],
  },
  {
    id: "payments-invoices",
    label: "4. Payments & Invoices",
    heading: "4. Payments, Invoices and Failed Transactions",
    items: [
      {
        q: "20. Which payment methods are accepted?",
        a: "Available payment methods will be displayed at checkout and may include supported UPI, cards, net banking or other enabled payment instruments. Accepted methods may change from time to time.",
      },
      {
        q: "21. What happens if my payment fails?",
        a: "If payment is unsuccessful, first check the order status on the Tanggy website or app before attempting another payment or placing another order. If money has been debited but the order is not confirmed, the amount may be reversed by your bank or payment service provider under its processing timelines. If the amount is not reversed within the applicable period, contact customer support with the transaction reference and order details at talktous@clanurban.in.",
      },
      {
        q: "22. Money was debited but I did not receive an order confirmation. What should I do?",
        a: "Check the Orders section in your account and your registered SMS or email notifications. If no confirmed order appears, contact customer support with the transaction ID, amount, date and time. Never share your UPI PIN, OTP, CVV or banking password with anyone.",
      },
      {
        q: "23. Will I receive an invoice?",
        a: "An order invoice or payment receipt will be made available through the Tanggy website or app, or sent to your registered contact details, as applicable. Please contact support if you need help locating it.",
      },
    ],
  },
  {
    id: "delivery-tracking",
    label: "5. Delivery, Tracking & Address",
    heading: "5. Delivery, Tracking and Address",
    items: [
      {
        q: "24. How long will delivery take?",
        a: "The estimated delivery time shown at checkout or in the order tracker is an estimate, not an unconditional guarantee. Actual delivery may be affected by distance, traffic, weather, vendor preparation time, product availability and other circumstances. Please rely on the delivery estimate and service conditions displayed for your order.",
      },
      {
        q: "25. How can I track my order?",
        a: "Use the order-tracking feature or status updates provided on the Tanggy website or app, where available. If tracking is unavailable or appears incorrect, contact customer support and provide your order ID.",
      },
      {
        q: "26. What if my order is delayed?",
        a: "Check the latest status on the Tanggy website or app. If the order is significantly delayed or the status has not changed, contact customer support. The support team will check with the relevant fulfilment or delivery partner and explain the available options.",
      },
      {
        q: "27. Can I change my delivery address after placing an order?",
        a: "Address changes may be possible only before the order reaches a stage where fulfilment or dispatch has begun, and only if the new address is serviceable. Contact support immediately. A change may affect delivery time or charges.",
      },
      {
        q: "28. What if I am not available to receive the order?",
        a: "Please ensure that someone is available at the delivery address and that the delivery partner can contact you. If delivery cannot be completed because the customer is unavailable or the address or contact details are incorrect, the order may be handled under the applicable delivery and cancellation policy.",
      },
      {
        q: "29. Is contactless delivery available?",
        a: "Contactless or doorstep delivery may be available where supported by the Tanggy website or app and local operating conditions. Add delivery instructions at checkout or contact support, while ensuring that the order can be handed over safely.",
      },
    ],
  },
  {
    id: "cancellation-refunds",
    label: "6. Cancellation & Refunds",
    heading: "6. Cancellation, Returns and Refunds",
    items: [
      {
        q: "30. Can I cancel my order?",
        a: "Cancellation eligibility depends on the order's preparation and dispatch status and the cancellation policy displayed on the Tanggy website or app. Submit a cancellation request through the order page or contact support as soon as possible. Any cancellation fee or non-cancellable stage should be clearly disclosed before checkout.",
      },
      {
        q: "31. Can I return fresh chicken, fish or mutton?",
        a: "Because these are perishable food products, a change-of-mind return may not be accepted after delivery. However, customers may raise a genuine complaint where an item is missing, incorrect, damaged, spoiled, appears unsafe or materially differs from the confirmed order. Complaints will be assessed under applicable law and the published quality and refund policy.",
      },
      {
        q: "32. What should I do if an item is damaged, spoiled, incorrect or missing?",
        a: "Contact customer support as soon as possible, preferably immediately after delivery. Provide the order ID, a description of the issue and clear photographs or other reasonable evidence if requested. Keep the product and packaging available until support advises you on the next steps. Do not consume a product you reasonably believe is unsafe.",
      },
      {
        q: "33. When will I receive my refund?",
        a: "If a refund is approved, it will generally be initiated to the original payment method or another lawful method communicated by the company. The time taken for the credit to appear depends on the bank, card issuer, UPI provider or payment service provider. The applicable refund timeline will be governed by the published Refund Policy and order communication.",
      },
      {
        q: "34. Can a refund be credited to a wallet?",
        a: "A platform wallet or promotional credit, if offered, will be governed by its separately disclosed terms. Wallet credits must not be described as cash or withdrawable funds unless the product and applicable law expressly permit that functionality. Any statutory refund rights remain unaffected.",
      },
      {
        q: "35. What if my refund has not arrived?",
        a: "Check the refund confirmation and the payment method used for the order. If the stated processing period has passed, contact support with your order ID, refund reference and payment transaction details. Clan Urban will provide the refund reference or other available status information.",
      },
    ],
  },
  {
    id: "quality-food-safety",
    label: "7. Product Quality & Safety",
    heading: "7. Product Quality, Food Safety and Storage",
    items: [
      {
        q: "36. How does Tanggy address product quality and food safety?",
        a: "Clan Urban intends to work with appropriate vendors and fulfilment partners for the supply of food products through Tanggy. Vendors and other food business operators must hold the licences or registrations applicable to their activities and comply with relevant food-safety, hygiene, handling, packaging and labelling requirements. The controls used for a particular order depend on the responsible vendor and fulfilment arrangement.",
      },
      {
        q: "37. Are the products fresh or frozen?",
        a: "The product listing will identify whether an item is fresh, chilled, frozen, marinated or otherwise prepared, where relevant. Please review the product description and label before ordering. Do not assume that every product is fresh or never frozen unless the listing expressly says so.",
      },
      {
        q: "38. How should I store products after delivery?",
        a: "Follow the storage instructions and use-by or best-before information printed on the product packaging or displayed on the product page. Refrigerate or freeze promptly as directed, keep raw meat and seafood separate from ready-to-eat foods, and avoid leaving perishable products at room temperature.",
      },
      {
        q: "39. What if the packaging is leaking, open or damaged?",
        a: "Do not consume the product if its packaging appears tampered with, leaking or otherwise compromised. Take photographs and contact support promptly with your order ID so the issue can be reviewed.",
      },
      {
        q: "40. How do I know the product's use-by or best-before date?",
        a: "Where applicable, check the date and storage instructions on the product label. If the required information is missing or unreadable, do not consume the product and contact customer support.",
      },
      {
        q: "41. Does Tanggy provide nutritional or allergen information?",
        a: "Product-specific information will be shown on the product page or packaging where available. If you have an allergy or dietary concern, contact support before ordering. Do not rely on general descriptions as a substitute for product-specific allergen information.",
      },
      {
        q: "42. Can I request a custom cut or preparation?",
        a: "Only the cuts, cleaning options and preparation choices shown on the Tanggy website or app can be selected at checkout. Special requests are not guaranteed unless expressly accepted and confirmed by the vendor or platform.",
      },
      {
        q: "43. What should I do if I suspect a food-safety issue?",
        a: "Stop using or consuming the product and contact customer support immediately at talktous@clanurban.in. Share the order ID, product details, batch or label information and photographs if available. Clan Urban will review the concern and take appropriate corrective steps in accordance with applicable requirements.",
      },
    ],
  },
  {
    id: "support-privacy",
    label: "8. Account Support & Privacy",
    heading: "8. Account Support, Privacy and Other Queries",
    items: [
      {
        q: "44. I cannot log in to my account. What should I do?",
        a: "Use the password reset or OTP login option available on the Tanggy website or app. Check your internet connection and confirm that you are using the registered mobile number or email address. If the issue continues, contact talktous@clanurban.in.",
      },
      {
        q: "45. How can I update my profile or saved address?",
        a: "Sign in and open the account or profile section on the Tanggy website or app. Update the relevant details and save the changes. Some changes may require OTP or other verification.",
      },
      {
        q: "46. The website or app is not working properly. What should I do?",
        a: "Check your internet connection, refresh the website or update the Tanggy App to the latest available version, as applicable. If the issue continues, contact support with your device model, browser or app version, screenshots and a brief description of the problem. Do not include passwords or OTPs.",
      },
      {
        q: "47. How can I contact Tanggy or Clan Urban?",
        a: "For customer support, email talktous@clanurban.in. You can also visit www.clanurban.in. Tanggy is a brand of Clan Urban (OPC) Private Limited. Registered office: Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand 834002, India.",
      },
      {
        q: "48. How can I raise a complaint or escalate an unresolved issue?",
        a: "Please first contact customer support at talktous@clanurban.in with your order ID and a clear description of the concern. If the issue remains unresolved, use the grievance contact and escalation process published in the applicable Terms & Conditions or Grievance Redressal Policy.",
      },
      {
        q: "49. How can I stop promotional messages?",
        a: "Use the unsubscribe option in the relevant message, where available, or contact the company at talktous@clanurban.in. Service-related messages needed to process orders or maintain account security may continue where permitted by law.",
      },
      {
        q: "50. How can I make a business, vendor or partnership proposal?",
        a: "For vendor onboarding, supply, delivery, franchise or other business proposals, contact talktous@clanurban.in. Any commercial relationship will be subject to verification, written approval and a separate agreement where required.",
      },
      {
        q: "51. Where can I read the legal terms and privacy information?",
        a: "Please review the current Terms & Conditions, Privacy Policy, Cancellation and Refund Policy and any other policy published on www.clanurban.in or made available through the Tanggy website or app. In case of a conflict, the applicable published legal policy and mandatory law will govern.",
      },
    ],
  },
];

const FAQ_TOPICS: LegalTopic[] = [
  ...FAQ_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  { id: "company-info", label: "Company & Contact Info" },
];

export function FaqView() {
  return (
    <LegalDocumentLayout
      title="Frequently Asked Questions"
      entity="Clan Urban (OPC) Private Limited"
      effectiveDate="Ranchi, Jharkhand, India"
      dateLabel="Registered Office"
      grievanceEmail="talktous@clanurban.in"
      topics={FAQ_TOPICS}
    >
      {FAQ_CATEGORIES.map((category) => (
        <section key={category.id} id={category.id} className="scroll-mt-28">
          <h2 className="text-xl font-bold text-brand-text">{category.heading}</h2>
          <div className="mt-4 space-y-4">
            {category.items.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-brand-border bg-brand-surface-warm/50 p-4 sm:p-5"
              >
                <h3 className="text-base font-bold text-brand-text">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section
        id="company-info"
        className="scroll-mt-28 rounded-2xl border border-brand-border bg-brand-surface-warm p-5 sm:p-6"
      >
        <h2 className="text-xl font-bold text-brand-text">
          Company and Contact Information
        </h2>
        <div className="mt-3 space-y-1.5">
          <p>
            <strong className="text-brand-text">Registered Office:</strong> Road No-1B, Basant Vihar, Harmu Housing Colony, Ranchi, Jharkhand 834002, India
          </p>
          <p>
            <strong className="text-brand-text">Customer Support / General Enquiries:</strong>{" "}
            <a
              href="mailto:talktous@clanurban.in"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              talktous@clanurban.in
            </a>
          </p>
          <p>
            <strong className="text-brand-text">Website:</strong>{" "}
            <a
              href="https://www.clanurban.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              www.clanurban.in
            </a>
          </p>
          <p className="pt-2 text-xs">
            See also:{" "}
            <Link
              href="/privacy-policy"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            &bull;{" "}
            <Link
              href="/terms-and-conditions"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              Terms &amp; Conditions
            </Link>{" "}
            &bull;{" "}
            <Link
              href="/contact-us"
              className="text-brand-primary underline-offset-4 hover:underline"
            >
              Contact Us
            </Link>
          </p>
        </div>
      </section>
    </LegalDocumentLayout>
  );
}
