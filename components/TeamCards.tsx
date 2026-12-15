import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import type { PublicTeamMember } from "@/types/conference";

export default function TeamCards({ members, startIndex = 0 }: { members: PublicTeamMember[]; startIndex?: number }) {
  return <div className="team-grid">{members.map((member, index) => <FadeIn key={member.id} delay={index * 60}><Link href={`/team/${member.slug}`} className="team-card"><div className="team-card__image"><Image src={member.imageUrl || "/munair_logo_plate.jpg"} alt="" fill unoptimized sizes="(max-width: 767px) 50vw, 25vw" className={member.imageUrl ? "team-photo" : "logo-placeholder"} /></div><div className="team-card__meta"><span>{String(startIndex + index + 1).padStart(2, "0")}</span><div><h3>{member.name}</h3><p>{member.role}</p></div><ArrowUpRight aria-hidden="true" /></div></Link></FadeIn>)}</div>;
}
