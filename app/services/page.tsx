
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getImageSequence } from '@/lib/imagePool';

const servicesHeroSubtitles = [
  'Tailored services for your perfect day',
  'Excellence in every detail',
  'Making dreams come true'
];
const servicesHeroImages = getImageSequence(3, servicesHeroSubtitles.length);
const heroSlides = servicesHeroSubtitles.map((subtitle, index) => ({
  image: servicesHeroImages[index],
  subtitle
}));

const serviceImages = getImageSequence(6, 2);
const services = [
  {
    icon: "ri-heart-line",
    title: "Wedding Planning",
    description: "Complete wedding planning services from concept to execution, ensuring every detail is perfect for your special day.",
    features: [
      "Full-service wedding coordination",
      "Vendor selection and management",
      "Timeline and logistics planning",
      "Day-of coordination services"
    ],
    image: serviceImages[0]
  },
  {
    icon: "ri-camera-line",
    title: "Photography",
    description: "Professional wedding photography capturing every precious moment with artistic excellence and timeless elegance.",
    features: [
      "Engagement photo sessions",
      "Wedding day coverage",
      "Professional photo editing",
      "Digital gallery delivery"
    ],
    image: serviceImages[1]
  },
  /*
  {
    icon: "ri-music-line",
    title: "Entertainment",
    description: "Premium DJ services, live music, and entertainment options to keep your celebration lively and memorable.",
    features: [
      "Professional DJ services",
      "Live music performances",
      "Sound system setup",
      "Custom playlist creation"
    ],
    image: "https://readdy.ai/api/search-image?query=elegant%20wedding%20DJ%20setup%2C%20professional%20wedding%20entertainment%2C%20luxury%20wedding%20reception%20music%2C%20sophisticated%20wedding%20dance%20floor%2C%20beautiful%20wedding%20party%20atmosphere&width=600&height=400&seq=music-service&orientation=landscape"
  },
  {
    icon: "ri-restaurant-line",
    title: "Catering",
    description: "Exquisite culinary experiences with custom menus crafted by our renowned chefs for your wedding celebration.",
    features: [
      "Custom menu planning",
      "Professional catering staff",
      "Elegant presentation",
      "Dietary accommodation"
    ],
    image: "https://readdy.ai/api/search-image?query=luxury%20wedding%20catering%20display%2C%20elegant%20wedding%20food%20presentation%2C%20sophisticated%20wedding%20dinner%20service%2C%20beautiful%20wedding%20banquet%20setup%2C%20gourmet%20wedding%20cuisine&width=600&height=400&seq=catering-service&orientation=landscape"
  }
  */
];

const additionalServices = [
  {
    title: "Floral Design",
    description: "Stunning floral arrangements and decorations that bring your wedding vision to life."
  },
  {
    title: "Transportation",
    description: "Luxury transportation services for the wedding party and special guests."
  },
  {
    title: "Venue Styling",
    description: "Complete venue transformation with linens, lighting, and decorative elements."
  },
  {
    title: "Wedding Favors",
    description: "Personalized wedding favors and gifts that guests will treasure forever."
  }
];

