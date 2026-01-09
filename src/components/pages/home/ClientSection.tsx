"use client";

import { 
  Building2, 
  Globe, 
  TrendingUp, 
  Star, 
  MessageSquare,
  Award,
  Heart,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

const ClientSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const clients = [
    {
      id: 1,
      name: "ShopUp Bangladesh",
      logo: "🛍️",
      industry: "E-commerce Platform",
      description: "Largest B2B marketplace in Bangladesh",
      duration: "2+ years",
      project: "Full-stack e-commerce solution",
      quote: "Their team transformed our online platform, increasing our sales by 300% in 6 months.",
      rating: 5,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "bKash Limited",
      logo: "💸",
      industry: "Fintech & Mobile Banking",
      description: "Leading mobile financial service",
      duration: "3+ years",
      project: "Mobile app & security enhancement",
      quote: "Exceptional security implementation and 24/7 support. Truly reliable partners.",
      rating: 5,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      name: "Pathao",
      logo: "🏍️",
      industry: "Ride-sharing & Delivery",
      description: "Super app for transportation",
      duration: "1.5 years",
      project: "Real-time tracking system",
      quote: "The real-time features they built significantly improved our service reliability.",
      rating: 4,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      name: "SSL Wireless",
      logo: "📱",
      industry: "Telecommunications",
      description: "Digital communication solutions",
      duration: "2.5 years",
      project: "Bulk SMS platform",
      quote: "Their technical expertise helped us scale our platform to handle millions of messages daily.",
      rating: 5,
      color: "from-orange-500 to-yellow-500"
    },
    {
      id: 5,
      name: "Chaldal",
      logo: "🛒",
      industry: "Online Grocery",
      description: "Grocery delivery service",
      duration: "2+ years",
      project: "Inventory management system",
      quote: "The inventory system they developed reduced our operational costs by 40%.",
      rating: 5,
      color: "from-red-500 to-rose-500"
    },
    {
      id: 6,
      name: "10 Minute School",
      logo: "🎓",
      industry: "EdTech",
      description: "Online education platform",
      duration: "1+ year",
      project: "Learning management system",
      quote: "They built a robust platform that now serves millions of students across Bangladesh.",
      rating: 5,
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const testimonials = [
    {
      name: "Ahmed Hossain",
      position: "CTO, ShopUp",
      company: "ShopUp Bangladesh",
      text: "Working with SolvexBD has been transformative. Their team's dedication and technical expertise helped us scale our platform to serve thousands of merchants nationwide.",
      rating: 5,
      project: "E-commerce Platform Scaling"
    },
    {
      name: "Fatima Akter",
      position: "Product Manager",
      company: "bKash Limited",
      text: "The security solutions implemented by SolvexBD exceeded our expectations. Their attention to detail and round-the-clock support gives us complete peace of mind.",
      rating: 5,
      project: "Mobile Banking Security"
    },
    {
      name: "Rajesh Kumar",
      position: "Director of Technology",
      company: "Pathao",
      text: "Their real-time tracking system has been instrumental in improving our service reliability. The team is responsive, professional, and highly skilled.",
      rating: 4,
      project: "Real-time Logistics System"
    }
  ];

  const clientStats = [
    { number: "200+", label: "Happy Clients", icon: <Heart className="w-6 h-6" /> },
    { number: "95%", label: "Retention Rate", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "4.9/5", label: "Client Rating", icon: <Star className="w-6 h-6" /> },
    { number: "50+", label: "Industries Served", icon: <Building2 className="w-6 h-6" /> }
  ];

  const industries = [
    { name: "Banking & Finance", icon: "🏦", count: 25 },
    { name: "E-commerce", icon: "🛍️", count: 45 },
    { name: "Healthcare", icon: "🏥", count: 18 },
    { name: "Education", icon: "🎓", count: 32 },
    { name: "Logistics", icon: "🚚", count: 22 },
    { name: "Manufacturing", icon: "🏭", count: 15 },
    { name: "Real Estate", icon: "🏢", count: 12 },
    { name: "Agriculture", icon: "🌾", count: 8 }
  ];

  // Auto play testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 via-white to-teal-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              Trusted by Industry Leaders
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Valued Clients</span>
          </h2>
          
          <p className="text-xl text-gray-600">
            {`We've helped businesses of all sizes achieve their digital transformation goals.`}
          </p>
        </div>

        {/* Client Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {clientStats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-colors group hover:shadow-lg text-center"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full text-white">
                  {stat.icon}
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">
                {stat.number}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Client Showcase */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Featured <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Clients</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map((client) => (
              <div 
                key={client.id}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${client.color} flex items-center justify-center text-2xl`}>
                      {client.logo}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{client.name}</h4>
                      <p className="text-sm text-gray-500">{client.industry}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(client.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{client.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-semibold text-gray-700">{client.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Project:</span>
                    <span className="font-semibold text-gray-700">{client.project}</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-600 italic">{client.quote}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="mb-16   hidden md:block">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-8 md:p-12 text-white">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Client Testimonials</h3>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={prevTestimonial}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="relative h-64">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ${
                      index === activeTestimonial
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-full'
                    }`}
                  >
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 h-full">
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-300 fill-current" />
                        ))}
                      </div>
                      
                      <p className="text-white/90 mb-6 text-lg italic">{testimonial.text}</p>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-bold text-white">{testimonial.name}</div>
                          <div className="text-white/70">{testimonial.position}</div>
                          <div className="text-white/80 font-semibold">{testimonial.company}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-white/70">Project:</div>
                          <div className="text-white font-semibold">{testimonial.project}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveTestimonial(index);
                      setIsAutoPlaying(false);
                    }}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeTestimonial
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Industries We Serve */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Industries We <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Serve</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{industry.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-900">{industry.name}</div>
                      <div className="text-sm text-gray-500">{industry.count} clients</div>
                    </div>
                  </div>
                  <div className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Logos Marquee */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
            <h3 className="text-xl font-bold text-center text-gray-900 mb-8">
              Trusted by Companies Across Bangladesh
            </h3>
            
            <div className="relative overflow-hidden">
              <div className="flex animate-marquee space-x-12">
                {[
                  { name: "Grameenphone", logo: "📱", color: "text-blue-600" },
                  { name: "Robi", logo: "📶", color: "text-red-600" },
                  { name: "City Bank", logo: "🏦", color: "text-green-600" },
                  { name: "Daraz", logo: "📦", color: "text-orange-600" },
                  { name: "Nagad", logo: "💳", color: "text-purple-600" },
                  { name: "Foodpanda", logo: "🍕", color: "text-pink-600" },
                  { name: "Sheba.xyz", logo: "🔧", color: "text-cyan-600" },
                  { name: "Shohoz", logo: "🎫", color: "text-yellow-600" },
                ].map((company, index) => (
                  <div key={index} className="flex flex-col items-center justify-center min-w-[120px]">
                    <div className={`text-4xl mb-2 ${company.color}`}>
                      {company.logo}
                    </div>
                    <div className="text-sm font-semibold text-gray-700 text-center">
                      {company.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Add marquee animation to globals.css */}
            <style jsx>{`
              @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-marquee {
                animation: marquee 30s linear infinite;
              }
            `}</style>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Award className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              Ready to join our success stories?
            </span>
          </div>
          
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
         {`   Let's Build Something`} <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Amazing</span> Together
          </h3>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join 200+ satisfied clients who trust us with their digital transformation journey.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="
              px-8 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold 
              rounded-lg hover:shadow-xl hover:shadow-blue-200 transition-all
              flex items-center justify-center gap-2 group
            ">
              <Sparkles className="w-5 h-5" />
              Start Your Project
              <Globe className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </button>
            
            <button className="
              px-8 py-3 bg-white text-gray-800 font-semibold 
              rounded-lg border-2 border-gray-300 hover:border-blue-300 hover:shadow-lg transition-all
              flex items-center justify-center gap-2
            ">
              <MessageSquare className="w-5 h-5" />
              Schedule a Call
            </button>
          </div>
          
          <p className="text-gray-500 text-sm mt-6">
            📞 Call us at +880 1234-567890 | 💌 Email: hello@solvexbd.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientSection;