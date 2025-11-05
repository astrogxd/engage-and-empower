// ========== ABOUT SECTION COMPONENT ==========
// Tells the organization's story and mission

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Main story section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in">
            <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Engage & Empower began as a response to the{" "}
              <strong>state of readiness and inequity</strong>
              facing youth in South Africa's education and employment systems.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              What started as a few curious students tinkering with old laptops
              and recycled materials evolved into a movement young people
              teaching themselves coding, design, and robotics when no formal
              support existed.
            </p>

            {/* Mission quote */}
            <div className="bg-white p-6 rounded-lg border-l-4 border-[var(--color-coral)] shadow-sm animate-fade-in animation-delay-200">
              <p className="text-[var(--color-navy)] font-semibold text-lg italic">
                "Talent is universal. Opportunity should be too."
              </p>
            </div>
          </div>

          <div className="relative animate-fade-in animation-delay-300">
            {/* About Image */}
            <div className="w-full h-96 rounded-lg shadow-lg overflow-hidden relative">
              <img
                src="/img/team/Zandi.jpeg"
                alt="Our origin story - early STEM club members working together"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback if image fails to load */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[var(--color-electric-blue)] to-[var(--color-navy)] hidden items-center justify-center"
                style={{ display: "none" }}
              >
                <span className="text-white text-center p-4 font-semibold text-lg">
                  Early STEM Club Members
                  <br />
                  Building the Future Together
                </span>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[var(--color-electric-blue)] opacity-30 rounded-lg animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-2 border-[var(--color-mustard)] opacity-30 rounded-lg animate-pulse animation-delay-1000"></div>
          </div>
        </div>

        {/* Vision, Mission, Impact cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Vision Card */}
          <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 animate-fade-in animation-delay-400 hover:scale-105">
            <div className="w-20 h-20 bg-[var(--color-mustard)] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To build a <strong>youth innovation ecosystem</strong> that proves
              talent, creativity, and innovation can thrive anywhere even in
              spaces where access was once impossible.
            </p>
          </div>

          {/* Mission Card */}
          <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 animate-fade-in animation-delay-500 hover:scale-105">
            <div className="w-20 h-20 bg-[var(--color-coral)] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🚀</span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Transform <strong>curiosity into capability</strong> and
              capability into creation by providing access to skills, mentors,
              tools, and real-world opportunities.
            </p>
          </div>

          {/* Impact Card */}
          <div className="text-center bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 animate-fade-in animation-delay-600 hover:scale-105">
            <div className="w-20 h-20 bg-[var(--color-electric-blue)] rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🌟</span>
            </div>
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">
              Our Impact
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Creating pathways where young people move from{" "}
              <strong>curiosity to capability</strong>
              and ultimately, from <strong>barriers to blueprints</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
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

export default About;
