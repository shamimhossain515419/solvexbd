"use client";

import { 
  Shield, 
  Zap, 
  Users, 
  Award, 
  Globe, 
  Clock,
  CheckCircle,
  TrendingUp,
  Sparkles,
  Heart
} from "lucide-react";
import { useState } from "react";

const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState("quality");

  const features = [
    {
      id: "quality",
      title: "Unmatched Quality",
      icon: <Award className="w-6 h-6" />,
      description: "We deliver pixel-perfect, high-performance solutions that exceed expectations.",
      points: [
        "Code quality & best practices",
        "Rigorous testing procedures",
        "Performance optimization",
        "Security-first approach"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: "expertise",
      title: "Bangladeshi Expertise",
      icon: <Globe className="w-6 h-6" />,
      description: "Local understanding with global standards - the perfect combination for success.",
      points: [
        "Bangladeshi market insights",
        "Multilingual support (Bangla/English)",
        "Cultural understanding",
        "Timezone advantage"
      ],
      color: "from-teal-500 to-green-500"
    },
    {
      id: "support",
      title: "24/7 Support",
      icon: <Clock className="w-6 h-6" />,
      description: "Round-the-clock technical support and maintenance for your peace of mind.",
      points: [
        "24/7 technical support",
        "Quick response time",
        "Regular updates",
        "Proactive maintenance"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "process",
      title: "Agile Process",
      icon: <Zap className="w-6 h-6" />,
      description: "Transparent, collaborative development process with regular updates.",
      points: [
        "Agile methodology",
        "Weekly progress reports",
        "Client collaboration",
        "Flexible iterations"
      ],
      color: "from-orange-500 to-yellow-500"
    }
  ];

  const stats = [
    { number: "99%", label: "Client Satisfaction", icon: <Heart className="w-5 h-5" /> },
    { number: "2-4", label: "Weeks Avg. Delivery", icon: <Zap className="w-5 h-5" /> },
    { number: "50+", label: "Expert Team Members", icon: <Users className="w-5 h-5" /> },
    { number: "8+", label: "Years Experience", icon: <TrendingUp className="w-5 h-5" /> },
  ];

  const advantages = [
    {
      title: "Cost-Effective Solutions",
      description: "Get premium quality development at competitive Bangladesh pricing without compromising on quality.",
      icon: "💰"
    },
    {
      title: "Fast Time-to-Market",
      description: "Our agile teams deliver faster than traditional agencies, getting your product to market quicker.",
      icon: "⚡"
    },
    {
      title: "Dedicated Project Manager",
      description: "Every project gets a dedicated manager ensuring smooth communication and timely delivery.",
      icon: "👨‍💼"
    },
    {
      title: "Transparent Pricing",
      description: "No hidden costs. Clear milestones and transparent billing throughout the project.",
      icon: "📊"
    },
    {
      title: "Latest Technologies",
      description: "We work with cutting-edge technologies ensuring your product stays ahead of the competition.",
      icon: "🚀"
    },
    {
      title: "Post-Launch Support",
      description: "Comprehensive support after deployment including maintenance, updates, and enhancements.",
      icon: "🔧"
    }
  ];

  const testimonials = [
    {
      name: "Ahmed Rahman",
      company: "Tech Solutions BD",
      text: "Their understanding of both local and international markets made our e-commerce platform successful.",
      rating: 5
    },
    {
      name: "Fatima Begum",
      company: "EduTech Innovations",
      text: "The team delivered beyond expectations. Their 24/7 support is truly exceptional.",
      rating: 5
    },
    {
      name: "John Smith",
      company: "Global Tech Corp (USA)",
      text: "Working with SolvexBD was seamless. The quality and communication were outstanding.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-blue-700">
              Why Choose SolvexBD
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            The <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Bangladeshi Advantage
            </span>
          </h2>
          
          <p className="text-xl text-gray-600">
            We combine local expertise with global standards to deliver exceptional software solutions.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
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

        {/* Tabs Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className={`
                px-6 py-3 rounded-full font-medium transition-all duration-300
                ${activeTab === feature.id 
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300'
                }
              `}
            >
              <div className="flex items-center gap-2">
                {feature.icon}
                {feature.title}
              </div>
            </button>
          ))}
        </div>

        {/* Active Feature Details */}
        <div className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200 mb-16 shadow-lg">
          {features.map((feature) => (
            feature.id === activeTab && (
              <div key={feature.id} className="animate-fade-in">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="lg:w-1/3">
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 mx-auto lg:mx-0`}>
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 text-center lg:text-left">
                      {feature.title}
                    </h3>
                  </div>
                  
                  <div className="lg:w-2/3">
                    <p className="text-lg text-gray-600 mb-6">
                      {feature.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {feature.points.map((point, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>

        {/* Advantages Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Key Advantages
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{advantage.icon}</div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600">
                      {advantage.title}
                    </h4>
                    <p className="text-gray-600">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
};

export default WhyChooseUs;