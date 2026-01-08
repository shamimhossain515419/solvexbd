"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Menu, 
  X, 
  Code2, 
  Globe, 
  Smartphone, 
  Database, 
  Cloud, 
  Shield, 
  Users,
  ChevronDown,
  MessageSquare,
  Award,
  Clock
} from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    { name: "Web Development", icon: <Globe className="w-4 h-4" />, desc: "Modern, responsive websites" },
    { name: "Mobile Apps", icon: <Smartphone className="w-4 h-4" />, desc: "iOS & Android applications" },
    { name: "Custom Software", icon: <Code2 className="w-4 h-4" />, desc: "Tailored business solutions" },
    { name: "Database Solutions", icon: <Database className="w-4 h-4" />, desc: "Data management systems" },
    { name: "Cloud Services", icon: <Cloud className="w-4 h-4" />, desc: "Cloud infrastructure & migration" },
    { name: "Cyber Security", icon: <Shield className="w-4 h-4" />, desc: "Security audits & protection" },
  ];

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Industries", href: "/industries" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const companyStats = [
    { label: "Projects", value: "500+", icon: <Code2 className="w-4 h-4" /> },
    { label: "Clients", value: "200+", icon: <Users className="w-4 h-4" /> },
    { label: "Experience", value: "8+ Years", icon: <Clock className="w-4 h-4" /> },
    { label: "Awards", value: "15+", icon: <Award className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-2 px-4 text-center text-sm">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-2 md:mb-0">
            <MessageSquare className="w-4 h-4" />
            <span>🎉 Special Offer: Get 20% off on your first project! Limited time offer.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">📞 +880 1234-567890</span>
            <span>📍 Dhaka, Bangladesh</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-400 rounded-xl text-white">
                <Code2 className="w-8 h-8" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  CodeBdTech
                </span>
                <span className="text-xs text-gray-500">Software Development Agency</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
              
              {/* Services Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {servicesOpen && (
                  <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-100 p-6 grid grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div key={service.name} className="group p-3 rounded-lg hover:bg-blue-50 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                            {service.icon}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800">{service.name}</h4>
                            <p className="text-sm text-gray-500">{service.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <button className="px-6 py-2.5 text-blue-600 font-semibold rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors">
                Get Quote
              </button>
              <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-200 transition-all">
                Start Project
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Stats Bar */}
          <div className="hidden md:flex items-center justify-around mt-6 p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl border border-blue-100">
            {companyStats.map((stat, index) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg shadow-sm text-blue-600">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
                {index < companyStats.length - 1 && (
                  <div className="h-8 w-px bg-gray-300 mx-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                
                <div className="py-3 px-4">
                  <div className="font-medium text-gray-700 mb-2">Services</div>
                  <div className="grid grid-cols-2 gap-3 pl-4">
                    {services.slice(0, 4).map((service) => (
                      <div key={service.name} className="flex items-center gap-2 p-2 rounded hover:bg-blue-50">
                        <div className="text-blue-600">{service.icon}</div>
                        <span className="text-sm">{service.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t">
                  <button className="w-full py-3 text-blue-600 font-semibold rounded-lg border border-blue-200">
                    Get Quote
                  </button>
                  <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-lg">
                    Start Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;