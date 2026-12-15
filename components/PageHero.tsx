import { ArrowUpRight } from "lucide-react";

export default function PageHero({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: React.ReactNode; description?: string }) {
  return <section className="page-hero">
    <div className="home-hero__wash" aria-hidden="true" />
    <div className="site-container page-hero__inner">
      <p className="section-label"><span>{index}</span>{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-hero__description">{description}</p>}
      <span className="page-hero__mark" aria-hidden="true"><ArrowUpRight /></span>
    </div>
  </section>;
}
