import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutUsView } from "@/components/legal/AboutUsView";

export const metadata: Metadata = {
  title: "About Us — Tanggy",
  description:
    "Learn about Tanggy and Clan Urban (OPC) Private Limited — connecting businesses, empowering communities, and building digital food commerce experiences.",
};

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <AboutUsView />
      <Footer />
    </>
  );
}
