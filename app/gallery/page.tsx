"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { getImageSequence } from "@/lib/imagePool";

const galleryHeroSubtitles = [
  "Moments captured, memories preserved forever",
  "Every picture tells your love story",
  "Capturing the magic of your special day",
];
const galleryHeroImages = getImageSequence(9, galleryHeroSubtitles.length);
const heroSlides = galleryHeroSubtitles.map((subtitle, index) => ({
  image: galleryHeroImages[index],
  subtitle,
}));

const galleryCategories = [
  {
    title: "Ceremonies",
    count: 45,
    images: getImageSequence(0, 4),
  },
  {
    title: "Receptions",
    count: 38,
    images: getImageSequence(4, 4),
  },
  {
    title: "Portraits",
    count: 52,
    images: getImageSequence(8, 4),
  },
  {
    title: "Details",
    count: 29,
    images: getImageSequence(12, 4),
  },
];

const photographyPackages = [
  {
    name: "Essential",
    price: "$2,500",
    duration: "6 hours",
    features: [
      "6 hours of wedding day coverage",
      "2 professional photographers",
      "300+ edited high-resolution images",
      "Online gallery with download access",
      "Engagement session included",
      "Basic photo editing and color correction",
    ],
    popular: false,
  },
  {
    name: "Premium",
    price: "$3,800",
    duration: "8 hours",
    features: [
      "8 hours of wedding day coverage",
      "2 professional photographers + assistant",
      "500+ edited high-resolution images",
      "Premium online gallery with sharing options",
      "Engagement session + bridal session",
      "Advanced photo editing and artistic enhancement",
      "USB drive with all images",
      "20 premium prints included",
    ],
    popular: true,
  },
  {
    name: "Luxury",
    price: "$5,200",
    duration: "10 hours",
    features: [
      "10 hours of wedding day coverage",
      "3 professional photographers + assistant",
      "700+ edited high-resolution images",
      "Luxury online gallery with slideshow",
      "Engagement + bridal + rehearsal sessions",
      "Premium editing with artistic enhancements",
      "USB drive + cloud storage backup",
      "50 premium prints + photo album",
      "Second shooter for ceremony backup",
      "Same-day sneak peek photos",
    ],
    popular: false,
  },
];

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

