import Link from "next/link";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  cta1?: { label: string; href: string };
  cta2?: { label: string; href: string };
}

export default function PageHero({ badge, title, subtitle, cta1, cta2 }: PageHeroProps) {
  return (
    <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <div className="mb-6">
            <span className="badge bg-brand/20 text-brand-light border border-brand/30 text-sm">
              {badge}
            </span>
          </div>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-4xl leading-tight">
          {title}
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {(cta1 || cta2) && (
          <div className="mt-8 flex flex-wrap gap-4">
            {cta1 && (
              <Link href={cta1.href} className="btn-primary">
                {cta1.label}
              </Link>
            )}
            {cta2 && (
              <Link href={cta2.href} className="btn-outline-white">
                {cta2.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
