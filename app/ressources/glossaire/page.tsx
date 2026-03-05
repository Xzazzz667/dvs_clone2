import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Glossaire Voix & VoIP",
  description:
    "Glossaire des termes techniques de la téléphonie VoIP wholesale : SIP, codec, ASR, ACD, BYOC, softswitch, trunk, terminaison et plus.",
};

const terms = [
  {
    term: "ASR",
    full: "Answer Seizure Ratio",
    def: "Rapport entre le nombre d'appels répondus et le nombre total d'appels tentés. Un ASR élevé (> 65%) indique une bonne qualité de terminaison.",
    category: "Métriques",
  },
  {
    term: "ACD",
    full: "Average Call Duration",
    def: "Durée moyenne des appels en secondes. Un ACD faible peut signaler un problème de qualité audio ou une mauvaise présentation CLI.",
    category: "Métriques",
  },
  {
    term: "BYOC",
    full: "Bring Your Own Carrier",
    def: "Modèle d'intégration permettant à un client d'apporter son propre opérateur de terminaison voix sur une plateforme cloud (Twilio, Vonage, etc.), plutôt que d'utiliser celui proposé par défaut.",
    category: "Architecture",
  },
  {
    term: "CLI",
    full: "Calling Line Identification",
    def: "Numéro de téléphone présenté à la partie appelée lors d'un appel. La présentation CLI est encadrée par des réglementations spécifiques à chaque pays.",
    category: "Réglementation",
  },
  {
    term: "Codec",
    full: "Coder / Decoder",
    def: "Algorithme de compression et décompression de l'audio. Les codecs VoIP courants incluent G.711 (haute qualité, large bande), G.729 (compressé, faible bande passante) et Opus (large bande, adaptatif).",
    category: "Technique",
  },
  {
    term: "DID",
    full: "Direct Inward Dialing",
    def: "Numéro de téléphone direct permettant à des appels entrants d'être acheminés directement vers un poste ou un service interne.",
    category: "Produit",
  },
  {
    term: "Faisceau SIP",
    full: "SIP Trunk",
    def: "Connexion SIP entre deux équipements téléphoniques (ou entre un équipement et un opérateur) permettant d'acheminer des appels. Un faisceau peut gérer plusieurs canaux simultanés.",
    category: "Produit",
  },
  {
    term: "IXP",
    full: "Internet Exchange Point",
    def: "Point de peering internet où plusieurs opérateurs s'interconnectent physiquement pour échanger du trafic. Les IXP majeurs en Europe incluent DE-CIX (Francfort), AMS-IX (Amsterdam), France-IX (Paris).",
    category: "Infrastructure",
  },
  {
    term: "MOS",
    full: "Mean Opinion Score",
    def: "Note de qualité audio perçue, de 1 (mauvais) à 5 (excellent). Un MOS supérieur à 3,6 est généralement considéré comme acceptable pour la téléphonie professionnelle.",
    category: "Métriques",
  },
  {
    term: "PAI",
    full: "P-Asserted-Identity",
    def: "Header SIP utilisé pour transporter l'identité assertée de l'appelant, généralement le numéro présenté à la partie appelée. Essentiel pour la présentation CLI dans les infrastructures IA.",
    category: "Technique",
  },
  {
    term: "PDD",
    full: "Post-Dial Delay",
    def: "Délai entre la fin de la composition du numéro et le début de la sonnerie chez la partie appelée. Un PDD inférieur à 4 secondes est considéré comme satisfaisant.",
    category: "Métriques",
  },
  {
    term: "Peering",
    full: "Peering SIP",
    def: "Interconnexion directe entre deux opérateurs SIP, permettant l'échange de trafic sans passer par un tiers. Le peering est la forme la plus directe d'interconnexion entre carriers.",
    category: "Architecture",
  },
  {
    term: "PSTN",
    full: "Public Switched Telephone Network",
    def: "Réseau téléphonique commuté public — le réseau de téléphonie traditionnel. La terminaison VoIP consiste à acheminer un appel depuis un réseau IP vers le PSTN.",
    category: "Infrastructure",
  },
  {
    term: "RTP",
    full: "Real-time Transport Protocol",
    def: "Protocole réseau utilisé pour le transport des données audio et vidéo en temps réel. RTP est utilisé conjointement avec SIP pour transporter les flux audio des appels VoIP.",
    category: "Technique",
  },
  {
    term: "SDP",
    full: "Session Description Protocol",
    def: "Protocole de description des sessions multimédia, utilisé dans les messages SIP pour négocier les codecs, les adresses IP et les ports RTP entre les parties d'un appel.",
    category: "Technique",
  },
  {
    term: "SIP",
    full: "Session Initiation Protocol",
    def: "Protocole de signalisation utilisé pour initier, modifier et terminer des sessions de communication multimédia (appels voix, vidéo, messagerie). Standard dominant de la téléphonie IP.",
    category: "Technique",
  },
  {
    term: "SLA",
    full: "Service Level Agreement",
    def: "Accord de niveau de service — contrat définissant les engagements de qualité et de disponibilité d'un prestataire : temps de réponse support, disponibilité réseau, délais de résolution d'incidents.",
    category: "Commercial",
  },
  {
    term: "Softswitch",
    full: "Software Switch",
    def: "Équipement logiciel de commutation téléphonique gérant le routage des appels VoIP. Un softswitch Class 4 gère le transit de trafic entre opérateurs ; un softswitch Class 5 gère les abonnés finaux.",
    category: "Infrastructure",
  },
  {
    term: "SRTP",
    full: "Secure Real-time Transport Protocol",
    def: "Version chiffrée du protocole RTP, permettant de sécuriser le transport des flux audio. SRTP est recommandé pour les environnements sensibles ou les communications d'entreprise.",
    category: "Sécurité",
  },
  {
    term: "Terminaison",
    full: "Terminaison VoIP",
    def: "Service consistant à acheminer un appel depuis un réseau IP vers sa destination finale (PSTN ou autre réseau IP). La terminaison A–Z couvre toutes les destinations mondiales.",
    category: "Produit",
  },
  {
    term: "TLS",
    full: "Transport Layer Security",
    def: "Protocole de chiffrement des communications SIP. TLS sécurise la signalisation SIP (analogique à HTTPS pour le web). Souvent utilisé conjointement avec SRTP pour sécuriser l'ensemble de la communication.",
    category: "Sécurité",
  },
  {
    term: "Wholesale",
    full: "Voix Wholesale",
    def: "Marché de la vente de services voix en volume à d'autres opérateurs ou revendeurs, par opposition au marché de détail (retail) destiné aux utilisateurs finaux.",
    category: "Commercial",
  },
];

