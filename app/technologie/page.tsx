import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Technologie & Compatibilité IA",
  description:
    "Softswitch Class 4 optimisé pour les flux voix modernes et les plateformes d'agents IA. Faible latence, codecs adaptés, API de gestion, compatibilité BYOC.",
};

const techFeatures = [
  {
    title: "Softswitch Class 4 moderne",
    desc: "Notre softswitch est conçu pour les flux de trafic modernes : traitement haute vitesse des signaux SIP, routage dynamique basé sur la qualité, capacité de montée en charge horizontale.",
    icon: "⚡",
  },
  {
    title: "Routage dynamique qualité",
    desc: "Le routage des appels est ajusté en temps réel selon des métriques de qualité mesurées en continu (ASR, ACD, PDD). Les routes défaillantes sont automatiquement évitées.",
    icon: "🧭",
  },
  {
    title: "Gestion des codecs",
    desc: "Négociation de codec optimisée dans le flux SDP. Support de G.711 (a/µ-law), G.729, G.722 et Opus. Transcoding disponible selon configuration.",
    icon: "🔊",
  },
  {
    title: "IP statiques dédiées",
    desc: "Adresses IP statiques pour simplifier les règles de pare-feu et garantir la traçabilité du trafic. Essentielles pour les environnements IA sécurisés.",
    icon: "🌐",
  },
  {
    title: "Gestion des headers SIP",
    desc: "Manipulation avancée des headers SIP : From, To, P-Asserted-Identity (PAI), P-Preferred-Identity, RPID. Indispensable pour la présentation d'identité dans les flux IA.",
    icon: "📋",
  },
  {
    title: "Monitoring temps réel",
    desc: "Métriques qualité accessibles via API et tableau de bord. Alertes sur dégradation de qualité, avec historique des incidents pour l'analyse post-mortem.",
    icon: "📊",
  },
];

const aiCallFlow = [
  {
    step: 1,
    actor: "Utilisateur",
    action: "Initiation de l'appel",
    detail: "L'utilisateur compose un numéro. L'appel entre sur le réseau téléphonique public (PSTN) ou via un client SIP.",
  },
  {
    step: 2,
    actor: "Data VoIP Solutions",
    action: "Routage SIP",
    detail: "Notre softswitch reçoit l'appel entrant, applique les règles de routage et transmet vers le trunk SIP de la plateforme IA.",
  },
  {
    step: 3,
    actor: "Plateforme IA",
    action: "Traitement vocal",
    detail: "La plateforme d'agents IA (ex. Vapi, LiveKit, Bland, ou solution maison) reçoit le flux audio et déclenche le traitement STT/LLM/TTS.",
  },
  {
    step: 4,
    actor: "Agent IA",
    action: "Réponse vocale",
    detail: "L'agent IA génère une réponse vocale (TTS) et la retransmet via le trunk SIP vers notre infrastructure pour acheminement.",
  },
  {
    step: 5,
    actor: "Data VoIP Solutions",
    action: "Terminaison",
    detail: "Notre infrastructure termine l'audio vers l'utilisateur. Qualité audio maintenue tout au long du flux, latence minimisée.",
  },
];

const integrationResources = [
  {
    title: "Guides de configuration SIP",
    desc: "Documentation pour configurer Data VoIP Solutions avec les principales plateformes d'agents IA (Vapi, LiveKit, Bland.ai, Twilio, Vonage BYOC…).",
    href: "/ressources/documentation-api",
    cta: "Voir les guides",
  },
  {
    title: "API de gestion",
    desc: "API REST pour créer et gérer vos trunks, monitorer les appels en temps réel, accéder aux statistiques qualité et configurer les alertes.",
    href: "/ressources/documentation-api",
    cta: "Explorer l'API",
  },
  {
    title: "Environnement de test",
    desc: "Accès à un environnement SIP de test isolé pour valider votre intégration avant la mise en production. Disponible sous 24h.",
    href: "/contact",
    cta: "Demander l'accès",
  },
  {
    title: "Support technique spécialisé",
    desc: "Équipe technique avec expertise VoIP & IA pour vous accompagner dans l'intégration et la résolution d'incidents.",
    href: "/contact",
    cta: "Contacter le support",
  },
];

const compatiblePlatforms = [
  "Vapi", "LiveKit", "Bland.ai", "Retell AI", "Twilio (BYOC)", "Vonage (BYOC)",
  "Amazon Connect", "Genesys Cloud", "Asterisk", "FreeSWITCH", "Kamailio", "OpenSIPS",
];

export default function TechnologiePage() {
  return (
    <>
      <PageHero
        badge="Technologie & IA"
        title="Une infrastructure voix conçue pour les plateformes d'agents IA"
        subtitle="Data VoIP Solutions opère un softswitch Class 4 optimisé pour les flux voix modernes : faible latence, support des codecs large bande, gestion fine des headers SIP et compatibilité native avec les principales plateformes d'agents IA vocaux."
        cta1={{ label: "Démarrer un test d'intégration", href: "/contact" }}
        cta2={{ label: "Documentation API", href: "/ressources/documentation-api" }}
      />

      {/* Tech positioning */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Positionnement technologique</h2>
            <p className="section-subtitle mx-auto">
              Un softswitch Class 4 pensé pour les nouvelles architectures voix — de l&apos;appel classique aux agents IA conversationnels.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techFeatures.map((f) => (
              <div key={f.title} className="card">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-navy-800 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI call flow */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Flux d&apos;un appel avec agent IA</h2>
            <p className="section-subtitle mx-auto">
              Comment Data VoIP Solutions s&apos;intègre dans l&apos;architecture d&apos;un appel traité par un agent IA vocal.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {aiCallFlow.map((step, idx) => (
              <div key={step.step} className="flex gap-4 items-start">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                  {idx < aiCallFlow.length - 1 && (
                    <div className="w-px h-8 bg-brand/20 mt-1" />
                  )}
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4 flex-1 mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="badge bg-navy-800 text-white text-xs">{step.actor}</span>
                    <span className="font-semibold text-navy-800 text-sm">{step.action}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compatible platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Plateformes et équipements compatibles</h2>
            <p className="section-subtitle mx-auto">
              Data VoIP Solutions est compatible avec l&apos;ensemble des plateformes et équipements supportant le protocole SIP standard.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {compatiblePlatforms.map((platform) => (
              <span
                key={platform}
                className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200"
              >
                {platform}
              </span>
            ))}
            <span className="px-4 py-2 bg-brand/10 rounded-full text-sm font-medium text-brand border border-brand/20">
              + Tout équipement SIP standard
            </span>
          </div>
        </div>
      </section>

      {/* Integration resources */}
      <section className="py-20 bg-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Ressources d&apos;intégration</h2>
            <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour intégrer Data VoIP Solutions dans votre architecture voix IA.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {integrationResources.map((r) => (
              <div key={r.title} className="bg-navy-700 rounded-2xl p-6">
                <h3 className="font-bold text-lg mb-2">{r.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">{r.desc}</p>
                <Link href={r.href} className="text-brand-light text-sm font-semibold hover:underline">
                  {r.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prêt à intégrer votre plateforme IA ?"
        subtitle="Accès à un environnement de test SIP dédié sous 24 heures. Notre équipe vous accompagne de la configuration à la mise en production."
        cta1={{ label: "Démarrer un test d'intégration", href: "/contact" }}
        cta2={{ label: "Voir la documentation", href: "/ressources/documentation-api" }}
      />
    </>
  );
}
