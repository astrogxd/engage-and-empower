// ========== SERVICES/PROGRAMS SECTION ==========
// Showcases the main programs and offerings with detailed modals

import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import BuildIcon from "@mui/icons-material/Build";
import ScienceIcon from "@mui/icons-material/Science";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const Services = () => {
  // State to track which service modal is open
  const [activeModal, setActiveModal] = useState(null);

  // Services data - update with your actual programs
  const services = [
    {
      id: "tukapod",
      title: "TukaPOD™ Makerspace",
      description:
        "Modular, mobile innovation hub with digital design, fabrication, coding, and entrepreneurship tracks.",
      icon: <BuildIcon sx={{ fontSize: 40 }} />,
      image: "/img/tukapod.png",
      features: [
        "Modular & Mobile",
        "Multi-Zone Learning",
        "Maker-to-Market Driven",
      ],
      tagline: "Powered by Youth. Built for Impact.",
      detailedContent: {
        title: "TukaPOD™ Makerspace",
        description: `The TukaPOD Maker Space, a flagship initiative by Engage and Empower, revolutionizes innovation access for township youth through a modular, mobile hub. This multipurpose space supports hands-on learning, advanced manufacturing, and entrepreneurship with scalable, flexible infrastructure.`,
        fullDescription: `The TukaPOD Maker Space, a flagship initiative by Engage and Empower, revolutionizes innovation access for township youth through a modular, mobile hub. This multipurpose space supports hands-on learning, advanced manufacturing, and entrepreneurship with scalable, flexible infrastructure.

It offers a Train-the-Trainer program to empower youth as peer facilitators, an Innovation Launchpad for ideation and prototyping, and shared resources including digital access and mentorship. Annually, it engages 150+ youth, incubates ventures, and expands to underserved communities, fostering sustainable prosperity and addressing systemic inequalities in STEAM education and opportunity.`,
        image: "/img/tukapod.png",
        highlights: [
          "Modular & mobile design for maximum accessibility",
          "Train-the-Trainer program for peer-led learning",
          "Innovation Launchpad for prototyping",
          "Serves 150+ youth annually",
          "Expands to underserved communities",
        ],
      },
    },
    {
      id: "stem",
      title: "STEM Education",
      description:
        "Hands-on learning in science, technology, engineering, and mathematics through practical projects.",
      icon: <ScienceIcon sx={{ fontSize: 40 }} />,
      image: "/img/Stem-main.png",
      features: [
        "Hands-on Projects",
        "Industry Mentorship",
        "Real-world Applications",
      ],
      tagline: "Learning by Doing, Creating by Making",
      detailedContent: {
        title: "STEM Education Program",
        description:
          "Our comprehensive STEM education program bridges the gap between theoretical knowledge and practical application through project-based learning.",
        fullDescription: `Our STEM Education Program provides hands-on learning experiences in science, technology, engineering, and mathematics through practical, real-world projects. We believe in learning by doing and creating by making.

The program includes:
• Robotics and coding workshops
• 3D design and printing projects
• Electronics and circuit building
• Sustainable technology projects
• Industry mentorship and field trips

Students work on projects that solve real community challenges, developing critical thinking, problem-solving, and collaboration skills while building a strong foundation in STEM disciplines.`,
        image: "/img/Stem.png",
        highlights: [
          "Project-based learning approach",
          "Industry professional mentorship",
          "Real-world problem solving",
          "Career pathway development",
          "Portfolio building projects",
        ],
      },
    },
    {
      id: "entrepreneurship",
      title: "Entrepreneurship Training",
      description:
        "Guidance from learning to light production and market integration for youth-led solutions.",
      icon: <BusinessCenterIcon sx={{ fontSize: 40 }} />,
      image: "/img/events/training.jpeg",
      features: [
        "Market Integration",
        "Business Skills",
        "Prototype Development",
      ],
      tagline: "From Idea to Enterprise",
      detailedContent: {
        title: "Entrepreneurship Training Program",
        description:
          "Transform innovative ideas into sustainable businesses through our comprehensive entrepreneurship training program.",
        fullDescription: `Our Entrepreneurship Training Program guides young innovators from concept to market-ready solutions. We provide the tools, mentorship, and resources needed to transform ideas into sustainable enterprises.

Program Components:
• Business model development
• Market research and validation
• Prototype development and testing
• Financial literacy and funding strategies
• Pitch training and investor readiness
• Market integration and sales strategies

Participants receive one-on-one mentorship, access to manufacturing resources, and opportunities to showcase their products to potential investors and customers.`,
        image: "/img/events/hero-2.jpg",
        highlights: [
          "End-to-end business development",
          "Access to manufacturing resources",
          "Investor pitch opportunities",
          "Market validation support",
          "Ongoing mentorship network",
        ],
      },
    },
    {
      id: "career",
      title: "Career Pathways",
      description:
        "Connecting youth with industry partners and creating opportunities for professional growth.",
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />,
      image: "/img/career-path.png",
      features: [
        "Industry Connections",
        "Career Guidance",
        "Internship Opportunities",
      ],
      tagline: "Building Futures, One Career at a Time",
      detailedContent: {
        title: "Career Pathways Program",
        description:
          "Bridge the gap between education and employment through our comprehensive career development and industry connection program.",
        fullDescription: `Our Career Pathways Program creates meaningful connections between talented youth and industry opportunities. We bridge the gap between education and employment through comprehensive career development.

Program Features:
• Career assessment and guidance
• Industry-specific skill development
• Professional networking events
• Internship and apprenticeship placements
• Resume building and interview preparation
• Long-term career mentorship

We partner with leading companies across technology, manufacturing, design, and innovation sectors to provide real-world experience and employment opportunities for our participants.`,
        image: "/img/career-detailed.jpg",
        highlights: [
          "Industry partnership network",
          "Guaranteed internship placements",
          "Professional skill development",
          "Career mentorship program",
          "Employment opportunity access",
        ],
      },
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4 animate-fade-in">
            Our Programs & Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in animation-delay-200">
            Building bridges between potential and opportunity through
            innovative, hands-on programs.
          </p>
        </div>

        {/* Services grid - alternates image left/right */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-8 items-center animate-fade-in ${
                index % 2 === 1 ? "md:grid-flow-row-dense" : ""
              }`}
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              {/* Service Image - alternates sides */}
              <div className={`${index % 2 === 1 ? "md:col-start-2" : ""}`}>
                <div className="w-full h-80 rounded-lg shadow-lg overflow-hidden relative group">
                  <img
                    src={service.image}
                    alt={`${service.title} program in action`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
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
                      {service.title}
                      <br />
                      <span className="text-sm font-normal">
                        Program in Action
                      </span>
                    </span>
                  </div>

                  {/* Gradient overlay for better text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Service Content */}
              <div
                className={`${
                  index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className="text-[var(--color-electric-blue)] mr-4">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-[var(--color-navy)]">
                    {service.title}
                  </h3>
                </div>

                {/* Tagline if exists */}
                {service.tagline && (
                  <p className="text-[var(--color-electric-blue)] text-lg font-semibold mb-4">
                    {service.tagline}
                  </p>
                )}

                {/* Description */}
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <span className="w-3 h-3 bg-[var(--color-coral)] rounded-full mr-4 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Learn More button */}
                <button
                  onClick={() => setActiveModal(service.id)}
                  className="bg-[var(--color-navy)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ========== SERVICE DETAIL MODALS ========== */}
        {services.map(
          (service) =>
            activeModal === service.id && (
              <div
                key={service.id}
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in"
              >
                <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center">
                        <div className="text-[var(--color-electric-blue)] mr-3">
                          {service.icon}
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-[var(--color-navy)] mb-2">
                            {service.detailedContent.title}
                          </h3>
                          <p className="text-[var(--color-electric-blue)] text-lg font-semibold">
                            {service.tagline}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveModal(null)}
                        className="text-gray-500 hover:text-gray-700 transition-colors duration-300"
                      >
                        <CloseIcon sx={{ fontSize: 28 }} />
                      </button>
                    </div>

                    {/* Content with image */}
                    <div className="grid md:grid-cols-2 gap-8 mb-6">
                      {/* Text content */}
                      <div>
                        <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                          {service.detailedContent.description}
                        </p>
                        <div className="text-gray-600 whitespace-pre-line leading-relaxed">
                          {service.detailedContent.fullDescription}
                        </div>
                      </div>

                      {/* Detailed image */}
                      <div className="w-full h-64 rounded-lg overflow-hidden">
                        <img
                          src={service.detailedContent.image}
                          alt={`Detailed view of ${service.title}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                            e.target.nextSibling.style.display = "flex";
                          }}
                        />
                        {/* Fallback if image fails to load */}
                        <div
                          className="w-full h-full bg-gradient-to-br from-[var(--color-mustard)] to-[var(--color-coral)] hidden items-center justify-center"
                          style={{ display: "none" }}
                        >
                          <span className="text-white text-center p-4 font-semibold">
                            {service.title}
                            <br />
                            <span className="text-sm font-normal">
                              Program Overview
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Highlights */}
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h4 className="text-xl font-semibold text-[var(--color-navy)] mb-4">
                        Key Features
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {service.detailedContent.highlights.map(
                          (highlight, idx) => (
                            <div key={idx} className="flex items-start">
                              <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3 mt-2 flex-shrink-0"></span>
                              <span className="text-gray-700 leading-relaxed">
                                {highlight}
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Close button */}
                    <button
                      onClick={() => setActiveModal(null)}
                      className="w-full mt-6 bg-[var(--color-navy)] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 hover:scale-105"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )
        )}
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
      `}</style>
    </section>
  );
};

export default Services;