const categories = [...new Set(terms.map((t) => t.category))].sort();

export default function GlossairePage() {
  const letters = [...new Set(terms.map((t) => t.term[0]))].sort();

  return (
    <>
      <PageHero
        badge="Glossaire"
        title="Glossaire de la téléphonie VoIP wholesale"
        subtitle="Définitions des termes techniques essentiels de la voix wholesale, du SIP, de l'infrastructure réseau et de l'intégration avec les plateformes IA."
      />

      {/* Categories filter */}
      <section className="py-6 bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span key={cat} className="badge bg-gray-100 text-gray-600 text-xs cursor-pointer hover:bg-brand hover:text-white transition-colors">
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Letter index */}
          <div className="flex flex-wrap gap-2 mb-10">
            {letters.map((letter) => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-sm font-bold text-navy-800 hover:bg-brand hover:text-white hover:border-brand transition-colors"
              >
                {letter}
              </a>
            ))}
          </div>

          {/* Terms list grouped by first letter */}
          {letters.map((letter) => (
            <div key={letter} id={`letter-${letter}`} className="mb-10">
              <h2 className="text-3xl font-extrabold text-brand mb-6">{letter}</h2>
              <div className="space-y-4">
                {terms
                  .filter((t) => t.term[0] === letter)
                  .map((term) => (
                    <div key={term.term} className="bg-white rounded-xl border border-gray-200 p-6">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <span className="font-extrabold text-navy-800 text-lg">{term.term}</span>
                          {term.full && (
                            <span className="ml-2 text-gray-500 text-sm font-normal">— {term.full}</span>
                          )}
                        </div>
                        <span className={`badge text-xs flex-shrink-0 ${
                          term.category === "Technique" ? "bg-blue-100 text-blue-700" :
                          term.category === "Métriques" ? "bg-green-100 text-green-700" :
                          term.category === "Infrastructure" ? "bg-navy-100 text-navy-700 bg-gray-200" :
                          term.category === "Produit" ? "bg-purple-100 text-purple-700" :
                          term.category === "Architecture" ? "bg-indigo-100 text-indigo-700" :
                          term.category === "Sécurité" ? "bg-red-100 text-red-700" :
                          term.category === "Réglementation" ? "bg-orange-100 text-orange-700" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {term.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{term.def}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
