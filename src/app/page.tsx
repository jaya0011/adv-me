import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Work } from "@/components/site/Work";
import { Contact } from "@/components/site/Contact";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Loader } from "@/components/site/Loader";
import { Skills } from "@/components/site/Skills";
import { SmoothScroll } from "@/components/site/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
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
