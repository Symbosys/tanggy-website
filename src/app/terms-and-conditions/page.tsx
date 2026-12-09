import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TermsConditionsView } from "@/components/legal/TermsConditionsView";

export const metadata: Metadata = {
  title: "Terms & Conditions — Tanggy",
  description:
    "Terms & Conditions governing access to and use of the Tanggy website, owned and operated by Clan Urban (OPC) Private Limited.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <Navbar />
      <TermsConditionsView />
      <Footer />
    </>
  );
}
