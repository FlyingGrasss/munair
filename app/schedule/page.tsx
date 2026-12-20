import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import PhotoCarousel from "@/components/PhotoCarousel";
import SectionLabel from "@/components/SectionLabel";
import { SCHEDULE } from "@/config/info-content";
import { VENUE_PHOTOS } from "@/config/site-people";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

const MAPS_URL = "https://maps.app.goo.gl/ZDZUrWwZVSbF21ki8";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Schedule, Venue & Transportation", description: "Conference schedule, venue, ceremony venue, accommodation, and how to reach MUNAIR'27 in İzmir, Türkiye.", path: "/schedule" });
}

export default async function SchedulePage() {
  const { settings } = await getPublicContent();
  const { conference } = settings;
  const mapQuery = `${conference.location.venue}, ${conference.location.city}, ${conference.location.country}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
  const reach = "Use the Google Maps map below for directions. You can plan your route by public transport or car before you travel.";
  const venues = [
    { id: "conference", title: "Conference Venue", images: VENUE_PHOTOS.conference, alt: `${conference.location.venue} building`, about: `All committee sessions and delegate registration take place at ${conference.location.venue}, ${conference.location.city}.`, reach },
    { id: "ceremony", title: "Ceremony Venue", images: VENUE_PHOTOS.ceremony, alt: `${conference.location.venue} conference hall`, about: `The opening and closing ceremonies are held in the conference hall at ${conference.location.venue}.`, reach },
    { id: "accommodation", title: "Accommodation", images: VENUE_PHOTOS.accommodation, alt: "Accommodation hotel", about: "Accommodation details for out-of-town delegates will be announced here.", reach: "Directions and public transportation between the hotel and the venue will be shared once the hotel is confirmed." },
  ];

  return <>
    <PageHero index="06" eyebrow="Schedule & Venue & Transportation" title={<>Three days<br /><em>above the clouds.</em></>} description={`${conference.dates} · ${conference.location.venue}, ${conference.location.city}.`} />
    <section id="schedule" className="page-section page-section--paper schedule-section"><div className="site-container">
      <div className="info-top"><SectionLabel index="01">Schedule</SectionLabel><h2>Conference<br /><em>schedule.</em></h2><p>A three-day programme of debate, diplomacy, and collaboration.</p></div>
      <div className="schedule-grid">{SCHEDULE.map((day, dayIndex) => <FadeIn key={day.day} delay={dayIndex * 60}><article className="schedule-day"><header><span>{day.day}</span><h3>{day.date}</h3></header><div className="schedule-items">{day.items.map((item) => <div key={`${day.day}-${item.time}`} className="schedule-item"><time>{item.time}</time><div><h4>{item.title}</h4><p>{item.detail}</p></div></div>)}</div></article></FadeIn>)}</div>
    </div></section>
    <section id="venue" className="home-venue"><div className="site-container">
      <div className="venue-head venue-grid">
        <div><SectionLabel index="02">Venue</SectionLabel><h2>See you<br />in İzmir.</h2></div>
        <div className="venue-card">
          <p>{conference.location.venue}<br />{conference.location.city}, {conference.location.country} 35672</p>
          <Link href={MAPS_URL} target="_blank" rel="noreferrer"><span>Open in Google Maps</span><Image src="/google-maps-icon.png" alt="" width={20} height={20} className="google-maps-icon" /><ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="venue-columns">{venues.map((venue) => <section key={venue.id} className="venue-column" aria-labelledby={`venue-${venue.id}`}>
        <PhotoCarousel images={venue.images} alt={venue.alt} />
        <h3 id={`venue-${venue.id}`}>{venue.title}</h3>
        <p>{venue.about}</p>
        <h4>How to Reach &amp; Public Transportation</h4>
        <p>{venue.reach}</p>
      </section>)}</div>
      <div className="venue-map"><iframe title={`Map showing ${mapQuery}`} src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
    </div></section>
  </>;
}
