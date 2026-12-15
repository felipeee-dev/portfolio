import { getContent, type Locale } from "@/content/site";
import { Contact } from "./contact";
import { Faq } from "./faq";
import { MotionEffects } from "./ui/motion";
import { About, Awards, Delivery, Footer, Roadmap, Hero, Hiring, Nav, Process, Projects, Services, Stack, Statement, Stats, Story } from "./sections";
import { ScrollProgress } from "./ui/cinematic";
import { Intro } from "./ui/intro";
import { MobileBottomBar, ScrollDirection } from "./ui/mobile-chrome";
import { SectionTabs } from "./ui/section-tabs";

export function Home({ locale }: { locale: Locale }) {
  const t = getContent(locale);
  return (
    <>
      <Intro quote={t.intro.quote} author={t.intro.author} skip={t.intro.skip} />
      <Nav t={t} locale={locale} />
      <SectionTabs labels={t.sectionTabs} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Story t={t} />
        <Awards t={t} />
        <Statement t={t} />
        <About t={t} />
        <Services t={t} />
        <Delivery t={t} />
        <Projects t={t} />
        <Stack t={t} />
        <Process t={t} />
        <Roadmap t={t} />
        <Hiring t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <MotionEffects />
      <ScrollProgress />
      <ScrollDirection />
      <MobileBottomBar locale={locale} languageLabel={t.languageLabel} />
    </>
  );
}
