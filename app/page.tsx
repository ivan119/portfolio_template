import Hero from "./components/ui/Hero";
import About from "./components/ui/pages/About";

export default function Home() {
  return (
    <main className="h-screen snap-y snap-mandatory z-0">
      <section id="hero" className="snap-start">
          <Hero/>
      </section>
      <section id="about" className="snap-center my-auto">
          <About/>
      </section>
    </main>
  );
}
