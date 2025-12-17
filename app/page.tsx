import Hero from '@/app/components/ui/Hero';
import About from '@/app/components/ui/pages/About';
import Experience from '@/app/components/ui/pages/Experience/Experience';

export default function Home() {
  return (
    <main className="h-screen snap-y snap-mandatory z-0">
      <section id="hero" className="snap-start">
        <Hero />
      </section>
      <section id="about" className="snap-center my-auto">
        <About />
      </section>
      <section id="experience" className="snap-center">
        <Experience />
      </section>
    </main>
  );
}