export default function Gallery() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [showPackagesModal, setShowPackagesModal] = useState(false);
  const [quoteFormData, setQuoteFormData] = useState<QuoteFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    weddingDate: "",
    venue: "",
    guestCount: "",
    services: [],
    budget: "",
    message: "",
  });
  const [isQuoteSubmitting, setIsQuoteSubmitting] = useState(false);
  const [quoteSubmitMessage, setQuoteSubmitMessage] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleQuoteSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsQuoteSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setQuoteSubmitMessage(
        "Your quote request has been submitted successfully! We'll send you a detailed proposal within 48 hours."
      );
      setQuoteFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        weddingDate: "",
        venue: "",
        guestCount: "",
        services: [],
        budget: "",
        message: "",
      });

      setTimeout(() => {
        setShowQuoteModal(false);
        setQuoteSubmitMessage("");
      }, 3000);
    } catch (error) {
      setQuoteSubmitMessage(
        "There was an error submitting your request. Please try again."
      );
    } finally {
      setIsQuoteSubmitting(false);
    }
  };

  const handleQuoteInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    // For checkbox inputs, cast to HTMLInputElement to access `checked`
    if ((e.target as HTMLInputElement).type === "checkbox") {
      const input = e.target as HTMLInputElement;
      const { name, value, checked } = input;
      setQuoteFormData((prev) => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter((service) => service !== value),
      }));
      return;
    }

    // For text/select/textarea inputs
    const target = e.target as
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement;
    const { name, value } = target;
    setQuoteFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const allImages = galleryCategories.flatMap((category) => category.images);
  const displayImages =
    selectedCategory === "All"
      ? allImages
      : galleryCategories.find((cat) => cat.title === selectedCategory)
          ?.images || [];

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
              <Link
                href="/"
                className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Home
              </Link>
              <Link
                href="/services"
                className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Services
              </Link>
              <Link
                href="/gallery"
                className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
              >
                Contact
              </Link>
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
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-6 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif leading-tight">
              Wedding Gallery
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
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentSlide ? "bg-white" : "bg-white/40"
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Gallery Categories Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Our Wedding Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive wedding photography portfolio showcasing
              the beauty and emotion of countless celebrations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {galleryCategories.map((category, index) => (
              <div
                key={index}
                className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative overflow-hidden rounded-lg mb-6">
                  <img
                    src={category.images[0]}
                    alt={category.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600">{category.count} photos</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Filter and Images */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {/* Category filters removed — only 'All' retained and hidden so gallery shows all images */}
            <button
              key="All"
              onClick={() => setSelectedCategory("All")}
              className="hidden"
              aria-hidden="true"
            >
              All
            </button>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayImages.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <i className="ri-eye-line text-white text-3xl"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Wedding Stories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Featured Wedding Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover some of our most memorable weddings and the unique
              stories behind each celebration
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            <article className="group">
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=elegant%20garden%20wedding%20story%2C%20romantic%20outdoor%20wedding%20celebration%2C%20beautiful%20couple%20in%20garden%20venue%2C%20sophisticated%20wedding%20photography%2C%20luxury%20garden%20wedding%20documentation&width=600&height=400&seq=story-1&orientation=landscape"
                  alt="Sarah & Michael's Garden Wedding"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Sarah & Michael's Garden Wedding
              </h3>
              <p className="text-gray-600 mb-4">
                A romantic celebration surrounded by blooming flowers and fairy
                lights, creating the perfect intimate atmosphere for their
                special day.
              </p>
              <div className="text-sm text-gray-500">
                Garden Venue • 120 Guests • Summer 2023
              </div>
            </article>

            <article className="group">
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=elegant%20beach%20wedding%20story%2C%20romantic%20seaside%20wedding%20celebration%2C%20beautiful%20couple%20on%20beach%2C%20sophisticated%20coastal%20wedding%20photography%2C%20luxury%20beach%20wedding%20documentation&width=600&height=400&seq=story-2&orientation=landscape"
                  alt="Emma & David's Beach Wedding"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Emma & David's Beach Wedding
              </h3>
              <p className="text-gray-600 mb-4">
                A breathtaking seaside ceremony with the ocean breeze and golden
                sunset creating an unforgettable backdrop for their vows.
              </p>
              <div className="text-sm text-gray-500">
                Beach Venue • 80 Guests • Autumn 2023
              </div>
            </article>

            <article className="group">
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=elegant%20ballroom%20wedding%20story%2C%20romantic%20indoor%20wedding%20celebration%2C%20beautiful%20couple%20in%20luxury%20venue%2C%20sophisticated%20ballroom%20wedding%20photography%2C%20luxury%20indoor%20wedding%20documentation&width=600&height=400&seq=story-3&orientation=landscape"
                  alt="Lisa & James' Ballroom Wedding"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500 object-top"
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Lisa & James' Ballroom Wedding
              </h3>
              <p className="text-gray-600 mb-4">
                An elegant ballroom celebration featuring crystal chandeliers,
                flowing drapes, and a grand reception that felt like a
                fairytale.
              </p>
              <div className="text-sm text-gray-500">
                Luxury Hotel • 200 Guests • Winter 2023
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                500+
              </div>
              <div className="text-lg text-gray-600">Weddings Captured</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                15,000+
              </div>
              <div className="text-lg text-gray-600">Photos Delivered</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                13
              </div>
              <div className="text-lg text-gray-600">Years Experience</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                100%
              </div>
              <div className="text-lg text-gray-600">Happy Couples</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Ready to Create Your Wedding Gallery?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Let us capture the magic of your special day with our professional
            wedding photography services. Every moment, every emotion,
            beautifully preserved forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowQuoteModal(true)}
              className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer font-medium"
            >
              Book Photography Session
            </button>
          </div>
        </div>
      </section>

      {/* Photography Packages Modal */}
      {showPackagesModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-serif text-gray-900">
                  Photography Packages
                </h2>
                <button
                  onClick={() => setShowPackagesModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-600"></i>
                </button>
              </div>
              <p className="text-gray-600 mt-2">
                Choose the perfect photography package for your special day. All
                packages include professional editing and high-resolution
                digital delivery.
              </p>
            </div>

            <div className="p-6">
              <div className="grid md:grid-cols-3 gap-8">
                {photographyPackages.map((pkg, index) => (
                  <div
                    key={index}
                    className={`relative border-2 rounded-lg p-8 ${
                      pkg.popular
                        ? "border-gray-900 bg-gray-50"
                        : "border-gray-200"
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {pkg.name}
                      </h3>
                      <div className="text-4xl font-bold text-gray-900 mb-2">
                        {pkg.price}
                      </div>
                      <div className="text-gray-600">
                        {pkg.duration} coverage
                      </div>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                            <i className="ri-check-line text-green-600 text-sm"></i>
                          </div>
                          <span className="text-gray-700 text-sm leading-relaxed">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => {
                        setShowPackagesModal(false);
                        setShowQuoteModal(true);
                      }}
                      className={`w-full py-3 px-6 rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        pkg.popular
                          ? "bg-gray-900 text-white hover:bg-gray-800"
                          : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      Select This Package
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <div className="bg-gray-50 p-8 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Not sure which package is right for you?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Our photography experts are here to help you choose the
                    perfect package based on your wedding size, timeline, and
                    specific needs.
                  </p>
                  <button
                    onClick={() => {
                      setShowPackagesModal(false);
                      setShowQuoteModal(true);
                    }}
                    className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer font-medium"
                  >
                    Get Custom Quote
                  </button>
                </div>
              </div>

              <div className="mt-8 grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-camera-line text-2xl text-gray-700"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Professional Equipment
                  </h4>
                  <p className="text-gray-600 text-sm">
                    We use the latest professional cameras and lenses to ensure
                    stunning image quality in any lighting condition.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-time-line text-2xl text-gray-700"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Fast Delivery
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Receive your edited photos within 2-4 weeks, with sneak peek
                    images delivered within 48 hours.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-cloud-line text-2xl text-gray-700"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Secure Storage
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Your photos are safely backed up in multiple locations and
                    available in your online gallery for years.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-heart-line text-2xl text-gray-700"></i>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Personalized Service
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Every couple is unique, and we tailor our approach to match
                    your style and capture your love story authentically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-serif text-gray-900">
                  Get Your Wedding Quote
                </h2>
                <button
                  onClick={() => setShowQuoteModal(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-xl text-gray-600"></i>
                </button>
              </div>
              <p className="text-gray-600 mt-2">
                Tell us about your dream wedding and we'll provide a
                personalized quote within 48 hours.
              </p>
            </div>

            <form
              onSubmit={handleQuoteSubmit}
              id="quote-form"
              className="p-6 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Wedding Date *
                  </label>
                  <input
                    type="date"
                    name="weddingDate"
                    value={quoteFormData.weddingDate}
                    onChange={handleQuoteInputChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guest Count *
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Venue/Location
                  </label>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range
                  </label>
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
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Services Needed * (Select all that apply)
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="planning"
                      checked={quoteFormData.services.includes("planning")}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">
                        Wedding Planning
                      </div>
                      <div className="text-sm text-gray-600">
                        Full service coordination
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="photography"
                      checked={quoteFormData.services.includes("photography")}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">
                        Photography
                      </div>
                      <div className="text-sm text-gray-600">
                        Professional wedding photos
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="entertainment"
                      checked={quoteFormData.services.includes("entertainment")}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">
                        Entertainment
                      </div>
                      <div className="text-sm text-gray-600">
                        DJ and music services
                      </div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="checkbox"
                      name="services"
                      value="catering"
                      checked={quoteFormData.services.includes("catering")}
                      onChange={handleQuoteInputChange}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium text-gray-900">Catering</div>
                      <div className="text-sm text-gray-600">
                        Food and beverage service
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Details
                </label>
                <textarea
                  name="message"
                  value={quoteFormData.message}
                  onChange={handleQuoteInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent text-sm"
                  placeholder="Tell us about your wedding vision, special requirements, or any questions..."
                ></textarea>
                <p className="text-xs text-gray-500 mt-1">
                  Maximum 500 characters
                </p>
              </div>

              {quoteSubmitMessage && (
                <div
                  className={`p-4 rounded-lg ${
                    quoteSubmitMessage.includes("successfully")
                      ? "bg-green-50 text-green-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >
                  {quoteSubmitMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="submit"
                  disabled={isQuoteSubmitting}
                  className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap cursor-pointer font-medium disabled:opacity-50"
                >
                  {isQuoteSubmitting ? "Submitting..." : "Request Quote"}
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
                Creating unforgettable wedding experiences with passion,
                creativity, and attention to every detail.
              </p>
              <div className="flex space-x-4 mt-6">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  <i className="ri-facebook-fill"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  <i className="ri-instagram-line"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer"
                >
                  <i className="ri-twitter-fill"></i>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Wedding Planning
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Photography
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Entertainment
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Catering
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Our Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>(555) 123-4567</li>
                <li>hello@weddings.com</li>
                <li>
                  123 Wedding Avenue
                  <br />
                  Love City, LC 12345
                </li>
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
