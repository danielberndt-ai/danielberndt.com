import type { Metadata } from "next";
import Link from "next/link";
import Background from "@/components/Background";
import { siteConfig } from "@/lib/site";

const BOOKING_SRC =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1BOFZI7HESP3tx7q8MGURYnMiZ2B3Bqfquewml1CiGHtWsiSdUA2214rVvIafO8XtMGEI4iyGW?gv=true";

export const metadata: Metadata = {
  title: "AI SEO Tanácsadás",
  description:
    "Foglalj időpontot egy személyes AI SEO konzultációra. Ha inkább írnál, elérsz emailben vagy WhatsAppon is.",
  alternates: { canonical: "/ai-seo-tanacsadas" },
};

export default function Consulting() {
  const c = siteConfig.contacts;
  const waHref = `https://wa.me/${c.whatsapp}${
    c.whatsappMessage ? `?text=${encodeURIComponent(c.whatsappMessage)}` : ""
  }`;

  return (
    <>
      <Background />
      <main className="page page--booking">
        <article className="card soon">
          <h1 className="soon__title">AI SEO Tanácsadás</h1>
          <p className="soon__lead">
            Válassz egy időpontot a naptárban egy személyes konzultációra. Ha
            inkább előbb kérdeznél, írj emailben vagy WhatsAppon.
          </p>

          <div className="booking">
            <iframe
              src={BOOKING_SRC}
              title="AI SEO konzultáció időpontfoglalás"
              className="booking__frame"
              loading="lazy"
            />
          </div>

          <div className="soon__actions">
            <a className="soon__btn soon__btn--primary" href={`mailto:${c.email}`}>
              Írj emailt
            </a>
            <a
              className="soon__btn"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <p className="soon__back">
            <Link href="/">← Vissza a főoldalra</Link>
          </p>
        </article>
      </main>
    </>
  );
}
