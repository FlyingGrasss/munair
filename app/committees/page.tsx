import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import { ACADEMIC_PLACEHOLDERS, COMMITTEE_ACADEMICS } from "@/config/site-people";
import { COMMITTEE_DESIGNS } from "@/design/instagram/data";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import type { PublicCommittee } from "@/types/conference";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Our Committees & Academic Team", description: "Explore the 10 committees and meet the academic team of MUNAIR'27 in İzmir, Türkiye.", path: "/committees" });
}

function committeeLevel(committee: PublicCommittee) {
  const text = `${committee.description.split("·")[0]} ${COMMITTEE_DESIGNS[committee.slug]?.kicker ?? ""}`;
  if (/beginner/i.test(text)) return "Beginner";
  if (/intermediate/i.test(text)) return "Intermediate";
  if (/advanced|ileri/i.test(text)) return "Advanced";
  return "To be announced";
}

export default async function CommitteesPage() {
  const { committees } = await getPublicContent();

  return <>
    <PageHero index="03" eyebrow="Our Committees & Academic Team" title={<>Choose a question<br />worth arguing for.</>} description="Ten committees across beginner, intermediate, and advanced levels, each guided by its academic team." />
    <section id="committees" className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Committees &amp; Academic Team</SectionLabel><h2>Our committees<br />&amp; academic team.</h2></div>
      <div className="committee-features">{committees.map((committee, index) => {
        const design = COMMITTEE_DESIGNS[committee.slug];
        const agenda = design?.agenda[0] ?? "To be announced";
        const academics = COMMITTEE_ACADEMICS[committee.slug]?.length ? COMMITTEE_ACADEMICS[committee.slug] : ACADEMIC_PLACEHOLDERS;
        return <FadeIn key={committee.id} delay={Math.min(index, 3) * 45}><article className="committee-feature">
          <Link href={`/committees/${committee.slug}`} className="committee-feature__main">
            <div className="committee-feature__image"><Image src={committee.imageUrl || design?.image || "/munair_logo_plate.jpg"} alt={`${committee.name} committee`} fill unoptimized sizes="(max-width: 1023px) 100vw, 58vw" className={committee.imageUrl || design?.image ? "team-photo" : "logo-placeholder"} /></div>
            <div className="committee-feature__meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{committee.name}</h3>
                <dl><div><dt>Agenda</dt><dd>{agenda}</dd></div><div><dt>Level</dt><dd>{committeeLevel(committee)}</dd></div></dl>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </div>
          </Link>
          <aside className="committee-feature__academics" aria-label={`${committee.name} academic team`}>
            <p className="committee-feature__label">Academic Team</p>
            {academics.map((person) => <div key={`${person.role}-${person.name}`} className="academic-person">
              <div className="academic-person__photo"><Image src={person.imageUrl || "/munair_logo_plate.jpg"} alt="" fill unoptimized sizes="9rem" className={person.imageUrl ? "team-photo" : "logo-placeholder"} /></div>
              <div><h4>{person.name}</h4><p>{person.role}</p></div>
            </div>)}
          </aside>
        </article></FadeIn>;
      })}</div>
    </div></section>
  </>;
}
