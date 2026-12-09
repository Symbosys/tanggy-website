import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactUsView } from "@/components/legal/ContactUsView";

export const metadata: Metadata = {
  title: "Contact Us — Tanggy",
  description:
    "Contact Tanggy and Clan Urban (OPC) Private Limited for general enquiries, feedback, vendor partnerships, and grievance redressal.",
};

export default function ContactUsPage() {
  return (
    <>
      <Navbar />
      <ContactUsView />
      <Footer />
    </>
  );
}
