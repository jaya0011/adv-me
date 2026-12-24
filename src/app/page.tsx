import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services, Skills, Work } from "@/components/site/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Services />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
