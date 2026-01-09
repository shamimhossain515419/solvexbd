"use client";

import { 
  Globe, 
  Smartphone, 
  Code2, 
  Database, 
  Cloud, 
  Shield,
  Palette,
  Briefcase,
  Users,
  Zap,
  ArrowRight,
  CheckCircle,
  Sparkles
} from "lucide-react";
import { useState } from "react";

const ServicesSection = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom web applications, e-commerce platforms, and responsive websites built with modern frameworks.",
      icon: <Globe className="w-8 h-8" />,
      features: ["React.js/Next.js", "Node.js", "Responsive Design", "SEO Optimized"],
      color: "from-blue-500 to-cyan-500",
      projects: 120
    },
    {
      id: 2,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android with seamless user experience.",
      icon: <Smartphone className="w-8 h-8" />,
      features: ["React Native", "Flutter", "iOS Swift", "Android Kotlin"],
      color: "from-purple-500 to-pink-500",
      projects: 85
    },
    {
      id: 3,
      title: "Custom Software Solutions",
      description: "Tailored software systems designed to solve specific business challenges and improve efficiency.",
      icon: <Code2 className="w-8 h-8" />,
      features: ["ERP Systems", "CRM Solutions", "Inventory Management", "Custom APIs"],
      color: "from-green-500 to-emerald-500",
      projects: 65
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "User-centered design solutions that enhance engagement and drive conversions.",
      icon: <Palette className="w-8 h-8" />,
      features: ["Figma/Adobe XD", "Prototyping", "User Research", "Design Systems"],
      color: "from-orange-500 to-yellow-500",
      projects: 95
    },
    {
      id: 5,
      title: "Cloud Services",
      description: "Cloud infrastructure setup, migration, and management for scalable and secure applications.",
      icon: <Cloud className="w-8 h-8" />,
      features: ["AWS/Azure/GCP", "Serverless", "DevOps", "Containerization"],
      color: "from-indigo-500 to-blue-500",
      projects: 50
    },
    {
      id: 6,
      title: "Cyber Security",
      description: "Comprehensive security solutions including audits, penetration testing, and threat protection.",
      icon: <Shield className="w-8 h-8" />,
      features: ["Security Audit", "Penetration Testing", "Data Encryption", "Firewall Setup"],
      color: "from-red-500 to-rose-500",
      projects: 45
    },
    {
      id: 7,
      title: "Database Solutions",
      description: "Database design, optimization, and management for high-performance applications.",
      icon: <Database className="w-8 h-8" />,
      features: ["MySQL/PostgreSQL", "MongoDB", "Redis", "Database Optimization"],
      color: "from-amber-500 to-orange-500",
      projects: 70
    },
    {
      id: 8,
      title: "IT Consulting",
      description: "Strategic technology guidance and digital transformation consulting for businesses.",
      icon: <Briefcase className="w-8 h-8" />,
      features: ["Tech Strategy", "Digital Transformation", "Process Optimization", "Vendor Selection"],
      color: "from-gray-500 to-slate-600",
      projects: 30
    }
  ];

  const stats = [
    { label: "Happy Clients", value: "200+", icon: <Users className="w-5 h-5" /> },
    { label: "Projects Completed", value: "500+", icon: <CheckCircle className="w-5 h-5" /> },
    { label: "Expert Developers", value: "50+", icon: <Code2 className="w-5 h-5" /> },
    { label: "Support Hours", value: "24/7", icon: <Zap className="w-5 h-5" /> },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-blue-700">
              Our Premium Services
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Digital Solutions</span>
          </h2>
          
          <p className="text-xl text-gray-600">
            We provide end-to-end software development services tailored to your business needs, 
            from concept to deployment and beyond.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-colors group hover:shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-500 rounded-lg text-white">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 group-hover:text-blue-600">
                  {stat.value}
                </div>
              </div>
              <p className="text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredService(service.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className={`
                bg-white rounded-xl p-6 border-2 border-gray-200 
                h-full transition-all duration-300 hover:shadow-2xl hover:shadow-blue-200
                ${hoveredService === service.id ? 'border-blue-500' : ''}
              `}>
                {/* Icon */}
                <div className={`
                  w-14 h-14 rounded-xl mb-6 flex items-center justify-center
                  bg-gradient-to-br ${service.color} text-white
                  transform transition-transform duration-300
                  ${hoveredService === service.id ? 'scale-110 rotate-3' : ''}
                `}>
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2 font-medium">Key Features:</p>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Project Count & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-500">
                      {service.projects}+ Projects
                    </span>
                  </div>
                  
                  <button className={`
                    p-2 rounded-lg transition-all duration-300
                    ${hoveredService === service.id 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-100 text-gray-600'
                    }
                  `}>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-white/80 mb-8 text-lg">
             {` Let's discuss your project requirements and create a custom solution that fits your needs and budget.`}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="
                px-8 py-3 bg-white text-blue-600 font-semibold 
                rounded-lg hover:bg-opacity-90 transition-all
                flex items-center justify-center gap-2 group
              ">
                Get Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="
                px-8 py-3 border-2 border-white text-white font-semibold 
                rounded-lg hover:bg-white hover:text-blue-600 transition-all
              ">
                View Case Studies
              </button>
            </div>
            
            <p className="text-white/60 text-sm mt-6">
              ⚡ Average response time: 2 hours | 📞 Call: +880 1234-567890
            </p>
          </div>
        </div>

        {/* Additional Services (Collapsible) */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              More Specialized Services
            </h3>
            <p className="text-gray-600">
              We also excel in these niche areas
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "E-commerce Solutions", icon: "🛒" },
              { name: "ERP Development", icon: "📊" },
              { name: "AI/ML Integration", icon: "🤖" },
              { name: "Blockchain Apps", icon: "⛓️" },
              { name: "IoT Solutions", icon: "📡" },
              { name: "Digital Marketing", icon: "📈" },
              { name: "QA & Testing", icon: "🔍" },
              { name: "Maintenance", icon: "⚙️" },
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-lg p-4 border border-gray-200 
                  hover:border-blue-300 hover:bg-blue-50 transition-all hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;