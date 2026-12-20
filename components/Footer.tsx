import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/conference";

const MAPS_URL = "https://maps.app.goo.gl/ZDZUrWwZVSbF21ki8";

export default function Footer({ settings }: { settings: SiteSettings }) {
  const { conference } = settings;
  return (
    <footer id="contact" className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-callout">
            <p>{conference.hashtag}</p>
            <h2>See you<br />above the clouds.</h2>
          </div>
          <div className="footer-side">
            <div className="footer-logo"><Image src="/design/instagram/stay-photo-transparent.png" alt="MUNAIR globe and wings emblem" width={1118} height={313} /><span className="footer-logo__hashtag">{conference.hashtag}</span></div>
            <div className="footer-routes">
              <div><span>Follow</span><Link href={conference.instagramUrl} target="_blank" rel="noreferrer">{conference.instagramHandle} <ArrowUpRight aria-hidden="true" /></Link></div>
              <div><span>Contact</span><Link href={`mailto:${conference.contactEmail}`}>{conference.contactEmail} <ArrowUpRight aria-hidden="true" /></Link></div>
              <div><span>Location</span><Link href={MAPS_URL} target="_blank" rel="noreferrer">İzmir, Türkiye <ArrowUpRight aria-hidden="true" /></Link></div>
            </div>
          </div>
        </div>
        <div className="footer-base"><span>{conference.brandName} · Est. 2025</span><span>Website by <Link href="https://www.instagram.com/emre.bozqurt/" target="_blank" rel="noreferrer">@emre.bozqurt</Link></span></div>
      </div>
    </footer>
  );
}
