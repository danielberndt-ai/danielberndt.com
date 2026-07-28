// -----------------------------------------------------------------------------
// Központi konfiguráció. Ha bármit módosítani szeretnél (linkek, szövegek),
// szinte mindent itt tudsz megtenni, nem kell a komponensekhez nyúlni.
// -----------------------------------------------------------------------------

export const siteConfig = {
  // Alap adatok
  name: "Daniel Berndt",
  tagline: "AI SEO & AI láthatósági szakértő",
  bio: "11 év IT mérnöki, 8 év online marketinges és 6 év AI tapasztalattal abban segítek, hogy ott legyél az AI keresők válaszaiban.",

  // Domain (canonical, sitemap, JSON-LD). Végén NE legyen perjel.
  url: "https://danielberndt.com",

  // A tartalom utolsó érdemi módosítása (dateModified, sitemap lastmod).
  // Szándékosan kézzel írt dátum, nem build-idő: csak akkor írd át, ha a
  // szövegek vagy a linkek tényleg változtak. Így a frissesség jelzés igaz
  // marad egy puszta újradeploy után is. Formátum: YYYY-MM-DD.
  contentModified: "2026-07-28",

  // Látható profilkép (animált GIF).
  avatar: "/profile.gif",

  // Statikus profilkép a gépi/közösségi hivatkozásokhoz (JSON-LD Person.image,
  // OG kártya). Ezekhez állókép kell: az animált GIF-et a keresők és a
  // közösségi crawlerek úgyis csak egyetlen frame-ként kezelnék.
  avatarStatic: "/profile.jpg",

  // ---------------------------------------------------------------------------
  // Kapcsolati ikonok (a profil alatt, sorban)
  // ---------------------------------------------------------------------------
  contacts: {
    email: "danielberndt@aiseoklub.hu",
    // WhatsApp: nemzetközi formátum, csak számjegyek (a + és a szóközök nélkül)
    whatsapp: "36304441892",
    // Előre kitöltött WhatsApp üzenet (opcionális)
    whatsappMessage: "Szia Dani! Az oldaladról írok.",
    instagramPro: "https://instagram.com/danielberndt.ai",
    linkedin: "https://www.linkedin.com/in/danielberndtai",
  },

  // ---------------------------------------------------------------------------
  // Fő gombok (linkek a weboldalaidra / szolgáltatásokra)
  // A sorrend itt szabadon átrendezhető.
  // ---------------------------------------------------------------------------
  links: [
    {
      label: "AI SEO Klub",
      description: "Egy közösség, ahol az AI keresőoptimalizálást tanulhatod",
      href: "https://aiseoklub.hu",
      external: true,
    },
    {
      label: "Ingyenes AI audit",
      description: "Egy perc alatt megnézheted, mennyire látszol az AI keresőkben",
      href: "https://audit.aiseoklub.hu",
      external: true,
    },
    {
      label: "AI SEO Tanácsadás",
      description: "Foglalj egy időpontot egy személyes konzultációra",
      // Belső foglalási oldal a beágyazott Google Calendar naptárral
      // (app/ai-seo-tanacsadas). Ugyanabban a fülben nyílik.
      href: "/ai-seo-tanacsadas",
      external: false,
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

// A gépi olvasású fájlok (llms.txt, agents.json) számára: minden meghirdethető
// link abszolút URL-lel. A belső oldalak (relatív href) a domainre oldódnak
// fel. Az esetleges kitöltetlen placeholderek (se http-vel, se /-rel nem
// kezdődnek) továbbra is kimaradnak.
export function publishedLinks() {
  return siteConfig.links
    .filter(
      (link) => link.href.startsWith("http") || link.href.startsWith("/")
    )
    .map((link) => ({
      ...link,
      url: link.href.startsWith("http")
        ? link.href
        : `${siteConfig.url}${link.href}`,
    }));
}
