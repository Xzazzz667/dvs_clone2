import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Carrier SIP Haute Capacité",
  description:
    "Trunk SIP haute capacité pour opérateurs et revendeurs. Réseau en propre, points de présence multi-POP en Europe, conformité et qualité de service, sans limitation contractuelle de canaux.",
};

const highlights = [
  { label: "Réseau opéré en propre", icon: "🏗️", desc: "Infrastructure de softswitch Class 4 exploitée directement par Data VoIP Solutions, sans dépendance à un tiers." },
  { label: "Multi-POP Europe", icon: "🌍", desc: "Points de présence en France et dans les principales métropoles européennes pour une faible latence sur l'ensemble du territoire." },
  { label: "Sans limite de canaux", icon: "♾️", desc: "Aucune limitation contractuelle sur le nombre de canaux SIP simultanés. Capacité ajustable en temps réel." },
  { label: "Conformité opérateur", icon: "⚖️", desc: "Opérateur déclaré, conformité ARCEP, présentation CLI certifiée, enregistrements légaux disponibles." },
  { label: "SLA contractuels", icon: "📋", desc: "Disponibilité garantie contractuellement avec niveaux de priorité d'incident structurés et délais de réponse définis." },
  { label: "Monitoring 24/7", icon: "🔍", desc: "Supervision active de votre trafic, alertes proactives et accès au tableau de bord qualité en temps réel." },
];

const techSpecs = [
  ["Protocole de signalisation", "SIP (RFC 3261)"],
  ["Transport", "UDP, TCP, TLS (optionnel)"],
  ["Codecs supportés", "G.711 a-law, G.711 µ-law, G.729, G.722, Opus"],
  ["Authentification", "IP statique, Digest SIP (MD5/SHA)"],
  ["Transport RTP/SRTP", "RTP standard, SRTP optionnel"],
  ["Redondance signalisation", "DNS SRV, failover automatique < 30s"],
  ["Monitoring qualité", "ASR, ACD, PDD, MOS estimé"],
  ["Headers SIP supportés", "From, To, P-Asserted-Identity, P-Preferred-Identity"],
  ["DTMF", "RFC 2833, SIP INFO, In-band"],
  ["Nat traversal", "STUN/TURN, IP statique recommandée"],
  ["Disponibilité cible", "99,99% (hors maintenances planifiées)"],
  ["Délai de bascule", "< 30 secondes (architecture active/active)"],
];

export default function CarrierSipPage() {
  return (
    <>
      <PageHero
        badge="Produit"
        title="Carrier SIP Haute Capacité"
        subtitle="Le trunk SIP wholesale de Data VoIP Solutions, conçu pour les volumes opérateurs. Réseau en propre, multi-POP Europe, sans limitation de canaux — avec les SLA que vous attendez d'un opérateur déclaré."
        cta1={{ label: "Demander une interconnexion SIP", href: "/contact" }}
        cta2={{ label: "Contacter un ingénieur réseau", href: "/contact" }}
      />

      {/* Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Ce qui différencie notre Carrier SIP</h2>
            <p className="section-subtitle mx-auto">
              Un trunk SIP n&apos;est pas un commodity. La qualité de l&apos;infrastructure sous-jacente fait toute la différence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <div key={h.label} className="card">
                <div className="text-3xl mb-3">{h.icon}</div>
                <h3 className="font-bold text-navy-800 text-lg mb-2">{h.label}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="section-title">Pourquoi choisir le Carrier SIP Data VoIP Solutions ?</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  La plupart des agrégateurs SIP revendent de la capacité achetée auprès d&apos;autres opérateurs. Chez Data VoIP Solutions, nous opérons notre propre réseau de softswitch Class 4 avec des POP répartis en Europe.
                </p>
                <p>
                  Cela signifie que nous maîtrisons l&apos;ensemble de la chaîne : routage, qualité, incidents, conformité. Pas d&apos;intermédiaire entre votre trafic et l&apos;infrastructure.
                </p>
                <p>
                  Les engagements SLA que nous proposons sont des engagements réels, adossés à notre propre infrastructure — pas à des SLA de tiers que nous ne maîtrisons pas.
                </p>
              </div>
            </div>
            <div className="bg-navy-800 rounded-2xl p-8 text-white">
              <h3 className="font-bold text-xl mb-6">Comparatif marché</h3>
              <div className="space-y-3">
                {[
                  ["Réseau en propre", true, false],
                  ["Multi-POP Europe", true, "Partiel"],
                  ["Sans limite de canaux", true, false],
                  ["SLA contractuels", true, "Variable"],
                  ["Opérateur déclaré", true, false],
                  ["Support technique dédié", true, false],
                ].map(([label, dvs, market]) => (
                  <div key={String(label)} className="flex items-center gap-3 text-sm py-2 border-b border-navy-600">
                    <div className="flex-1 text-gray-300">{String(label)}</div>
                    <div className="w-24 text-center">
                      <span className="text-green-400 font-semibold">{dvs === true ? "✓ Oui" : String(dvs)}</span>
                    </div>
                    <div className="w-24 text-center">
                      <span className="text-red-400">{market === false ? "✗ Non" : String(market)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex text-xs text-gray-400 gap-3">
                <span className="w-24 text-center font-semibold text-white text-sm">Data VoIP</span>
                <span className="w-24 text-center">Agrégateurs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech specs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-10">Fiche technique — Carrier SIP</h2>
          <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th w-1/2">Paramètre</th>
                  <th className="table-th w-1/2">Valeur</th>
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
          <p className="text-center text-sm text-gray-500 mt-4">
            * Spécifications détaillées disponibles sur demande. Certains paramètres peuvent être ajustés selon votre configuration.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Prêt à connecter votre infrastructure ?"
        subtitle="Demandez votre interconnexion SIP ou contactez un ingénieur réseau pour une étude de faisabilité."
        cta1={{ label: "Demander une interconnexion SIP", href: "/contact" }}
        cta2={{ label: "Contacter un ingénieur réseau", href: "/contact" }}
      />
    </>
  );
}
