import Image from "next/image";
import type { Person } from "@/config/site-people";

export default function PersonCard({ person, index }: { person: Person; index?: number }) {
  return <div className="team-card">
    <div className="team-card__image"><Image src={person.imageUrl || "/munair_logo_plate.jpg"} alt="" fill unoptimized sizes="(max-width: 767px) 50vw, 25vw" className={person.imageUrl ? "team-photo" : "logo-placeholder"} /></div>
    <div className="team-card__meta">{index !== undefined ? <span>{String(index + 1).padStart(2, "0")}</span> : <span aria-hidden="true" />}<div><h3>{person.name}</h3><p>{person.role}</p></div></div>
  </div>;
}
