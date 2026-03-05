import Link from "next/link";

interface CtaBannerProps {
  title: string;
  subtitle?: string;
  cta1: { label: string; href: string };
  cta2?: { label: string; href: string };
}

export default function CtaBanner({ title, subtitle, cta1, cta2 }: CtaBannerProps) {
  return (
    <section className="bg-gradient-to-r from-brand-dark to-brand py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
        {subtitle && <p className="mt-3 text-blue-100 text-lg max-w-2xl mx-auto">{subtitle}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={cta1.href} className="btn-outline-white">
            {cta1.label}
          </Link>
          {cta2 && (
            <Link href={cta2.href} className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur text-white font-semibold rounded-lg hover:bg-white/20 transition-colors">
              {cta2.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
