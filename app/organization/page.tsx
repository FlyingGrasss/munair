import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import PersonCard from "@/components/PersonCard";
import SectionLabel from "@/components/SectionLabel";
import { ORGANIZATION_TEAM } from "@/config/site-people";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Our Organizing Team", description: "Meet the organization team behind MUNAIR'27 in İzmir, Türkiye.", path: "/organization" });
}

export default function OrganizationPage() {
  return <>
    <PageHero index="04" eyebrow="Our Organizing Team" title={<>The team behind<br /><em>the experience.</em></>} description="Meet the people handling logistics, delegate services, and conference operations." />
    <section className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Organization</SectionLabel><h2>Our organizing<br />team.</h2></div>
      <div className="team-grid">{ORGANIZATION_TEAM.map((person, index) => <FadeIn key={`${person.name}-${person.role}`} delay={(index % 4) * 60}><PersonCard person={person} index={index} /></FadeIn>)}</div>
    </div></section>
  </>;
}
