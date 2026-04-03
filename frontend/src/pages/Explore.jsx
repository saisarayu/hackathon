import exploreBg from "../assets/Explore.png";
import Navbar from "../components/Navbar";
import PlanTrip from "./PlanTrip";
import ShareExperience from "./ShareExperience";
import BusinessPromotion from "./BusinessPromotion";
import SpotList from "../components/SpotList";
import BusinessList from "../components/BusinessList";

export default function Explore() {
  return (
    <div className="relative bg-black">
      <Navbar />

      {/* Hero / Hero section for Explore */}
      <section id="explore" className="h-screen bg-cover bg-center relative overflow-hidden" style={{ backgroundImage: `url(${exploreBg})` }}>
        {/* Multi-layered Premium Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white pt-20">
          <div className="text-center mb-8 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 drop-shadow-2xl">
              Discover <span className="text-sky-400">Paradise</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl font-medium tracking-wide max-w-2xl mx-auto px-6">
              Browse the most breathtaking spots shared by our global community.
            </p>
          </div>

          {/* Quick Preview in Hero */}
          <div className="mt-4 w-full max-w-6xl overflow-hidden px-4 animate-fade-in-up [animation-delay:200ms]">
            <SpotList isHeroPreview={true} limit={4} />
          </div>
        </div>

        {/* Subtle Decorative Elements */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-sky-500 to-transparent"></div>
        </div>
      </section>

      {/* Discover Section / Plan Trip */}
      <section id="discover">
        <PlanTrip showNavbar={false} />
      </section>

      {/* Business Promotions List */}
      <section id="featured-businesses">
        <BusinessList />
      </section>

      {/* Share Section Form */}
      <section id="share">
        <ShareExperience showNavbar={false} />
      </section>

      {/* Business Section Form */}
      <section id="business">
        <BusinessPromotion showNavbar={false} />
      </section>
    </div>
  );
}