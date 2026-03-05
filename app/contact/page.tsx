import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact & Interconnexion SIP",
  description:
    "Contactez Data VoIP Solutions pour une demande d'interconnexion SIP, une grille tarifaire, un test technique ou toute question commerciale ou technique.",
};

const contactReasons = [
  { value: "interconnexion", label: "Demande d'interconnexion SIP" },
  { value: "tarifs", label: "Demande de grille tarifaire" },
  { value: "test", label: "Test technique / intégration IA" },
  { value: "partenariat", label: "Programme partenaires" },
  { value: "support", label: "Support technique" },
  { value: "autre", label: "Autre demande" },
];

const contactInfo = [
  {
    icon: "📧",
    title: "Email commercial",
    value: "commercial@datavoipsolutions.fr",
    desc: "Pour les demandes de tarifs, partenariats et devis",
  },
  {
    icon: "🔧",
    title: "Support technique",
    value: "support@datavoipsolutions.fr",
    desc: "Pour les demandes d'intégration et le support opérationnel",
  },
  {
    icon: "🕐",
    title: "Délai de réponse",
    value: "< 24h ouvrées",
    desc: "Pour toutes les demandes via le formulaire",
  },
  {
    icon: "🚨",
    title: "Support P1 (clients actifs)",
    value: "< 15 min",
    desc: "Via le portail clients pour les incidents critiques",
  },
];

const interconnectionInfo = [
  { label: "Protocole", value: "SIP (RFC 3261)" },
  { label: "Transport", value: "UDP, TCP, TLS" },
  { label: "Codecs", value: "G.711, G.729, G.722, Opus" },
  { label: "Authentification", value: "IP statique ou Digest SIP" },
  { label: "Redondance", value: "DNS SRV, multi-POP" },
  { label: "Environnement de test", value: "Disponible sous 24h" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact & Interconnexion"
        title="Parlons de votre infrastructure voix"
        subtitle="Que vous souhaitiez demander une interconnexion SIP, obtenir une grille tarifaire ou démarrer un test technique, notre équipe vous répond sous 24 heures."
      />

      {/* Main content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                <h2 className="text-xl font-bold text-navy-800 mb-6">Envoyer une demande</h2>
                <form className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="firstname">
                        Prénom <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="firstname"
                        placeholder="Jean"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="lastname">
                        Nom <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="lastname"
                        placeholder="Dupont"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="company">
                      Société <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      placeholder="Nom de votre société"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="email">
                        Email professionnel <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        placeholder="jean@societe.fr"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="phone">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        placeholder="+33 1 XX XX XX XX"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="reason">
                      Objet de la demande <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="reason"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent bg-white"
                      required
                    >
                      <option value="">Sélectionner…</option>
                      {contactReasons.map((r) => (
                        <option key={r.value} value={r.value}>{r.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="volume">
                      Volume mensuel estimé (en minutes)
                    </label>
                    <select
                      id="volume"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent bg-white"
                    >
                      <option value="">Sélectionner…</option>
                      <option value="lt50k">&lt; 50 000 min/mois</option>
                      <option value="50k-250k">50 000 – 250 000 min/mois</option>
                      <option value="250k-1m">250 000 – 1 000 000 min/mois</option>
                      <option value="gt1m">&gt; 1 000 000 min/mois</option>
                      <option value="unknown">Je ne sais pas encore</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="message">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Décrivez votre projet, vos destinations principales, votre infrastructure actuelle…"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent resize-none"
                      required
                    />
                  </div>

                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-0.5 w-4 h-4 text-brand border-gray-300 rounded focus:ring-brand"
                      required
                    />
                    <label htmlFor="consent" className="text-xs text-gray-500 leading-relaxed">
                      J&apos;accepte que Data VoIP Solutions traite mes données pour traiter ma demande. Conformément à notre{" "}
                      <Link href="/confidentialite" className="text-brand hover:underline">
                        politique de confidentialité
                      </Link>
                      , vous pouvez exercer vos droits à tout moment.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary justify-center text-base py-3"
                  >
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact info */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold text-navy-800 mb-4">Nous contacter directement</h3>
                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <div key={info.title} className="flex gap-3 items-start">
                      <span className="text-2xl flex-shrink-0">{info.icon}</span>
                      <div>
                        <div className="font-semibold text-navy-800 text-sm">{info.title}</div>
                        <div className="text-brand text-sm font-medium">{info.value}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{info.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interconnection info */}
              <div className="bg-navy-800 text-white rounded-2xl p-6">
                <h3 className="font-bold mb-4">Paramètres d&apos;interconnexion</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  Informations préliminaires pour préparer votre configuration SIP avant notre prise de contact.
                </p>
                <div className="space-y-2">
                  {interconnectionInfo.map(({ label, value }) => (
                    <div key={label} className="flex justify-between text-sm py-1.5 border-b border-navy-600 last:border-0">
                      <span className="text-gray-400">{label}</span>
                      <span className="text-white font-medium text-right">{value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 text-xs mt-4">
                  Les paramètres détaillés (IP, ports, credentials) vous sont communiqués après signature du contrat.
                </p>
              </div>

              {/* Response time promise */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <div className="flex gap-3 items-start">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h3 className="font-bold text-green-800 mb-1">Réponse garantie sous 24h</h3>
                    <p className="text-green-700 text-sm leading-relaxed">
                      Nous nous engageons à répondre à toute demande dans les 24 heures ouvrées. Pour les projets urgents, indiquez-le dans votre message.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy-800 mb-6 text-center">Vous cherchez autre chose ?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Grille tarifaire", href: "/tarifs", desc: "Nos offres et paliers de volume" },
              { label: "Documentation API", href: "/ressources/documentation-api", desc: "Guides d'intégration SIP & IA" },
              { label: "Programme Partenaires", href: "/partenaires", desc: "Devenir revendeur ou intégrateur" },
              { label: "Infrastructure", href: "/infrastructure", desc: "Architecture et SLA" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-brand hover:shadow-md transition-all group"
              >
                <div className="font-semibold text-navy-800 text-sm group-hover:text-brand transition-colors">
                  {link.label}
                </div>
                <div className="text-gray-500 text-xs mt-0.5">{link.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
