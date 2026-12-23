import { About } from "@/components/About";
import { Courses } from "@/components/Courses";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { TrialForm } from "@/components/TrialForm";
import { TryEnglish } from "@/components/TryEnglish";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Courses />
        <TryEnglish />
        <Testimonials />
        <FAQ />
        <TrialForm />
      </main>
      <Footer />
    </>
  );
}
