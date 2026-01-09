"use client";

import { 
  Code2, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Github,
  ArrowRight,
  Heart,
  Globe,
  Shield,
  Award,
  Users,
  Sparkles
} from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Web Development",
    "Mobile App Development",
    "Custom Software Solutions",
    "UI/UX Design",
    "Cloud Services",
    "Cyber Security",
    "Database Solutions",
    "IT Consulting"
  ];

  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" }
  ];

  const industries = [
    "E-commerce & Retail",
    "Healthcare",
    "Education",
    "Logistics & Transportation",
    "Manufacturing",
    "Real Estate",
    "Government"
  ];

  const contactInfo = [
    {
      icon: <MapPin className="w-5 h-5" />,
      text: "Gulshan 1, Road #45, Dhaka 1212, Bangladesh"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      text: "+880 1234-567890"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      text: "hello@solvexbd.com"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      text: "Saturday - Thursday: 9:00 AM - 6:00 PM"
    }
  ];

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" },
    { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub" }
  ];

  const awards = [
    { name: "Best Software Company 2023", issuer: "Bangladesh IT Awards" },
    { name: "Top 10 IT Firms", issuer: "Dhaka Chamber of Commerce" },
    { name: "Excellence in Web Development", issuer: "Digital Bangladesh Awards" }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-500 rounded-xl flex items-center justify-center">
                <Code2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">SolvexBD</h2>
                <p className="text-gray-400">Software Development Agency</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 max-w-md">
              Leading software development company in Bangladesh, delivering innovative digital 
              solutions since 2015. We transform ideas into reality with cutting-edge technology.
            </p>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">50+ Experts</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-300">15+ Awards</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">ISO Certified</span>
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Subscribe to Our Newsletter</h3>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-l-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-blue-500"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-r-lg hover:opacity-90 transition-opacity flex items-center gap-2">
                  <ArrowRight className="w-4 h-4" />
                  Subscribe
                </button>
              </div>
              <p className="text-gray-400 text-sm mt-2">
                Get the latest tech insights and company updates
              </p>
            </div>
          </div>

          {/* Awards Section */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              Awards & Recognition
            </h3>
            
            <div className="space-y-4 mb-8">
              {awards.map((award, index) => (
                <div key={index} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                    <div>
                      <div className="font-semibold">{award.name}</div>
                      <div className="text-sm text-gray-400">{award.issuer}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-r from-blue-600/20 to-teal-500/20 rounded-xl p-6 border border-blue-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-blue-400" />
                <h4 className="text-lg font-semibold">Global Presence</h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold">200+</div>
                  <div className="text-gray-400 text-sm">Clients Worldwide</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">8+</div>
                  <div className="text-gray-400 text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 pb-2 border-b border-gray-800">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link 
                    href={`#services`}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 pb-2 border-b border-gray-800">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-lg font-semibold mb-6 pb-2 border-b border-gray-800">Industries</h3>
            <ul className="space-y-3">
              {industries.map((industry, index) => (
                <li key={index}>
                  <Link 
                    href={`#services`}
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {industry}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 pb-2 border-b border-gray-800">Contact Info</h3>
            <ul className="space-y-4">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="text-blue-400 mt-0.5">
                    {info.icon}
                  </div>
                  <span className="text-gray-300">{info.text}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

    

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/sitemap" className="hover:text-white transition-colors">
                Sitemap
              </Link>
              <Link href="/faq" className="hover:text-white transition-colors">
                FAQ
              </Link>
            </div>
            
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                © {currentYear} SolvexBD. All rights reserved.
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Registered in Bangladesh | Company Registration: C-123456
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-gray-400">
              <span className="text-sm">Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span className="text-sm">in Bangladesh</span>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {[
            { text: "SSL Secured", icon: "🔒" },
            { text: "GDPR Compliant", icon: "📜" },
            { text: "ISO 27001 Certified", icon: "🏅" },
            { text: "24/7 Support", icon: "🛡️" }
          ].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-400 text-sm">
              <span>{badge.icon}</span>
              <span>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;