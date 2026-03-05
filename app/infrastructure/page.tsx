import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Infrastructure & Conformité",
  description:
    "Infrastructure voix wholesale haute disponibilité avec POP répartis en Europe, architecture active/active, conformité réglementaire opérateur et SLA contractuels.",
};

const pops = [
  {
    location: "Paris, France",
    role: "POP Principal",
    datacenter: "Tier III",
    interconnexions: "France IX, LINX, autres IXP majeurs",
    latence: "< 5ms (Île-de-France)",
    notes: "Hub central de routage, conformité ARCEP",
  },
  {
    location: "Marseille, France",
    role: "POP Secondaire",
    datacenter: "Tier III",
    interconnexions: "Marseille-IX, liens méditérranéens",
    latence: "< 10ms (Sud de la France)",
    notes: "Redondance géographique nationale, gateway MENA",
  },
  {
    location: "Francfort, Allemagne",
    role: "POP Europe Centrale",
    datacenter: "Tier III+",
    interconnexions: "DE-CIX (plus grand IXP mondial), NL-IX",
    latence: "< 15ms (Europe Centrale)",
    notes: "Couverture DACH, Europe de l'Est",
  },
  {
    location: "Amsterdam, Pays-Bas",
    role: "POP Europe Nord-Ouest",
    datacenter: "Tier III",
    interconnexions: "AMS-IX, NL-IX, LINX",
    latence: "< 20ms (Benelux, UK, Scandinavie)",
    notes: "Couverture Benelux, UK, Scandinavie",
  },
];

const slaTable = [
  ["Disponibilité réseau", "99,99%", "Sur base mensuelle, hors maintenances planifiées"],
  ["Délai de bascule (incident)", "< 30 secondes", "Bascule automatique active/active"],
  ["Temps de réponse support P1", "< 15 minutes", "Incidents critiques (réseau down)"],
  ["Temps de réponse support P2", "< 1 heure", "Dégradation significative de qualité"],
  ["Temps de réponse support P3", "< 4 heures", "Incidents non critiques"],
  ["Fenêtre de maintenance planifiée", "Hors heures de pointe", "Notification 48h à l'avance"],
  ["RTO (Recovery Time Objective)", "< 30 minutes", "En cas d'incident majeur"],
  ["RPO (Recovery Point Objective)", "< 5 minutes", "Pour les données de configuration"],
];

