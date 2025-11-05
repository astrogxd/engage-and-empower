// ========== HOW IT WORKS SECTION ==========
// Explains the career development process with interactive steps

import { useState } from "react";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import ConnectWithoutContactIcon from "@mui/icons-material/ConnectWithoutContact";

const HowItWorks = () => {
  // State to track which step is currently active
  const [activeStep, setActiveStep] = useState(0);

  // Process steps data with images
  const steps = [
    {
      number: "01",
      title: "Career Exposure",
      description:
        "Comprehensive career exposure programs connecting youth with various industries and professionals",
      icon: <WorkIcon sx={{ fontSize: 32 }} />,
      details: `Engage & Empower NPC offers comprehensive career exposure programs designed to connect youth with various industries. Participants will have the opportunity to interact with professionals, attend workshops, and explore different career paths. This hands-on experience allows young individuals to gain insight into the working world, understand the skills required for different roles, and envision their future careers. By bridging the gap between education and the professional environment, we empower youth to make informed choices about their career trajectories and inspire them to pursue their passions with confidence.`,
      image: "/img/train-pink.jpg",
      features: [
        "Industry professional interactions",
        "Career exploration workshops",
        "Hands-on workplace experiences",
        "Professional networking opportunities",
        "Career path guidance and mentorship",
      ],
    },
    {
      number: "02",
      title: "Skills Development",
      description:
        "Industry-specific specialized skills training programs focused on STEM and entrepreneurship",
      icon: <SchoolIcon sx={{ fontSize: 32 }} />,
      details: `At Engage & Empower NPC, we provide access to industry specific specialized skills training programs focused on STEM and entrepreneurship. Fundamental training equips youth with essential skills that are highly relevant in today's job market. Participants engage in interactive learning experiences, including hands-on projects, mentorship sessions, and collaborative workshops. By fostering innovation and critical thinking, we prepare young individuals to tackle real-world challenges and enhance their employability. Our commitment to skills development not only empowers youth but also contributes to the growth of their communities by cultivating future leaders and entrepreneurs.`,
      image: "/img/skillsdev.png",
      features: [
        "STEM-focused training programs",
        "Entrepreneurship development",
        "Hands-on project-based learning",
        "Professional mentorship sessions",
        "Innovation and critical thinking",
      ],
    },
    {
      number: "03",
      title: "Placement Facilitation",
      description:
        "Access to experiential learning, internships, scholarships and entry-level job placements",
      icon: <ConnectWithoutContactIcon sx={{ fontSize: 32 }} />,
      details: `Engage & Empower NPC actively facilitates access to experiential learning, Internship, Scholarship opportunities and entry level job placements for youth in underserved communities. We understand the importance of bridging opportunity gaps, and our placement services connect participants with potential employers. Through partnerships with local businesses and organizations, we create pathways for young individuals to gain valuable work experience and build their professional networks. We seek to walk the journey with our cohorts and support participants throughout the process, ensuring they are well-prepared and confident in their roles. By fostering employment opportunities, we empower youth to take charge of their futures and contribute positively to their communities.`,
      image: "/img/placement.png",
      features: [
        "Internship and apprenticeship placements",
        "Scholarship opportunities",
        "Entry-level job connections",
        "Professional network building",
        "Ongoing support and guidance",
      ],
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4 animate-fade-in">
            Our Career Development Pathway
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in animation-delay-200">
            Guiding youth from career exploration to employment through our
            comprehensive three-step model.
          </p>
        </div>

        {/* ========== STEP NAVIGATION BUTTONS ========== */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {steps.map((step, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`text-center p-6 rounded-lg transition-all duration-300 animate-fade-in ${
                activeStep === index
                  ? "bg-[var(--color-electric-blue)] text-white shadow-lg transform scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200"
              }`}
              style={{ animationDelay: `${300 + index * 100}ms` }}
            >
              {/* Icon Container */}
              <div
                className={`flex justify-center mb-3 transition-colors duration-300 ${
                  activeStep === index
                    ? "text-white"
                    : "text-[var(--color-electric-blue)]"
                }`}
              >
                {step.icon}
              </div>

              {/* Step Title */}
              <h3
                className={`font-semibold text-sm transition-colors duration-300 ${
                  activeStep === index
                    ? "text-white"
                    : "text-[var(--color-navy)]"
                }`}
              >
                {step.title}
              </h3>
            </button>
          ))}
        </div>

        {/* ========== ACTIVE STEP DETAILS ========== */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12 animate-fade-in">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Text content on the left */}
            <div className="p-8 flex flex-col justify-center">
              {/* Step header with number, icon and title */}
              <div className="flex items-center mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-[var(--color-coral)] text-white rounded-full mr-4">
                  <div className="text-center">
                    <div className="text-xs font-bold mb-1">
                      {steps[activeStep].number}
                    </div>
                    <div className="scale-75">{steps[activeStep].icon}</div>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-[var(--color-navy)]">
                  {steps[activeStep].title}
                </h3>
              </div>

              {/* Step description */}
              <p className="text-lg text-gray-700 mb-4 font-semibold">
                {steps[activeStep].description}
              </p>

              {/* Full details */}
              <div className="text-gray-600 leading-relaxed mb-6">
                {steps[activeStep].details}
              </div>

              {/* Features list */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-[var(--color-navy)] mb-3">
                  Key Program Features:
                </h4>
                <ul className="space-y-2">
                  {steps[activeStep].features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-gray-700 text-sm"
                    >
                      <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Process image on the right - fills the space */}
            <div className="w-full h-full min-h-96 relative">
              <img
                src={steps[activeStep].image}
                alt={`${steps[activeStep].title} program in action`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  // Show fallback
                  const fallback = e.target.nextSibling;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              {/* Fallback if image fails to load */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[var(--color-electric-blue)] to-[var(--color-navy)] hidden items-center justify-center"
                style={{ display: "none" }}
              >
                <span className="text-white text-center p-4 font-semibold text-lg">
                  {steps[activeStep].title}
                  <br />
                  <span className="text-sm font-normal">
                    {steps[activeStep].description}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========== VISUAL PROGRESS TIMELINE ========== */}
        <div className="text-center animate-fade-in animation-delay-500">
          <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-8">
            From Exploration to Employment
          </h3>
          <div className="bg-gradient-to-r from-[var(--color-electric-blue)] to-[var(--color-coral)] h-2 rounded-full mb-8 relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`absolute top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full border-4 border-white transition-all duration-300 ${
                  index <= activeStep
                    ? "bg-[var(--color-mustard)] shadow-lg scale-110"
                    : "bg-gray-300"
                }`}
                style={{ left: `${(index / (steps.length - 1)) * 100}%` }}
              >
                {/* Icon inside timeline dot */}
                <div
                  className={`flex items-center justify-center w-full h-full transition-colors duration-300 ${
                    index <= activeStep ? "text-white" : "text-gray-500"
                  }`}
                >
                  <div className="scale-50">{step.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Step labels below timeline */}
          <div className="flex justify-between px-4 mt-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-300 ${
                  index <= activeStep
                    ? "text-[var(--color-navy)] font-semibold scale-105"
                    : "text-gray-500"
                }`}
                style={{ width: `${100 / steps.length}%` }}
              >
                <div
                  className={`text-sm mb-1 transition-colors duration-300 ${
                    index <= activeStep
                      ? "text-[var(--color-electric-blue)]"
                      : "text-gray-400"
                  }`}
                >
                  {step.number}
                </div>
                <div className="text-xs font-medium">{step.title}</div>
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

export default HowItWorks;
