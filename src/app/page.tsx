import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import BigThreeProjects from "@/components/BigThreeProjects";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <BigThreeProjects />
        <CurrentlyLearning />
      </main>
      <Footer />
    </div>
  );
}
