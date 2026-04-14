import { AnimatePresence, motion } from "framer-motion";
import { Element } from "react-scroll";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Partners } from "./components/Partners";
import { Team } from "./components/Team";
import { Branches } from "./components/Branches";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { GlobalDotsBackground } from "./components/GlobalDotsBackground";

function SectionDivider() {
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="section-divider mx-auto max-w-7xl" />
    </div>
  );
}

function EmptyScrollSection() {
  return <div className="h-screen" aria-hidden="true" />;
}

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="app"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="relative min-h-screen bg-gfa-bg"
      >
        <GlobalDotsBackground />
        <Navbar />
        <main>
          <Element name="home" id="home" className="block">
            <Hero />
          </Element>
          <SectionDivider />
          <Element name="story" id="story" className="block">
            <EmptyScrollSection />
          </Element>
          <SectionDivider />
          <Element name="vision" id="vision" className="block">
            <EmptyScrollSection />
          </Element>
          <SectionDivider />
          <Element name="services" id="services" className="block">
            <Services />
          </Element>
          <SectionDivider />
          <Element name="partners" id="partners" className="block">
            <Partners />
          </Element>
          <SectionDivider />
          <Element name="team" id="team" className="block">
            <Team />
          </Element>
          <SectionDivider />
          <Element name="branches" id="branches" className="block">
            <Branches />
          </Element>
          <SectionDivider />
          <Element name="contact" id="contact" className="block">
            <Contact />
          </Element>
        </main>
        <Footer />
        <BackToTop />
      </motion.div>
    </AnimatePresence>
  );
}
