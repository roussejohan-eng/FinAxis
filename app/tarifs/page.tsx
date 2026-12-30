import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PricingSection } from "@/components/pricing-section";
import { FadeIn } from "@/components/fade-in";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Dossier créateur à 99 € TTC, ou 149 € TTC avec attestation d'un expert-comptable partenaire (honoraires en sus), Pilotage TPE à 49,99 € TTC par mois et licence pour les structures d'accompagnement.",
};

export default function TarifsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-white py-20 sm:py-24">
          <div className="container">
            <FadeIn className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-semibold text-navy-700 sm:text-5xl">
                <span className="font-serif italic font-medium text-turquoise-600">Tarification</span>
              </h1>
              <p className="mt-4 text-muted-foreground">
                Un dossier à prix unique pour vous lancer, un abonnement pour piloter ensuite.
              </p>
            </FadeIn>
            <div className="mt-14">
              <PricingSection showHeading={false} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
