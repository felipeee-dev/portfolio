import { getContent, type Locale } from "@/content/site";
import { Contact } from "./contact";
import { CtaStrip, FinalCta } from "./cta";
import { Faq } from "./faq";
import { Examples } from "./examples";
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
      <Intro quotes={t.intro.quotes} skip={t.intro.skip} />
      <Nav t={t} locale={locale} />
      <SectionTabs labels={t.sectionTabs} />
      <main>
        <Hero t={t} />
        <Stats t={t} />
        <Services t={t} />
        <Projects t={t} />
        <Examples t={t} />
        <Awards t={t} />
        <Contact t={t} />
        <Process t={t} />
        <Delivery t={t} />
        <CtaStrip t={t} index={0} />
        <Stack t={t} />
        <Hiring t={t} />
        <CtaStrip t={t} index={1} />
        <Story t={t} />
        <About t={t} />
        <Statement t={t} />
        <Roadmap t={t} />
        <CtaStrip t={t} index={2} />
        <Faq t={t} />
        <FinalCta t={t} />
      </main>
      <Footer t={t} />
      <MotionEffects />
      <ScrollProgress />
      <ScrollDirection />
      <MobileBottomBar locale={locale} languageLabel={t.languageLabel} themeLabels={t.themeLabels} />
    </>
  );
}
