"use client";

import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Heart, 
  TrendingUp,
  Clock,
  Sparkles,
  CheckCircle,
  Building2,
  Code2,
  Lightbulb
} from "lucide-react";

const AboutSection = () => {
  const stats = [
    { number: "2015", label: "Founded In", icon: <Clock className="w-6 h-6" /> },
    { number: "50+", label: "Team Members", icon: <Users className="w-6 h-6" /> },
    { number: "500+", label: "Projects Delivered", icon: <Code2 className="w-6 h-6" /> },
    { number: "200+", label: "Happy Clients", icon: <Heart className="w-6 h-6" /> }
  ];

  const values = [
    {
      title: "Innovation First",
      description: "We constantly explore new technologies and methodologies to deliver cutting-edge solutions.",
      icon: <Lightbulb className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Client Success",
      description: "Your success is our success. We measure our achievements by your business growth.",
      icon: <Target className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Quality Excellence",
      description: "We never compromise on quality. Every line of code undergoes rigorous testing.",
      icon: <Award className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Bangladeshi Pride",
      description: "Proudly serving global clients while contributing to Bangladesh's digital transformation.",
      icon: <Globe className="w-8 h-8" />,
      color: "from-orange-500 to-yellow-500"
    }
  ];

  const milestones = [
    { year: "2015", event: "Company Founded", description: "Started with 3 developers in Dhaka" },
    { year: "2017", event: "First 100 Projects", description: "Reached milestone of 100 successful projects" },
    { year: "2019", event: "International Expansion", description: "Started serving clients from USA & Europe" },
    { year: "2021", event: "Team Expansion", description: "Grew to 50+ expert team members" },
    { year: "2023", event: "Awards & Recognition", description: "Received multiple industry awards" }
  ];

  const teamHighlights = [
    { title: "Expert Developers", count: "35+", icon: "💻" },
    { title: "UI/UX Designers", count: "8+", icon: "🎨" },
    { title: "Project Managers", count: "5+", icon: "👨‍💼" },
    { title: "QA Engineers", count: "4+", icon: "🔍" }
  ];

  return (
    <section  id="aboutSection" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              About SolvexBD
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Building Digital <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Future</span> of Bangladesh
          </h2>
          
          <p className="text-xl text-gray-600">
           {` Since 2015, we've been transforming businesses through innovative software solutions, 
            combining global expertise with local understanding.`}
          </p>
        </div>

        {/* Stats */}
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

        {/* Company Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Story</span>
            </h3>
            
            <div className="space-y-4 text-gray-600">
              <p>
                Founded in 2015 in the heart of Dhaka, SolvexBD began as a small team of passionate developers 
                with a big vision: to put Bangladesh on the global software development map.
              </p>
              <p>
                What started as a 3-person operation has grown into a 50+ strong team of expert developers, 
                designers, and project managers serving clients across 15+ countries.
              </p>
              <p>
               {` Today, we're proud to be one of Bangladesh's leading software development agencies, 
                combining international standards with local market expertise.`}
              </p>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <h4 className="text-lg font-bold text-gray-900">Our Mission</h4>
              </div>
              <p className="text-gray-700">
               {` To empower businesses worldwide with innovative, scalable, and cost-effective software 
                solutions while nurturing Bangladesh's tech talent and contributing to the nation's 
                digital transformation journey.`}
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Why <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Choose Us</span>
            </h3>
            
            <div className="space-y-6">
              {[
                {
                  title: "Bangladeshi Advantage",
                  points: [
                    "Deep understanding of local and global markets",
                    "Cost-effective without compromising quality",
                    "Cultural compatibility with international clients",
                    "Timezone advantage for US/EU clients"
                  ]
                },
                {
                  title: "Technical Excellence",
                  points: [
                    "Cutting-edge technology stack",
                    "Agile development methodology",
                    "Rigorous quality assurance",
                    "Continuous learning & improvement"
                  ]
                }
              ].map((section, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">{section.title}</h4>
                  <ul className="space-y-3">
                    {section.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Core Values</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl text-center"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 text-white`}>
                  {value.icon}
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Journey</span>
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-teal-500"></div>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-blue-600 z-10"></div>
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{milestone.event}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Highlights */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Our Amazing Team</h3>
              <p className="text-white/80">
                50+ talented professionals dedicated to delivering exceptional software solutions
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {teamHighlights.map((team, index) => (
                <div key={index} className="bg-white/10 rounded-xl p-6 text-center backdrop-blur-sm">
                  <div className="text-3xl mb-3">{team.icon}</div>
                  <div className="text-2xl font-bold">{team.count}</div>
                  <div className="text-white/90">{team.title}</div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <p className="text-white/80">
                Our team combines years of international experience with deep local market knowledge, 
                creating the perfect blend for your software development needs.
              </p>
            </div>
          </div>
        </div>

        {/* Bangladesh Contribution */}
        <div className="mt-16 bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Contributing to <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Digital Bangladesh</span>
              </h3>
              
              <div className="space-y-4">
                {[
                  "🎓 Training 100+ fresh graduates annually through our internship program",
                  "💼 Creating high-quality tech jobs in Bangladesh",
                  "🌍 Bringing international projects and revenue to Bangladesh",
                  "🤝 Collaborating with local universities for research & development",
                  "🚀 Supporting Bangladesh's vision to become a global IT hub"
                ].map((contribution, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{contribution}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-100">
              <h4 className="text-xl font-bold text-gray-900 mb-4">Our Impact</h4>
              <ul className="space-y-3">
                {[
                  "Generated 50+ high-skill employment opportunities",
                  "Trained 300+ developers through workshops & seminars",
                  "Contributed to 15+ open-source projects from Bangladesh",
                  "Partnered with 5+ universities for curriculum development",
                  "Exported software services to 15+ countries worldwide"
                ].map((impact, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    {impact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;