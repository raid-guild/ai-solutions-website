import OfferingsPage from "@/views/OfferingsPage";
import type { Metadata } from "next";

const title = "AI Bootstrap & Custom AI Engineering | RaidGuild";
const description = "Explore RaidGuild’s hands-on AI Bootstrap program and custom AI engineering for applications, integrations and workflows beyond standalone tools.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "https://ai.raidguild.org/offerings" },
  openGraph: { title, description, url: "https://ai.raidguild.org/offerings", type: "website" },
};

export default OfferingsPage;
