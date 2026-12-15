import { getContent, type Locale } from "@/content/site";
import { Contact } from "./contact";
import { MotionEffects } from "./ui/motion";
import { About, Footer, Hero, Hiring, Nav, Process, Projects, Services, Stack, Statement, Stats } from "./sections";
import { ScrollProgress, SmoothScroll } from "./ui/cinematic";

export function Home({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  return (
    <>
      <Nav t={t} locale={locale} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Statement t={t} />
        <About t={t} />
        <Services t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Process t={t} />
        <Hiring t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <MotionEffects />
      <SmoothScroll />
      <ScrollProgress />
    </>
  );
}
