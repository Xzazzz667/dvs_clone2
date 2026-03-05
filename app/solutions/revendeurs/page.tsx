import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Solutions Revendeurs",
  description:
    "Voix en marque blanche pour revendeurs et intégrateurs de services télécom. Tarifs dégressifs au volume, portail de gestion, accompagnement dédié. Sans minimum contractuel de départ.",
};

const benefits = [
  {
    title: "Voix en marque blanche",
    desc: "Revendez nos services sous votre propre marque. Votre identité, notre infrastructure.",
    icon: "🏷️",
  },
  {
    title: "Marges maîtrisées",
    desc: "Structure tarifaire wholesale vous permettant de définir vos propres marges selon votre positionnement commercial.",
    icon: "💰",
  },
  {
    title: "Tarifs dégressifs",
    desc: "Plus votre volume augmente, plus votre coût unitaire diminue. Paliers automatiques selon votre consommation mensuelle.",
    icon: "📉",
  },
  {
    title: "Sans minimum contractuel",
    desc: "Démarrez sans engagement de volume minimal. Idéal pour les revendeurs en phase de démarrage ou de croissance.",
    icon: "🚀",
  },
  {
    title: "Portail de gestion",
    desc: "Accès à un portail dédié pour consulter vos statistiques de trafic, vos factures et gérer vos comptes clients.",
    icon: "📱",
  },
  {
    title: "Support dédié",
    desc: "Accès à un interlocuteur technique dédié et support prioritaire pour vous et vos clients finaux.",
    icon: "🎧",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Signature d'un accord de partenariat",
    desc: "Définition des conditions commerciales, des volumes cibles et des services inclus dans votre offre revendeur.",
  },
  {
    step: "02",
    title: "Configuration technique",
    desc: "Mise en place de votre trunk SIP dédié, configuration de vos serveurs ou intégration via API selon votre architecture.",
  },
  {
    step: "03",
    title: "Phase de test",
    desc: "Environnement de test dédié pour valider la qualité, les codecs et les scénarios d'appels avant la mise en production.",
  },
  {
    step: "04",
    title: "Mise en production et suivi",
    desc: "Passage en production avec support actif de notre équipe. Accès au portail de suivi et reporting mensuel.",
  },
];

export default function RevendeursPage() {
  return (
    <>
      <PageHero
        badge="Solutions Revendeurs"
        title="Revendez la voix wholesale sous votre marque"
        subtitle="Data VoIP Solutions vous fournit l'infrastructure voix que vous revendez sous votre propre identité. Tarifs dégressifs, portail de gestion, support dédié — tout ce qu'il faut pour développer votre activité."
        cta1={{ label: "Devenir revendeur", href: "/contact" }}
        cta2={{ label: "Programme Partenaires", href: "/partenaires" }}
      />

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Pourquoi choisir Data VoIP Solutions comme fournisseur ?</h2>
            <p className="section-subtitle mx-auto">
              Un modèle conçu pour que vous puissiez vous concentrer sur votre business, pas sur l&apos;infrastructure.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="card">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-navy-800 text-lg mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment démarrer en tant que revendeur</h2>
            <p className="section-subtitle mx-auto">
              Un processus simple et accompagné, du premier contact à la mise en production.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step} className="relative">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 h-full">
                  <div className="text-4xl font-extrabold text-brand/20 mb-3">{step.step}</div>
                  <h3 className="font-bold text-navy-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Un modèle tarifaire adapté à votre volume</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Les tarifs revendeurs de Data VoIP Solutions sont construits en paliers progressifs. Plus votre volume mensuel est élevé, plus votre coût unitaire est compétitif.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Il n&apos;y a pas de minimum contractuel au démarrage — vous commencez à votre rythme, et les paliers s&apos;appliquent automatiquement à mesure que vous croissez.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/produits/tarifs-degressifs" className="btn-primary">
                  Voir les paliers tarifaires
                </Link>
                <Link href="/partenaires" className="btn-secondary">
                  Programme Partenaires
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { label: "Starter", volume: "< 50 000 min/mois", desc: "Pour démarrer sans engagement" },
                { label: "Business", volume: "50 000 – 250 000 min/mois", desc: "Tarifs dégressifs niveau 2" },
                { label: "Pro", volume: "250 000 – 1 M min/mois", desc: "Conditions préférentielles" },
                { label: "Enterprise", volume: "> 1 M min/mois", desc: "Grille sur mesure + compte dédié" },
              ].map((tier) => (
                <div key={tier.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div>
                    <span className="font-semibold text-navy-800">{tier.label}</span>
                    <p className="text-sm text-gray-500 mt-0.5">{tier.desc}</p>
                  </div>
                  <span className="text-sm font-medium text-brand bg-blue-50 px-3 py-1 rounded-full">
                    {tier.volume}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prêt à rejoindre le réseau de revendeurs ?"
        subtitle="Contactez-nous pour recevoir votre proposition revendeur personnalisée et démarrer votre test technique."
        cta1={{ label: "Devenir revendeur", href: "/contact" }}
        cta2={{ label: "Voir le programme partenaires", href: "/partenaires" }}
      />
    </>
  );
}
