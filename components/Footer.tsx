import Link from "next/link";

const footerLinks = {
  Solutions: [
    { label: "Opérateurs", href: "/solutions/operateurs" },
    { label: "Revendeurs", href: "/solutions/revendeurs" },
    { label: "Intégrateurs & IA", href: "/solutions/integrateurs" },
  ],
  Produits: [
    { label: "Carrier SIP Haute Capacité", href: "/produits/carrier-sip" },
    { label: "Terminaison VoIP A–Z", href: "/produits/terminaison-voip-a-z" },
    { label: "Tarifs Dégressifs", href: "/produits/tarifs-degressifs" },
    { label: "Minutes Prépayées", href: "/produits/minutes-prepayees" },
  ],
  Entreprise: [
    { label: "Infrastructure", href: "/infrastructure" },
    { label: "Technologie & IA", href: "/technologie" },
    { label: "Programme Partenaires", href: "/partenaires" },
    { label: "Tarifs", href: "/tarifs" },
    { label: "Contact", href: "/contact" },
  ],
  Ressources: [
    { label: "Blog", href: "/ressources/blog" },
    { label: "Documentation API", href: "/ressources/documentation-api" },
    { label: "Glossaire", href: "/ressources/glossaire" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-navy-700">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DV</span>
              </div>
              <span className="text-white font-bold text-base">Data VoIP Solutions</span>
            </div>
            <p className="text-sm leading-relaxed">
              Opérateur wholesale voix & SIP déclaré en France. Infrastructure haute disponibilité pour opérateurs, revendeurs et plateformes IA.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="badge bg-navy-700 text-gray-300 text-xs">Opérateur déclaré</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-sm mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Data VoIP Solutions. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-white transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
