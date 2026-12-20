import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import { formatConferenceText } from "@/config/conference";
import { EXEC_LETTERS } from "@/config/site-people";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

const EXEC_ORDER = ["secretary-general", "director-general", "deputy-secretary-general", "academic-supervisor"];

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Our Executive Team", description: "Meet the Executive Board leading the third official session of MUNAIR in İzmir, Türkiye.", path: "/exec" });
}

export default async function ExecPage() {
  const { settings, team } = await getPublicContent();
  const exec = EXEC_ORDER.flatMap((slug) => team.filter((member) => member.slug === slug));
  const secretaryLetter = settings.letters.find((letter) => letter.id === "secretary-general");

  return <>
    <PageHero index="02" eyebrow="Our Executive Team" title={<>The people<br /><em>behind the room.</em></>} description="Meet the Executive Board guiding the third official session of MUNAIR." />
    <section className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Secretariat</SectionLabel><h2>Office of the<br /><em>Secretariat.</em></h2></div>
      <div className="exec-list">{exec.map((member, index) => {
        const letter = member.slug === "secretary-general" ? secretaryLetter : undefined;
        const fallback = EXEC_LETTERS[member.slug];
        const opening = letter?.opening ?? fallback?.opening ?? "Dear Participants";
        const paragraphs = letter?.paragraphs ?? fallback?.paragraphs ?? [];
        return <FadeIn key={member.id} delay={index * 60}><article className="exec-row">
          <div className="exec-row__person">
            <div className="team-card__image"><Image src={member.imageUrl || "/munair_logo_plate.jpg"} alt="" fill unoptimized sizes="(max-width: 767px) 100vw, 20rem" className={member.imageUrl ? "team-photo" : "logo-placeholder"} /></div>
            <div className="exec-row__name"><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{member.name}</h3><p>{member.role}</p></div></div>
          </div>
          <div className="exec-row__letter">
            <p className="exec-row__eyebrow">Letter from {member.role}</p>
            {paragraphs.length
              ? <><p className="letter-opening">{opening},</p>{paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{formatConferenceText(paragraph, settings)}</p>)}</>
              : <p className="exec-row__pending">This letter will be published soon.</p>}
          </div>
        </article></FadeIn>;
      })}</div>
    </div></section>
  </>;
}