export default function Services() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [quoteFormData, setQuoteFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    weddingDate: '',
    venue: '',
    guestCount: '',
    services: [] as string[],
    budget: '',
    message: ''
  });
  const [consultationFormData, setConsultationFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    consultationType: 'in-person',
    message: ''
  });
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [quoteSubmitMessage, setQuoteSubmitMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleConsultationSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      setSubmitMessage('Your consultation request has been submitted successfully! We\'ll contact you within 24 hours to confirm your appointment.');
      setConsultationFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        preferredDate: '',
        preferredTime: '',
        consultationType: 'in-person',
        message: ''
      });

      setTimeout(() => {
        setShowConsultationModal(false);
        setSubmitMessage('');
      }, 3000);
    } catch (error) {
      setSubmitMessage('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsQuoteSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));

      setQuoteSubmitMessage('Your quote request has been submitted successfully! We\'ll send you a detailed proposal within 48 hours.');
      setQuoteFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        weddingDate: '',
        venue: '',
        guestCount: '',
        services: [],
        budget: '',
        message: ''
      });

      setTimeout(() => {
        setShowQuoteModal(false);
        setQuoteSubmitMessage('');
      }, 3000);
    } catch (error) {
      setQuoteSubmitMessage('There was an error submitting your request. Please try again.');
    } finally {
      setIsQuoteSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setConsultationFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuoteInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setQuoteFormData(prev => ({
        ...prev,
        services: target.checked
          ? [...prev.services, value]
          : prev.services.filter(service => service !== value)
      }));
    } else {
      setQuoteFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-block">
              <img src="https://res.cloudinary.com/dwtr8agte/image/upload/v1763487032/Final_Black_Png_The_wedding_Rapper_dy8nk9.png" alt="The Wedding Wrapper" className="h-12 md:h-16 w-auto" />
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">Home</Link>
              <Link href="/services" className="text-gray-900 font-medium cursor-pointer">Services</Link>
              <Link href="/gallery" className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">Gallery</Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">Contact</Link>
            </div>
            <button 
              onClick={() => setShowQuoteModal(true)}
              className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Get Quote
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-6 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif leading-tight">
              Our Wedding Services
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light">
              {heroSlides[currentSlide].subtitle}
            </p>
          </div>
        </div>

        {/* Hero Navigation Dots */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide ? 'bg-white' : 'bg-white/40'}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="w-16 h-16 mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className={`${service.icon} text-2xl text-gray-700`}></i>
                  </div>
                  <h2 className="text-4xl font-serif text-gray-900 mb-6">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-gray-400 rounded-full mr-4"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 object-cover rounded-lg shadow-xl object-top"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Additional Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We also offer these additional services to make your wedding day even more special
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Our Wedding Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From the first consultation to your perfect day, here's how we make your dream wedding come true
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-700">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Initial Consultation</h3>
              <p className="text-gray-600">We meet to discuss your vision, preferences, and wedding dreams in detail.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-700">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Planning & Design</h3>
              <p className="text-gray-600">We create a comprehensive plan and design concept tailored to your style.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-700">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Coordination</h3>
              <p className="text-gray-600">We handle all vendor coordination and timeline management for you.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-700">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Perfect Day</h3>
              <p className="text-gray-600">We ensure everything runs smoothly so you can enjoy your special moment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Let's Create Your Perfect Wedding</h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Every love story is unique, and your wedding should be too. Our experienced team is ready to bring your vision to life with personalized service and attention to every detail. From intimate ceremonies to grand celebrations, we'll make sure your special day is everything you've dreamed of and more.
          </p>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4">Ready to Start Planning?</h3>
            <p className="text-gray-300 mb-6">
              Schedule your complimentary consultation today and let's discuss how we can make your wedding dreams come true.
            </p>
            <button 
              onClick={() => setShowConsultationModal(true)}
              className="inline-block bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer font-medium"
            >
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Consultation Booking Modal */}
      {showConsultationModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif text-gray-900">Schedule Your Free Consultation</h2>
                <button
                  onClick={() => setShowConsultationModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-600"></i>
                </button>
              </div>
              <p className="text-gray-600 mt-2">
                Book a complimentary 60-minute consultation to discuss your wedding vision and explore how we can bring it to life.
              </p>
            </div>

            <form onSubmit={handleConsultationSubmit} id="consultation-form" className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={consultationFormData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={consultationFormData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={consultationFormData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={consultationFormData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={consultationFormData.preferredDate}
                    onChange={handleInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
                  <select
                    name="preferredTime"
                    value={consultationFormData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  >
                    <option value="">Select time</option>
                    <option value="9:00 AM">9:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="1:00 PM">1:00 PM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:00 PM">3:00 PM</option>
                    <option value="4:00 PM">4:00 PM</option>
                    <option value="5:00 PM">5:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Consultation Type *</label>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="consultationType"
                      value="in-person"
                      checked={consultationFormData.consultationType === 'in-person'}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">In-Person</div>
                      <div className="text-sm text-gray-600">Visit our studio</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="consultationType"
                      value="virtual"
                      checked={consultationFormData.consultationType === 'virtual'}
                      onChange={handleInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Virtual</div>
                      <div className="text-sm text-gray-600">Video call meeting</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tell Us About Your Wedding Vision</label>
                <textarea
                  name="message"
                  value={consultationFormData.message}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                  placeholder="Share your wedding date, venue ideas, style preferences, or any specific questions..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-lg ${submitMessage.includes('successfully') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {submitMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer font-medium disabled:opacity-50"
                >
                  {isSubmitting ? 'Scheduling...' : 'Schedule Consultation'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowConsultationModal(false)}
                  className="flex-1 sm:flex-none border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif text-gray-900">Get Your Wedding Quote</h2>
                <button
                  onClick={() => setShowQuoteModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-600"></i>
                </button>
              </div>
              <p className="text-gray-600 mt-2">
                Tell us about your dream wedding and we'll provide a personalized quote within 48 hours.
              </p>
            </div>

            <form onSubmit={handleQuoteSubmit} id="quote-form" className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={quoteFormData.firstName}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={quoteFormData.lastName}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={quoteFormData.email}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={quoteFormData.phone}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Date *</label>
                  <input
                    type="date"
                    name="weddingDate"
                    value={quoteFormData.weddingDate}
                    onChange={handleQuoteInputChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Guest Count *</label>
                  <select
                    name="guestCount"
                    value={quoteFormData.guestCount}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  >
                    <option value="">Select guest count</option>
                    <option value="under-50">Under 50</option>
                    <option value="50-100">50-100</option>
                    <option value="100-200">100-200</option>
                    <option value="200-300">200-300</option>
                    <option value="300+">300+</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Venue/Location</label>
                  <input
                    type="text"
                    name="venue"
                    value={quoteFormData.venue}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    placeholder="Venue name or location"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                  <select
                    name="budget"
                    value={quoteFormData.budget}
                    onChange={handleQuoteInputChange}
                    className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-10k">Under $10,000</option>
                    <option value="10k-25k">$10,000 - $25,000</option>
                    <option value="25k-50k">$25,000 - $50,000</option>
                    <option value="50k-100k">$50,000 - $100,000</option>
                    <option value="100k+">$100,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">Services Needed * (Select all that apply)</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="planning"
                      checked={quoteFormData.services.includes('planning')}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Wedding Planning</div>
                      <div className="text-sm text-gray-600">Full service coordination</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="photography"
                      checked={quoteFormData.services.includes('photography')}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Photography</div>
                      <div className="text-sm text-gray-600">Professional wedding photos</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="entertainment"
                      checked={quoteFormData.services.includes('entertainment')}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Entertainment</div>
                      <div className="text-sm text-gray-600">DJ and music services</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="catering"
                      checked={quoteFormData.services.includes('catering')}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Catering</div>
                      <div className="text-sm text-gray-600">Food and beverage service</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details</label>
                <textarea
                  name="message"
                  value={quoteFormData.message}
                  onChange={handleQuoteInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                  placeholder="Tell us about your wedding vision, special requirements, or any questions..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
              </div>

              {quoteSubmitMessage && (
                <div className={`p-4 rounded-lg ${quoteSubmitMessage.includes('successfully') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {quoteSubmitMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isQuoteSubmitting}
                  className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer font-medium disabled:opacity-50"
                >
                  {isQuoteSubmitting ? 'Submitting...' : 'Request Quote'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(false)}
                  className="flex-1 sm:flex-none border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <Link href="/" className="inline-block mb-4">
                <img src="https://res.cloudinary.com/dwtr8agte/image/upload/v1763487031/small_Final_Golden-2_Png_The_wedding_Rapper_mw36vx.png" alt="The Wedding Wrapper" className="h-14 md:h-20 w-auto" />
              </Link>
              <p className="text-gray-400 leading-relaxed">
                Creating unforgettable wedding experiences with passion, creativity, and attention to every detail.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <i className="ri-instagram-line"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                  <i className="ri-twitter-fill"></i>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Wedding Planning</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Photography</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Entertainment</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Catering</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/#about" className="hover:text-white transition-colors cursor-pointer">About Us</Link></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Our Team</a></li>
                <li><Link href="/#gallery" className="hover:text-white transition-colors cursor-pointer">Portfolio</Link></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Testimonials</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>(555) 123-4567</li>
                <li>hello@weddings.com</li>
                <li>123 Wedding Avenue<br />Love City, LC 12345</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Wedding Dreams. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
