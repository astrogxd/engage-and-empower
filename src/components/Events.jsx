// ========== EVENTS SECTION ==========
// Shows upcoming events with registration functionality

import { useState } from "react";

const Events = () => {
  // State for event registration
  const [email, setEmail] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);

  // ========== EVENTS DATA ==========
  const events = [
    {
      id: 1,
      title: "STEM Innovation Workshop",
      date: "2024-02-15",
      time: "10:00 AM - 2:00 PM",
      location: "TukaPOD Makerspace, Johannesburg",
      description:
        "Hands-on workshop for youth to explore robotics, coding, and digital fabrication. Perfect for beginners interested in technology and innovation.",
      image: "/img/events/Makerspace.jpg",
      category: "Workshop",
      spots: 25,
      registered: 18,
    },
    {
      id: 2,
      title: "Women in STEM Summit",
      date: "2024-03-08",
      time: "9:00 AM - 4:00 PM",
      location: "Community Innovation Hub",
      description:
        "Celebrating and empowering women and girls in science, technology, engineering, and mathematics. Featuring successful women in STEM careers.",
      image: "/img/events/women-stem.jpg",
      category: "Summit",
      spots: 100,
      registered: 75,
    },
    {
      id: 3,
      title: "Maker Market Showcase",
      date: "2024-04-20",
      time: "11:00 AM - 5:00 PM",
      location: "Local Community Center",
      description:
        "Youth entrepreneurs showcase their prototypes and market-ready solutions. Open to public with opportunities for investment and collaboration.",
      image: "/img/events/maker-market.jpg",
      category: "Showcase",
      spots: 50,
      registered: 32,
    },
  ];

  // Handle event registration form submission
  const handleRegistration = (e) => {
    e.preventDefault();

    // Create email content
    const subject = `Event Registration: ${selectedEvent}`;
    const body = `
New event registration request:

Event: ${selectedEvent}
Email: ${email}
Registration Date: ${new Date().toLocaleDateString()}

Please send event details and updates to the user.

---
This registration was submitted through the Engage & Empower website.
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:engagempower@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    setIsRegistered(true);

    // Reset form after 5 seconds
    setTimeout(() => {
      setIsRegistered(false);
      setEmail("");
      setSelectedEvent("");
    }, 5000);
  };

  // Calculate available spots
  const getSpotsLeft = (event) => {
    return event.spots - event.registered;
  };

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4 animate-fade-in">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in animation-delay-200">
            Join us for workshops, summits, and showcases that empower youth
            innovation.
          </p>
        </div>

        {/* ========== EVENTS GRID ========== */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Event image - Fixed to align properly */}
              <div className="h-48 w-full relative overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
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
                    {event.title}
                    <br />
                    (Image not available)
                  </span>
                </div>

                {/* Event date badge */}
                <div className="absolute top-4 left-4 bg-[var(--color-coral)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {new Date(event.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>

                {/* Event category badge */}
                <div className="absolute top-4 right-4 bg-[var(--color-navy)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {event.category}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>

              {/* Event details */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-3">
                  {event.title}
                </h3>

                {/* Event information */}
                <div className="space-y-2 mb-4">
                  <p className="text-gray-600 flex items-center text-sm">
                    <span className="mr-2">📅</span>
                    {new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p className="text-gray-600 flex items-center text-sm">
                    <span className="mr-2">⏰</span>
                    {event.time}
                  </p>
                  <p className="text-gray-600 flex items-center text-sm">
                    <span className="mr-2">📍</span>
                    {event.location}
                  </p>
                  <p className="text-gray-600 flex items-center text-sm">
                    <span className="mr-2">👥</span>
                    {getSpotsLeft(event)} spots left of {event.spots}
                  </p>
                </div>

                {/* Event description */}
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {event.description}
                </p>

                {/* Register interest button */}
                <button
                  onClick={() => setSelectedEvent(event.title)}
                  className="w-full bg-[var(--color-electric-blue)] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition duration-300"
                >
                  Register Interest
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ========== EVENT REGISTRATION FORM ========== */}
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto animate-fade-in animation-delay-500">
          {isRegistered ? (
            // Success message after registration
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">✓</span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-4">
                Thank You!
              </h3>
              <p className="text-gray-600 mb-4">
                We've registered your interest for{" "}
                <strong>{selectedEvent}</strong>. We'll send event details and
                updates to <strong>{email}</strong>.
              </p>
              <p className="text-sm text-gray-500 mb-4">
                Your email client should open with a pre-filled message. Please
                send it to complete your registration.
              </p>
              <button
                onClick={() => setIsRegistered(false)}
                className="text-[var(--color-electric-blue)] hover:underline font-semibold"
              >
                Register for another event
              </button>
            </div>
          ) : (
            // Registration form
            <>
              <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-6 text-center">
                Get Event Updates
              </h3>
              <form onSubmit={handleRegistration} className="space-y-6">
                {/* Event selection */}
                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">
                    Select Event
                  </label>
                  <select
                    value={selectedEvent}
                    onChange={(e) => setSelectedEvent(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent transition duration-300"
                    required
                  >
                    <option value="">Choose an event...</option>
                    {events.map((event) => (
                      <option key={event.id} value={event.title}>
                        {event.title}
                      </option>
                    ))}
                    <option value="all">All Upcoming Events</option>
                  </select>
                </div>

                {/* Email input */}
                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for event details"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent transition duration-300"
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-[var(--color-coral)] text-white py-4 rounded-lg font-semibold hover:bg-opacity-90 transition duration-300 text-lg"
                >
                  Register for Updates
                </button>

                {/* Instructions */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800 text-center">
                    <strong>Note:</strong> After clicking "Register for
                    Updates", your email client will open with a pre-filled
                    message. Please send it to complete your registration.
                  </p>
                </div>

                {/* Privacy note */}
                <p className="text-gray-600 text-sm text-center">
                  We'll send you event details, reminders, and any important
                  updates about the program. We respect your privacy and won't
                  share your email.
                </p>
              </form>
            </>
          )}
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

export default Events;
