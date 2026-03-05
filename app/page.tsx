import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data VoIP Solutions – Infrastructure Wholesale Voix & SIP",
  description:
    "Opérateur wholesale voix & SIP déclaré en France. Carrier SIP haute capacité, terminaison VoIP A–Z, compatible plateformes IA. Infrastructure multi-POP en Europe.",
};

const trustItems = [
  {
    icon: "🇫🇷",
    label: "Opérateur déclaré",
    desc: "Statut d'opérateur de communications électroniques déclaré en France",
  },
  {
    icon: "🌐",
    label: "Couverture Europe",
    desc: "Points de présence multiples en Europe, routes directes vers les destinations clés",
  },
  {
    icon: "⚡",
    label: "Haute disponibilité",
    desc: "Architecture active/active, SLA garantis, bascule automatique en cas d'incident",
  },
  {
    icon: "🤖",
    label: "Compatible IA",
    desc: "Softswitch Class 4 optimisé pour les agents vocaux IA, callbots et BYOC",
  },
];

const solutions = [
  {
    title: "Opérateurs & Carriers",
    description:
      "Interconnexion SIP directe, transit haute capacité et terminaison internationale pour opérateurs et agrégateurs de trafic voix.",
    href: "/solutions/operateurs",
    icon: "🏗️",
    highlights: ["Interconnexion SIP", "Transit haute capacité", "SLA garantis"],
  },
  {
    title: "Revendeurs",
    description:
      "Voix en marque blanche avec portail de gestion, tarifs dégressifs au volume et support dédié pour développer votre activité.",
    href: "/solutions/revendeurs",
    icon: "🤝",
    highlights: ["Marque blanche", "Tarifs dégressifs", "Support dédié"],
  },
  {
    title: "Intégrateurs & Plateformes IA",
    description:
      "Infrastructure optimisée pour les agents IA vocaux, callbots et plateformes BYOC. Codecs adaptés, faible latence, API de gestion.",
    href: "/solutions/integrateurs",
    icon: "🤖",
    highlights: ["Intégration IA", "BYOC", "API de gestion"],
  },
];

const stats = [
  { value: "99.99%", label: "Disponibilité cible" },
  { value: "< 50ms", label: "Latence intra-Europe" },
  { value: "A–Z", label: "Couverture destinations" },
  { value: "24/7", label: "Support technique" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-4xl">
            <div className="mb-6 flex flex-wrap gap-2">
              <span className="badge bg-brand/20 text-brand-light border border-brand/30 text-sm">
                Opérateur déclaré France
              </span>
              <span className="badge bg-green-500/20 text-green-400 border border-green-500/30 text-sm">
                Infrastructure B2B Wholesale
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
              L&apos;infrastructure voix wholesale{" "}
              <span className="text-brand-light">pour opérateurs</span>{" "}
              et plateformes IA
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-3xl leading-relaxed">
              Data VoIP Solutions est un opérateur de voix wholesale déclaré en France. Carrier SIP haute capacité, terminaison VoIP A–Z, softswitch Class 4 — conçu pour les opérateurs, revendeurs et intégrateurs de plateformes d&apos;agents IA en Europe.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/tarifs" className="btn-primary text-base px-8 py-4">
                Obtenir une grille tarifaire
              </Link>
              <Link href="/contact" className="btn-outline-white text-base px-8 py-4">
                Demander une interconnexion SIP
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-800 border-b border-navy-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-white">{s.value}</div>
                <div className="text-sm text-gray-400 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Une infrastructure pensée pour le wholesale</h2>
            <p className="section-subtitle mx-auto">
              Statut réglementaire, qualité de service et conformité — les fondations d&apos;un partenariat fiable.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustItems.map((item) => (
              <div key={item.label} className="card text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-navy-800 text-lg mb-2">{item.label}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Nos solutions wholesale</h2>
            <p className="section-subtitle mx-auto">
              Des offres adaptées à chaque profil — opérateurs, revendeurs ou intégrateurs de technologies IA.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((sol) => (
              <Link
                key={sol.href}
                href={sol.href}
                className="card group hover:border-brand transition-all"
              >
                <div className="text-4xl mb-4">{sol.icon}</div>
                <h3 className="text-xl font-bold text-navy-800 mb-3 group-hover:text-brand transition-colors">
                  {sol.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{sol.description}</p>
                <ul className="space-y-1">
                  {sol.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 text-brand text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                  En savoir plus
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Nos produits voix</h2>
            <p className="section-subtitle mx-auto">
              Du trafic haute capacité aux minutes prépayées — une gamme complète pour tous les besoins wholesale.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Carrier SIP Haute Capacité",
                desc: "Trunk SIP sans limitation contractuelle de canaux, avec redondance géographique et monitoring 24/7.",
                href: "/produits/carrier-sip",
                color: "bg-blue-600",
              },
              {
                title: "Terminaison VoIP A–Z",
                desc: "Terminaison internationale sur des centaines de destinations avec routes directes et présentation CLI fiable.",
                href: "/produits/terminaison-voip-a-z",
                color: "bg-indigo-600",
              },
              {
                title: "Tarifs Dégressifs (Volume Pricing)",
                desc: "Structure tarifaire adaptée à votre volume mensuel, avec paliers automatiques et facturation consolidée.",
                href: "/produits/tarifs-degressifs",
                color: "bg-violet-600",
              },
              {
                title: "Minutes Prépayées",
                desc: "Packs de minutes pour centres d'appels, plateformes outbound et revendeurs. Alertes de seuil et renouvellement automatique.",
                href: "/produits/minutes-prepayees",
                color: "bg-purple-600",
              },
            ].map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200 hover:shadow-lg hover:border-brand transition-all group"
              >
                <div className={`${p.color} rounded-xl w-12 h-12 flex-shrink-0 flex items-center justify-center`}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-navy-800 mb-1 group-hover:text-brand transition-colors">{p.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bottom */}
      <section className="bg-gradient-to-r from-brand-dark to-brand py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Prêt à démarrer un test technique ?
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
            Parlez directement à un ingénieur voix ou IA. Nous vous proposons une grille tarifaire personnalisée et un environnement de test dans les 24 heures.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-outline-white text-base px-8 py-4">
              Démarrer un test technique
            </Link>
            <Link
              href="/tarifs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur text-white font-semibold rounded-lg hover:bg-white/20 transition-colors text-base"
            >
              Voir les tarifs
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur text-white font-semibold rounded-lg hover:bg-white/20 transition-colors text-base"
            >
              Parler à un ingénieur
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
