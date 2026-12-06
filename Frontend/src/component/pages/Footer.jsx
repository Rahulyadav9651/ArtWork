import React, { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Palette, Heart, ArrowRight } from "lucide-react";

/* ---------- static data (outside the component = created once) ---------- */
const exploreLinks = [
  ["Home", "/"],
  ["Explore Art", "/explore"],
  ["Latest Artwork", "/latest-artwork"],
  ["Artists", "/artists"],
  ["Categories", "/categories"],
];

const quickLinks = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["My Profile", "/profile"],
  ["Upload Artwork", "/upload"],
  ["Privacy Policy", "/privacy"],
];

/* Inline SVG brand icons: newer lucide-react versions removed brand icons,
   which makes imports like Instagram/Twitter/Youtube undefined and breaks rendering. */
const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2H21.5l-7.19 8.21L22.75 22h-6.62l-5.18-6.77L4.99 22H1.73l7.69-8.78L1.25 2h6.79l4.68 6.19L18.244 2Zm-1.16 18h1.8L6.98 3.9H5.05L17.084 20Z" />
  </svg>
);

const YoutubeIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22.5 6.5a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.2 1 12 1 12s0 3.8.5 5.5a2.8 2.8 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2C23 15.8 23 12 23 12s0-3.8-.5-5.5Z" />
    <path d="m10 15 5-3-5-3v6Z" fill="currentColor" />
  </svg>
);

const socialLinks = [
  { icon: InstagramIcon, link: "https://instagram.com", label: "Instagram" },
  { icon: TwitterIcon, link: "https://twitter.com", label: "Twitter" },
  { icon: YoutubeIcon, link: "https://youtube.com", label: "YouTube" },
];

const bgGradient = {
  background:
    "radial-gradient(circle at 92% 8%, rgba(200,70,24,0.14), transparent 38%)," +
    "radial-gradient(circle at 4% 100%, rgba(232,91,25,0.12), transparent 38%)",
};

/* ---------- small reusable pieces ---------- */
const LinkList = ({ links }) => (
  <ul className="space-y-4 text-sm text-[#B9AAA0]">
    {links.map(([name, to]) => (
      <li key={to}>
        <Link
          to={to}
          className="group flex w-fit items-center gap-2 transition-colors duration-300 hover:text-[#E85B19]"
        >
          {name}
          <ArrowUpRight
            size={13}
            className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>
      </li>
    ))}
  </ul>
);

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* ---------- footer ---------- */
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#211C1A] text-[#FCF8F1] mt-8 w-full">
      {/* Decorative background: cheap gradient instead of heavy blur-3xl layers */}
      <div className="pointer-events-none absolute inset-0" style={bgGradient} />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 md:px-10 lg:px-14">
        {/* Main section */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="mb-5 flex w-fit items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85B19] text-white">
                <Palette size={27} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">
                Artify<span className="text-[#E85B19]">.</span>
              </h2>
            </Link>

            <h3 className="max-w-md text-3xl font-semibold leading-tight md:text-4xl">
              Every artist has a story.
              <span className="text-[#E85B19]"> Let yours be seen.</span>
            </h3>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#B9AAA0]">
              A creative space where imagination meets inspiration. Discover
              beautiful artwork, share your creativity, and connect with
              artists around the world.
            </p>

            <div className="mt-7 flex gap-3">
              {socialLinks.map(({ icon: Icon, link, label }) => (
                <a
                  key={label}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#E85B19] hover:bg-[#E85B19]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold">Explore</h4>
            <LinkList links={exploreLinks} />
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold">Quick Links</h4>
            <LinkList links={quickLinks} />
          </div>
        </div>

        {/* CTA */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-white/15 py-12 md:grid-cols-2">
          <div>
            <span className="mb-3 inline-block rounded-full border border-[#E85B19]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E85B19]">
              Your creativity matters
            </span>
            <h3 className="max-w-lg text-3xl font-bold leading-tight md:text-4xl">
              Have something beautiful to share?
            </h3>
            <p className="mt-3 text-sm text-[#B9AAA0]">
              Turn your imagination into inspiration for someone else.
            </p>
          </div>

          <div className="md:justify-self-end">
            <Link
              to="/upload"
              className="group inline-flex items-center gap-3 rounded-full bg-[#E85B19] px-7 py-4 font-semibold text-white transition duration-300 hover:bg-[#C84618]"
            >
              Share Your Artwork
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[#B9AAA0]">
            © {year} Artify. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-[#B9AAA0]">
            Made with
            <Heart size={15} className="fill-[#E85B19] text-[#E85B19]" />
            for the love of art.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="text-sm text-[#B9AAA0] transition-colors duration-300 hover:text-[#E85B19]"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

// Footer has no props, so memo stops it re-rendering when the parent updates
export default memo(Footer);
