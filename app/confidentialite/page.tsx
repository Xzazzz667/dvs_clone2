import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et de protection des données de Data VoIP Solutions.",
};

const sections = [
  {
    title: "Données collectées",
    content: "Dans le cadre de l'utilisation de notre site et de nos services, nous collectons les données suivantes : données d'identification (nom, prénom, email, téléphone, société), données de navigation (cookies techniques, logs de connexion), données de trafic nécessaires à la fourniture des services de communications électroniques.",
  },
  {
    title: "Finalités du traitement",
    content: "Les données collectées sont utilisées pour : traiter vos demandes commerciales et techniques, gérer la relation client et les contrats, améliorer nos services et notre site web, respecter nos obligations légales et réglementaires en tant qu'opérateur de communications électroniques.",
  },
  {
    title: "Base légale",
    content: "Le traitement de vos données est fondé sur : l'exécution d'un contrat (fourniture des services), le respect d'obligations légales (conservation des données de trafic requise par la loi), votre consentement (communications marketing), notre intérêt légitime (sécurité du réseau, prévention de la fraude).",
  },
  {
    title: "Conservation des données",
    content: "Les données personnelles sont conservées pendant la durée nécessaire à la finalité pour laquelle elles ont été collectées. Les données de trafic téléphonique sont conservées conformément aux obligations légales applicables aux opérateurs (généralement 12 mois).",
  },
  {
    title: "Vos droits",
    content: "Conformément au RGPD, vous disposez des droits suivants : droit d'accès à vos données, droit de rectification, droit à l'effacement (droit à l'oubli), droit à la portabilité, droit d'opposition, droit à la limitation du traitement. Pour exercer ces droits, contactez-nous à : privacy@datavoipsolutions.fr.",
  },
  {
    title: "Cookies",
    content: "Notre site utilise des cookies techniques nécessaires au fonctionnement du site. Nous n'utilisons pas de cookies publicitaires sans votre consentement explicite. Vous pouvez configurer votre navigateur pour refuser les cookies, ce qui pourrait affecter certaines fonctionnalités du site.",
  },
  {
    title: "Contact",
    content: "Pour toute question relative à la protection de vos données personnelles ou pour exercer vos droits, contactez notre responsable de la protection des données : privacy@datavoipsolutions.fr. Vous avez également le droit de déposer une réclamation auprès de la CNIL (www.cnil.fr).",
  },
];

export default function ConfidentialitePage() {
  return (
    <>
      <PageHero
        badge="Données personnelles"
        title="Politique de confidentialité"
        subtitle="Comment Data VoIP Solutions collecte, utilise et protège vos données personnelles."
      />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500 mb-10">Dernière mise à jour : janvier 2025</p>
          <div className="space-y-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-xl font-bold text-navy-800 mb-3">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
