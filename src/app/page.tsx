import { Animations } from "@/components/animations";
import { About, Contact, Experience, Footer, Hero, Nav, Projects } from "@/components/sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Animations />
    </>
  );
}
