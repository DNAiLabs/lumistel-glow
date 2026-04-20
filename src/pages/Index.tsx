import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import TrustBar from "@/components/TrustBar";
import VerifiedReviews from "@/components/VerifiedReviews";
import ProcessVideo from "@/components/ProcessVideo";
import ClubSection from "@/components/ClubSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Trending />
        <TrustBar />
        <VerifiedReviews />
        <ProcessVideo />
        <ClubSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
