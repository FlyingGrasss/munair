import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TeamCards from "@/components/TeamCards";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Executive Board", description: "Meet the Executive Board leading the third official session of MUNAIR in İzmir, Türkiye.", path: "/exec" });
}

export default async function ExecPage() {
  const { team } = await getPublicContent();
  const exec = team.filter((member) => ["secretary-general", "director-general", "deputy-secretary-general", "academic-supervisor"].includes(member.slug));

  return <>
    <PageHero index="02" eyebrow="Executive Board" title={<>The people<br /><em>behind the room.</em></>} description="Meet the Executive Board guiding the third official session of MUNAIR." />
    <section className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Secretariat</SectionLabel><h2>Office of the<br /><em>Secretariat.</em></h2></div>
      <TeamCards members={exec} />
    </div></section>
  </>;
}
