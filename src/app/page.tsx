import HomePage from "@/views/HomePage";
import type { Metadata } from "next";
import { siteIdentity } from "@/lib/site-identity";

const description = "Practical AI adoption and custom engineering from RaidGuild. Start with one recurring task and explore a workflow your team can use and review.";

export const metadata: Metadata = {
  title: "AI Workflows & Custom Engineering | RaidGuild",
  description,
  alternates: { canonical: "https://ai.raidguild.org/" },
  openGraph: { title: "Give your team time back. | RaidGuild", description, type: "website", url: "https://ai.raidguild.org/" },
  twitter: { card: "summary", title: "Give your team time back. | RaidGuild", description },
};

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteIdentity).replace(/</g, "\\u003c") }} /><HomePage /></>;
}
