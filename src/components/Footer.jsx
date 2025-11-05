// ========== FOOTER COMPONENT ==========
// Site footer with links and information

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LinkIcon from "@mui/icons-material/Link";

const Footer = () => {
  return (
    <footer className="bg-[var(--color-navy)] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand and description */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-[var(--color-coral)] mb-4">
              Engage & Empower
            </h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Transforming how youth access, learn, and participate in the
              innovation economy. Building bridges between potential and
              opportunity.
            </p>
            <p className="text-[var(--color-mustard)] font-semibold italic">
              "From Barriers to Blueprints. Building Futures. One Prototype at a
              Time."
            </p>

            {/* Contact Info in Footer */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center text-gray-300">
                <PhoneIcon sx={{ fontSize: 18, marginRight: 1 }} />
                <a
                  href="tel:+27795067371"
                  className="hover:text-[var(--color-coral)] transition"
                >
                  +27 79 506 7371
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <EmailIcon sx={{ fontSize: 18, marginRight: 1 }} />
                <a
                  href="mailto:zandimbethe@gmail.com"
                  className="hover:text-[var(--color-coral)] transition"
                >
                  zandimbethe@gmail.com
                </a>
              </div>
              <div className="flex items-center text-gray-300">
                <LocationOnIcon sx={{ fontSize: 18, marginRight: 1 }} />
                <span>Johannesburg, GP ZA</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              <LinkIcon sx={{ fontSize: 20, marginRight: 1 }} />
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-[var(--color-coral)] transition flex items-center"
                >
                  <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-300 hover:text-[var(--color-coral)] transition flex items-center"
                >
                  <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3"></span>
                  Programs
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="text-gray-300 hover:text-[var(--color-coral)] transition flex items-center"
                >
                  <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3"></span>
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-[var(--color-coral)] transition flex items-center"
                >
                  <span className="w-2 h-2 bg-[var(--color-coral)] rounded-full mr-3"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social media and newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-6">
              {/* Social Media Links */}
              <a
                href="https://www.facebook.com/EngageEmpowerNPC?rdid=mzkhfecQyvJz5xG9&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1C8fxmYqNa#"
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition group"
              >
                <FacebookIcon className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.instagram.com/engage.empower/"
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-pink-500 transition group"
              >
                <InstagramIcon className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.linkedin.com/company/engage-and-empower-npc/"
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center hover:bg-blue-400 transition group"
              >
                <LinkedInIcon className="group-hover:scale-110 transition-transform" />
              </a>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-[var(--color-navy)] border border-gray-600 rounded-lg p-4">
              <h5 className="font-semibold mb-2 text-[var(--color-mustard)]">
                Stay Updated
              </h5>
              <p className="text-gray-300 text-sm mb-3">
                Get the latest news about our programs and events.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-gray-800 border border-gray-600 rounded-l-lg focus:outline-none focus:border-[var(--color-electric-blue)]"
                />
                <button className="bg-[var(--color-coral)] text-white px-4 py-2 rounded-r-lg text-sm font-semibold hover:bg-opacity-90 transition">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center">
            <span className="mr-2">
              © 2024 Engage & Empower. All rights reserved.
            </span>
            <LocationOnIcon sx={{ fontSize: 16 }} />
            <span className="ml-1">Johannesburg, South Africa</span>
          </p>
          <p className="text-sm mt-2">
            Talent is universal. Opportunity should be too.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
