import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import { SCHEDULE } from "@/config/info-content";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

const MAPS_URL = "https://maps.app.goo.gl/ZDZUrWwZVSbF21ki8";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Schedule & Venue", description: "Conference schedule, venue, opening and closing ceremony venue, and how to reach MUNAIR'27 in İzmir, Türkiye.", path: "/schedule" });
}

export default async function SchedulePage() {
  const { settings } = await getPublicContent();
  const { conference } = settings;
  const mapQuery = `${conference.location.venue}, ${conference.location.city}, ${conference.location.country}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return <>
    <PageHero index="06" eyebrow="Schedule & Venue" title={<>Three days<br /><em>above the clouds.</em></>} description={`${conference.dates} · ${conference.location.venue}, ${conference.location.city}.`} />
    <section id="schedule" className="page-section page-section--paper schedule-section"><div className="site-container">
      <div className="info-top"><SectionLabel index="01">Schedule</SectionLabel><h2>Conference<br /><em>schedule.</em></h2><p>A three-day programme of debate, diplomacy, and collaboration.</p></div>
      <div className="schedule-grid">{SCHEDULE.map((day, dayIndex) => <FadeIn key={day.day} delay={dayIndex * 60}><article className="schedule-day"><header><span>{day.day}</span><h3>{day.date}</h3></header><div className="schedule-items">{day.items.map((item) => <div key={`${day.day}-${item.time}`} className="schedule-item"><time>{item.time}</time><div><h4>{item.title}</h4><p>{item.detail}</p></div></div>)}</div></article></FadeIn>)}</div>
    </div></section>
    <section id="venue" className="home-venue"><div className="site-container venue-grid">
      <div><SectionLabel index="02">Venue</SectionLabel><h2>See you<br />in İzmir.</h2></div>
      <div className="venue-card">
        <p>{conference.location.venue}<br />{conference.location.city}, {conference.location.country} 35672</p>
        <Link href={MAPS_URL} target="_blank" rel="noreferrer"><span>Open in Google Maps</span><Image src="/google-maps-icon.png" alt="" width={20} height={20} className="google-maps-icon" /><ArrowUpRight aria-hidden="true" /></Link>
        <div className="venue-details">
          <div><h3>Conference Venue</h3><p>All committee sessions and delegate registration take place at {conference.location.venue}, {conference.location.city}.</p></div>
          <div><h3>Opening &amp; Closing Ceremony Venue</h3><p>The opening and closing ceremonies are held in the conference hall at {conference.location.venue}.</p></div>
          <div><h3>How to Reach</h3><p>Use the Google Maps map below for directions to the school. You can plan your route by public transport or car before you travel.</p></div>
        </div>
        <div className="venue-map"><iframe title={`Map showing ${mapQuery}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
      </div>
    </div></section>
  </>;
}
