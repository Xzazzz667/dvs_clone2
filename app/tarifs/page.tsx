import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Tarifs Wholesale",
  description:
    "Tarifs wholesale voix et SIP de Data VoIP Solutions. Grilles tarifaires dégressives selon le volume, minutes prépayées, carrier SIP. Contactez-nous pour une grille personnalisée.",
};

const productSummaries = [
  {
    name: "Carrier SIP Haute Capacité",
    desc: "Trunk SIP pour opérateurs et revendeurs à fort volume. Canaux illimités, multi-POP Europe, SLA garantis.",
    from: "Sur demande",
    href: "/produits/carrier-sip",
    features: ["Canaux illimités", "SLA contractuels", "Multi-POP Europe", "Support dédié"],
    highlight: false,
  },
  {
    name: "Terminaison VoIP A–Z",
    desc: "Terminaison internationale couverture A–Z avec routes directes prioritaires. France, Europe, Amériques et au-delà.",
    from: "Sur devis (volume)",
    href: "/produits/terminaison-voip-a-z",
    features: ["Routes directes", "Présentation CLI", "Monitoring qualité", "Couverture A–Z"],
    highlight: false,
  },
  {
    name: "Tarifs Dégressifs",
    desc: "Structure tarifaire en paliers automatiques selon votre volume mensuel. Idéal pour les revendeurs en croissance.",
    from: "Paliers progressifs",
    href: "/produits/tarifs-degressifs",
    features: ["4 paliers de volume", "Paliers automatiques", "Facturation consolidée", "Sans minimum initial"],
    highlight: true,
  },
  {
    name: "Minutes Prépayées",
    desc: "Packs de minutes voix pour centres d'appels et plateformes outbound. Activation immédiate, alertes de seuil.",
    from: "Packs dès 5 000 min",
    href: "/produits/minutes-prepayees",
    features: ["Activation immédiate", "Alertes de seuil", "Renouvellement auto", "Portail de suivi"],
    highlight: false,
  },
];

const volumeTiers = [
  { label: "Starter", volume: "< 50K min/mois", reduction: "—", notes: "Tarif standard" },
  { label: "Business", volume: "50K – 250K min/mois", reduction: "–10 à –20%", notes: "Routes prioritaires" },
  { label: "Pro", volume: "250K – 1M min/mois", reduction: "–20 à –35%", notes: "Compte dédié" },
  { label: "Enterprise", volume: "> 1M min/mois", reduction: "Sur mesure", notes: "SLA renforcés" },
];

const faq = [
  {
    q: "Comment obtenir une grille tarifaire ?",
    a: "Contactez-nous via le formulaire de demande de tarifs. Nous vous demandons votre profil de trafic (destinations principales, volume mensuel estimé) pour vous fournir une grille personnalisée sous 24 heures.",
  },
  {
    q: "Y a-t-il un minimum de consommation ?",
    a: "Non. Il n'y a pas de minimum de consommation mensuelle au démarrage. Vous commencez à votre rythme, et les paliers dégressifs s'appliquent automatiquement à mesure que votre volume augmente.",
  },
  {
    q: "Comment sont facturés les appels ?",
    a: "La facturation est réalisée à la minute, arrondie à la seconde selon les offres. La facturation est mensuelle et consolidée sur une seule facture, disponible en format PDF et CSV.",
  },
  {
    q: "Les tarifs incluent-ils la France et l'international ?",
    a: "Les grilles tarifaires couvrent l'ensemble des destinations selon votre offre. La France et les principales destinations européennes bénéficient des routes les plus compétitives.",
  },
  {
    q: "Peut-on simuler les économies avant de s'engager ?",
    a: "Oui. Partagez-nous votre volume estimé et vos destinations principales — nous vous préparerons une simulation tarifaire comparative sans engagement.",
  },
];

