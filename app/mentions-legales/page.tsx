import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales de Data VoIP Solutions.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHero
        badge="Informations légales"
        title="Mentions légales"
        subtitle="Informations légales relatives au site web et aux services de Data VoIP Solutions."
      />
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray max-w-none">
          <div className="space-y-8 text-gray-600">
            <div>
              <h2 className="text-xl font-bold text-navy-800 mb-3">Éditeur du site</h2>
              <p className="text-sm leading-relaxed">
                Le site <strong>datavoipsolutions.fr</strong> est édité par la société <strong>Data VoIP Solutions</strong>, société [forme juridique] au capital de [montant] €, immatriculée au Registre du Commerce et des Sociétés de [ville] sous le numéro [SIRET/SIREN].
              </p>
              <p className="text-sm leading-relaxed mt-2">
                Siège social : [Adresse complète]<br />
                Email : legal@datavoipsolutions.fr<br />
                Directeur de la publication : [Nom du responsable]
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 mb-3">Hébergement</h2>
              <p className="text-sm leading-relaxed">
                Ce site est hébergé par [Hébergeur], [adresse hébergeur].
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 mb-3">Statut d&apos;opérateur</h2>
              <p className="text-sm leading-relaxed">
                Data VoIP Solutions est un opérateur de communications électroniques déclaré auprès de l&apos;Autorité de Régulation des Communications Électroniques et des Postes (ARCEP) conformément à l&apos;article L. 33-1 du Code des postes et des communications électroniques.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 mb-3">Propriété intellectuelle</h2>
              <p className="text-sm leading-relaxed">
                L&apos;ensemble des contenus de ce site (textes, images, logos, structure) est protégé par le droit d&apos;auteur. Toute reproduction, même partielle, est interdite sans l&apos;accord préalable et écrit de Data VoIP Solutions.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-800 mb-3">Limitation de responsabilité</h2>
              <p className="text-sm leading-relaxed">
                Les informations contenues sur ce site sont fournies à titre indicatif. Data VoIP Solutions ne saurait garantir l&apos;exactitude, la complétude ou l&apos;actualité des informations présentées. Les caractéristiques techniques et les tarifs sont susceptibles de modifications sans préavis.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
