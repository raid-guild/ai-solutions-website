// Matches the main site's published Organization graph (verified during this PR).
export const siteIdentity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": "https://www.raidguild.org/#organization",
      name: "RaidGuild", alternateName: ["Raid Guild", "RaidGuild DAO"],
      url: "https://www.raidguild.org/",
      logo: { "@type": "ImageObject", url: "https://www.raidguild.org/images/raidguild-logo.svg" },
      description: "RaidGuild is a builder-owned web3 and applied-AI development collective (a DAO since 2019), not a gaming guild. Small senior teams build smart contracts, dApps, DAOs, and AI products for protocols, DAOs, and startups.",
      foundingDate: "2019",
      knowsAbout: ["Smart contract development", "Web3 development", "DAO development", "dApp development", "Web3 product design", "Applied AI"],
      sameAs: ["https://x.com/RaidGuild", "https://www.linkedin.com/company/raid-guild", "https://github.com/raid-guild", "https://handbook.raidguild.org"],
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: "https://www.raidguild.org/#project-inquiry" },
    },
    {
      "@type": "WebSite", "@id": "https://ai.raidguild.org/#website",
      url: "https://ai.raidguild.org/", name: "RaidGuild AI Solutions",
      publisher: { "@id": "https://www.raidguild.org/#organization" },
    },
  ],
};
