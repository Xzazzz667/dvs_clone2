import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Minutes Prépayées",
  description:
    "Packs de minutes prépayées pour centres d'appels, plateformes outbound et revendeurs. Achat de crédit, alertes de seuil, renouvellement automatique optionnel.",
};

const packs = [
  {
    name: "Découverte",
    minutes: "5 000 min",
    targetUser: "Test & démarrage",
    features: [
      "Accès à toutes les destinations",
      "Suivi de consommation en temps réel",
      "Alertes à 80% et 100% du crédit",
      "Renouvellement manuel",
    ],
    highlight: false,
  },
  {
    name: "Croissance",
    minutes: "25 000 min",
    targetUser: "PME & plateformes outbound",
    features: [
      "Toutes les destinations incluses",
      "Alertes de seuil configurables",
      "Tableau de bord de consommation",
      "Renouvellement automatique optionnel",
    ],
    highlight: false,
  },
  {
    name: "Business",
    minutes: "100 000 min",
    targetUser: "Centres d'appels & revendeurs",
    features: [
      "Tarif unitaire réduit",
      "Alertes multi-seuil personnalisées",
      "Rapport de consommation hebdomadaire",
      "Support prioritaire",
      "Renouvellement automatique disponible",
    ],
    highlight: true,
  },
  {
    name: "Entreprise",
    minutes: "500 000+ min",
    targetUser: "Grands comptes & opérateurs",
    features: [
      "Tarif sur mesure",
      "Compte commercial dédié",
      "Rapport personnalisé",
      "SLA renforcés",
      "Renouvellement automatique inclus",
    ],
    highlight: false,
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Achat de crédit",
    desc: "Choisissez un pack de minutes adapté à votre volume. Paiement en ligne ou sur facture selon votre statut commercial.",
  },
  {
    step: "2",
    title: "Activation immédiate",
    desc: "Votre crédit de minutes est disponible immédiatement après validation du paiement. Pas de délai d'activation.",
  },
  {
    step: "3",
    title: "Suivi de consommation",
    desc: "Consultez votre solde en temps réel depuis le portail. Recevez des alertes automatiques aux seuils que vous configurez.",
  },
  {
    step: "4",
    title: "Renouvellement",
    desc: "Renouvelez manuellement à tout moment, ou activez le renouvellement automatique pour ne jamais manquer de crédit.",
  },
];

export default function MinutesPrepayeesPage() {
  return (
    <>
      <PageHero
        badge="Produit"
        title="Minutes Prépayées"
        subtitle="Des packs de minutes voix pour les centres d'appels, plateformes outbound et revendeurs. Achetez du crédit, suivez votre consommation en temps réel et rechargez quand vous le souhaitez."
        cta1={{ label: "Acheter des minutes maintenant", href: "/contact" }}
        cta2={{ label: "Parler à un conseiller wholesale", href: "/contact" }}
      />

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment fonctionnent les minutes prépayées</h2>
            <p className="section-subtitle mx-auto">
              Un fonctionnement simple et transparent, pensé pour les équipes qui ont besoin de visibilité sur leurs coûts voix.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step} className="card text-center">
                <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-bold text-navy-800 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Nos packs de minutes</h2>
            <p className="section-subtitle mx-auto">
              Quatre niveaux adaptés à votre volume d&apos;appels et à votre organisation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packs.map((pack) => (
              <div
                key={pack.name}
                className={`bg-white rounded-2xl border-2 p-6 relative ${
                  pack.highlight ? "border-brand shadow-lg shadow-brand/10" : "border-gray-200"
                }`}
              >
                {pack.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="badge bg-brand text-white text-xs px-4">Plus populaire</span>
                  </div>
                )}
                <h3 className="font-bold text-navy-800 text-xl mb-1">{pack.name}</h3>
                <div className="text-3xl font-extrabold text-brand mb-1">{pack.minutes}</div>
                <p className="text-xs text-gray-500 mb-4">{pack.targetUser}</p>
                <ul className="space-y-2 mb-6">
                  {pack.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                    pack.highlight
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "border border-brand text-brand hover:bg-brand hover:text-white"
                  }`}
                >
                  Obtenir un devis
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            * Les tarifs exacts par minute varient selon votre destination et votre volume. Contactez-nous pour un devis précis.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">Gestion de votre crédit, en toute autonomie</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  Le portail de gestion vous donne accès en temps réel à votre solde de minutes, votre historique d&apos;appels et vos statistiques de consommation.
                </p>
                <p>
                  Configurez des alertes de seuil personnalisées (par exemple à 30%, 10% et 5% du crédit restant) pour ne jamais être pris au dépourvu.
                </p>
                <p>
                  Le renouvellement automatique est disponible à partir du pack Croissance. Il se déclenche automatiquement lorsque votre solde atteint le seuil que vous avez défini.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Suivi temps réel", desc: "Solde et appels en cours consultables à tout moment", icon: "📊" },
                { label: "Alertes configurables", desc: "Notifications email et SMS aux seuils que vous choisissez", icon: "🔔" },
                { label: "Renouvellement auto", desc: "Rechargement automatique avant épuisement du crédit", icon: "🔄" },
                { label: "Historique complet", desc: "Logs d'appels détaillés téléchargeables en CSV", icon: "📁" },
              ].map((f) => (
                <div key={f.label} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <div className="text-2xl mb-2">{f.icon}</div>
                  <h4 className="font-semibold text-navy-800 text-sm mb-1">{f.label}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prêt à démarrer avec les minutes prépayées ?"
        subtitle="Achetez votre premier pack ou parlez à un conseiller wholesale pour définir l'offre la mieux adaptée à votre activité."
        cta1={{ label: "Acheter des minutes maintenant", href: "/contact" }}
        cta2={{ label: "Parler à un conseiller wholesale", href: "/contact" }}
      />
    </>
  );
}
