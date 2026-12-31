import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Effects from "@/components/Effects";
import Fx from "@/components/Fx";
import Developers from "@/components/Developers";
import Environments from "@/components/Environments";
import Specs from "@/components/Specs";
import Build from "@/components/Build";
import Status from "@/components/Status";
import Docs from "@/components/Docs";
import { site } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    softwareVersion: site.version,
    applicationCategory: "OperatingSystem",
    operatingSystem: "Linux (Debian 13, ARM64)",
    license: "https://opensource.org/licenses/MIT",
    codeRepository: site.repo,
    author: { "@type": "Person", name: site.author, url: site.authorUrl },
    description: site.description,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Marquee />
      <Developers />
      <Environments />
      <Specs />
      <Build />
      <Status />
      <Docs />
      <Effects />
      <Fx />
    </>
  );
}
