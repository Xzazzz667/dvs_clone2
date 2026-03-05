import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Tarifs Dégressifs – Volume Pricing",
  description:
    "Structure tarifaire dégrèssive adaptée à votre volume de trafic mensuel. Paliers automatiques, facturation consolidée, visibilité sur les coûts.",
};

const tiers = [
  {
    name: "Starter",
    volume: "Jusqu'à 50 000 min/mois",
    level: "Tarif 1",
    capacity: "Jusqu'à 30 canaux simultanés",
    highlights: ["Accès à toutes les destinations", "Support par email", "Facturation mensuelle"],
    color: "border-gray-200",
    badge: "",
  },
  {
    name: "Business",
    volume: "50 000 – 250 000 min/mois",
    level: "Tarif 2 (–10 à –20%)",
    capacity: "Jusqu'à 100 canaux simultanés",
    highlights: ["Routes prioritaires incluses", "Support par email + téléphone", "Rapport mensuel détaillé"],
    color: "border-brand",
    badge: "Populaire",
  },
  {
    name: "Pro",
    volume: "250 000 – 1 000 000 min/mois",
    level: "Tarif 3 (–20 à –35%)",
    capacity: "Canaux illimités contractuellement",
    highlights: ["Compte commercial dédié", "Support prioritaire 24/7", "Accès au portail de supervision"],
    color: "border-indigo-500",
    badge: "",
  },
  {
    name: "Enterprise",
    volume: "> 1 000 000 min/mois",
    level: "Sur mesure",
    capacity: "Illimité",
    highlights: ["Grille tarifaire personnalisée", "Interlocuteur technique dédié", "SLA renforcés", "Revue mensuelle de trafic"],
    color: "border-purple-500",
    badge: "Sur devis",
  },
];

const benefits = [
  {
    title: "Visibilité totale sur vos coûts",
    desc: "Les paliers tarifaires sont définis à l'avance. Vous savez exactement combien vous payez selon votre volume mensuel, sans surprise.",
    icon: "👁️",
  },
  {
    title: "Adaptation automatique au volume",
    desc: "Les paliers s'appliquent automatiquement selon votre consommation mensuelle constatée. Pas de renégociation, pas d'engagement de volume.",
    icon: "⚙️",
  },
  {
    title: "Facturation consolidée",
    desc: "Une seule facture mensuelle regroupant l'ensemble de vos destinations et services. Format CSV disponible pour intégration dans votre comptabilité.",
    icon: "🧾",
  },
  {
    title: "Pas de minimum contractuel initial",
    desc: "Démarrez au niveau Starter sans engagement. Les paliers inférieurs sont accessibles dès le premier mois d'activité.",
    icon: "🚀",
  },
];

export default function TarifsDegressifsPage() {
  return (
    <>
      <PageHero
        badge="Produit"
        title="Tarifs Dégressifs – Volume Pricing"
        subtitle="Une structure tarifaire adaptée à votre volume mensuel de trafic voix. Plus vous consommez, plus votre coût unitaire diminue — avec des paliers appliqués automatiquement et une facturation transparente."
        cta1={{ label: "Demander une grille personnalisée", href: "/contact" }}
        cta2={{ label: "Voir les produits", href: "/tarifs" }}
      />

      {/* Principle */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment fonctionnent les tarifs dégressifs</h2>
            <p className="section-subtitle mx-auto">
              Un modèle simple : votre tarif unitaire baisse automatiquement à mesure que votre volume mensuel augmente.
            </p>
          </div>
          <div className="max-w-3xl mx-auto bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <div className="flex items-center gap-6 mb-6">
              <div className="flex-1 text-center">
                <div className="text-4xl font-extrabold text-navy-800">Volume ↑</div>
                <div className="text-sm text-gray-500 mt-1">Trafic mensuel croissant</div>
              </div>
              <div className="text-3xl text-brand">→</div>
              <div className="flex-1 text-center">
                <div className="text-4xl font-extrabold text-green-600">Tarif ↓</div>
                <div className="text-sm text-gray-500 mt-1">Coût unitaire décroissant</div>
              </div>
            </div>
            <p className="text-gray-600 text-sm text-center leading-relaxed">
              Les paliers sont calculés sur votre consommation mensuelle totale (toutes destinations confondues). Le palier s&apos;applique à l&apos;ensemble des destinations éligibles.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Les paliers tarifaires</h2>
            <p className="section-subtitle mx-auto">
              Quatre niveaux pour s&apos;adapter à chaque profil, du revendeur en démarrage à l&apos;opérateur établi.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier) => (
              <div key={tier.name} className={`bg-white rounded-2xl border-2 ${tier.color} p-6 relative`}>
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge bg-brand text-white text-xs px-4">{tier.badge}</span>
                  </div>
                )}
                <h3 className="font-bold text-navy-800 text-xl mb-1">{tier.name}</h3>
                <p className="text-sm text-gray-500 mb-3">{tier.volume}</p>
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-semibold text-brand">{tier.level}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{tier.capacity}</p>
                </div>
                <ul className="space-y-2">
                  {tier.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link href="/contact" className="block text-center text-sm font-semibold text-brand hover:underline">
                    Obtenir les tarifs →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            * Les tarifs exacts sont fournis sur demande après étude de votre profil de trafic. Les pourcentages de réduction sont indicatifs.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Les bénéfices du modèle dégressif</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="card flex gap-4 items-start">
                <div className="text-3xl flex-shrink-0">{b.icon}</div>
                <div>
                  <h3 className="font-bold text-navy-800 text-lg mb-1">{b.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Estimez vos économies selon votre volume"
        subtitle="Partagez votre volume mensuel estimé et vos destinations principales — nous vous préparons une grille tarifaire personnalisée."
        cta1={{ label: "Demander une grille personnalisée", href: "/contact" }}
        cta2={{ label: "Voir les minutes prépayées", href: "/produits/minutes-prepayees" }}
      />
    </>
  );
}
