import { config } from "../config";
import { openInstagram, openFacebook } from "../utils";

const footerLinks = {
  Explore: ["About Us", "Services", "Gallery", "FAQ"],
  Connect: ["Book Appointment", "Directions", "Instagram", "Call us"],
};

const linkTargets: Record<string, string> = {
  "About Us": "#about",
  Services: "#services",
  Gallery: "#gallery",
  FAQ: "#faq",
  "Book Appointment": "#contact",
  Directions: config.googleMapsUrl || "#contact",
  Instagram: config.instagramUrl || "#",
  "Call us": `tel:${config.phone?.replace(/\s/g, "") || ""}`,
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#211815] px-6 pb-8 pt-16 text-white lg:px-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <img src={config.logo} alt="" className="h-12 w-12 rounded-full border border-[#e7a875]/40 object-cover" />
              <span className="text-sm font-semibold tracking-[0.16em]">NEW LOOK <span className="text-[#e7a875]">SALON</span></span>
            </div>
            <p className="mb-6 max-w-[320px] text-sm leading-7 text-white/55">
              {config.description}
            </p>
            <div className="flex gap-3">
              {config.instagramUrl && (
                <button
                  onClick={() => openInstagram()}
                  aria-label="Visit our Instagram profile"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 bg-transparent text-[11px] font-bold text-white/50 transition-colors duration-200 hover:border-[#e7a875] hover:text-[#e7a875]"
                >
                  IG
                </button>
              )}
              {config.facebookUrl && (
                <button
                  onClick={() => openFacebook()}
                  aria-label="Visit our Facebook page"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 bg-transparent text-[11px] font-bold text-white/50 transition-colors duration-200 hover:border-[#e7a875] hover:text-[#e7a875]"
                >
                  FB
                </button>
              )}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-['Poppins',sans-serif] font-bold text-white text-[14px] mb-5 pb-3 border-b border-white/10">
                {category}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href={linkTargets[link] || "#"}
                      target={linkTargets[link]?.startsWith("http") ? "_blank" : undefined}
                      rel={linkTargets[link]?.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-white/55 transition-colors duration-200 hover:text-[#e7a875]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {config.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">Made for feeling good in your own skin.</p>
        </div>
      </div>
    </footer>
  );
}
