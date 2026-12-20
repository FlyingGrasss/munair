import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, Camera, Gavel, Landmark, UsersRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHero from "@/components/PageHero";
import { getApplicationHref, getExternalApplicationDestination } from "@/lib/applications/availability";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

const applicationOrder: ReadonlyArray<{ id: "delegate" | "delegation" | "press" | "admin" | "chair"; title: string; icon: LucideIcon }> = [
  { id: "delegate", title: "Delegate", icon: UsersRound },
  { id: "delegation", title: "Delegation", icon: Building2 },
  { id: "press", title: "Press Member", icon: Camera },
  { id: "admin", title: "Administration Staff", icon: Landmark },
  { id: "chair", title: "Chair Board", icon: Gavel },
];

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Applications", description: "Apply to MUNAIR'27 as a delegate, delegation, press member, administration staff, or chair board member.", path: "/apply" });
}

export default async function ApplyPage() {
  const { settings } = await getPublicContent();

  return <>
    <PageHero index="05" eyebrow="Applications" title={<>There is a place<br />for you here.</>} description="Choose the role that fits the way you want to contribute." />
    <section className="home-applications"><div className="site-container">
      <h2 className="sr-only">Application roles</h2>
      <div className="application-grid">{applicationOrder.map(({ id, title, icon: Icon }, index) => {
        const application = settings.applications.find((item) => item.id === id);
        if (!application) return null;
        const closed = settings.applicationsClosed || !application.enabled;
        const content = <div className="application-card__copy"><span>{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" className="application-card__icon" /><div><h3>{title}</h3><p>{application.description}</p></div>{closed ? <span className="application-card__status">Closed</span> : <ArrowUpRight aria-hidden="true" />}</div>;
        if (closed) return <div key={id} className="application-card application-card--closed" aria-disabled="true">{content}</div>;
        const externalHref = getExternalApplicationDestination(settings, id);
        if (externalHref) return externalHref.startsWith("/") ? <Link key={id} href={externalHref} className="application-card">{content}</Link> : <a key={id} href={externalHref} target="_blank" rel="noreferrer" className="application-card">{content}</a>;
        const href = getApplicationHref(settings, id);
        return href.startsWith("/") ? <Link key={id} href={href} className="application-card">{content}</Link> : <a key={id} href={href} target="_blank" rel="noreferrer" className="application-card">{content}</a>;
      })}</div>
    </div></section>
  </>;
}
