import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    properties: [
      { name: "Buy Property", href: "/properties?type=buy" },
      { name: "Rent Property", href: "/properties?type=rent" },
      { name: "Sell Property", href: "/properties?type=sell" },
      { name: "New Projects", href: "/properties?type=new" },
      { name: "Commercial", href: "/properties?type=commercial" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Contact", href: "/contact" },
      { name: "Blog", href: "/blog" },
    ],
    forDealers: [
      { name: "Pricing", href: "/pricing" },
      { name: "Dealer Dashboard", href: "/dashboard" },
      { name: "Partner Program", href: "/partners" },
      { name: "API Access", href: "/api" },
      { name: "Help Center", href: "/help" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-gold flex items-center justify-center">
                <span className="text-primary font-serif font-bold text-xl">L</span>
              </div>
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                Landlink
              </span>
            </Link>
            <p className="text-white/70 mb-6 max-w-sm leading-relaxed">
              Own Better. Invest Smarter. Live Premium. Your trusted global platform for luxury real estate.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-white">
              Properties
            </h4>
            <ul className="space-y-3">
              {footerLinks.properties.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Dealers */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-white">
              For Dealers
            </h4>
            <ul className="space-y-3">
              {footerLinks.forDealers.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-white">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
            <a
              href="mailto:hello@Landlink.com"
              className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              hello@Landlink.com
            </a>
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              +1 (234) 567-890
            </a>
            <span className="flex items-center gap-2 text-white/70 text-sm">
              <MapPin className="w-4 h-4" />
              Dubai, New York, London
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {currentYear} Landlink. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-white/50 hover:text-white/70 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
