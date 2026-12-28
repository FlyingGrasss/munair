import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import { ACADEMIC_PLACEHOLDERS, COMMITTEE_ACADEMICS } from "@/config/site-people";
import { committeeName, committeePost, sortByPost } from "@/config/committee-posts";
import { COMMITTEE_DESIGNS } from "@/design/instagram/data";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";
import { committeeLabels, committeeLevel, levelLabel, own, roleLabel, type CommitteeLabels } from "@/lib/committee-display";
import type { PublicCommittee } from "@/types/conference";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Our Committees & Academic Team", description: "Explore the 10 committees and meet the academic team of MUNAIR'27 in Izmir, Türkiye.", path: "/committees" });
}

type Person = { name: string; role: string; imageUrl?: string };

function Facts({ committee, labels, agenda, level, turkish }: { committee: PublicCommittee; labels: CommitteeLabels; agenda: string; level: string; turkish?: boolean }) {
  return (
    <dl className="committee-feature__facts" lang={turkish ? "tr" : undefined}>
      <div>
        <dt>{labels.agenda}</dt>
        <dd>{agenda}</dd>
      </div>
      <div>
        <dt>{labels.level}</dt>
        <dd>{level}</dd>
      </div>
      <div>
        <dt>{labels.studyGuide}</dt>
        <dd>
          {committee.documents.length > 0 ? (
            <span className="committee-feature__docs">
              {committee.documents.map((document) => (
                <a key={document.url} href={document.url} target="_blank" rel="noreferrer">{document.label}</a>
              ))}
            </span>
          ) : "TBA"}
        </dd>
      </div>
    </dl>
  );
}

function Academics({ name, label, people, turkish }: { name: string; label: string; people: Person[]; turkish?: boolean }) {
  return (
    <div className="committee-feature__academics" role="group" aria-label={`${name} ${label}`} lang={turkish ? "tr" : undefined}>
      <p className="committee-feature__label">{label}</p>
      {people.map((person) => (
        <div key={`${person.role}-${person.name}`} className="academic-person">
          <div className="academic-person__photo"><Image src={person.imageUrl || "/munair_logo_plate.jpg"} alt="" fill unoptimized sizes="9rem" className={person.imageUrl ? "team-photo" : "logo-placeholder"} /></div>
          <div><h4>{person.name}</h4><p>{person.role}</p></div>
        </div>
      ))}
    </div>
  );
}

function committeePeople(slug: string, labels: CommitteeLabels): Person[] {
  const assigned = own(COMMITTEE_ACADEMICS, slug);
  const people = assigned?.length ? assigned : ACADEMIC_PLACEHOLDERS;
  return people.map((person) => ({
    ...person,
    name: person.name === "To be announced" ? labels.tba : person.name,
    role: roleLabel(labels, person.role),
  }));
}

export default async function CommitteesPage() {
  const { committees } = await getPublicContent();

  return <>
    <PageHero index="03" eyebrow="Our Committees & Academic Team" title={<>Choose a question<br />worth arguing for.</>} description="Ten committees across beginner, intermediate, and advanced levels, each guided by its academic team." />
    <section id="committees" className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Committees &amp; Academic Team</SectionLabel><h2>Our committees<br />&amp; academic team.</h2></div>
      <div className="committee-features">{sortByPost(committees).map((committee, index) => {
        const design = own(COMMITTEE_DESIGNS, committee.slug);
        const post = committeePost(committee.slug);
        const labels = committeeLabels(post?.turkish);
        const name = committeeName(committee.slug, committee.name);
        const image = committee.imageUrl || post?.image;
        const isPost = Boolean(image && image === post?.image);
        const wide = isPost && Boolean(post?.wide);
        const agenda = post?.agenda ?? "To be announced";
        const level = levelLabel(labels, committeeLevel(committee.description, design?.kicker));
        const people = committeePeople(committee.slug, labels);
        const number = String(index + 1).padStart(2, "0");
        const imageClass = `committee-feature__image${isPost ? ` committee-feature__image--${wide ? "wide" : "post"}` : ""}`;
        const picture = <div className={imageClass}><Image src={image || "/munair_logo_plate.jpg"} alt={`${name} committee`} fill unoptimized sizes={wide ? "(max-width: 1023px) 100vw, 58vw" : "(max-width: 1023px) 100vw, 24rem"} className={image ? "team-photo" : "logo-placeholder"} /></div>;

        return <FadeIn key={committee.id} delay={Math.min(index, 3) * 45}>
          {wide ? (
            <article className="committee-feature committee-feature--wide">
              <div className="committee-feature__lead">
                <Link href={`/committees/${committee.slug}`} className="committee-feature__main">{picture}</Link>
                <div className="committee-feature__meta">
                  <span>{number}</span>
                  <div>
                    <h3><Link href={`/committees/${committee.slug}`}>{name}</Link></h3>
                    <Facts committee={committee} labels={labels} agenda={agenda} level={level} turkish={post?.turkish} />
                  </div>
                </div>
              </div>
              <Academics name={name} label={labels.academicTeam} people={people} turkish={post?.turkish} />
            </article>
          ) : (
            <article className="committee-feature committee-feature--split">
              <div className="committee-feature__lead">
                <Link href={`/committees/${committee.slug}`} className="committee-feature__main">{picture}</Link>
                <div className="committee-feature__head">
                  <span>{number}</span>
                  <h3><Link href={`/committees/${committee.slug}`}>{name}</Link></h3>
                </div>
              </div>
              <div className="committee-feature__side">
                <Facts committee={committee} labels={labels} agenda={agenda} level={level} turkish={post?.turkish} />
                <Academics name={name} label={labels.academicTeam} people={people} turkish={post?.turkish} />
              </div>
            </article>
          )}
        </FadeIn>;
      })}</div>
    </div></section>
  </>;
}
