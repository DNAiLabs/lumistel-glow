import { Play } from "lucide-react";
import { useState } from "react";
import poster from "@/assets/video-poster.jpg";

const ProcessVideo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative w-full">
      <div className="relative aspect-video w-full overflow-hidden bg-onyx-deep">
        {!playing ? (
          <>
            <img
              src={poster}
              alt="Behind the scenes — pouring molten wax in the Lumistel atelier"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover animate-slow-pan opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx-deep/90 via-transparent to-onyx-deep/40" />
            <button
              onClick={() => setPlaying(true)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-6 group"
              aria-label="Play behind-the-scenes video"
            >
              <div className="relative w-24 h-24 rounded-full border border-ember/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                <div className="absolute inset-0 rounded-full bg-ember/10 flame-flicker" />
                <Play className="w-7 h-7 fill-cream text-cream ml-1 relative" />
              </div>
              <div className="text-center">
                <p className="text-[10px] uppercase tracking-[0.5em] text-ember mb-3">Atelier Film № 03</p>
                <h2 className="font-display text-5xl md:text-7xl text-cream">How it's made</h2>
                <p className="text-sm text-muted-foreground mt-3 tracking-wider">A four-minute study in heat, patience and beeswax</p>
              </div>
            </button>
          </>
        ) : (
          <iframe
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/EngW7tLk6R8?autoplay=1"
            title="How Lumistel candles are made"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        )}
      </div>
    </section>
  );
};

export default ProcessVideo;
