import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Blog – Ressources Voix & IA",
  description:
    "Articles, guides et actualités sur la voix wholesale, le SIP, les agents IA vocaux et l'industrie des télécommunications.",
};

const articles = [
  {
    title: "BYOC (Bring Your Own Carrier) : comment réduire vos coûts de terminaison sur les plateformes IA",
    excerpt: "Les plateformes d'agents IA proposent souvent leur propre carrier intégré à des tarifs élevés. Le modèle BYOC vous permet d'apporter votre propre infrastructure voix pour réduire significativement vos coûts de terminaison.",
    category: "Intégration IA",
    date: "15 janvier 2025",
    readTime: "8 min",
    slug: "byoc-reduire-couts-terminaison-ia",
  },
  {
    title: "SIP Trunk vs. minutes prépayées : quelle offre choisir selon votre profil ?",
    excerpt: "Deux modèles d'achat de voix wholesale s'opposent : le trunk SIP avec facturation à la consommation et les minutes prépayées. Voici comment choisir selon votre type d'activité et votre volume prévisible.",
    category: "Guide pratique",
    date: "8 janvier 2025",
    readTime: "6 min",
    slug: "sip-trunk-vs-minutes-prepayees",
  },
  {
    title: "Comment évaluer la qualité d'un fournisseur de terminaison VoIP wholesale",
    excerpt: "ASR, ACD, PDD, MOS — les métriques de qualité vocale sont nombreuses. Ce guide explique comment les interpréter pour évaluer objectivement un prestataire de terminaison VoIP.",
    category: "Technique",
    date: "22 décembre 2024",
    readTime: "10 min",
    slug: "evaluer-qualite-fournisseur-terminaison-voip",
  },
  {
    title: "Agents IA vocaux : les 5 paramètres SIP à vérifier avant la mise en production",
    excerpt: "L'intégration d'un trunk SIP dans une plateforme d'agent IA vocal nécessite une attention particulière à certains paramètres. Tour d'horizon des points de contrôle essentiels.",
    category: "Intégration IA",
    date: "10 décembre 2024",
    readTime: "7 min",
    slug: "parametres-sip-agents-ia-production",
  },
  {
    title: "Comprendre l'architecture active/active dans les réseaux voix wholesale",
    excerpt: "L'architecture active/active est un standard dans l'infrastructure voix professionnelle. Qu'est-ce que cela signifie concrètement pour votre trafic et votre niveau de service ?",
    category: "Infrastructure",
    date: "1er décembre 2024",
    readTime: "9 min",
    slug: "architecture-active-active-voix-wholesale",
  },
  {
    title: "Présentation CLI (numéro appelant) en VoIP : réglementation française et bonnes pratiques",
    excerpt: "La présentation du numéro appelant est encadrée par la réglementation ARCEP. Ce qu'un opérateur ou revendeur voix doit savoir pour rester en conformité.",
    category: "Réglementation",
    date: "18 novembre 2024",
    readTime: "11 min",
    slug: "presentation-cli-reglementation-arcep",
  },
];

const categories = ["Tous", "Intégration IA", "Guide pratique", "Technique", "Infrastructure", "Réglementation"];

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Blog"
        title="Ressources voix wholesale & IA"
        subtitle="Articles techniques, guides pratiques et actualités sur la voix wholesale, le SIP et l'intégration avec les plateformes d'agents IA."
      />

      {/* Categories */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  cat === "Tous"
                    ? "bg-brand text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article key={article.slug} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
                {/* Placeholder image area */}
                <div className="h-40 bg-gradient-to-br from-navy-700 to-brand flex items-end p-4">
                  <span className="badge bg-white/20 text-white text-xs">{article.category}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime} de lecture</span>
                  </div>
                  <h2 className="font-bold text-navy-800 text-lg mb-2 group-hover:text-brand transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/ressources/blog/${article.slug}`}
                    className="text-brand text-sm font-semibold hover:underline flex items-center gap-1"
                  >
                    Lire l&apos;article
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-navy-800 mb-3">Restez informé</h2>
          <p className="text-gray-600 mb-6">
            Recevez nos articles et guides sur la voix wholesale et l&apos;intégration IA directement dans votre boîte mail.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
            />
            <button className="btn-primary whitespace-nowrap">
              S&apos;abonner
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
