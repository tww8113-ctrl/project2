
'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import Link from 'next/link';
import { getImageSequence } from '@/lib/imagePool';

const heroSubtitles = [
  'Create memories that last a lifetime',
  'Your perfect day awaits',
  'Love stories begin here'
];
const heroImages = getImageSequence(0, heroSubtitles.length);
const heroSlides = heroSubtitles.map((subtitle, index) => ({
  image: heroImages[index],
  subtitle
}));

const services = [
  {
    icon: "ri-heart-line",
    title: "Wedding Planning",
    description: "Complete wedding planning services from concept to execution, ensuring every detail is perfect for your special day."
  },
  {
    icon: "ri-camera-line",
    title: "Photography",
    description: "Professional wedding photography capturing every precious moment with artistic excellence and timeless elegance."
  },
  // Entertainment and Catering removed per request
];

const testimonials = [
  {
    name: "Sarah & Michael Johnson",
    text: "Our wedding was absolutely magical! The team made our dream day come true with every detail perfectly executed.",
    image: "https://readdy.ai/api/search-image?query=happy%20wedding%20couple%20portrait%2C%20elegant%20bride%20and%20groom%2C%20professional%20wedding%20photography%2C%20romantic%20lighting%2C%20luxury%20wedding%20attire%2C%20joyful%20expression&width=400&height=400&seq=couple-1&orientation=squarish"
  },
  {
    name: "Emma & David Chen",
    text: "From planning to the final dance, everything was flawless. We couldn't have asked for a more perfect wedding experience.",
    image: "https://readdy.ai/api/search-image?query=elegant%20wedding%20couple%20smiling%2C%20beautiful%20bride%20and%20groom%20portrait%2C%20sophisticated%20wedding%20photography%2C%20warm%20lighting%2C%20luxury%20celebration&width=400&height=400&seq=couple-2&orientation=squarish"
  },
  {
    name: "Lisa & James Rodriguez",
    text: "The attention to detail was incredible. Our guests are still talking about how beautiful and well-organized everything was.",
    image: "https://readdy.ai/api/search-image?query=joyful%20wedding%20couple%20celebration%2C%20elegant%20bride%20and%20groom%20dancing%2C%20romantic%20wedding%20photography%2C%20beautiful%20wedding%20venue%20background&width=400&height=400&seq=couple-3&orientation=squarish"
  }
];

const galleryImages = getImageSequence(3, 12);
const aboutSectionImage = getImageSequence(15, 1)[0];

type ConsultationFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: 'in-person' | 'virtual';
  message: string;
};

type QuoteFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  guestCount: string;
  services: string[];
  budget: string;
  message: string;
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [consultationFormData, setConsultationFormData] = useState<ConsultationFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    consultationType: 'in-person',
    message: ''
  });
  const [quoteFormData, setQuoteFormData] = useState<QuoteFormData>({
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [quoteSubmitMessage, setQuoteSubmitMessage] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleConsultationSubmit = async (e: FormEvent<HTMLFormElement>) => {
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

  const handleQuoteSubmit = async (e: FormEvent<HTMLFormElement>) => {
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

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setConsultationFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuoteInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    if ((e.target as HTMLInputElement).type === 'checkbox') {
      const input = e.target as HTMLInputElement;
      const { value, checked } = input;
      setQuoteFormData(prev => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter(service => service !== value)
      }));
      return;
    }

    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const { name, value } = target;
    setQuoteFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <main>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-pacifico text-gray-800">
              <img src="https://res.cloudinary.com/dwtr8agte/image/upload/v1763487032/Final_Black_Png_The_wedding_Rapper_dy8nk9.png" alt="The Wedding Wrapper" className="h-12 md:h-16 w-auto" />
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">Home</Link>
              <Link href="/services" className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer">Services</Link>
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
              Where Forever Begins
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
              {heroSlides[currentSlide].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowConsultationModal(true)}
                className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer font-medium"
              >
                Schedule Consultation
              </button>
              <Link href="/services" className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 whitespace-nowrap cursor-pointer font-medium">
                View Packages
              </Link>
            </div>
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

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Our Wedding Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From intimate ceremonies to grand celebrations, we provide comprehensive wedding services tailored to your unique vision
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <i className={`${service.icon} text-2xl text-gray-700`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Creating Dream Weddings Since 2010</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over a decade of experience in the wedding industry, we have had the privilege of bringing countless love stories to life. Our passionate team of wedding specialists understands that your wedding day is one of the most important moments of your life.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                From the initial consultation to the last dance, we work tirelessly to ensure every detail reflects your unique love story. Our commitment to excellence and attention to detail has made us the trusted choice for couples across the region.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
                  <div className="text-gray-600">Weddings Planned</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">13+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={aboutSectionImage}
                alt="About Us"
                className="w-full h-full object-cover rounded-lg shadow-xl object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Wedding Gallery</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore some of our most beautiful weddings and get inspired for your special day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <i className="ri-eye-line text-white text-2xl"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">What Couples Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from some of our beautiful couples
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover object-top"
                />
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to Plan Your Dream Wedding?</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Let's start creating the perfect celebration for your special day. Contact us today for a personalized consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowConsultationModal(true)}
              className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer font-medium"
            >
              Schedule Consultation
            </button>
            <Link href="/services" className="border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all duration-300 whitespace-nowrap cursor-pointer font-medium">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Ready to start planning your perfect wedding? We'd love to hear from you and discuss how we can make your dream day a reality.
              </p>

              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                    <i className="ri-phone-line text-gray-700"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Phone</div>
                    <div className="text-gray-600">(555) 123-4567</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                    <i className="ri-mail-line text-gray-700"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <div className="text-gray-600">hello@weddings.com</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                    <i className="ri-map-pin-line text-gray-700"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Address</div>
                    <div className="text-gray-600">123 Wedding Avenue, Love City, LC 12345</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Date</label>
                  <input type="date" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent" placeholder="Tell us about your dream wedding..."></textarea>
                </div>

                <button
                  type="submit"
                  disabled
                  aria-disabled="true"
                  className="w-full bg-gray-400 text-white py-3 rounded-lg transition-colors whitespace-nowrap cursor-not-allowed font-medium"
                >
                  Send Message
                </button>
              </form>
            </div>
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
              <div className="text-2xl font-pacifico mb-4">
                <img src="https://res.cloudinary.com/dwtr8agte/image/upload/v1763487031/small_Final_Golden-2_Png_The_wedding_Rapper_mw36vx.png" alt="The Wedding Wrapper" className="h-14 md:h-20 w-auto" />
              </div>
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
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Our Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors cursor-pointer">Portfolio</a></li>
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
