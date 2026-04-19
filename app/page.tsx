import { Hero } from "@/components/sections/hero";
import { WorkBento } from "@/components/sections/work-bento";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { getAllWork } from "@/lib/work";

export default async function HomePage() {
  const work = await getAllWork();
  return (
    <>
      <Hero />
      <WorkBento work={work} />
      <About />
      <Services />
      <Contact />
    </>
  );
}
