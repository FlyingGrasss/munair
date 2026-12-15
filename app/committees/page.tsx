import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TeamCards from "@/components/TeamCards";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Committees & Academia", description: "Explore the 10 committees and meet the academic team of MUNAIR'27 in İzmir, Türkiye.", path: "/committees" });
}

export default async function CommitteesPage() {
  const { committees, team } = await getPublicContent();
  const academicTeam = team.filter((member) => member.slug === "academic-team" || member.role === "Academic Team");

  return <>
    <PageHero index="03" eyebrow="Committees & Academia" title={<>Choose a question<br />worth arguing for.</>} description="Ten committees across beginner, intermediate, and advanced levels, supported by the MUNAIR academic team." />
    <section id="committees" className="home-committees"><div className="site-container">
      <div className="committees-top"><SectionLabel index="01">Committees</SectionLabel><h2>Our committees.</h2></div>
      <div className="committee-list">{committees.map((committee, index) => <FadeIn key={committee.id} delay={index * 45}><Link href={`/committees/${committee.slug}`} className="committee-item"><span>{String(index + 1).padStart(2, "0")}</span><h3>{committee.name}</h3><p>{committee.description}</p><ArrowUpRight aria-hidden="true" /></Link></FadeIn>)}</div>
    </div></section>
    <section id="academic-team" className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="02">Academic</SectionLabel><h2>Our academic<br />team.</h2></div>
      <TeamCards members={academicTeam} startIndex={4} />
    </div></section>
  </>;
}
