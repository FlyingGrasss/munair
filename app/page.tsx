import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowUpRight, Download, FileText, Plus } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SectionLabel from "@/components/SectionLabel";
import SessionCountdown from "@/components/SessionCountdown";
import StructuredData from "@/components/StructuredData";
import { formatConferenceText } from "@/config/conference";
import { RULES_OF_PROCEDURE_FILE } from "@/config/documents";
import { FAQS, RULES_OF_PROCEDURE } from "@/config/info-content";
import { getPublicContent } from "@/lib/site-settings";

export default async function Home() {
  const { settings } = await getPublicContent();
  const { conference } = settings;
  const rulesFileReady = existsSync(path.join(process.cwd(), "public", RULES_OF_PROCEDURE_FILE.url));

  return <>
    <StructuredData settings={settings} />

    <section id="top" className="home-hero">
      <div className="home-hero__wash" aria-hidden="true" />
      <div className="site-container home-hero__inner">
        <div className="home-hero__eyebrow"><span>Air Model United Nations</span><span>3rd official session</span><span>Ä°ZMÄ°R, TÃœRKÄ°YE</span></div>
        <div className="home-hero__content">
          <FadeIn className="home-hero__copy" delay={80} direction="none">
            <p className="home-hero__overline">{conference.hashtag}</p>
            <div className="home-hero__wordmark"><h1>MUNAIR</h1><span className="home-hero__year">&rsquo;27</span></div>
            <p className="home-hero__intro">A student-led conference for people who want to understand the world, challenge assumptions, and make the room move.</p>
            <div className="home-hero__actions">
              <Link href="/apply" className="hero-cta">Apply Now <ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/committees" className="hero-link">See the committees</Link>
            </div>
          </FadeIn>
          <div className="home-hero__image">
            <Image src="/design/instagram/stay-photo-transparent.png" alt="MUNAIR globe and wings emblem" width={1118} height={313} priority />
            <span className="home-hero__hashtag">#wingsofdiplomacy</span>
          </div>
        </div>
        <div className="home-hero__footer"><span>Havajet Aviation High School</span><span>{conference.dates}</span><span>Follow {conference.instagramHandle}</span></div>
      </div>
    </section>

    <SessionCountdown date={conference.startDateIso} />

    {settings.sections.letters && <section id="letters" className="home-letter"><div className="site-container letter-grid">
      <div className="letter-image"><Image src="/munair_logo_plate.jpg" alt="MUNAIR globe and wings emblem" fill sizes="(max-width: 767px) 100vw, 42vw" className="logo-placeholder object-contain" /></div>
      {settings.letters.map((letter) => <FadeIn key={letter.id} className="letter-copy" delay={100}><SectionLabel index="01">Welcome</SectionLabel><h2>{letter.titlePrefix}<br /><em>{letter.titleHighlight}</em></h2><p className="letter-opening">{letter.opening},</p>{letter.paragraphs.map((paragraph) => <p key={paragraph}>{formatConferenceText(paragraph, settings)}</p>)}<div className="letter-author">{letter.author}</div><Link href="/apply" className="hero-cta letter-apply">Apply Now <ArrowUpRight aria-hidden="true" /></Link></FadeIn>)}
    </div></section>}

    <section id="rules" className="page-section page-section--paper rules-section"><div className="site-container">
      <div className="info-top"><SectionLabel index="02">Rules of Procedure</SectionLabel><h2>How the room<br /><em>works.</em></h2><p>Every committee follows the same core parliamentary rules, adapted by the Chair to fit the pace and format of the room.</p></div>
      <div className="rules-file">
        <div className="rules-file__info"><span className="rules-file__icon" aria-hidden="true"><FileText /></span><div><h3>{RULES_OF_PROCEDURE_FILE.title}</h3><p>{RULES_OF_PROCEDURE_FILE.meta}</p></div></div>
        {rulesFileReady
          ? <a href={RULES_OF_PROCEDURE_FILE.url} download className="rules-file__button"><Download aria-hidden="true" />Download</a>
          : <button type="button" className="rules-file__button" title="The file is being finalized"><Download aria-hidden="true" />Download</button>}
      </div>
      <div className="rules-grid">{RULES_OF_PROCEDURE.map((rule, index) => <FadeIn key={rule.title} delay={index * 35}><article className="info-card"><span>{String(index + 1).padStart(2, "0")}</span><h3>{rule.title}</h3><p>{rule.body}</p></article></FadeIn>)}</div>
    </div></section>

    <section id="faq" className="page-section page-section--dark faq-section"><div className="site-container">
      <div className="info-top info-top--dark"><SectionLabel index="03">FAQ</SectionLabel><h2>Questions,<br /><em>answered.</em></h2><p>Everything you need to know before you arrive in Ä°zmir.</p></div>
      <div className="faq-list">{FAQS.map((faq) => <details key={faq.question} className="faq-item"><summary><span>{faq.question}</span><Plus aria-hidden="true" /></summary><div className="faq-answer"><p>{faq.answer}</p></div></details>)}</div>
    </div></section>
  </>;
}
