import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionLabel from "@/components/SectionLabel";
import TeamCards from "@/components/TeamCards";
import { getPublicContent } from "@/lib/site-settings";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getPublicContent();
  return pageMetadata({ settings, title: "Organization Team", description: "Meet the organization team behind MUNAIR'27 in İzmir, Türkiye.", path: "/organization" });
}

export default async function OrganizationPage() {
  const { team } = await getPublicContent();
  const organizationTeam = team.filter((member) => member.slug === "organization-team" || member.role === "Organization Team");

  return <>
    <PageHero index="04" eyebrow="Organization" title={<>The team behind<br /><em>the experience.</em></>} description="Meet the people handling logistics, delegate services, and conference operations." />
    <section className="home-team"><div className="site-container">
      <div className="team-top"><SectionLabel index="01">Organization</SectionLabel><h2>Our organization<br />team.</h2></div>
      <TeamCards members={organizationTeam} startIndex={5} />
    </div></section>
  </>;
}
