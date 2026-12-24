import { About } from "@/components/About";
import { Courses } from "@/components/Courses";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PreviewBanner } from "@/components/PreviewBanner";
import { Testimonials } from "@/components/Testimonials";
import { TrialForm } from "@/components/TrialForm";
import { TryEnglish } from "@/components/TryEnglish";
import { VideoDemo } from "@/components/VideoDemo";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <PreviewBanner />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Courses />
        <TryEnglish />
        <VideoDemo />
        {!site.preview && <Testimonials />}
        <FAQ />
        <TrialForm />
      </main>
      <Footer />
    </>
  );
}
