import React, { useEffect, useState } from 'react';
import { usePhotoStore, type PortfolioItem } from '../services/photoStore';
import { AdminPanelModal } from './AdminPanelModal';

export const PhotographyStudio: React.FC = () => {
  const [activePage, setActivePage] = useState<'home' | 'packages' | 'product' | 'album-design' | 'frames'>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const activePortfolioFilter = 'All';
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null);

  const handleNavPage = (page: 'home' | 'packages' | 'product' | 'album-design' | 'frames') => {
    setActivePage(page);
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToContact = () => {
    setActivePage('home');
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  // Connect to Photo Store with real-time BroadcastChannel sync
  const {
    portfolio,
    services,
    blogPosts,
    inquiries,
    addPhoto,
    updatePhoto,
    deletePhoto,
    updateServiceCover,
    updateBlogPostCover,
    addInquiry,
    removeInquiry,
    resetAll
  } = usePhotoStore();

  // Contact Form state
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formService, setFormService] = useState('Candid Wedding Photography & Videography');
  const [formEventDate, setFormEventDate] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formConsent, setFormConsent] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFirstName.trim() || !formLastName.trim() || !formEmail.trim() || !formPhone.trim()) {
      alert('Please fill in all required fields marked with *');
      return;
    }
    addInquiry({
      firstName: formFirstName,
      lastName: formLastName,
      email: formEmail,
      phone: formPhone,
      service: formService,
      eventDate: formEventDate,
      message: formMessage,
      consent: formConsent
    });
    setFormSubmitted(true);
    setFormFirstName('');
    setFormLastName('');
    setFormEmail('');
    setFormPhone('');
    setFormEventDate('');
    setFormMessage('');
    setTimeout(() => setFormSubmitted(false), 6000);
  };

  const heroSlides = [
    {
      title: 'Traditional Wedding Photography',
      image: '/images/hero_1.jpg'
    },
    {
      title: 'Family Portrait Photography',
      image: '/images/hero_2.jpg'
    },
    {
      title: 'Prewedding & Couple Photography',
      image: '/images/hero_3.jpg'
    },
    {
      title: 'Bridal & Editorial Photography',
      image: '/images/hero_4.jpg'
    }
  ];
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceClick = (serviceId: string) => {
    setIsServicesDropdownOpen(false);
    const element = document.getElementById(serviceId) || document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredPortfolio = portfolio.filter(item => {
    if (activePortfolioFilter === 'All') return true;
    if (activePortfolioFilter === 'Corporate') return item.category === 'Corporate' || item.category === 'Branding';
    return item.category === activePortfolioFilter;
  });

  return (
    <div className="bg-background text-on-background font-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-surface-container-lowest dark:bg-inverse-surface border-b border-outline-variant dark:border-secondary sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-2.5 max-w-container-max mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavPage('home')}>
            <img 
              src="/images/dreamlenz_logo.png" 
              alt="DreamLenz Photography" 
              decoding="async"
              fetchPriority="high"
              className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-105" 
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => handleNavPage('home')}
              className={`font-label-lg text-label-lg uppercase tracking-widest transition-colors pb-1 ${
                activePage === 'home' 
                  ? 'text-primary dark:text-primary-fixed border-b-2 border-primary font-bold' 
                  : 'text-on-surface-variant dark:text-surface-variant hover:text-primary'
              }`}
            >
              Home
            </button>

            {/* Services Dropdown in Navbar */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button 
                onClick={() => {
                  handleNavPage('home');
                  setIsServicesDropdownOpen(!isServicesDropdownOpen);
                }}
                className="font-label-lg text-label-lg uppercase tracking-widest text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors flex items-center gap-1 py-2"
              >
                Services
                <span className="material-symbols-outlined text-sm transition-transform duration-200 group-hover:rotate-180">
                  expand_more
                </span>
              </button>

              {/* Dropdown Menu featuring all 9 services */}
              {isServicesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-inverse-surface shadow-2xl border border-outline-variant rounded-lg py-2 z-50 animate-fadeIn">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        handleNavPage('home');
                        handleServiceClick(service.id);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-label-lg tracking-wider text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-between group/item"
                    >
                      <span>{service.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNavPage('packages')}
              className={`font-label-lg text-label-lg uppercase tracking-widest transition-colors pb-1 ${
                activePage === 'packages' 
                  ? 'text-primary dark:text-primary-fixed border-b-2 border-primary font-bold' 
                  : 'text-on-surface-variant dark:text-surface-variant hover:text-primary'
              }`}
            >
              Packages
            </button>

            <button 
              onClick={() => handleNavPage('product')}
              className={`font-label-lg text-label-lg uppercase tracking-widest transition-colors pb-1 ${
                activePage === 'product' 
                  ? 'text-primary dark:text-primary-fixed border-b-2 border-primary font-bold' 
                  : 'text-on-surface-variant dark:text-surface-variant hover:text-primary'
              }`}
            >
              Our Product
            </button>

            <button 
              onClick={() => handleNavPage('album-design')}
              className={`font-label-lg text-label-lg uppercase tracking-widest transition-colors pb-1 ${
                activePage === 'album-design' 
                  ? 'text-primary dark:text-primary-fixed border-b-2 border-primary font-bold' 
                  : 'text-on-surface-variant dark:text-surface-variant hover:text-primary'
              }`}
            >
              Album Design
            </button>

            <button 
              onClick={() => handleNavPage('frames')}
              className={`font-label-lg text-label-lg uppercase tracking-widest transition-colors pb-1 ${
                activePage === 'frames' 
                  ? 'text-primary dark:text-primary-fixed border-b-2 border-primary font-bold' 
                  : 'text-on-surface-variant dark:text-surface-variant hover:text-primary'
              }`}
            >
              Frames
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#contact"
              onClick={scrollToContact}
              className="bg-primary text-on-primary px-6 py-2 uppercase font-label-lg tracking-widest transition-all hover:bg-primary/90 scale-95 hover:scale-100 duration-200 ease-in-out rounded hidden sm:inline-block"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={scrollToContact}
              className="bg-[#b59a5a] text-white px-3.5 py-2 sm:px-5 uppercase font-label-lg text-[11px] sm:text-xs tracking-widest transition-all hover:bg-[#a38747] rounded shadow-sm"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-on-surface-variant dark:text-surface-variant hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              <span className="material-symbols-outlined text-2xl">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-outline-variant dark:border-secondary bg-surface-container-lowest dark:bg-inverse-surface px-margin-mobile py-4 space-y-2 animate-fadeIn">
            <button
              onClick={() => handleNavPage('home')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest transition-colors ${
                activePage === 'home'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary'
              }`}
            >
              Home
            </button>

            <div>
              <button
                type="button"
                onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary transition-colors"
              >
                <span>Services</span>
                <span className={`material-symbols-outlined text-base transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`}>
                  expand_more
                </span>
              </button>
              {isMobileServicesOpen && (
                <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-primary/30 ml-3 mt-1">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        handleNavPage('home');
                        handleServiceClick(service.id);
                      }}
                      className="w-full text-left px-3 py-2 rounded text-xs font-label-lg tracking-wider text-on-surface-variant dark:text-surface-variant hover:bg-primary/10 hover:text-primary transition-colors"
                    >
                      {service.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavPage('packages')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest transition-colors ${
                activePage === 'packages'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary'
              }`}
            >
              Packages
            </button>

            <button
              onClick={() => handleNavPage('product')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest transition-colors ${
                activePage === 'product'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary'
              }`}
            >
              Our Product
            </button>

            <button
              onClick={() => handleNavPage('album-design')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest transition-colors ${
                activePage === 'album-design'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary'
              }`}
            >
              Album Design
            </button>

            <button
              onClick={() => handleNavPage('frames')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-label-lg text-xs uppercase tracking-widest transition-colors ${
                activePage === 'frames'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant dark:text-surface-variant hover:bg-primary/5 hover:text-primary'
              }`}
            >
              Frames
            </button>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={scrollToContact}
                className="block w-full text-center bg-[#b59a5a] text-white px-6 py-2.5 uppercase font-label-lg text-xs tracking-widest rounded hover:bg-[#a38747] transition-colors shadow-sm"
              >
                Book Now
              </button>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="block w-full text-center bg-primary text-on-primary px-6 py-2.5 uppercase font-label-lg text-xs tracking-widest rounded hover:bg-primary/90 transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {activePage === 'packages' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">photo_camera</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Packages</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading DreamLenz Photography Packages & Collection Showcase...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'album-design' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">auto_stories</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Album Design</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading DreamLenz Album Design & Custom Layout Showcase...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'frames' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">filter_frames</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Frames</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading DreamLenz Premium Photo Frames & Wall Art Collection...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'product' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">camera</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Our Product</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading Our Product Showcase & Premium Handcrafted Albums...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'album-design' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">auto_stories</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Album Design</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading DreamLenz Album Design & Custom Layout Showcase...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'frames' && (
        <main className="bg-white min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-32 animate-fadeIn">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-[#b59a5a]/20 border-t-[#b59a5a] rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-[#b59a5a]">
              <span className="material-symbols-outlined text-3xl animate-pulse">filter_frames</span>
            </div>
          </div>
          <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl text-neutral-800 font-normal mb-4">Frames</h1>
          <p className="text-neutral-500 font-body-md text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Loading DreamLenz Premium Photo Frames & Wall Art Collection...
          </p>
          <button 
            onClick={() => handleNavPage('home')}
            className="bg-[#b59a5a] text-white hover:bg-[#a38747] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Back to Home
          </button>
        </main>
      )}

      {activePage === 'home' && (
        <main>
        {/* Hero Section */}
        <section id="home" className="relative h-[90vh] overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0">
            {heroSlides.map((slide, idx) => (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'low'}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  idx === currentHeroIndex ? 'opacity-100 scale-105 z-0' : 'opacity-0 scale-100 -z-10'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-black/20 z-10" />
          </div>

          <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-20 flex flex-col justify-between h-full pt-28 pb-20 pointer-events-none">
            {/* Top Right Title per Slide */}
            <div className="text-right ml-auto max-w-2xl pointer-events-auto">
              <h2 
                key={currentHeroIndex} 
                className="font-['Satisfy'] text-4xl sm:text-6xl md:text-7xl text-[#d4af37] font-bold tracking-wide drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] transition-all duration-700 animate-fadeIn"
              >
                {heroSlides[currentHeroIndex].title}
              </h2>
            </div>

            {/* Lower Bottom Right ENQUIRE AND BOOK button */}
            <div className="text-right ml-auto mt-auto mb-4 sm:mb-8 pointer-events-auto">
              <a
                href="#services"
                className="inline-block border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-neutral-950 font-['Montserrat'] uppercase tracking-widest text-xs sm:text-sm px-6 py-3 transition-all duration-300 font-bold rounded shadow-2xl backdrop-blur-xs bg-black/20"
              >
                ENQUIRE AND BOOK
              </a>
            </div>
          </div>

          {/* Slide Indicator Dots */}
          <div className="absolute bottom-12 left-margin-mobile md:left-margin-desktop z-20 flex items-center gap-3">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroIndex(idx)}
                className={`h-2.5 transition-all duration-300 rounded-full ${
                  idx === currentHeroIndex ? 'w-8 bg-[#d4af37]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </section>

        {/* Studio Philosophy / Introduction Section */}
        <section className="py-20 px-margin-mobile md:px-margin-desktop bg-white text-on-surface">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Gold Camera Icon Badge */}
            <div className="w-14 h-14 bg-[#b59a5a] text-white rounded-lg mx-auto flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-3xl">photo_camera</span>
            </div>

            {/* Main Headline */}
            <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl md:text-4xl leading-snug text-neutral-800 font-medium max-w-3xl mx-auto">
              Photos speak volumes about not just that captured moment <br className="hidden md:block" />
              but about that entire occasion
            </h2>

            {/* Two Column Paragraphs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-neutral-600 font-body-md text-left text-sm md:text-base leading-relaxed pt-2">
              <p>
                The people who came together and the joy that was shared. Photography is a divine invention to mankind and the DreamLenz India team takes their craft seriously. Touted as one of the best photographers in Chennai, DreamLenz India offers
              </p>
              <p>
                a variety of services like candid wedding photography, pre-wedding photography, classical dance photoshoots, family portrait photography, maternity photoshoots, kids photoshoots and alliance photography.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Service Showcase Cards (3 Columns with 4x2 Mini Gallery Grid) */}
        <section className="pb-20 pt-4 px-margin-mobile md:px-margin-desktop bg-white">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Candid Wedding */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-8 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-medium mb-6 min-h-[64px] flex items-center justify-center leading-snug">
                  Candid Wedding Photography &amp; Videography
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Wedding thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-sm leading-relaxed mb-6 px-1">
                  DreamLenz photographers have a unique eye for capturing tears, yawns, and laughter in great Indian weddings
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-2 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-xs uppercase tracking-widest px-6 py-3 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            {/* Card 2: Maternity Photoshoot */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-8 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-medium mb-6 min-h-[64px] flex items-center justify-center leading-snug">
                  Maternity Photoshoot
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Maternity thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-sm leading-relaxed mb-6 px-1">
                  Documenting a magical phase of parenthood is a happy and cherished moment at DreamLenz with quirky concepts.
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-2 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-xs uppercase tracking-widest px-6 py-3 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>

            {/* Card 3: Classical Dance Photography */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-8 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-medium mb-6 min-h-[64px] flex items-center justify-center leading-snug">
                  Classical Dance Photography
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Dance thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-sm leading-relaxed mb-6 px-1">
                  DreamLenz carved a niche with their 15 plus years of experience honing their craft of classical dance photography in the city
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-2 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-xs uppercase tracking-widest px-6 py-3 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>

          {/* Second Row: 4 Column Cards (Kids, Alliance, Business, Family) */}
          <div className="max-w-container-max mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {/* Card 1: Kids Portrait */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-6 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-neutral-800 font-medium mb-6 min-h-[56px] flex items-center justify-center leading-snug">
                  Kids Portrait Photoshoot
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Kids thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-xs leading-relaxed mb-6 px-1">
                  The boundless energy of children and their sweet smiles are joyfully welcomed and captured at our exclusive studio floor
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-1.5 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-[11px] uppercase tracking-widest px-5 py-2.5 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </a>
            </div>

            {/* Card 2: Alliance Photography */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-6 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-neutral-800 font-medium mb-6 min-h-[56px] flex items-center justify-center leading-snug">
                  Alliance Photography
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Alliance thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-xs leading-relaxed mb-6 px-1">
                  First impressions are best created with the right angles that accentuate the person's features well
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-1.5 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-[11px] uppercase tracking-widest px-5 py-2.5 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </a>
            </div>

            {/* Card 3: Business Portrait Photography */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-6 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-neutral-800 font-medium mb-6 min-h-[56px] flex items-center justify-center leading-snug">
                  Business Portrait Photography
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Business thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-xs leading-relaxed mb-6 px-1">
                  Business portraits call for a minimalistic but a powerful shot that highlights the feeling of administration
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-1.5 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-[11px] uppercase tracking-widest px-5 py-2.5 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </a>
            </div>

            {/* Card 4: Family Portrait Photography */}
            <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-xl p-6 flex flex-col justify-between items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-neutral-800 font-medium mb-6 min-h-[56px] flex items-center justify-center leading-snug">
                  Family Portrait Photography
                </h3>
                {/* 4x2 Thumbnail Grid (8 photos) */}
                <div className="grid grid-cols-4 gap-1.5 mb-6">
                  {[
                    'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=300&q=80',
                    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=300&q=80'
                  ].map((src, i) => (
                    <div key={i} className="aspect-square overflow-hidden rounded-xs bg-neutral-200">
                      <img src={src} alt="Family thumbnail" loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
                <p className="text-neutral-600 font-body-md text-xs leading-relaxed mb-6 px-1">
                  It feels heartwarming to look at the changes and additions of a family's life journey through portraits
                </p>
              </div>
              <a href="#portfolio" className="inline-flex items-center gap-1.5 bg-[#b59a5a] text-white hover:bg-[#a38747] font-label-md text-[11px] uppercase tracking-widest px-5 py-2.5 rounded transition-all font-bold shadow-sm">
                <span>VIEW PORTFOLIO</span>
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-choose" className="py-24 px-margin-mobile md:px-margin-desktop bg-white border-t border-neutral-100">
          <div className="max-w-container-max mx-auto text-center">
            <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-neutral-800 font-normal mb-16">
              Why Choose Us?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1: Creative Team */}
              <div className="bg-white border border-neutral-200/60 rounded-xl p-10 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
                <div className="text-[#b59a5a] mb-6">
                  <span className="material-symbols-outlined text-4xl">auto_awesome</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-normal mb-4">
                  Creative Team
                </h3>
                <p className="text-neutral-500 font-body-md text-sm leading-relaxed max-w-xs">
                  Every member has a keen eye and carries the DreamLenz aesthetic, and hence no moment goes amiss
                </p>
              </div>

              {/* Feature 2: Professional Approach */}
              <div className="bg-white border border-neutral-200/60 rounded-xl p-10 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
                <div className="text-[#b59a5a] mb-6">
                  <span className="material-symbols-outlined text-4xl">style</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-normal mb-4">
                  Professional Approach
                </h3>
                <p className="text-neutral-500 font-body-md text-sm leading-relaxed max-w-xs">
                  In this happiness industry, we bring a structure to our work and take the pains of planning away from our customers
                </p>
              </div>

              {/* Feature 3: Hand Holding */}
              <div className="bg-white border border-neutral-200/60 rounded-xl p-10 flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all duration-300">
                <div className="text-[#b59a5a] mb-6">
                  <span className="material-symbols-outlined text-4xl">eco</span>
                </div>
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-normal mb-4">
                  Hand Holding
                </h3>
                <p className="text-neutral-500 font-body-md text-sm leading-relaxed max-w-xs">
                  It matters a bit more if what you think is exactly what we plan to provide, the feeling is sweet right? Come, experience this with us
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Bento Section (DYNAMICALLY UPDATED BY ADMIN) */}
        <section id="portfolio" className="bg-[#121212] py-20">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-12">
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-white font-normal">Recent Photoshoots</h2>
            </div>

            {/* Bento / Dynamic Grid with Admin Updated Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredPortfolio.length === 0 ? (
                <div className="col-span-full py-16 text-center text-neutral-400">
                  <span className="material-symbols-outlined text-5xl mb-2">photo_library</span>
                  <p>No photos in "{activePortfolioFilter}" category yet.</p>
                </div>
              ) : (
                filteredPortfolio.map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setLightboxImage(item)}
                    className={`gallery-item relative overflow-hidden group rounded-lg ${item.gridClass || 'aspect-[3/4]'} bg-neutral-900 border border-outline-variant/30 cursor-pointer shadow-lg`}
                  >
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.title} 
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950 flex flex-col items-center justify-center text-center p-6 min-h-[180px]">
                        <span className="material-symbols-outlined text-4xl text-primary-fixed/60 mb-2 group-hover:scale-110 transition-transform">photo_camera</span>
                        <span className="font-label-lg text-xs font-bold uppercase tracking-[0.25em] text-surface-variant">PHOTO SOON</span>
                      </div>
                    )}

                    <div className="gallery-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                      <span className="text-amber-400 font-label-md uppercase tracking-widest mb-1 text-xs font-bold">{item.category}</span>
                      <h4 className="text-surface-container-lowest font-headline-sm text-headline-sm font-semibold">{item.title}</h4>
                      <span className="text-[10px] text-white/60 mt-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">zoom_in</span> Click to view full image
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Explore services CTA */}
            <div className="mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#services" className="group inline-flex items-center space-x-3 text-primary-fixed font-label-lg text-label-lg uppercase tracking-widest border border-primary/30 px-8 py-4 hover:bg-primary/10 transition-all rounded">
                <span>Explore Specialized Services</span>
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </section>

        {/* Our Recent Posts / Blog Section */}
        <section id="blogs" className="py-24 px-margin-mobile md:px-margin-desktop bg-[#FAF8F5]">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-neutral-800 font-normal">
                Our Recent Posts
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {blogPosts.map((blog) => (
                <div 
                  key={blog.id} 
                  className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-neutral-100 relative group">
                      <img 
                        src={blog.imageUrl} 
                        alt={blog.title} 
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div className="p-8 text-center">
                      <h3 className="font-['Playfair_Display'] text-lg sm:text-xl text-[#b59a5a] font-normal mb-4 leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-neutral-600 font-body-md text-xs sm:text-sm leading-relaxed mb-6">
                        {blog.description}
                      </p>
                    </div>
                  </div>

                  <div className="pb-8 text-center mt-auto">
                    <a 
                      href={blog.readMoreUrl || "#contact"} 
                      className="text-[#b59a5a] hover:text-[#937b42] font-label-md text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1 transition-colors"
                    >
                      <span>READ MORE »</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* Contact Form & Google Map Section */}
        <section id="contact" className="py-24 px-margin-mobile md:px-margin-desktop bg-white text-neutral-800 border-t border-neutral-200">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Form (Submit your queries?) */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-['Playfair_Display'] text-3xl sm:text-4xl text-neutral-800 font-normal mb-2">
                  Submit your queries?
                </h2>
              </div>

              {formSubmitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg text-sm flex items-center gap-3">
                  <span className="material-symbols-outlined text-emerald-600 text-2xl">check_circle</span>
                  <div>
                    <p className="font-bold">Thank you for reaching out!</p>
                    <p className="text-xs text-emerald-700">Your query has been submitted. We will contact you shortly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      First Name <span className="text-amber-700">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formFirstName}
                      onChange={(e) => setFormFirstName(e.target.value)}
                      placeholder="e.g. Karthick"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#b59a5a]"
                    />
                  </div>

                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      Last Name <span className="text-amber-700">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formLastName}
                      onChange={(e) => setFormLastName(e.target.value)}
                      placeholder="e.g. Kumar"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#b59a5a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      Email Address <span className="text-amber-700">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="e.g. karthik@gmail.com"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#b59a5a]"
                    />
                  </div>

                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      Phone Number <span className="text-amber-700">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="e.g. +919840984098"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#b59a5a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      Required Service <span className="text-amber-700">*</span>
                    </label>
                    <select
                      value={formService}
                      onChange={(e) => setFormService(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 focus:outline-none focus:border-[#b59a5a]"
                    >
                      <option value="Candid Wedding Photography & Videography">Candid Wedding Photography & Videography</option>
                      <option value="Business Portrait Photography">Business Portrait Photography</option>
                      <option value="Maternity Photoshoot">Maternity Photoshoot</option>
                      <option value="Alliance Photography">Alliance Photography</option>
                      <option value="Kids Photoshoot">Kids Photoshoot</option>
                      <option value="Classical Dance Photography">Classical Dance Photography</option>
                      <option value="Family Portrait Photography">Family Portrait Photography</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                      Event Date <span className="text-amber-700">*</span>
                    </label>
                    <input
                      type="date"
                      value={formEventDate}
                      onChange={(e) => setFormEventDate(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 focus:outline-none focus:border-[#b59a5a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-['Playfair_Display'] text-sm text-neutral-800 mb-1.5">
                    Message <span className="text-amber-700">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="event details or any special requirements?"
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-neutral-200 rounded text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#b59a5a]"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formConsent}
                    onChange={(e) => setFormConsent(e.target.checked)}
                    className="mt-1 accent-[#b59a5a]"
                  />
                  <label htmlFor="consent" className="font-['Playfair_Display'] text-xs sm:text-sm text-neutral-700 leading-relaxed cursor-pointer">
                    By submitting this form, you consent to being contacted via direct call, email, or WhatsApp message.
                  </label>
                </div>

                {/* reCAPTCHA Badge */}
                <div className="inline-flex items-center shadow-xs border border-neutral-200 rounded overflow-hidden">
                  <div className="bg-[#1a73e8] text-white px-4 py-2.5 text-xs font-bold font-sans">
                    protected by reCAPTCHA
                  </div>
                  <div className="bg-[#f1f3f4] px-3 py-2.5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-neutral-600 text-xl">sync</span>
                  </div>
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    className="w-full bg-[#b59a5a] text-white hover:bg-[#a38747] font-bold py-4 px-8 uppercase text-sm tracking-widest rounded transition-all duration-300 shadow-md"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>

            {/* Right Column: Google Map Embed & Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#FAF8F5] border border-neutral-200/80 rounded-2xl p-6 space-y-6 shadow-xs">
                <h3 className="font-['Playfair_Display'] text-2xl text-neutral-800 font-normal">
                  Find Our Studio
                </h3>
                
                {/* Google Map Embed */}
                <div className="w-full h-80 rounded-xl overflow-hidden shadow-inner border border-neutral-300 relative bg-neutral-200">
                  <iframe
                    title="DreamLenz Studio Location Map"
                    src="https://maps.google.com/maps?q=Kattumavadi,Tamil+Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  ></iframe>
                </div>

                <div className="space-y-4 pt-2 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#b59a5a] text-xl mt-0.5">location_on</span>
                    <div>
                      <p className="font-bold text-neutral-900">DreamLenz Photography Studio</p>
                      <p className="text-neutral-600">Main Road, Kattumavadi, Tamil Nadu 614630</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#b59a5a] text-xl">call</span>
                    <div>
                      <p className="text-neutral-800 font-semibold">+91 63806 97758 / +91 96559 88397</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#b59a5a] text-xl">mail</span>
                    <div>
                      <p className="text-neutral-800 font-semibold">dreamlens@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
      )}

      {/* Footer */}
      <footer className="bg-[#111111] text-white border-t border-neutral-800">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Column 1: Logo & Socials & Copyright */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <img
                  src="/images/dreamlenz_logo.png"
                  alt="DreamLenz Photography"
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-auto object-contain"
                  style={{ filter: 'invert(1) hue-rotate(180deg) brightness(1.1)', mixBlendMode: 'screen' }}
                />
                
                {/* Social Icons Bar */}
                <div className="flex items-center gap-2">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-[#b59a5a] text-black hover:bg-amber-400 transition-colors flex items-center justify-center rounded-xs text-sm">
                    <span className="material-symbols-outlined text-base">photo_camera</span>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-[#b59a5a] text-black hover:bg-amber-400 transition-colors flex items-center justify-center rounded-xs text-sm">
                    <span className="material-symbols-outlined text-base">share</span>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-[#b59a5a] text-black hover:bg-amber-400 transition-colors flex items-center justify-center rounded-xs text-sm">
                    <span className="material-symbols-outlined text-base">play_circle</span>
                  </a>
                  <a href="mailto:dreamlens@gmail.com" className="w-8 h-8 bg-[#b59a5a] text-black hover:bg-amber-400 transition-colors flex items-center justify-center rounded-xs text-sm">
                    <span className="material-symbols-outlined text-base">mail</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <p className="text-xs text-neutral-400 font-body-md leading-relaxed">
                  Copyright © 2026. DreamLenz.<br />
                  Professional Photography
                </p>
                <button
                  onClick={() => setIsAdminOpen(true)}
                  aria-label="Admin Portal"
                  className="text-[10px] text-[#111111] hover:text-neutral-500 transition-colors cursor-pointer select-none"
                >
                  Admin
                </button>
              </div>
            </div>

            {/* Column 2: Our Services */}
            <div>
              <h3 className="font-['Playfair_Display'] text-xl text-[#b59a5a] font-normal mb-4 pb-2 border-b border-neutral-800">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-xs text-neutral-300">
                {[
                  'Candid Wedding Photography & Videography',
                  'Business Portrait Photography',
                  'Maternity Photoshoot',
                  'Alliance Photography',
                  'Kids Photoshoot',
                  'Classical Dance Photography',
                  'Family Portrait Photography'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 hover:text-[#b59a5a] transition-colors cursor-pointer">
                    <span className="text-[#b59a5a] text-xs">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links & Contact Info */}
            <div className="space-y-6">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#b59a5a] font-normal mb-4 pb-2 border-b border-neutral-800">
                  Quick Links
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-center gap-2 hover:text-[#b59a5a] transition-colors cursor-pointer" onClick={() => handleNavPage('product')}>
                    <span className="text-[#b59a5a] text-xs">›</span>
                    <span>Our Product</span>
                  </li>
                  <li className="flex items-center gap-2 hover:text-[#b59a5a] transition-colors cursor-pointer" onClick={() => { handleNavPage('home'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }}>
                    <span className="text-[#b59a5a] text-xs">›</span>
                    <span>Contact Us</span>
                  </li>
                  <li className="flex items-center gap-2 hover:text-[#b59a5a] transition-colors cursor-pointer" onClick={() => handleNavPage('packages')}>
                    <span className="text-[#b59a5a] text-xs">›</span>
                    <span>Packages</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2 border-t border-dashed border-neutral-800">
                <h3 className="font-['Playfair_Display'] text-xl text-[#b59a5a] font-normal mb-3">
                  Contact Information
                </h3>
                <div className="space-y-2 text-xs text-neutral-300">
                  <div className="flex items-center gap-2 font-bold text-white mb-1">
                    <span className="material-symbols-outlined text-sm text-[#b59a5a]">storefront</span>
                    <span>DreamLenz Studio</span>
                  </div>
                  <p className="flex items-center gap-2 text-neutral-400">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a]">call</span>
                    <span>+91 63806 97758</span>
                  </p>
                  <p className="flex items-center gap-2 text-neutral-400">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a]">call</span>
                    <span>+91 96559 88397</span>
                  </p>
                  <p className="flex items-start gap-2 text-neutral-400 leading-tight pt-1">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a] mt-0.5">location_on</span>
                    <span>Main Road, Kattumavadi, Tamil Nadu 614630</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Column 4: Contact Information (Branches) */}
            <div className="space-y-6">
              <div>
                <h3 className="font-['Playfair_Display'] text-xl text-[#b59a5a] font-normal mb-4 pb-2 border-b border-neutral-800">
                  Contact Information
                </h3>

                <div className="space-y-2 text-xs text-neutral-300 mb-6">
                  <div className="flex items-center gap-2 font-bold text-white mb-1">
                    <span className="material-symbols-outlined text-sm text-[#b59a5a]">storefront</span>
                    <span>DreamLenz (Kattumavadi)</span>
                  </div>
                  <p className="flex items-center gap-2 text-neutral-400">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a]">call</span>
                    <span>+91 63806 97758</span>
                  </p>
                  <p className="flex items-center gap-2 text-neutral-400">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a]">call</span>
                    <span>+91 96559 88397</span>
                  </p>
                  <p className="flex items-start gap-2 text-neutral-400 leading-tight pt-1">
                    <span className="material-symbols-outlined text-xs text-[#b59a5a] mt-0.5">location_on</span>
                    <span>Kattumavadi East, Pudukkottai District, Tamil Nadu</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="border-t border-neutral-800 py-4 text-center text-xs text-[#b59a5a] bg-[#0a0a0a]">
          Design & Developed by ARC PAIR STUDIO
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-[#25D366] text-white shadow-2xl hover:scale-110 transition-all duration-300 rounded-full flex items-center justify-center font-bold"
          title="Chat on WhatsApp"
          aria-label="WhatsApp"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-0.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </a>

        {/* Instagram Button */}
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-2xl hover:scale-110 transition-all duration-300 rounded-full flex items-center justify-center font-bold"
          title="Follow on Instagram"
          aria-label="Instagram"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </a>

        {/* Back to Top Button */}
        <button 
          onClick={scrollToTop}
          className={`p-3 bg-surface text-on-surface shadow-lg hover:bg-primary hover:text-white transition-all duration-300 rounded-full ${
            showBackToTop ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-90'
          }`}
          aria-label="Back to top"
        >
          <span className="material-symbols-outlined block">arrow_upward</span>
        </button>
      </div>

      {/* Admin Panel Modal */}
      <AdminPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        portfolio={portfolio}
        services={services}
        blogPosts={blogPosts}
        inquiries={inquiries}
        onAddPhoto={addPhoto}
        onUpdatePhoto={updatePhoto}
        onDeletePhoto={deletePhoto}
        onUpdateServiceCover={updateServiceCover}
        onUpdateBlogPostCover={updateBlogPostCover}
        onDeleteInquiry={removeInquiry}
        onResetAll={resetAll}
      />

      {/* Lightbox Photo Preview Modal */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-amber-400 p-2 text-xl font-bold flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-3xl">close</span> Close
            </button>
            <img 
              src={lightboxImage.imageUrl} 
              alt={lightboxImage.title}
              className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl border border-white/20" 
            />
            <div className="mt-4 text-center">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">{lightboxImage.category}</span>
              <h3 className="text-white text-xl font-bold">{lightboxImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
