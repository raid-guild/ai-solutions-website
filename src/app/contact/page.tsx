import type { Metadata } from "next";
import ContactPage from "@/views/ContactPage";

export const metadata: Metadata = {
  title: "Contact | RaidGuild AI Solutions",
  description:
    "Talk to RaidGuild about practical AI help for owner-led workflows, everyday screen work, and team confidence.",
  alternates: { canonical: "https://ai.raidguild.org/contact" },
  openGraph: {
    title: "Contact | RaidGuild AI Solutions",
    description: "Bring one recurring task to a free 20-minute introductory call with RaidGuild.",
    url: "https://ai.raidguild.org/contact", type: "website",
  },
};

export default ContactPage;
