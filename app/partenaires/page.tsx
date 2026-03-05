import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Programme Partenaires",
  description:
    "Rejoignez le programme partenaires Data VoIP Solutions. Revendeurs, intégrateurs et apporteurs d'affaires — devenez partenaire et bénéficiez de conditions préférentielles.",
};

const partnerTypes = [
  {
    type: "Revendeur",
    icon: "🏢",
    desc: "Revendez nos services voix wholesale sous votre propre marque ou en complément de vos offres existantes.",
    benefits: [
      "Accès aux tarifs revendeurs dégressifs",
      "Services en marque blanche",
      "Portail de gestion dédié",
      "Support technique prioritaire",
      "Formation commerciale et technique",
    ],
    cta: "Devenir revendeur",
  },
  {
    type: "Intégrateur",
    icon: "🔧",
    desc: "Intégrez Data VoIP Solutions dans vos solutions voix, IA ou UCaaS pour vos clients finaux.",
    benefits: [
      "Accès à l'API de gestion",
      "Environnement de test dédié",
      "Documentation technique complète",
      "Intégration sur mesure possible",
      "Interlocuteur technique dédié",
    ],
    cta: "Devenir intégrateur",
  },
  {
    type: "Apporteur d'affaires",
    icon: "🤝",
    desc: "Recommandez Data VoIP Solutions à vos réseaux et bénéficiez d'une commission sur le trafic généré.",
    benefits: [
      "Commission sur le trafic apporté",
      "Suivi des commissions en temps réel",
      "Matériel de présentation fourni",
      "Support commercial dédié",
      "Aucun investissement technique requis",
    ],
    cta: "Devenir apporteur d'affaires",
  },
];

const programBenefits = [
  {
    title: "Conditions tarifaires préférentielles",
    desc: "Les partenaires bénéficient de grilles tarifaires dédiées, plus compétitives que les conditions standard.",
    icon: "💰",
  },
  {
    title: "Support prioritaire",
    desc: "Accès à un interlocuteur dédié et à un support technique prioritaire pour vous et vos clients.",
    icon: "🎯",
  },
  {
    title: "Ressources commerciales",
    desc: "Accès à des supports de présentation, des études de cas et des argumentaires personnalisables.",
    icon: "📑",
  },
  {
    title: "Formation technique",
    desc: "Sessions de formation sur l'intégration SIP, les cas d'usage IA et les fonctionnalités de nos produits.",
    icon: "🎓",
  },
  {
    title: "Portail partenaires",
    desc: "Accès à un espace dédié pour gérer vos clients, consulter vos statistiques de trafic et vos commissions.",
    icon: "💻",
  },
  {
    title: "Co-marketing",
    desc: "Possibilités de co-marketing pour les partenaires actifs : contenu commun, événements, références clients.",
    icon: "📣",
  },
];

const joinSteps = [
  {
    step: "1",
    title: "Candidature",
    desc: "Remplissez le formulaire de candidature partenaire avec votre profil et vos besoins spécifiques.",
  },
  {
    step: "2",
    title: "Entretien de qualification",
    desc: "Notre équipe commerciale vous contacte pour valider votre profil et définir le niveau de partenariat adapté.",
  },
  {
    step: "3",
    title: "Accord de partenariat",
    desc: "Signature de l'accord de partenariat avec définition des conditions commerciales et des engagements mutuels.",
  },
  {
    step: "4",
    title: "Onboarding",
    desc: "Accès à votre espace partenaires, formation technique initiale et accompagnement sur votre premier client.",
  },
];

export default function PartenairesPage() {
  return (
    <>
      <PageHero
        badge="Programme Partenaires"
        title="Développez votre activité avec Data VoIP Solutions"
        subtitle="Rejoignez notre réseau de partenaires — revendeurs, intégrateurs et apporteurs d'affaires — et bénéficiez de conditions préférentielles, d'un support dédié et d'un accès à une infrastructure voix wholesale de premier plan."
        cta1={{ label: "Devenir partenaire", href: "/contact" }}
        cta2={{ label: "En savoir plus", href: "#types" }}
      />

      {/* Partner types */}
      <section id="types" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Trois profils de partenaires</h2>
            <p className="section-subtitle mx-auto">
              Quel que soit votre modèle commercial, il existe un niveau de partenariat adapté.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {partnerTypes.map((pt) => (
              <div key={pt.type} className="card border-2 border-gray-200 hover:border-brand flex flex-col">
                <div className="text-4xl mb-4">{pt.icon}</div>
                <h3 className="font-bold text-navy-800 text-xl mb-2">{pt.type}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{pt.desc}</p>
                <ul className="space-y-2 flex-1 mb-6">
                  {pt.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary text-sm justify-center">
                  {pt.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Les avantages du programme</h2>
            <p className="section-subtitle mx-auto">
              Un programme structuré pour vous aider à réussir.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programBenefits.map((b) => (
              <div key={b.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-navy-800 mb-2">{b.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment rejoindre le programme</h2>
            <p className="section-subtitle mx-auto">
              Un processus simple et rapide — du premier contact à l&apos;onboarding.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {joinSteps.map((step) => (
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

      <CtaBanner
        title="Rejoignez le réseau de partenaires Data VoIP Solutions"
        subtitle="Contactez notre équipe commerciale pour discuter de votre profil et démarrer votre candidature."
        cta1={{ label: "Devenir partenaire", href: "/contact" }}
        cta2={{ label: "Voir les solutions revendeurs", href: "/solutions/revendeurs" }}
      />
    </>
  );
}
