// ========== CONTACT SECTION ==========
// Contact information and contact form

import { useState } from "react";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const Contact = () => {
  // State for contact form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );

      const mailtoLink = `mailto:engagempower@gmail.com?subject=${subject}&body=${body}`;

      // Open default email client
      window.location.href = mailtoLink;

      // Show success message
      alert(
        "Thank you for your message! Your email client will open to send the message to engagempower@gmail.com"
      );

      // Reset form
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("There was an error preparing your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to collaborate, volunteer, or learn more about our programs?
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* ========== CONTACT INFORMATION ========== */}
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[var(--color-electric-blue)] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <PhoneIcon sx={{ color: "white", fontSize: 24 }} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)] mb-1">
                    Phone
                  </h4>
                  <a
                    href="tel:+27795067371"
                    className="text-gray-600 hover:text-[var(--color-electric-blue)] transition"
                  >
                    +27 79 506 7371
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[var(--color-coral)] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <EmailIcon sx={{ color: "white", fontSize: 24 }} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)] mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:engagempower@gmail.com"
                    className="text-gray-600 hover:text-[var(--color-electric-blue)] transition"
                  >
                    engagempower@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[var(--color-mustard)] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <LocationOnIcon sx={{ color: "white", fontSize: 24 }} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)] mb-1">
                    Location
                  </h4>
                  <p className="text-gray-600">Johannesburg, GP ZA</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-[var(--color-navy)] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <AccessTimeIcon sx={{ color: "white", fontSize: 24 }} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)] mb-3">
                    Hours
                  </h4>
                  <div className="text-gray-600 space-y-2">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-semibold">9:00am – 5:00pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold">9:00am – 5:00pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-semibold">9:00am – 12:00pm</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========== SOCIAL MEDIA LINKS ========== */}
            <div className="mt-8">
              <h4 className="font-semibold text-[var(--color-navy)] mb-4">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                {/* TODO: REPLACE # WITH ACTUAL SOCIAL MEDIA LINKS */}
                <a
                  href="https://www.facebook.com/EngageEmpowerNPC?rdid=mzkhfecQyvJz5xG9&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1C8fxmYqNa#"
                  className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://www.instagram.com/engage.empower/"
                  className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center hover:bg-pink-500 hover:text-white transition"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.linkedin.com/company/engage-and-empower-npc/"
                  className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition"
                >
                  <LinkedInIcon />
                </a>
              </div>
            </div>
          </div>

          {/* ========== CONTACT FORM ========== */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-[var(--color-navy)] mb-6">
              Send us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent"
                    required
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 font-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent"
                    required
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent"
                  required
                  placeholder="What is this regarding?"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-electric-blue)] focus:border-transparent"
                  required
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full ${
                  isSubmitting ? "bg-gray-400" : "bg-[var(--color-coral)]"
                } text-white py-4 rounded-lg font-semibold hover:bg-opacity-90 transition text-lg disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? "Opening Email..." : "Send Message"}
              </button>

              <p className="text-sm text-gray-500 text-center">
                Your message will be sent to engagempower@gmail.com via your
                email client
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
