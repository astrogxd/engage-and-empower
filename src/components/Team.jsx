// ========== TEAM SECTION ==========
// Showcases the team members and partners

const Team = () => {
  // ========== TEAM MEMBERS DATA ==========
  const teamMembers = [
    {
      name: "Zandi Mbethe",
      role: "Founder & Executive Director",
      image: "/img/team/Zandi.jpeg",
      bio: "Zandi is an ardent SDG 4,8, and 17 advocate dedicated to advancing and enhancing the African child. As a Youth Empowerment Consultant with over a decade of experience in programme management, her leadership inspires collaboration and innovation in underserved communities.",
      email: "zandimbethe@gmail.com",
      linkedin: "https://www.linkedin.com/in/zandi-mbethe/",
    },
    {
      name: "Dr Busisiwe Twala PhD (Biochemistry)",
      role: "Program Director",
      image: "/img/team/Twala.jpeg",
      bio: "Dr Twala is dedicated to doing more for others, with mental health being close to her heart to raise societal understanding and awareness about it. Giving back to her home community - Daveyton, she closely mentors the STEM Club not only academically, but encouraging the cohort to own their ups and downs, celebrate the small wins and not deny themselves the opportunity to dream big - as the dream pushes you during difficult days.",
    },
    {
      name: "Benzile Mbethe BEd Foundation Phase",
      role: "Early Learning Director",
      image: "/img/team/Benzile.jpeg",
      bio: "Benzi is a passionate educator with a BEd in Foundation Phase and over 10 years of experience in early childhood education specializing in literacy development and play-based learning. At Engage & Empower, she contributes her expertise to developing engaging learning activities.",
    },
    {
      name: "Moleboheng Mbethe",
      role: "Youth Liaison",
      image: "/img/team/Lebo.jpeg",
      bio: "Lebo champions youth mobilizing and engagement for the Pathways to Possibility Program by positively contributing to collaborative strategies that empower young people to take ownership and drive positive change.",
    },
    {
      name: "Zinhle Sibisi",
      role: "Youth Liaison",
      image: "/img/team/Zinhle.jpeg",
      bio: "Zinhle supports social media and digital creative design for Pathways to Possibility Program, focusing on learning brand development and increasing online engagement through visual content.",
    },
  ];

  // ========== PARTNERS DATA ==========
  const partners = [
    {
      name: "Starbucks Foundation",
      role: "Global empowerment partner supporting access and gender equity initiatives",
      tagline: "Fueling grassroots innovation and women in STEM.",
      logo: "/img/partners/starbucks.jpg",
    },
    {
      name: "TMG Makerspace",
      role: "Technical training & fabrication partner enabling skills transfer and prototyping",
      tagline: "Building capabilities that shape future industries.",
      logo: "/img/partners/Tmg-Logo.png",
    },
    {
      name: "Produktif",
      role: "Design and creative production partner enhancing visibility and storytelling",
      tagline: "Turning local innovation into global inspiration.",
      logo: "/img/partners/produktif.png",
    },
    {
      name: "United Village Global (UVG)",
      role: "Primary funder and circular innovation partner driving sustainability",
      tagline: "Powered by UVG. Building Circular Futures. Together.",
      logo: "/img/partners/uvg-logo.png",
    },
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4 animate-fade-in">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in animation-delay-200">
            Passionate leaders and mentors dedicated to transforming youth
            potential into real-world impact.
          </p>
        </div>

        {/* ========== TEAM MEMBERS GRID ========== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Team member photo - Fixed to align with edges */}
              <div className="h-80 w-full relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback if image fails to load */}
                <div
                  className="absolute inset-0 bg-gray-200 flex items-center justify-center hidden"
                  style={{ display: "none" }}
                >
                  <span className="text-gray-500 text-center p-4 text-sm">
                    Photo: {member.name}
                    <br />
                    (Image not available)
                  </span>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>

              {/* Team member info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-2">
                  {member.name}
                </h3>
                <p className="text-[var(--color-electric-blue)] font-semibold mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {member.bio}
                </p>

                {/* Email link if available */}
                {member.email && (
                  <a
                    href={`mailto:${member.email}`}
                    className="text-[var(--color-coral)] text-sm font-semibold hover:underline flex items-center transition-colors duration-300"
                  >
                    <span className="mr-2">✉️</span>
                    {member.email}
                  </a>
                )}

                {/* Email linkedIn available */}
                {member.linkedin && (
                  <a
                    href={`mailto:${member.email}`}
                    className="text-[var(--color-coral)] text-sm font-semibold hover:underline flex items-center transition-colors duration-300"
                  >
                    <span className="mr-2">✉️</span>
                    {member.linkedin}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ========== PARTNERS SECTION ========== */}
        <div className="text-center animate-fade-in animation-delay-500">
          <h3 className="text-3xl font-bold text-[var(--color-navy)] mb-12">
            Our Partners
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-all duration-500 animate-fade-in hover:bg-white"
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                {/* Partner logo */}
                <div className="h-24 w-full bg-white rounded-lg flex items-center justify-center mb-4 p-2 border border-gray-200">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="max-h-16 max-w-full object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "block";
                    }}
                  />
                  {/* Fallback if logo fails to load */}
                  <span className="text-gray-500 font-semibold text-sm text-center hidden">
                    {partner.name}
                  </span>
                </div>

                {/* Partner information */}
                <h4 className="font-bold text-[var(--color-navy)] mb-2">
                  {partner.name}
                </h4>
                <p className="text-gray-600 text-sm mb-3">{partner.role}</p>
                <p className="text-[var(--color-electric-blue)] text-sm font-semibold italic">
                  {partner.tagline}
                </p>
              </div>
            ))}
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
        .animation-delay-500 {
          animation-delay: 500ms;
        }
      `}</style>
    </section>
  );
};

export default Team;
