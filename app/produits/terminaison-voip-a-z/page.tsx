import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Terminaison VoIP A–Z",
  description:
    "Terminaison voix internationale avec couverture A–Z, routes directes, présentation fiable du CLI et suivi qualité continu. Tarifs fournis sur étude de volume.",
};

const zones = [
  {
    zone: "France",
    destinations: ["Fixe national", "Mobile national", "DOM-TOM", "Numéros spéciaux sélectionnés"],
    quality: "Premium",
    routing: "Direct",
  },
  {
    zone: "Europe",
    destinations: ["Allemagne, Espagne, Italie, UK, Benelux", "Europe de l'Est (PL, RO, CZ, HU…)", "Scandinavie (SE, NO, DK, FI)", "Plus de 40 pays européens"],
    quality: "Premium",
    routing: "Direct / Transit",
  },
  {
    zone: "Amérique du Nord",
    destinations: ["États-Unis (fixe + mobile)", "Canada (fixe + mobile)", "Mexique (sélectionnés)"],
    quality: "Standard+",
    routing: "Direct",
  },
  {
    zone: "Autres destinations",
    destinations: ["Amérique latine", "Moyen-Orient & Afrique du Nord", "Asie-Pacifique", "Afrique subsaharienne (sélectionnés)"],
    quality: "Standard",
    routing: "Transit",
  },
];

const qualityMetrics = [
  { metric: "ASR (Answer Seizure Ratio)", target: "> 65% (selon destination)", desc: "Taux de réponse mesuré en continu" },
  { metric: "ACD (Average Call Duration)", target: "> 3 min", desc: "Durée moyenne indicatrice de qualité" },
  { metric: "PDD (Post-Dial Delay)", target: "< 4s", desc: "Délai avant sonnerie" },
  { metric: "MOS estimé", target: "> 3,8 (G.711)", desc: "Qualité audio estimée" },
  { metric: "Présentation CLI", target: "Certifiée par destination", desc: "Selon les réglementations locales" },
];

const sampleDestinations = [
  ["France Fixe", "Très élevée", "< 20ms", "Direct", "Sur demande"],
  ["France Mobile", "Très élevée", "< 20ms", "Direct", "Sur demande"],
  ["Allemagne Fixe", "Élevée", "< 30ms", "Direct", "Sur demande"],
  ["Espagne Fixe", "Élevée", "< 35ms", "Direct", "Sur demande"],
  ["UK Fixe", "Élevée", "< 30ms", "Direct", "Sur demande"],
  ["USA Fixe", "Élevée", "< 80ms", "Direct", "Sur demande"],
  ["Brésil Fixe", "Standard", "< 150ms", "Transit", "Sur demande"],
  ["Maroc Fixe", "Standard", "< 60ms", "Transit", "Sur demande"],
];

export default function TerminaisonVoipPage() {
  return (
    <>
      <PageHero
        badge="Produit"
        title="Terminaison VoIP A–Z"
        subtitle="Terminaison voix internationale avec couverture A–Z, routes directes prioritaires, présentation fiable du numéro appelant et suivi qualité en continu. Tarifs sur étude de volume."
        cta1={{ label: "Demander la grille tarifaire complète", href: "/contact" }}
        cta2={{ label: "Démarrer un test technique", href: "/contact" }}
      />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">Une terminaison conçue pour le wholesale</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  Data VoIP Solutions termine votre trafic sur des centaines de destinations à travers le monde, avec une organisation par routes directes prioritaires pour les destinations à fort volume (France, Europe, Amérique du Nord) et des routes transit optimisées pour le reste.
                </p>
                <p>
                  La qualité de terminaison est mesurée en continu (ASR, ACD, PDD) et les routes défaillantes sont basculées automatiquement vers des routes de secours.
                </p>
                <p>
                  Les tarifs de terminaison sont fournis sur demande après étude de votre profil de trafic (destinations, volumes mensuels, répartition heure de pointe / hors pointe).
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {qualityMetrics.map((m) => (
                <div key={m.metric} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-semibold text-navy-800 text-sm">{m.metric}</span>
                      <p className="text-gray-500 text-xs mt-0.5">{m.desc}</p>
                    </div>
                    <span className="text-brand font-bold text-sm bg-blue-50 px-3 py-1 rounded-full flex-shrink-0 ml-4">
                      {m.target}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coverage zones */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Couverture par zones géographiques</h2>
            <p className="section-subtitle mx-auto">
              Des routes adaptées à chaque zone, avec des niveaux de qualité différenciés.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {zones.map((z) => (
              <div key={z.zone} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-navy-800 text-lg">{z.zone}</h3>
                  <div className="flex gap-2">
                    <span className={`badge text-xs ${
                      z.quality === "Premium" ? "bg-green-100 text-green-700" :
                      z.quality === "Standard+" ? "bg-blue-100 text-blue-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {z.quality}
                    </span>
                    <span className="badge bg-gray-100 text-gray-600 text-xs">{z.routing}</span>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {z.destinations.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample destinations table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">Exemples de destinations</h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto text-sm">
            Les tarifs définitifs sont fournis sur demande après étude de votre volume et de votre mix de destinations.
          </p>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr>
                    <th className="table-th">Destination</th>
                    <th className="table-th">Qualité</th>
                    <th className="table-th">Latence cible</th>
                    <th className="table-th">Type de route</th>
                    <th className="table-th">Tarif</th>
                  </tr>
                </thead>
                <tbody>
                  {sampleDestinations.map(([dest, quality, latency, route, price], i) => (
                    <tr key={dest}>
                      <td className={i % 2 === 0 ? "table-td font-medium" : "table-td-alt font-medium"}>{dest}</td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                        <span className={`badge text-xs ${
                          quality === "Très élevée" ? "bg-green-100 text-green-700" :
                          quality === "Élevée" ? "bg-blue-100 text-blue-700" :
                          "bg-gray-100 text-gray-600"
                        }`}>{quality}</span>
                      </td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{latency}</td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{route}</td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                        <Link href="/contact" className="text-brand text-xs font-medium hover:underline">{price}</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            * Les tarifs varient selon votre volume mensuel et votre profil de trafic. Contactez-nous pour une grille personnalisée.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Obtenez votre grille tarifaire complète"
        subtitle="Partagez votre mix de destinations et votre volume mensuel estimé — nous vous préparons une grille en 24 heures."
        cta1={{ label: "Demander la grille tarifaire", href: "/contact" }}
        cta2={{ label: "Démarrer un test technique", href: "/contact" }}
      />
    </>
  );
}
