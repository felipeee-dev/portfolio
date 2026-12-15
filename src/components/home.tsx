import { getContent, type Locale } from "@/content/site";
import { Contact } from "./contact";
import { MotionEffects } from "./ui/motion";
import { About, Footer, Hero, Nav, Process, Projects, Services, Stack, Stats } from "./sections";

export function Home({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  return (
    <>
      <Nav t={t} locale={locale} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <About t={t} />
        <Services t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Process t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <MotionEffects />
    </>
  );
}