export default function TarifsPage() {
  return (
    <>
      <PageHero
        badge="Tarifs"
        title="Des tarifs wholesale adaptés à votre volume"
        subtitle="Data VoIP Solutions propose une structure tarifaire dégrèssive en fonction de votre volume mensuel. Les grilles sont fournies sur demande après étude de votre profil de trafic."
        cta1={{ label: "Demander une grille tarifaire", href: "/contact" }}
        cta2={{ label: "Voir les produits", href: "/produits/tarifs-degressifs" }}
      />

      {/* Pricing principle */}
      <section className="py-16 bg-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold">Notre approche tarifaire wholesale</h2>
            <p className="text-gray-300 mt-3 max-w-2xl mx-auto">
              Nous ne publions pas de grille tarifaire unique — les tarifs wholesale varient selon votre profil de trafic, vos destinations et vos volumes. Voici pourquoi.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: "🎯", title: "Personnalisation", desc: "Votre mix de destinations et votre volume déterminent votre tarif unitaire. Un tarif unique ne reflète pas la réalité du wholesale." },
              { icon: "📈", title: "Volume-dépendant", desc: "Plus votre volume est élevé, plus votre tarif unitaire est compétitif. Les paliers s'appliquent automatiquement." },
              { icon: "⚡", title: "Réponse rapide", desc: "Recevez votre grille personnalisée sous 24 heures après nous avoir transmis votre profil de trafic." },
            ].map((item) => (
              <div key={item.title} className="bg-navy-700 rounded-xl p-6 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Nos offres</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {productSummaries.map((product) => (
              <div
                key={product.name}
                className={`bg-white rounded-2xl border-2 p-6 ${product.highlight ? "border-brand shadow-lg shadow-brand/10" : "border-gray-200"}`}
              >
                {product.highlight && (
                  <span className="badge bg-brand text-white text-xs mb-3">Recommandé</span>
                )}
                <h3 className="font-bold text-navy-800 text-xl mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{product.desc}</p>
                <div className="bg-gray-50 rounded-lg p-3 mb-4 inline-block">
                  <span className="text-xs text-gray-500">À partir de : </span>
                  <span className="font-bold text-brand">{product.from}</span>
                </div>
                <ul className="space-y-1.5 mb-5">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3">
                  <Link href="/contact" className="btn-primary text-sm py-2">
                    Demander les tarifs
                  </Link>
                  <Link href={product.href} className="btn-secondary text-sm py-2">
                    En savoir plus
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volume tiers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Paliers de volume</h2>
            <p className="section-subtitle mx-auto">
              Votre tarif unitaire s&apos;adapte automatiquement à votre volume mensuel.
            </p>
          </div>
          <div className="max-w-3xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th">Palier</th>
                  <th className="table-th">Volume mensuel</th>
                  <th className="table-th">Réduction indicative</th>
                  <th className="table-th">Avantages</th>
                </tr>
              </thead>
              <tbody>
                {volumeTiers.map((tier, i) => (
                  <tr key={tier.label}>
                    <td className={i % 2 === 0 ? "table-td font-bold text-navy-800" : "table-td-alt font-bold text-navy-800"}>
                      {tier.label}
                    </td>
                    <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{tier.volume}</td>
                    <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                      <span className="text-green-600 font-semibold">{tier.reduction}</span>
                    </td>
                    <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{tier.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            * Les pourcentages de réduction sont indicatifs. Les tarifs exacts vous sont communiqués après étude de votre profil.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Questions fréquentes sur les tarifs</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faq.map((item) => (
              <div key={item.q} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h3 className="font-bold text-navy-800 mb-2">{item.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Obtenez votre grille tarifaire personnalisée"
        subtitle="Partagez votre volume estimé et vos destinations — nous vous répondons sous 24 heures avec une grille adaptée à votre profil."
        cta1={{ label: "Demander une grille tarifaire", href: "/contact" }}
        cta2={{ label: "Simuler mes économies", href: "/contact" }}
      />
    </>
  );
}
