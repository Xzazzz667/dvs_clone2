import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions Opérateurs & Carriers",
  description:
    "Interconnexion SIP directe, transit haute capacité et terminaison internationale pour opérateurs, carriers et agrégateurs. Qualité de terminaison, redondance géographique, SLA garantis.",
};

const features = [
  {
    title: "Qualité de terminaison",
    desc: "Routes directes prioritaires vers les destinations clés. Monitoring qualité en temps réel (ASR, ACD, PDD) avec alertes automatiques.",
    icon: "📊",
  },
  {
    title: "Scalabilité sans limite",
    desc: "Capacité en canaux SIP sans plafond contractuel. Montez en charge en quelques heures selon votre trafic.",
    icon: "📈",
  },
  {
    title: "Redondance géographique",
    desc: "Architecture multi-POP en Europe. Bascule automatique active/active en moins de 30 secondes en cas d'incident.",
    icon: "🌍",
  },
  {
    title: "Conformité réglementaire",
    desc: "Opérateur déclaré en France, conformité aux exigences ARCEP et aux standards européens. Présentation CLI certifiée.",
    icon: "⚖️",
  },
  {
    title: "SLA garantis contractuellement",
    desc: "Disponibilité réseau garantie, délais de réponse support définis, niveaux de priorité d'incident structurés.",
    icon: "📋",
  },
  {
    title: "Monitoring 24/7",
    desc: "Supervision temps réel de votre trafic. Accès à un tableau de bord dédié et alertes proactives.",
    icon: "🔍",
  },
];

const techSpecs = [
  ["Protocole de signalisation", "SIP (RFC 3261), TLS optionnel"],
  ["Codecs supportés", "G.711 (a/µ-law), G.729, G.722, Opus"],
  ["Authentification", "IP statique, Digest SIP"],
  ["Transport média", "RTP, SRTP optionnel"],
  ["Redondance", "DNS SRV, failover automatique"],
  ["Monitoring", "SNMP, API REST, tableau de bord web"],
];

export default function OperateursPage() {
  return (
    <>
      <PageHero
        badge="Solutions Opérateurs"
        title="Transit et interconnexion SIP pour opérateurs et carriers"
        subtitle="Data VoIP Solutions fournit une infrastructure wholesale conçue pour les opérateurs à fort volume de trafic voix. Interconnexion SIP directe, transit haute capacité et terminaison internationale — avec les garanties de qualité et de conformité que vous attendez."
        cta1={{ label: "Demander une interconnexion SIP", href: "/contact" }}
        cta2={{ label: "Voir les tarifs", href: "/tarifs" }}
      />

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Ce que nous apportons aux opérateurs</h2>
            <p className="section-subtitle mx-auto">
              Un partenariat wholesale structuré, avec les outils et les garanties nécessaires pour gérer un trafic voix à grande échelle.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-navy-800 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">Une offre pensée pour les volumes opérateurs</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  Data VoIP Solutions opère sa propre infrastructure de softswitch Class 4 avec des points de présence en France et en Europe. Nous ne sommes pas un agrégateur — nous opérons notre propre réseau.
                </p>
                <p>
                  Nos offres opérateurs incluent l&apos;interconnexion SIP directe (peering), le transit de trafic national et international, ainsi que la terminaison vers des centaines de destinations A–Z.
                </p>
                <p>
                  Les tarifs sont définis sur mesure selon votre profil de trafic (destinations, volumes, heures de pointe), avec des grilles dégressives adaptées aux volumes wholesale.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  Demander une interconnexion
                </Link>
                <Link href="/infrastructure" className="btn-secondary">
                  Notre infrastructure
                </Link>
              </div>
            </div>
            <div className="bg-navy-800 rounded-2xl p-8 text-white">
              <h3 className="font-bold text-xl mb-6">Services inclus</h3>
              <ul className="space-y-4">
                {[
                  "Interconnexion SIP directe (peering ou client)",
                  "Transit voix national et international",
                  "Terminaison A–Z sur destinations sélectionnées",
                  "Présentation CLI (numéro appelant)",
                  "Portail de supervision et reporting",
                  "Support technique dédié",
                  "Grille tarifaire personnalisée",
                  "SLA contractuels",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <svg className="w-5 h-5 text-brand-light flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tech specs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-10">Spécifications techniques d&apos;interconnexion</h2>
          <div className="max-w-3xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th rounded-tl-2xl">Paramètre</th>
                  <th className="table-th rounded-tr-2xl">Valeur / Spécification</th>
                </tr>
              </thead>
              <tbody>
                {techSpecs.map(([param, value], i) => (
                  <tr key={param}>
                    <td className={i % 2 === 0 ? "table-td font-medium" : "table-td-alt font-medium"}>{param}</td>
                    <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prêt à démarrer une interconnexion ?"
        subtitle="Notre équipe technique vous prépare une proposition en 24 heures — grille tarifaire personnalisée et environnement de test inclus."
        cta1={{ label: "Demander une interconnexion SIP", href: "/contact" }}
        cta2={{ label: "Contacter un ingénieur réseau", href: "/contact" }}
      />
    </>
  );
}
