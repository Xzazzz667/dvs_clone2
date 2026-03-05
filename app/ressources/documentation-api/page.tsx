import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Documentation API & Guides d'intégration",
  description:
    "Documentation technique pour intégrer Data VoIP Solutions. Guides de configuration SIP, référence API REST, exemples de code et guides BYOC pour les plateformes IA.",
};

const guides = [
  {
    category: "Démarrage rapide",
    items: [
      { title: "Introduction à l'intégration SIP", desc: "Vue d'ensemble de l'architecture et des prérequis techniques.", tag: "Débutant" },
      { title: "Configuration de votre premier trunk SIP", desc: "Étapes pour configurer un trunk SIP fonctionnel depuis vos équipements.", tag: "Débutant" },
      { title: "Test de connectivité SIP", desc: "Vérifier la connectivité SIP, les codecs et la qualité audio avec nos outils de test.", tag: "Débutant" },
    ],
  },
  {
    category: "Guides par plateforme",
    items: [
      { title: "Intégration avec Vapi", desc: "Configuration d'un trunk BYOC Data VoIP Solutions sur la plateforme Vapi.", tag: "IA" },
      { title: "Intégration avec LiveKit", desc: "Connecter Data VoIP Solutions à LiveKit Agents pour les appels entrants et sortants.", tag: "IA" },
      { title: "Intégration avec Bland.ai", desc: "Configuration du trunk SIP pour les agents vocaux Bland.ai.", tag: "IA" },
      { title: "BYOC avec Twilio", desc: "Utiliser Data VoIP Solutions comme carrier BYOC sur la plateforme Twilio.", tag: "BYOC" },
      { title: "Intégration avec Asterisk / FreeSWITCH", desc: "Configuration des softphones open source Asterisk et FreeSWITCH.", tag: "Open Source" },
      { title: "Intégration avec Kamailio / OpenSIPS", desc: "Configuration des proxys SIP Kamailio et OpenSIPS.", tag: "Avancé" },
    ],
  },
  {
    category: "Référence technique",
    items: [
      { title: "Paramètres SIP complets", desc: "Référence complète des paramètres SIP : serveurs, ports, transport, authentification.", tag: "Référence" },
      { title: "Codecs supportés", desc: "Liste des codecs et ordre de priorité recommandé selon l'usage.", tag: "Référence" },
      { title: "Headers SIP et identité", desc: "Gestion des headers From, P-Asserted-Identity, PAI et présentation CLI.", tag: "Référence" },
      { title: "Gestion du DTMF", desc: "Modes de transmission DTMF supportés : RFC 2833, SIP INFO, In-band.", tag: "Référence" },
    ],
  },
  {
    category: "API REST",
    items: [
      { title: "Authentification API", desc: "Génération et gestion des clés API pour accéder à l'API de gestion.", tag: "API" },
      { title: "Gestion des trunks", desc: "Endpoints pour créer, modifier et supprimer des trunks SIP.", tag: "API" },
      { title: "Statistiques de qualité", desc: "Accès aux métriques ASR, ACD, PDD et MOS via l'API.", tag: "API" },
      { title: "Alertes et webhooks", desc: "Configuration des alertes qualité et des webhooks d'événements.", tag: "API" },
    ],
  },
];

const tagColors: Record<string, string> = {
  "Débutant": "bg-green-100 text-green-700",
  "IA": "bg-purple-100 text-purple-700",
  "BYOC": "bg-blue-100 text-blue-700",
  "Open Source": "bg-orange-100 text-orange-700",
  "Avancé": "bg-red-100 text-red-700",
  "Référence": "bg-gray-100 text-gray-700",
  "API": "bg-indigo-100 text-indigo-700",
};

