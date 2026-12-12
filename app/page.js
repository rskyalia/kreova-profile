import AnimationProvider from '../components/animations/AnimationProvider';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import { About, Contact, Journal, Marquee, Portfolio, Process, Services } from '../components/sections';
export default function Page() {
  return (
    <AnimationProvider>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Portfolio />
        <About />
        <Services />
        <Process />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </AnimationProvider>
  );
}
