import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FaqView } from "@/components/legal/FaqView";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) — Tanggy",
  description:
    "Frequently Asked Questions about Tanggy, ordering, pricing, payments, delivery, refunds, food safety, and account support.",
};

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <FaqView />
      <Footer />
    </>
  );
}
