import React, { useEffect, useState } from 'react';
import { usePhotoStore, type PortfolioItem } from '../services/photoStore';
import { AdminPanelModal } from './AdminPanelModal';

export const PhotographyStudio: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState<string>('All');
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null);

  // Connect to Photo Store with real-time BroadcastChannel sync
  const {
    portfolio,
    services,
    addPhoto,
    updatePhoto,
    deletePhoto,
    updateServiceCover,
    resetAll
  } = usePhotoStore();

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
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer py-1" onClick={scrollToTop}>
            <img 
              src="/images/dreamlenz_logo.png" 
              alt="DreamLenz Photography" 
              className="h-14 md:h-18 w-auto object-contain transition-transform duration-300 hover:scale-105" 
            />
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a className="font-label-lg text-label-lg uppercase tracking-widest text-primary dark:text-primary-fixed border-b-2 border-primary pb-1" href="#home">Home</a>

            {/* Services Dropdown in Navbar */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsServicesDropdownOpen(true)}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button 
                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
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
                      onClick={() => handleServiceClick(service.id)}
                      className="w-full text-left px-4 py-2.5 text-xs font-label-lg tracking-wider text-on-surface hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-between group/item"
                    >
                      <span>{service.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a className="font-label-lg text-label-lg uppercase tracking-widest text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#portfolio">Portfolio</a>
            <a className="font-label-lg text-label-lg uppercase tracking-widest text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#why-choose">Professional</a>
            <a className="font-label-lg text-label-lg uppercase tracking-widest text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#contact">Blogs</a>
          </div>

          <div className="flex items-center gap-3">
            {/* Admin Panel Launch Button */}
            <button
              onClick={() => setIsAdminOpen(true)}
              className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-4 py-2 uppercase font-label-md tracking-wider text-xs transition-all hover:bg-amber-500 hover:text-neutral-950 font-bold rounded flex items-center gap-1.5"
              title="Admin Portal - Update Photos"
            >
              <span className="material-symbols-outlined text-base">admin_panel_settings</span>
              <span>Admin Update</span>
            </button>

            <a href="#contact" className="bg-primary text-on-primary px-6 py-2 uppercase font-label-lg tracking-widest transition-all hover:bg-primary/90 scale-95 hover:scale-100 duration-200 ease-in-out rounded hidden sm:inline-block">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-[90vh] overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110" 
              style={{
                backgroundImage: `url('${services[0]?.imageUrl || '/images/hero_bg.png'}')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          </div>

          <div className="container mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
            <div className="max-w-2xl fade-in-up">
              <h1 className="font-headline-xl text-headline-xl text-white mb-6 leading-tight">
                Editorial Lens: <br />
                <span className="text-primary-fixed">Capturing the Essence of Soul</span>
              </h1>
              <p className="font-body-lg text-body-lg text-white/80 mb-10 max-w-lg leading-relaxed">
                ஒவ்வொரு கணத்தையும் கலையாக மாற்றும் தொழில்முறை புகைப்படம். உயர்தர எடிட்டோரியல் போர்ட்ரெய்ட்டுகள், சினிமா பாணி திருமண கதைகள் மற்றும் வணிக ரீதியிலான புகைப்பட அமைப்புகளில் நாங்கள் நிபுணத்துவம் பெற்றவர்கள்.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#services" className="bg-primary-container text-on-primary-container px-8 py-4 font-label-lg uppercase tracking-widest hover:brightness-110 transition-all inline-block rounded font-bold">
                  Enquire and Book
                </a>
                <a href="#portfolio" className="border border-white/40 text-white px-8 py-4 font-label-lg uppercase tracking-widest hover:bg-white/10 transition-all inline-block rounded font-bold">
                  View Portfolio
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 right-margin-desktop hidden md:block">
            <div className="flex items-center gap-4 text-white/50 font-label-md tracking-widest uppercase">
              <span className="w-12 h-px bg-white/20" />
              <span>Scroll to Explore</span>
            </div>
          </div>
        </section>

        {/* Portfolio Gallery Header */}
        <section className="py-12 px-margin-mobile md:px-margin-desktop bg-surface max-w-container-max mx-auto text-center space-y-4">
          <span className="font-label-md text-label-md uppercase tracking-[0.2em] text-primary">Mastery in Every Frame</span>
          <h2 className="font-headline-xl text-headline-xl text-on-background">Portfolio Gallery</h2>
          <div className="w-24 h-1 bg-primary-container mx-auto mt-4"></div>
        </section>

        {/* Portfolio Bento Section (DYNAMICALLY UPDATED BY ADMIN) */}
        <section id="portfolio" className="bg-inverse-surface py-section-padding">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-secondary pb-6">
              <div>
                <h3 className="font-headline-lg text-headline-lg text-surface-container-lowest">Recent Photoshoots</h3>
                <p className="text-xs text-neutral-400 mt-1">Live updated gallery curated by our lead photographer</p>
              </div>
              
              {/* Category Filter Buttons */}
              <div className="flex flex-wrap gap-3 md:gap-5 mt-4 md:mt-0 font-label-lg text-label-lg uppercase text-surface-variant tracking-widest">
                {['All', 'Wedding', 'Outdoor', 'Family', 'Maternity', 'Kids', 'Corporate', 'Artistic', 'Portrait'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActivePortfolioFilter(cat)}
                    className={`transition-colors pb-1 text-xs md:text-sm ${
                      activePortfolioFilter === cat 
                        ? 'text-primary-fixed border-b-2 border-primary-fixed font-bold' 
                        : 'hover:text-primary-fixed'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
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

            {/* Admin trigger banner */}
            <div className="mt-16 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#services" className="group inline-flex items-center space-x-3 text-primary-fixed font-label-lg text-label-lg uppercase tracking-widest border border-primary/30 px-8 py-4 hover:bg-primary/10 transition-all rounded">
                <span>Explore Specialized Services</span>
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_right_alt</span>
              </a>

              <button
                onClick={() => setIsAdminOpen(true)}
                className="inline-flex items-center space-x-2 text-amber-400 border border-amber-500/40 bg-amber-500/10 px-6 py-4 hover:bg-amber-500 hover:text-neutral-950 font-bold uppercase text-xs tracking-widest transition-all rounded"
              >
                <span className="material-symbols-outlined">add_a_photo</span>
                <span>Admin: Manage / Add Photos</span>
              </button>
            </div>
          </div>
        </section>

        {/* Specialized Services Showcase (9 Services with Admin Photo Support) */}
        <section id="services" className="py-section-padding bg-surface-container-low">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="text-primary font-label-lg uppercase tracking-[0.2em] block mb-3">Professional Services</span>
              <h2 className="font-headline-lg text-headline-lg mb-4">Our Specialized Photography Services</h2>
              <p className="text-on-surface-variant font-body-md">From timeless traditional ceremonies to fashion editorials and intimate family celebrations, explore our range of photography packages.</p>
            </div>

            {/* 9 Services Grid with Admin Image Updates */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div 
                  key={service.id} 
                  id={service.id}
                  className="bg-white overflow-hidden group shadow-sm hover:shadow-xl rounded-xl border border-outline-variant/60 hover:border-primary transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden relative bg-neutral-900 flex flex-col items-center justify-center text-center">
                      {service.imageUrl ? (
                        <img 
                          src={service.imageUrl} 
                          alt={service.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="p-4 flex flex-col items-center justify-center">
                          <span className="material-symbols-outlined text-4xl text-primary mb-2 group-hover:scale-110 transition-transform">photo_camera</span>
                          <span className="font-label-lg text-xs font-bold uppercase tracking-[0.2em] text-surface-variant">PHOTO SOON</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="font-headline-sm text-headline-sm mb-2 text-on-surface font-bold">
                        {service.title}
                      </h3>
                      <p className="text-on-surface-variant text-body-md leading-relaxed mb-4">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0 border-t border-surface-container mt-auto flex items-center justify-between">
                    <a 
                      href="#contact" 
                      className="font-label-lg text-label-lg uppercase tracking-widest text-primary hover:text-primary/80 transition-colors flex items-center gap-2 group-hover:translate-x-1 transition-transform font-bold"
                    >
                      Book Session
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-section-padding bg-inverse-surface text-on-primary">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <h2 className="font-headline-xl text-headline-xl mb-8">Ready to tell your story?</h2>
            <p className="font-body-lg text-body-lg mb-12 max-w-2xl mx-auto opacity-80">We are currently booking sessions for the upcoming season. Connect with us to design your bespoke photography experience.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="#contact" className="bg-primary-container text-on-primary-container px-10 py-5 font-label-lg uppercase tracking-widest hover:brightness-110 transition-all rounded inline-block font-bold">
                Book a Session
              </a>
              <a href="#contact" className="border border-white/20 px-10 py-5 font-label-lg uppercase tracking-widest hover:bg-white/10 transition-all rounded inline-block font-bold">
                Request a Quote
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-highest dark:bg-inverse-surface border-t border-outline-variant dark:border-secondary">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-section-padding max-w-container-max mx-auto">
          <div className="space-y-6">
            <img src="/images/dreamlenz_logo.png" alt="DreamLenz Photography" className="h-14 w-auto object-contain" />
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant leading-relaxed">
              Premium editorial photography studio based in Chennai. Capturing timeless moments with artistic precision and professional mastery.
            </p>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="text-xs text-amber-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span className="material-symbols-outlined text-sm">lock</span> Admin Portal Login
            </button>
          </div>
          <div className="space-y-6">
            <h4 className="font-label-lg uppercase tracking-widest text-on-surface">Quick Links</h4>
            <ul className="space-y-4">
              <li><a className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#home">Home</a></li>
              <li><a className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#services">Specialized Services</a></li>
              <li><a className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#portfolio">Our Portfolio</a></li>
              <li><a className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors" href="#contact">Book Session</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-label-lg uppercase tracking-widest text-on-surface">Our Services</h4>
            <ul className="space-y-2 text-sm text-on-surface-variant dark:text-surface-variant">
              <li>Wedding & Prewedding Shoot</li>
              <li>Indoor & Outdoor Shoot</li>
              <li>Baby & Birthday Shoot</li>
              <li>Videography & Drone Films</li>
              <li>Fashion & Ear Piercing Shoot</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-label-lg uppercase tracking-widest text-on-surface">Newsletter</h4>
            <p className="font-body-md text-on-surface-variant dark:text-surface-variant">Stay updated with our latest portfolio and news.</p>
            <div className="flex flex-col gap-2">
              <input className="bg-surface-container text-on-surface border-none p-3 focus:ring-1 focus:ring-primary rounded" placeholder="Email Address" type="email" />
              <button className="bg-primary text-on-primary py-3 uppercase font-label-lg tracking-widest hover:bg-primary/90 transition-all rounded font-bold">Subscribe</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        {/* Floating Admin Launcher */}
        <button
          onClick={() => setIsAdminOpen(true)}
          className="p-3.5 bg-amber-500 text-neutral-950 shadow-2xl hover:scale-110 transition-all duration-300 rounded-full flex items-center justify-center font-bold"
          title="Admin Panel - Update Photos"
        >
          <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
        </button>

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
        onAddPhoto={addPhoto}
        onUpdatePhoto={updatePhoto}
        onDeletePhoto={deletePhoto}
        onUpdateServiceCover={updateServiceCover}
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
