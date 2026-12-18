import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Studio",
  description:
    "Connect with DOMUS ARCHITECTS at SCF 2, Ishmeet Singh Chowk, Shastri Nagar, Model Town, Ludhiana, Punjab 141001 to discuss your interior architecture or design project.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
