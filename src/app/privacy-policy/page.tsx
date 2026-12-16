import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PrivacyPolicyView } from "@/components/legal/PrivacyPolicyView";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Protection Notice — Tanggy",
  description:
    "Privacy Policy and Data Protection Notice for Tanggy, a consumer-facing brand owned and operated by Clan Urban (OPC) Private Limited.",
};

export default function PrivacyPolicyPage() {
  
  return (
    <>
      <Navbar />
      <PrivacyPolicyView />
      <Footer />
    </>
  );
}
