import { publishedLinks, siteConfig } from "@/lib/site";

// Aiia ai-agent.json formátum. A mezőkészletet az Aiia élő manifesztje adja
// (https://aiia.ro/ai-agent.json): name és description kötelező, a többi
// opcionális. Ugyanezt a tartalmat szolgáljuk ki /agents.json és
// /ai-agent.json alatt is, mert a két elnevezés párhuzamosan él.
export function buildAgentManifest() {
  return {
    name: siteConfig.name,
    description: `${siteConfig.tagline}. ${siteConfig.bio}`,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon-512.png`,
    contact: {
      email: siteConfig.contacts.email,
      whatsapp: `https://wa.me/${siteConfig.contacts.whatsapp}`,
      linkedin: siteConfig.contacts.linkedin,
      instagram: siteConfig.contacts.instagramPro,
    },
    // A meghirdethető linkek abszolút URL-lel (a belső oldalak is), lásd a
    // publishedLinks() indoklását a lib/site.ts-ben.
    actions: publishedLinks().map((link) => ({
      name: link.label,
      description: link.description,
      url: link.url,
    })),
  };
}

export function agentManifestResponse() {
  return Response.json(buildAgentManifest(), {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
  });
}
