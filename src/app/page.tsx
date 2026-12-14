import HomePage from "@/views/HomePage";
import type { Metadata } from "next";

const description = "Practical AI adoption and custom engineering from RaidGuild. Start with one recurring task and explore a workflow your team can use and review.";

export const metadata: Metadata = {
  title: "AI Workflows & Custom Engineering | RaidGuild",
  description,
  openGraph: { title: "Give your team time back. | RaidGuild", description, type: "website" },
  twitter: { card: "summary", title: "Give your team time back. | RaidGuild", description },
};

export default HomePage;
