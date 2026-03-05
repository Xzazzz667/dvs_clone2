import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions Intégrateurs & Plateformes IA",
  description:
    "Infrastructure voix optimisée pour les agents IA vocaux, callbots et plateformes BYOC. Softswitch Class 4, codecs adaptés à la voix IA, faible latence, API de gestion.",
};

const useCases = [
  {
    title: "Agents vocaux IA (AI Voice Agents)",
    desc: "Connectez vos plateformes d'agents conversationnels IA au réseau téléphonique public. Qualité audio optimale, faible latence, codecs adaptés à la synthèse vocale.",
    icon: "🎙️",
  },
  {
    title: "Callbots & automatisation",
    desc: "Infrastructure voix pour les scénarios d'appels automatisés entrants et sortants. Scalabilité instantanée selon vos volumes de campagne.",
    icon: "🤖",
  },
  {
    title: "BYOC (Bring Your Own Carrier)",
    desc: "Réduisez vos coûts de terminaison en apportant votre propre infrastructure carrier sur les plateformes IA (Twilio, Vonage, etc.).",
    icon: "🔗",
  },
  {
    title: "Centres de contact IA",
    desc: "Alimentez votre CCaaS ou votre solution de centre de contact augmentée par l'IA avec des trunks SIP fiables et performants.",
    icon: "📞",
  },
];

const techFeatures = [
  {
    title: "Softswitch Class 4 optimisé",
    desc: "Notre infrastructure de routage est conçue pour les flux modernes, avec un traitement haute vitesse des signaux SIP et une latence minimisée.",
  },
  {
    title: "Codecs adaptés à la voix IA",
    desc: "Support de G.711, G.722 et Opus. Les codecs large bande garantissent une fidélité audio essentielle pour la compréhension par les modèles de langage.",
  },
  {
    title: "IP statiques dédiées",
    desc: "Adresses IP statiques pour simplifier les règles de pare-feu et garantir la traçabilité du trafic dans vos environnements sécurisés.",
  },
  {
    title: "Gestion des headers SIP",
    desc: "Manipulation fine des headers SIP pour la présentation d'identité (From, P-Asserted-Identity, PAI) selon les exigences de vos plateformes IA.",
  },
  {
    title: "Environnement de test dédié",
    desc: "Accès à un environnement de test SIP isolé pour valider vos intégrations avant la mise en production, sans impact sur le trafic de production.",
  },
  {
    title: "API de gestion",
    desc: "API REST pour gérer vos trunks, consulter les statistiques de qualité et automatiser la supervision de votre infrastructure voix.",
  },
];

const integrationSteps = [
  {
    step: 1,
    title: "Demande de test",
    desc: "Contactez-nous avec votre cas d'usage. Nous vous fournissons les credentials SIP et les paramètres d'accès à l'environnement de test.",
  },
  {
    step: 2,
    title: "Configuration SIP",
    desc: "Configurez votre plateforme IA avec les paramètres fournis. Nos guides de configuration couvrent les principales plateformes (Twilio, LiveKit, Vapi, etc.).",
  },
  {
    step: 3,
    title: "Validation technique",
    desc: "Tests d'appels entrants/sortants, validation des codecs, des headers SIP et des performances de latence avec notre équipe technique.",
  },
  {
    step: 4,
    title: "Mise en production",
    desc: "Passage en production avec SLA actifs, monitoring continu et support technique spécialisé IA/VoIP.",
  },
];

export default function IntegrateursPage() {
  return (
    <>
      <PageHero
        badge="Solutions Intégrateurs & IA"
        title="Infrastructure voix pour vos plateformes d'agents IA"
        subtitle="Data VoIP Solutions fournit les trunks SIP et l'infrastructure wholesale aux intégrateurs et plateformes d'agents IA vocaux. Softswitch Class 4, faible latence, codecs optimisés — pour des conversations IA fluides et fiables."
        cta1={{ label: "Démarrer un test d'intégration", href: "/contact" }}
        cta2={{ label: "Documentation API", href: "/ressources/documentation-api" }}
      />

      {/* Use cases */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Cas d&apos;usage IA & voix</h2>
            <p className="section-subtitle mx-auto">
              Des scenarios variés, une infrastructure commune — scalable, fiable, compatible avec les principaux frameworks d&apos;agents IA.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {useCases.map((uc) => (
              <div key={uc.title} className="card flex gap-4 items-start">
                <div className="text-4xl flex-shrink-0">{uc.icon}</div>
                <div>
                  <h3 className="font-bold text-navy-800 text-lg mb-2">{uc.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Caractéristiques techniques pour l&apos;intégration IA</h2>
            <p className="section-subtitle mx-auto">
              Une infrastructure pensée pour les exigences des plateformes d&apos;IA modernes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techFeatures.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="w-8 h-8 bg-brand rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-bold text-navy-800 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intégration flow */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment intégrer en 4 étapes</h2>
            <p className="section-subtitle mx-auto">
              De la demande d&apos;accès au test à la mise en production, notre équipe vous accompagne à chaque étape.
            </p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-gray-200" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {integrationSteps.map((step) => (
                <div key={step.step} className="relative bg-white rounded-2xl border border-gray-200 p-6 text-center">
                  <div className="w-10 h-10 bg-brand rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-4 relative z-10">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-navy-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 bg-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Ressources d&apos;intégration disponibles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Guides de configuration SIP",
                desc: "Documentation pour configurer Data VoIP Solutions avec les principales plateformes IA et softphones.",
                href: "/ressources/documentation-api",
                cta: "Voir la documentation",
              },
              {
                title: "API de gestion",
                desc: "API REST pour piloter vos trunks, monitorer la qualité et automatiser la supervision.",
                href: "/ressources/documentation-api",
                cta: "Explorer l'API",
              },
              {
                title: "Support technique spécialisé",
                desc: "Accès à une équipe technique expérimentée en intégration VoIP/IA pour accélérer votre mise en production.",
                href: "/contact",
                cta: "Contacter le support",
              },
            ].map((r) => (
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
        title="Démarrez votre test d'intégration aujourd'hui"
        subtitle="Notre équipe vous fournit les accès SIP de test dans les 24 heures. Validation technique comprise."
        cta1={{ label: "Démarrer un test d'intégration", href: "/contact" }}
        cta2={{ label: "Voir la documentation", href: "/ressources/documentation-api" }}
      />
    </>
  );
}
