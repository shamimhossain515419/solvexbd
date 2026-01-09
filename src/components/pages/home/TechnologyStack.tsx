"use client";

import { 
  Code2, 
  Database, 
  Cloud, 
  Smartphone, 
  Globe, 
  Cpu,
  Zap,
  Shield,
  Sparkles,
  TrendingUp,
  Layers,
  GitBranch
} from "lucide-react";
import { useState } from "react";

const TechnologyStack = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const technologies = {
    frontend: {
      title: "Frontend Technologies",
      icon: <Globe className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
      items: [
        { name: "React.js", logo: "⚛️", level: 95, description: "Component-based UI library" },
        { name: "Next.js", logo: "▲", level: 90, description: "React framework for production" },
        { name: "TypeScript", logo: "TS", level: 85, description: "Typed JavaScript superset" },
        { name: "Tailwind CSS", logo: "🎨", level: 95, description: "Utility-first CSS framework" },
        { name: "Vue.js", logo: "🟢", level: 80, description: "Progressive JavaScript framework" },
        { name: "Angular", logo: "🅰️", level: 75, description: "Platform for building web apps" }
      ]
    },
    backend: {
      title: "Backend Technologies",
      icon: <Server className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
      items: [
        { name: "Node.js", logo: "⬢", level: 95, description: "JavaScript runtime environment" },
        { name: "Python", logo: "🐍", level: 90, description: "Django & Flask frameworks" },
        { name: "Java", logo: "☕", level: 85, description: "Spring Boot applications" },
        { name: "PHP", logo: "🐘", level: 80, description: "Laravel framework" },
        { name: "Go", logo: "🐹", level: 75, description: "High-performance language" },
        { name: "C#", logo: "C#", level: 80, description: ".NET framework" }
      ]
    },
    mobile: {
      title: "Mobile Development",
      icon: <Smartphone className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500",
      items: [
        { name: "React Native", logo: "⚛️", level: 90, description: "Cross-platform mobile apps" },
        { name: "Flutter", logo: "📱", level: 85, description: "Google's UI toolkit" },
        { name: "iOS (Swift)", logo: "🍎", level: 80, description: "Native iOS development" },
        { name: "Android (Kotlin)", logo: "🤖", level: 80, description: "Native Android development" },
        { name: "Ionic", logo: "⚡", level: 75, description: "Hybrid mobile apps" },
        { name: "Xamarin", logo: "💜", level: 70, description: ".NET mobile framework" }
      ]
    },
    database: {
      title: "Database & Storage",
      icon: <Database className="w-6 h-6" />,
      color: "from-orange-500 to-yellow-500",
      items: [
        { name: "MongoDB", logo: "🍃", level: 90, description: "NoSQL document database" },
        { name: "PostgreSQL", logo: "🐘", level: 85, description: "Advanced open-source database" },
        { name: "MySQL", logo: "🐬", level: 85, description: "Relational database management" },
        { name: "Redis", logo: "🔴", level: 80, description: "In-memory data structure store" },
        { name: "Firebase", logo: "🔥", level: 85, description: "Google's mobile platform" },
        { name: "AWS DynamoDB", logo: "☁️", level: 75, description: "Managed NoSQL database" }
      ]
    },
    cloud: {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-6 h-6" />,
      color: "from-indigo-500 to-blue-500",
      items: [
        { name: "AWS", logo: "☁️", level: 85, description: "Amazon Web Services" },
        { name: "Azure", logo: "🔷", level: 80, description: "Microsoft Cloud Platform" },
        { name: "Google Cloud", logo: "GCP", level: 75, description: "Google Cloud Platform" },
        { name: "Docker", logo: "🐳", level: 85, description: "Containerization platform" },
        { name: "Kubernetes", logo: "☸️", level: 75, description: "Container orchestration" },
        { name: "CI/CD", logo: "🔄", level: 90, description: "Jenkins, GitHub Actions" }
      ]
    },
    tools: {
      title: "Tools & Platforms",
      icon: <Code2 className="w-6 h-6" />,
      color: "from-red-500 to-rose-500",
      items: [
        { name: "Git & GitHub", logo: "🐙", level: 95, description: "Version control system" },
        { name: "Figma", logo: "🎨", level: 90, description: "UI/UX design tool" },
        { name: "Jira", logo: "🎯", level: 85, description: "Project management" },
        { name: "VS Code", logo: "💻", level: 95, description: "Code editor" },
        { name: "Postman", logo: "📬", level: 90, description: "API development platform" },
        { name: "Slack", logo: "💬", level: 95, description: "Team communication" }
      ]
    }
  };

  const expertiseAreas = [
    {
      title: "Full-Stack Development",
      description: "End-to-end development from UI/UX to deployment",
      icon: <Layers className="w-8 h-8" />,
      technologies: ["React", "Node.js", "MongoDB", "AWS"]
    },
    {
      title: "Mobile Solutions",
      description: "Cross-platform and native mobile applications",
      icon: <Smartphone className="w-8 h-8" />,
      technologies: ["React Native", "Flutter", "iOS", "Android"]
    },
    {
      title: "Cloud Architecture",
      description: "Scalable cloud infrastructure and DevOps",
      icon: <Cloud className="w-8 h-8" />,
      technologies: ["AWS", "Docker", "Kubernetes", "CI/CD"]
    },
    {
      title: "Database Design",
      description: "Optimized database architecture and management",
      icon: <Database className="w-8 h-8" />,
      technologies: ["MongoDB", "PostgreSQL", "Redis", "Firebase"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Technology Assessment",
      description: "Analyze project requirements and select optimal tech stack",
      icon: "🔍"
    },
    {
      step: "02",
      title: "Architecture Planning",
      description: "Design scalable and maintainable system architecture",
      icon: "📐"
    },
    {
      step: "03",
      title: "Development",
      description: "Agile development with modern tools and practices",
      icon: "💻"
    },
    {
      step: "04",
      title: "Testing & QA",
      description: "Comprehensive testing for quality assurance",
      icon: "🧪"
    },
    {
      step: "05",
      title: "Deployment",
      description: "Secure deployment with CI/CD pipelines",
      icon: "🚀"
    },
    {
      step: "06",
      title: "Maintenance",
      description: "Ongoing support and performance optimization",
      icon: "🔧"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              Our Technology Expertise
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Modern <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          
          <p className="text-xl text-gray-600">
            We leverage cutting-edge technologies to build scalable, secure, and high-performance applications.
          </p>
        </div>

        {/* Categories Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Object.entries(technologies).map(([key, tech]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`
                px-5 py-2.5 rounded-full font-medium transition-all duration-300 flex items-center gap-2
                ${activeCategory === key 
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg' 
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300'
                }
              `}
            >
              <div className={`${activeCategory === key ? 'text-white' : 'text-gray-600'}`}>
                {tech.icon}
              </div>
              {tech.title}
            </button>
          ))}
        </div>

        {/* Active Technology Grid */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies[activeCategory as keyof typeof technologies].items.map((tech, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${technologies[activeCategory as keyof typeof technologies].color} flex items-center justify-center text-white text-lg font-bold`}>
                      {tech.logo}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{tech.name}</h4>
                      <p className="text-sm text-gray-500">{tech.description}</p>
                    </div>
                  </div>
                </div>
                
                {/* Expertise Level */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Expertise Level</span>
                    <span className="font-semibold">{tech.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${technologies[activeCategory as keyof typeof technologies].color}`}
                      style={{ width: `${tech.level}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-500">
                    {tech.level >= 90 ? "Expert" : tech.level >= 80 ? "Advanced" : "Proficient"}
                  </span>
                  <div className="text-blue-600">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expertise Areas */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Expertise Areas</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertiseAreas.map((area, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 flex items-center justify-center mx-auto mb-4 text-white">
                  {area.icon}
                </div>
                
                <h4 className="text-xl font-bold text-gray-900 mb-2">{area.title}</h4>
                <p className="text-gray-600 mb-4">{area.description}</p>
                
                <div className="flex flex-wrap justify-center gap-2">
                  {area.technologies.map((tech, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full border border-blue-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Process */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-8 md:p-12 text-white mb-16">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12">
              Our Development Process
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <div className="text-3xl mb-4">{step.icon}</div>
                    <div className="text-sm font-semibold text-white/70 mb-2">Step {step.step}</div>
                    <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                    <p className="text-white/80">{step.description}</p>
                  </div>
                  
                  {/* Connector line for desktop */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-white/30"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack Showcase */}
        <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Complete <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Technology Portfolio</span>
            </h3>
            <p className="text-gray-600">
              We stay updated with the latest technologies to deliver future-proof solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "React", icon: "⚛️", category: "Frontend" },
              { name: "Next.js", icon: "▲", category: "Frontend" },
              { name: "Node.js", icon: "⬢", category: "Backend" },
              { name: "Python", icon: "🐍", category: "Backend" },
              { name: "MongoDB", icon: "🍃", category: "Database" },
              { name: "PostgreSQL", icon: "🐘", category: "Database" },
              { name: "AWS", icon: "☁️", category: "Cloud" },
              { name: "Docker", icon: "🐳", category: "DevOps" },
              { name: "React Native", icon: "📱", category: "Mobile" },
              { name: "Flutter", icon: "🎯", category: "Mobile" },
              { name: "TypeScript", icon: "TS", category: "Language" },
              { name: "GraphQL", icon: "📡", category: "API" },
            ].map((tech, index) => (
              <div 
                key={index}
                className="group bg-gray-50 hover:bg-blue-50 rounded-xl p-4 border border-gray-200 hover:border-blue-300 transition-all duration-300 text-center"
              >
                <div className="text-2xl mb-2">{tech.icon}</div>
                <div className="font-semibold text-gray-900 mb-1">{tech.name}</div>
                <div className="text-xs text-gray-500">{tech.category}</div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-full hover:shadow-lg transition-all">
              <Zap className="w-5 h-5" />
              View Complete Tech Stack
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Add Server icon component
const Server = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
  </svg>
);

export default TechnologyStack;