"use client";

import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Calendar,
  Users,
  Globe,
  Building2,
  CheckCircle,
  Sparkles
} from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
    budget: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    "Web Development",
    "Mobile App Development",
    "Custom Software",
    "UI/UX Design",
    "Cloud Services",
    "Cyber Security",
    "IT Consulting",
    "Other"
  ];

  const budgets = [
    "৳50,000 - ৳2,00,000",
    "৳2,00,000 - ৳5,00,000",
    "৳5,00,000 - ৳10,00,000",
    "৳10,00,000 - ৳25,00,000",
    "৳25,00,000+",
    "Not sure yet"
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Number",
      details: "+880 1234-567890",
      sub: "Mon-Fri from 9am to 6pm",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Address",
      details: "hello@solvexbd.com",
      sub: "Average response: 2 hours",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Office Address",
      details: "Gulshan 1, Dhaka 1212",
      sub: "Bangladesh",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: "9:00 AM - 6:00 PM",
      sub: "Saturday - Thursday",
      color: "from-orange-500 to-yellow-500"
    }
  ];

  const supportInfo = [
    {
      title: "Sales & New Projects",
      email: "sales@solvexbd.com",
      response: "Within 1 hour"
    },
    {
      title: "Technical Support",
      email: "support@solvexbd.com",
      response: "24/7 Support"
    },
    {
      title: "Career Opportunities",
      email: "career@solvexbd.com",
      response: "Within 24 hours"
    },
    {
      title: "General Inquiries",
      email: "info@solvexbd.com",
      response: "Within 2 hours"
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
        budget: ""
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 mb-6">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">
              Get in Touch
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {`Let's`} <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Build Together</span>
          </h2>
          
          <p className="text-xl text-gray-600">
            Ready to start your project? Contact us today for a free consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-1">
            {/* Contact Cards */}
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white`}>
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-1">{info.title}</h4>
                      <p className="text-gray-700 font-semibold">{info.details}</p>
                      <p className="text-sm text-gray-500">{info.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bangladesh Office Map */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Our Offices in Bangladesh</h3>
              </div>
              
              <div className="space-y-4">
                {[
                  {
                    city: "Dhaka Office",
                    address: "Gulshan 1, Road #45, Dhaka 1212",
                    hours: "9:00 AM - 6:00 PM"
                  },
                  {
                    city: "Chittagong Office",
                    address: "Agrabad Commercial Area, CDA Avenue",
                    hours: "9:00 AM - 6:00 PM"
                  }
                ].map((office, index) => (
                  <div key={index} className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold text-gray-900">{office.city}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-1">{office.address}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-3 h-3" />
                      {office.hours}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Info */}
            <div className="bg-gradient-to-r from-blue-600 to-teal-500 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              
              <div className="space-y-4">
                {supportInfo.map((support, index) => (
                  <div key={index} className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                    <div className="font-semibold mb-1">{support.title}</div>
                    <div className="text-white/90 font-mono text-sm">{support.email}</div>
                    <div className="text-white/70 text-xs mt-1">{support.response}</div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4" />
                  <span>Available in Bangladesh & International Timezones</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for contacting SolvexBD. Our team will get back to you within 2 hours.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Average response time: 2 hours</span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-8">
                    <Send className="w-6 h-6 text-blue-600" />
                    <h3 className="text-2xl font-bold text-gray-900">Send us a Message</h3>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          placeholder="+880 1XXX-XXXXXX"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                          placeholder="Your Company"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Service Interested In *
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Project Budget
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        >
                          <option value="">Select budget range</option>
                          {budgets.map((budget) => (
                            <option key={budget} value={budget}>
                              {budget}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
                        placeholder="Tell us about your project, requirements, timeline, and any specific needs..."
                      />
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-blue-200 transition-all flex items-center gap-2 disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Send Message
                          </>
                        )}
                      </button>
                      
                      <button
                        type="button"
                        className="px-6 py-4 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-300 hover:border-blue-300 hover:shadow-lg transition-all flex items-center gap-2"
                      >
                        <Calendar className="w-5 h-5" />
                        Schedule a Call
                      </button>
                    </div>
                    
                    <p className="text-sm text-gray-500">
                      * Required fields. By submitting this form, you agree to our privacy policy.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* FAQ Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  question: "What's the typical response time?",
                  answer: "We respond to all inquiries within 2 hours during business days. For urgent matters, call us directly."
                },
                {
                  question: "Do you offer free consultations?",
                  answer: "Yes! We provide free 30-minute consultations to discuss your project requirements and provide initial guidance."
                },
                {
                  question: "What's your development process?",
                  answer: "We follow an agile methodology with regular updates, weekly sprints, and complete transparency throughout the project."
                },
                {
                  question: "Do you work with international clients?",
                  answer: "Absolutely! We work with clients worldwide and are experienced in managing projects across different time zones."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all">
                  <h4 className="font-bold text-gray-900 mb-2">{faq.question}</h4>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bangladesh Map & Coverage */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl p-8 md:p-12 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Globe className="w-6 h-6" />
              <h3 className="text-2xl font-bold">Serving Clients Across Bangladesh</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              {[
                { city: "Dhaka", clients: "150+", icon: "🏙️" },
                { city: "Chittagong", clients: "45+", icon: "🌊" },
                { city: "Sylhet", clients: "25+", icon: "🍵" },
                { city: "Khulna", clients: "18+", icon: "🦐" }
              ].map((location, index) => (
                <div key={index} className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                  <div className="text-3xl mb-2">{location.icon}</div>
                  <div className="font-bold text-lg">{location.city}</div>
                  <div className="text-white/80">{location.clients} clients</div>
                </div>
              ))}
            </div>
            
            <p className="text-white/80">
              We provide on-site and remote services throughout Bangladesh. Our team can visit your location in Dhaka and Chittagong,
              while serving other cities through our remote collaboration tools.
            </p>
          </div>
        </div>

        {/* Quick Contact CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-blue-100 shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-700">
              Prefer quick contact? Call now:
            </span>
            <span className="font-bold text-blue-600">+880 1234-567890</span>
            <span className="text-gray-500">|</span>
            <Users className="w-5 h-5 text-gray-500" />
            <span className="text-gray-600">Available: 9AM - 6PM</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;