const complianceItems = [
  {
    title: "Opérateur déclaré ARCEP",
    desc: "Data VoIP Solutions est un opérateur de communications électroniques déclaré auprès de l'Autorité de Régulation des Communications Électroniques et des Postes (ARCEP) en France.",
    icon: "🇫🇷",
  },
  {
    title: "Présentation CLI certifiée",
    desc: "La présentation du numéro appelant (CLI) est conforme aux exigences ARCEP et aux réglementations des pays de destination. Support de P-Asserted-Identity (PAI).",
    icon: "📞",
  },
  {
    title: "Standards téléphonie supportés",
    desc: "RFC 3261 (SIP), RFC 3264 (SDP), RFC 2833 (DTMF), RFC 4566 (SDP), RFC 3550 (RTP). Conformité aux recommandations ETSI.",
    icon: "📐",
  },
  {
    title: "Enregistrements légaux",
    desc: "Conformité aux obligations d'enregistrement et de conservation des données de communication selon les exigences légales françaises et européennes.",
    icon: "📁",
  },
  {
    title: "RGPD",
    desc: "Traitement des données de trafic conforme au Règlement Général sur la Protection des Données. Hébergement des données en Europe.",
    icon: "🔒",
  },
  {
    title: "Qualité de service (QoS)",
    desc: "Mise en œuvre de mécanismes de QoS sur l'ensemble du réseau de transport. Priorisation du trafic voix sur les liens d'interconnexion.",
    icon: "⚡",
  },
];

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        badge="Infrastructure & Conformité"
        title="Une infrastructure voix wholesale conçue pour la haute disponibilité"
        subtitle="Data VoIP Solutions opère sa propre infrastructure de softswitch Class 4 avec des points de présence répartis en France et en Europe, une architecture active/active et des engagements SLA contractuels."
        cta1={{ label: "Télécharger la fiche technique", href: "/contact" }}
        cta2={{ label: "Demander un test de connexion", href: "/contact" }}
      />

      {/* Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-title">Notre vision de l&apos;infrastructure wholesale</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  L&apos;infrastructure de Data VoIP Solutions est conçue autour de trois principes : haute disponibilité, performance et souveraineté des données.
                </p>
                <p>
                  Nous opérons notre propre réseau de softswitch Class 4 — pas de dépendance à un opérateur tiers pour le routage de votre trafic. Chaque POP est interconnecté directement aux Internet Exchange Points (IXP) majeurs de sa région.
                </p>
                <p>
                  L&apos;ensemble des données de trafic est hébergé et traité sur des infrastructures localisées en Europe, conformément aux exigences RGPD.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "4", label: "Points de présence", sub: "France & Europe" },
                { value: "99,99%", label: "Disponibilité cible", sub: "Base mensuelle" },
                { value: "< 30s", label: "Temps de bascule", sub: "Failover automatique" },
                { value: "24/7", label: "Supervision active", sub: "NOC dédié" },
              ].map((stat) => (
                <div key={stat.label} className="bg-navy-800 rounded-2xl p-6 text-white text-center">
                  <div className="text-2xl font-extrabold text-brand-light">{stat.value}</div>
                  <div className="text-sm font-semibold mt-1">{stat.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POPs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Points de présence (POP)</h2>
            <p className="section-subtitle mx-auto">
              Quatre POP répartis stratégiquement pour couvrir la France et les principaux marchés européens.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr>
                    <th className="table-th">Localisation</th>
                    <th className="table-th">Rôle</th>
                    <th className="table-th">Datacenter</th>
                    <th className="table-th">Interconnexions</th>
                    <th className="table-th">Latence cible</th>
                  </tr>
                </thead>
                <tbody>
                  {pops.map((pop, i) => (
                    <tr key={pop.location}>
                      <td className={i % 2 === 0 ? "table-td font-semibold" : "table-td-alt font-semibold"}>
                        {pop.location}
                      </td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                        <span className="badge bg-navy-800 text-white text-xs">{pop.role}</span>
                      </td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>{pop.datacenter}</td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"} style={{ fontSize: "0.75rem" }}>{pop.interconnexions}</td>
                      <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                        <span className="text-green-600 font-medium">{pop.latence}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="section-title">Architecture active/active</h2>
              <div className="mt-6 space-y-4 text-gray-600">
                <p>
                  Contrairement aux architectures active/passive où un second serveur attend en veille, notre architecture active/active fait transiter du trafic en production sur tous les POP simultanément.
                </p>
                <p>
                  En cas de défaillance d&apos;un POP, le trafic est redirigé automatiquement vers les POP disponibles en moins de 30 secondes, via des mécanismes DNS SRV et des algorithmes de détection de défaillance en temps réel.
                </p>
                <p>
                  Les appels en cours au moment d&apos;un bascule sont maintenus dans la mesure du possible, selon la nature de l&apos;incident et la configuration SIP de votre équipement.
                </p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="font-bold text-navy-800 text-lg mb-6">Comportement en cas d&apos;incident</h3>
              <div className="space-y-4">
                {[
                  { phase: "Détection", time: "< 5s", desc: "Détection automatique de la défaillance via sondes santé inter-POP" },
                  { phase: "Bascule", time: "< 30s", desc: "Redirection du nouveau trafic vers les POP disponibles" },
                  { phase: "Notification", time: "< 5 min", desc: "Alerte automatique à votre équipe technique et à la nôtre" },
                  { phase: "Résolution", time: "P1 < 30 min", desc: "Prise en charge et résolution selon la classification d'incident" },
                ].map((phase) => (
                  <div key={phase.phase} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-20 text-right">
                      <span className="text-xs font-bold text-brand">{phase.time}</span>
                    </div>
                    <div className="w-px bg-brand/30 flex-shrink-0" />
                    <div>
                      <span className="font-semibold text-navy-800 text-sm">{phase.phase}</span>
                      <p className="text-gray-600 text-xs mt-0.5">{phase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Conformité réglementaire</h2>
            <p className="section-subtitle mx-auto">
              Opérateur déclaré, conformité ARCEP, standards téléphonie européens — les garanties réglementaires pour vos propres engagements clients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceItems.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-navy-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">Engagements SLA</h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Des engagements de niveau de service définis contractuellement et adossés à notre propre infrastructure.
          </p>
          <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th">Engagement</th>
                  <th className="table-th">Valeur cible</th>
                  <th className="table-th">Précision</th>
                </tr>
              </thead>
              <tbody>
                {slaTable.map(([engagement, value, note], i) => (
                  <tr key={engagement}>
                    <td className={i % 2 === 0 ? "table-td font-medium" : "table-td-alt font-medium"}>{engagement}</td>
                    <td className={i % 2 === 0 ? "table-td" : "table-td-alt"}>
                      <span className="text-green-600 font-semibold">{value}</span>
                    </td>
                    <td className={i % 2 === 0 ? "table-td text-xs text-gray-500" : "table-td-alt text-xs text-gray-500"}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Besoin de détails sur notre infrastructure ?"
        subtitle="Téléchargez notre fiche technique infrastructure ou demandez un test de connexion depuis vos équipements."
        cta1={{ label: "Télécharger la fiche technique", href: "/contact" }}
        cta2={{ label: "Demander un test de connexion", href: "/contact" }}
      />
    </>
  );
}
