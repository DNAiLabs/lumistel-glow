import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Trending from "@/components/Trending";
import TrustBar from "@/components/TrustBar";
import VerifiedReviews from "@/components/VerifiedReviews";
import ProcessVideo from "@/components/ProcessVideo";
import ClubSection from "@/components/ClubSection";
import { SEO } from "@/lib/seo";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Lumistel Atelier",
    description: "Hand-poured sculptural candles in soy and beeswax. Mythology, animals, botanical and everyday objects.",
    url: typeof window !== "undefined" ? window.location.origin : "",
  };
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Lumistel — Sculptural Hand-Poured Candles | Soy & Beeswax Atelier"
        description="Ultra-luxury sculptural candles hand-poured in soy and beeswax. Mythology busts, animal figures, botanical bouquets and curio objects. Free US shipping over $120."
        jsonLd={jsonLd}
      />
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
