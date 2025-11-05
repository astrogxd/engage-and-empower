const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-[var(--color-navy)] text-white relative overflow-hidden"
    >
      {/* ========== ENHANCED HERO BACKGROUND ========== */}
      <div className="absolute inset-0">
        {/* Stronger overlay for much better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-navy)]/95 via-[var(--color-navy)]/85 to-[var(--color-navy)]/75 z-10"></div>

        {/* Additional dark overlay at bottom for extra contrast */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent z-10"></div>

        {/* Background Image */}
        <img
          src="/img/events/career-exp-fixed.jpeg"
          alt="Youth innovation at TukaPOD"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />

        {/* Fallback if image fails to load */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy)] to-[var(--color-electric-blue)] hidden"
          style={{ display: "none" }}
        >
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-white/60 text-lg text-center">
              Empowering Youth Innovation
              <br />
              at TukaPOD Makerspace
            </span>
          </div>
        </div>
      </div>

      {/* ========== ENHANCED HERO CONTENT ========== */}
      <div className="relative z-20 container mx-auto px-4 py-20 flex items-center min-h-screen">
        <div className="max-w-3xl animate-fade-in">
          {/* Badge with better contrast */}
          <div className="mb-6 animate-fade-in animation-delay-200">
            <span className="bg-[var(--color-electric-blue)] text-[var(--color-navy)] px-4 py-2 rounded-full text-sm font-semibold inline-block backdrop-blur-sm bg-opacity-95 shadow-lg">
              Transforming Youth Innovation
            </span>
          </div>

          {/* Main headline with enhanced shadows */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in animation-delay-300 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
            From Barriers
            <br />
            to{" "}
            <span className="text-[var(--color-coral)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
              Blueprints
            </span>
            .
          </h1>

          {/* Sub-headline with better visibility */}
          <p className="text-xl md:text-2xl lg:text-3xl mb-8 text-[var(--color-mustard)] animate-fade-in animation-delay-400 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] font-semibold">
            Building Futures. One Prototype at a Time.
          </p>

          {/* Tagline with darker background */}
          <p className="text-lg md:text-xl mb-8 text-white animate-fade-in animation-delay-500 max-w-2xl drop-shadow-md backdrop-blur-sm bg-black/40 p-6 rounded-xl border border-white/10">
            Where potential meets opportunity. Empowering underserved youth
            through hands-on STEM education and innovation.
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in animation-delay-600">
            <button
              onClick={() => scrollToSection("events")}
              className="bg-[var(--color-coral)] text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 text-lg hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl backdrop-blur-sm border-2 border-[var(--color-coral)]"
            >
              Join Our Programs
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-[var(--color-electric-blue)] text-[var(--color-electric-blue)] px-8 py-4 rounded-lg font-semibold hover:bg-[var(--color-electric-blue)] hover:text-white transition-all duration-300 text-lg hover:scale-105 active:scale-95 backdrop-blur-sm bg-black/30"
            >
              Support Our Mission
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center backdrop-blur-sm bg-black/40">
              <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the decorative elements remain the same */}
      <div className="absolute bottom-10 right-10 w-24 h-24 md:w-32 md:h-32 border-2 border-[var(--color-electric-blue)] opacity-30 transform rotate-45 animate-pulse backdrop-blur-sm"></div>
      <div className="absolute top-20 left-10 w-16 h-16 md:w-20 md:h-20 border-2 border-[var(--color-mustard)] opacity-30 transform rotate-12 animate-pulse animation-delay-1000 backdrop-blur-sm"></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 border-2 border-[var(--color-coral)] opacity-25 transform -rotate-12 animate-pulse animation-delay-500 backdrop-blur-sm"></div>

      {/* CSS animations remain the same */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          opacity: 0;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        .animation-delay-500 {
          animation-delay: 500ms;
        }
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </section>
  );
};

export default Hero;