export default function DocumentationApiPage() {
  return (
    <>
      <PageHero
        badge="Documentation"
        title="Documentation API & Guides d'intégration"
        subtitle="Tout ce dont vous avez besoin pour intégrer Data VoIP Solutions dans votre infrastructure voix ou votre plateforme d'agents IA. Guides par plateforme, référence SIP et API REST."
        cta1={{ label: "Démarrer un test d'intégration", href: "/contact" }}
        cta2={{ label: "Support technique", href: "/contact" }}
      />

      {/* Quick links */}
      <section className="py-12 bg-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "Démarrage rapide", icon: "🚀", desc: "Configurer votre premier trunk" },
              { label: "Guides IA", icon: "🤖", desc: "Vapi, LiveKit, Bland.ai…" },
              { label: "Référence SIP", icon: "📐", desc: "Paramètres et codecs" },
              { label: "API REST", icon: "⚡", desc: "Endpoints et authentification" },
            ].map((link) => (
              <button
                key={link.label}
                className="bg-navy-700 hover:bg-navy-600 rounded-xl p-4 text-left transition-colors"
              >
                <div className="text-2xl mb-2">{link.icon}</div>
                <div className="font-semibold text-sm">{link.label}</div>
                <div className="text-gray-400 text-xs mt-0.5">{link.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {guides.map((section) => (
              <div key={section.category}>
                <h2 className="text-xl font-bold text-navy-800 mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-brand rounded-full" />
                  {section.category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.items.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-brand transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-semibold text-navy-800 text-sm group-hover:text-brand transition-colors">
                          {item.title}
                        </h3>
                        <span className={`badge text-xs flex-shrink-0 ${tagColors[item.tag] || "bg-gray-100 text-gray-600"}`}>
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                      <div className="mt-3 text-brand text-xs font-semibold flex items-center gap-1">
                        Lire la documentation
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API reference preview */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">API REST — Accès aux métriques</h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                L&apos;API de gestion Data VoIP Solutions vous permet d&apos;accéder aux statistiques de qualité, de gérer vos trunks et de configurer des alertes automatiques.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  Authentification par clé API (Bearer token)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  Format JSON, réponses paginées
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  Webhooks pour les événements de qualité
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                  SDK disponible sur demande
                </li>
              </ul>
              <Link href="/contact" className="mt-6 btn-primary inline-flex">
                Demander un accès API
              </Link>
            </div>
            <div className="bg-navy-800 rounded-xl p-6 font-mono text-sm overflow-x-auto">
              <div className="text-gray-400 mb-2"># Exemple : récupérer les métriques d&apos;un trunk</div>
              <div className="text-green-400">GET /api/v1/trunks/{"{trunk_id}"}/metrics</div>
              <div className="text-gray-500 mt-1">Authorization: Bearer {"<api_key>"}</div>
              <div className="mt-4 text-gray-300">
                <div className="text-yellow-400">{"{"}</div>
                <div className="pl-4">
                  <div><span className="text-blue-300">&quot;trunk_id&quot;</span>: <span className="text-green-300">&quot;tr_xxx&quot;</span>,</div>
                  <div><span className="text-blue-300">&quot;period&quot;</span>: <span className="text-green-300">&quot;last_24h&quot;</span>,</div>
                  <div><span className="text-blue-300">&quot;asr&quot;</span>: <span className="text-orange-300">72.4</span>,</div>
                  <div><span className="text-blue-300">&quot;acd&quot;</span>: <span className="text-orange-300">245</span>,</div>
                  <div><span className="text-blue-300">&quot;pdd_avg&quot;</span>: <span className="text-orange-300">1.8</span>,</div>
                  <div><span className="text-blue-300">&quot;active_calls&quot;</span>: <span className="text-orange-300">42</span></div>
                </div>
                <div className="text-yellow-400">{"}"}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl font-bold text-navy-800 mb-3">Vous ne trouvez pas ce que vous cherchez ?</h2>
          <p className="text-gray-600 mb-6">
            Notre équipe technique est disponible pour vous accompagner dans votre intégration.
          </p>
          <Link href="/contact" className="btn-primary">
            Contacter le support technique
          </Link>
        </div>
      </section>
    </>
  );
}
