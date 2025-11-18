
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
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
  const [guideFormData, setGuideFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    weddingDate: '',
    interests: [] as string[]
  });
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState('');
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [quoteSubmitMessage, setQuoteSubmitMessage] = useState('');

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

  const handleGuideDownload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsDownloading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      setDownloadMessage('Thank you! Your wedding planning guide has been sent to your email address. Please check your inbox within the next few minutes.');
      setGuideFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        weddingDate: '',
        interests: []
      });

      setTimeout(() => {
        setShowGuideModal(false);
        setDownloadMessage('');
      }, 3000);
    } catch (error) {
      setDownloadMessage('There was an error processing your request. Please try again.');
    } finally {
      setIsDownloading(false);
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

  const handleGuideInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setGuideFormData(prev => ({ ...prev, interests: checked ? [...prev.interests, value] : prev.interests.filter(interest => interest !== value) }));
    } else {
      setGuideFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleQuoteInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      setQuoteFormData(prev => ({ ...prev, services: target.checked ? [...prev.services, value] : prev.services.filter(service => service !== value) }));
    } else {
      setQuoteFormData(prev => ({ ...prev, [name]: value }));
    }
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

      {/* Contact Form Section */}
      <section className="py-24 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-serif text-gray-900 mb-8">Get in Touch</h2>
              <p className="text-lg text-gray-600 mb-12 leading-relaxed">
                Every love story is unique, and we believe your wedding should be too. Let's schedule a consultation to discuss your vision, preferences, and how we can make your dream wedding a reality.
              </p>

              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                    <i className="ri-phone-line text-xl text-gray-700"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                    <p className="text-gray-600 mb-1">(555) 123-4567</p>
                    <p className="text-sm text-gray-500">Monday - Friday, 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                    <i className="ri-mail-line text-xl text-gray-700"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                    <p className="text-gray-600 mb-1">hello@weddings.com</p>
                    <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                    <i className="ri-map-pin-line text-xl text-gray-700"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Studio Location</h3>
                    <p className="text-gray-600 mb-1">123 Wedding Avenue</p>
                    <p className="text-gray-600 mb-1">Love City, LC 12345</p>
                    <p className="text-sm text-gray-500">By appointment only</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                    <i className="ri-time-line text-xl text-gray-700"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Office Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: By appointment</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-12">
                <h3 className="font-semibold text-gray-900 mb-4">Follow Our Journey</h3>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                    <i className="ri-facebook-fill text-xl text-gray-700"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                    <i className="ri-instagram-line text-xl text-gray-700"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                    <i className="ri-pinterest-line text-xl text-gray-700"></i>
                  </a>
                  <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                    <i className="ri-twitter-line text-xl text-gray-700"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 lg:p-10 rounded-lg">
              <h3 className="text-2xl font-serif text-gray-900 mb-8">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                    <input 
                      type="text" 
                      name="firstName"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                    <input 
                      type="text" 
                      name="lastName"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm" 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Date</label>
                    <input 
                      type="date" 
                      name="weddingDate"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Guest Count</label>
                    <select name="guestCount" className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm">
                      <option value="">Select guest count</option>
                      <option value="under-50">Under 50</option>
                      <option value="50-100">50-100</option>
                      <option value="100-200">100-200</option>
                      <option value="200-300">200-300</option>
                      <option value="300+">300+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Services Interested In</label>
                  <div className="grid sm:grid-cols-2 gap-3 mt-3">
                    <label className="flex items-center">
                      <input type="checkbox" name="services" value="planning" className="mr-2" />
                      <span className="text-sm text-gray-700">Wedding Planning</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" name="services" value="photography" className="mr-2" />
                      <span className="text-sm text-gray-700">Photography</span>
                    </label>
                    {/* Entertainment and Catering options removed per request */}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tell Us About Your Dream Wedding *</label>
                  <textarea 
                    rows={5} 
                    name="message"
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm" 
                    placeholder="Share your vision, style preferences, venue ideas, or any special requests..."
                    required
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">Maximum 500 characters</p>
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

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Here are some common questions about our wedding services
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">How far in advance should we book?</h3>
              <p className="text-gray-600 leading-relaxed">
                We recommend booking 12-18 months in advance, especially for peak wedding season (May-October). However, we've successfully planned beautiful weddings with shorter timelines. Contact us to discuss your specific date and requirements.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What's included in your wedding planning packages?</h3>
              <p className="text-gray-600 leading-relaxed">
                Our packages vary based on your needs, from full-service planning to day-of coordination. All packages include vendor management, timeline creation, and on-site coordination. We'll provide a detailed breakdown during our consultation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Do you work with our preferred vendors?</h3>
              <p className="text-gray-600 leading-relaxed">
                Absolutely! We're happy to work with vendors you've already chosen. We also have a curated network of trusted vendors we can recommend if needed. Our goal is to make your vision come to life, regardless of who's providing the services.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What's your payment structure?</h3>
              <p className="text-gray-600 leading-relaxed">
                We typically require a retainer to secure your date, with the balance divided into manageable payments leading up to your wedding. Payment plans are customized based on your package and timeline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Schedule a complimentary consultation to discuss your wedding vision and learn how we can bring it to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowConsultationModal(true)}
              className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer font-medium"
            >
              Schedule Free Consultation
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

      {/* Wedding Guide Download Modal */}
      {showGuideModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif text-gray-900">Download Your Free Wedding Guide</h2>
                <button
                  onClick={() => setShowGuideModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-600"></i>
                </button>
              </div>
              <p className="text-gray-600 mt-2">
                Get your comprehensive 50-page wedding planning guide filled with expert tips, checklists, and inspiration to help you plan your perfect day.
              </p>
            </div>

            <form onSubmit={handleGuideDownload} id="wedding-guide-form" className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={guideFormData.firstName}
                    onChange={handleGuideInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={guideFormData.lastName}
                    onChange={handleGuideInputChange}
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
                    value={guideFormData.email}
                    onChange={handleGuideInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={guideFormData.phone}
                    onChange={handleGuideInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">When is your wedding?</label>
                <input
                  type="date"
                  name="weddingDate"
                  value={guideFormData.weddingDate}
                  onChange={handleGuideInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">What topics are you most interested in? (Select all that apply)</label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="budget-planning"
                      checked={guideFormData.interests.includes('budget-planning')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Budget Planning</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="venue-selection"
                      checked={guideFormData.interests.includes('venue-selection')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Venue Selection</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="vendor-management"
                      checked={guideFormData.interests.includes('vendor-management')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Vendor Management</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="timeline-planning"
                      checked={guideFormData.interests.includes('timeline-planning')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Timeline Planning</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="design-decor"
                      checked={guideFormData.interests.includes('design-decor')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Design & Decor</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="interests"
                      value="day-coordination"
                      checked={guideFormData.interests.includes('day-coordination')}
                      onChange={handleGuideInputChange}
                      className="mr-3"
                    />
                    <span className="text-sm text-gray-700">Day-of Coordination</span>
                  </label>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">What's included in your free guide:</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• 12-month wedding planning timeline</li>
                  <li>• Budget planning worksheets and templates</li>
                  <li>• Vendor selection checklists</li>
                  <li>• Design inspiration and style guides</li>
                  <li>• Day-of coordination timeline template</li>
                  <li>• Emergency planning kit checklist</li>
                </ul>
              </div>

              {downloadMessage && (
                <div className={`p-4 rounded-lg ${downloadMessage.includes('Thank you') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {downloadMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isDownloading}
                  className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer font-medium disabled:opacity-50"
                >
                  {isDownloading ? 'Sending Guide...' : 'Download Free Guide'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowGuideModal(false)}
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
                  {/* Entertainment and Catering options removed from quote modal per request */}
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
