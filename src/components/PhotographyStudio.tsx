import React, { useEffect, useState } from 'react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

interface PortfolioItem {
  id: string;
  category: 'Family' | 'Maternity' | 'Kids' | 'Corporate' | 'Artistic' | 'Portrait' | 'Branding';
  title: string;
  gridClass: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding',
    title: 'WEDDING SHOOT',
    description: 'Cinematic candid & traditional wedding coverage capturing timeless memories.'
  },
  {
    id: 'indoor',
    title: 'INDOOR SHOOT',
    description: 'Controlled studio lighting, creative backdrops & modern portrait aesthetics.'
  },
  {
    id: 'prewedding',
    title: 'PREWEDDING SHOOT',
    description: 'Romantic couples storytelling at breathtaking outdoor and resort locations.'
  },
  {
    id: 'baby',
    title: 'BABY SHOOT',
    description: 'Cute newborn & milestone portraits crafted with gentle care and soft props.'
  },
  {
    id: 'videography',
    title: 'VIDEOGRAPHY',
    description: '4K cinematic wedding films, drone aerials & emotional highlight edits.'
  },
  {
    id: 'outdoor',
    title: 'OUTDOOR SHOOT',
    description: 'Golden hour natural lighting amidst scenic nature landscapes & architecture.'
  },
  {
    id: 'passion',
    title: 'PASSION SHOOT',
    description: 'Editorial fashion portfolios, creative artistic themes & model headshots.'
  },
  {
    id: 'earpiercing',
    title: 'EAR PIERCING SHOOT',
    description: 'Precious traditional family ceremony portraits & candid cultural rituals.'
  },
  {
    id: 'birthday',
    title: 'BIRTHDAY SHOOT',
    description: 'Vibrant party celebrations, theme decorations & joyful cake smash memories.'
  }
];

const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Maternity',
    title: 'Graceful Expectations',
    gridClass: 'aspect-[3/4] md:col-span-1 md:row-span-2'
  },
  {
    id: 'p2',
    category: 'Family',
    title: 'Heritage Legacy',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p3',
    category: 'Artistic',
    title: 'The Divine Dance',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p4',
    category: 'Portrait',
    title: 'Festival of Lights',
    gridClass: 'aspect-[3/4] md:col-span-1'
  },
  {
    id: 'p5',
    category: 'Corporate',
    title: 'Executive Presence',
    gridClass: 'aspect-[3/4]'
  },
  {
    id: 'p6',
    category: 'Branding',
    title: 'Modern Professional',
    gridClass: 'aspect-[3/4]'
  },
  {
    id: 'p7',
    category: 'Family',
    title: 'Generations United',
    gridClass: 'aspect-video md:col-span-2'
  },
  {
    id: 'p8',
    category: 'Kids',
    title: 'Garden Whimsy',
    gridClass: 'aspect-[3/4] md:col-span-1'
  },
  {
    id: 'p9',
    category: 'Artistic',
    title: 'Fluid Motion',
    gridClass: 'aspect-[3/4]'
  }
];

export const PhotographyStudio: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState<string>('All');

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

  const filteredPortfolio = PORTFOLIO_DATA.filter(item => {
    if (activePortfolioFilter === 'All') return true;
    if (activePortfolioFilter === 'Corporate') return item.category === 'Corporate' || item.category === 'Branding';
    return item.category === activePortfolioFilter;
  });

  return (
    <div className="bg-background text-on-background font-body-md selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      {/* TopNavBar */}
      <nav className="bg-surface-container-lowest dark:bg-inverse-surface border-b border-outline-variant dark:border-secondary relative z-50">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer py-1" onClick={scrollToTop}>
            <img 
              src="/images/dreamlenz_logo.png" 
              alt="DreamLenz Photography" 
              className="h-16 md:h-20 w-auto object-contain transition-transform duration-300 hover:scale-105" 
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
                <div className="absolute top-full left-0 w-60 bg-white dark:bg-inverse-surface shadow-2xl border border-outline-variant rounded-lg py-2 z-50 animate-fadeIn">
                  {SERVICES_DATA.map((service) => (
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

          <a href="#contact" className="bg-primary text-on-primary px-6 py-2 uppercase font-label-lg tracking-widest transition-all hover:bg-primary/90 scale-95 hover:scale-100 duration-200 ease-in-out rounded">
            Contact
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-[90vh] overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0">
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-[10000ms] hover:scale-110" 
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCH-5AHembNiv0ESbEG_ep63dT-3QqT7cGaOAOmpKygRQxFvl1epltXZ54o_MoudDN6BQMTfYjEW4sOsMk1MjiqzfOwy4oyoI_3PGH2mJZhxF3c7w4KZ6NIvDuIGvKxTTAmTYfW4XE-NEbih97dDpss7KLOqOiNHWrhUsOFWIMHMsCZ-HGUebg2rpROHbxmMdm8MWNRYAbV-u0n3khXduGJN-RjAnJI_Qk2OThd-b_KnBqKB7kB7pB8')`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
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
                <a href="#services" className="bg-primary-container text-on-primary-container px-8 py-4 font-label-lg uppercase tracking-widest hover:brightness-110 transition-all inline-block rounded">
                  Enquire and Book
                </a>
                <a href="#portfolio" className="border border-white/40 text-white px-8 py-4 font-label-lg uppercase tracking-widest hover:bg-white/10 transition-all inline-block rounded">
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

        {/* Portfolio Bento Section (With PHOTO SOON Card Placeholders) */}
        <section id="portfolio" className="bg-inverse-surface py-section-padding">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-secondary pb-6">
              <h3 className="font-headline-lg text-headline-lg text-surface-container-lowest">Recent Photoshoots</h3>
              
              {/* Category Filter Buttons */}
              <div className="flex flex-wrap gap-4 md:gap-6 mt-4 md:mt-0 font-label-lg text-label-lg uppercase text-surface-variant tracking-widest">
                {['All', 'Family', 'Maternity', 'Kids', 'Corporate'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActivePortfolioFilter(cat)}
                    className={`transition-colors pb-1 ${
                      activePortfolioFilter === cat 
                        ? 'text-primary-fixed border-b border-primary-fixed font-bold' 
                        : 'hover:text-primary-fixed'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Bento / High Density Grid with PHOTO SOON Placeholders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredPortfolio.map((item) => (
                <div 
                  key={item.id} 
                  className={`gallery-item relative overflow-hidden group rounded-lg ${item.gridClass} bg-neutral-900 border border-outline-variant/30`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950 flex flex-col items-center justify-center text-center p-6 min-h-[180px]">
                    <span className="material-symbols-outlined text-4xl text-primary-fixed/60 mb-2 group-hover:scale-110 transition-transform">photo_camera</span>
                    <span className="font-label-lg text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-surface-variant">PHOTO SOON</span>
                  </div>

                  <div className="gallery-overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-primary-fixed font-label-md uppercase tracking-widest mb-1 text-xs">{item.category}</span>
                    <h4 className="text-surface-container-lowest font-headline-sm text-headline-sm font-semibold">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Action */}
            <div className="mt-16 text-center">
              <a href="#services" className="group inline-flex items-center space-x-3 text-primary-fixed font-label-lg text-label-lg uppercase tracking-widest border border-primary/30 px-10 py-4 hover:bg-primary/10 transition-all rounded">
                <span>View Full Portfolio</span>
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_right_alt</span>
              </a>
            </div>
          </div>
        </section>

        {/* Quick Studio Exploration Grid */}
        <section className="py-section-padding bg-surface">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              <div className="p-8 border border-outline-variant hover:border-primary transition-colors text-center group rounded-lg bg-white shadow-sm">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block">camera</span>
                <h4 className="font-headline-sm text-headline-sm mb-3">Studio Sessions</h4>
                <p className="text-on-surface-variant mb-6 leading-relaxed">Controlled environments for timeless, high-end portraits using professional lighting and backdrops.</p>
                <a className="font-label-md text-label-md uppercase text-primary tracking-widest hover:underline" href="#services">Explore Studio</a>
              </div>
              <div className="p-8 border border-outline-variant hover:border-primary transition-colors text-center group rounded-lg bg-white shadow-sm">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block">celebration</span>
                <h4 className="font-headline-sm text-headline-sm mb-3">Events & Gala</h4>
                <p className="text-on-surface-variant mb-6 leading-relaxed">Documenting your most significant milestones with an editorial eye and journalistic precision.</p>
                <a className="font-label-md text-label-md uppercase text-primary tracking-widest hover:underline" href="#services">Explore Events</a>
              </div>
              <div className="p-8 border border-outline-variant hover:border-primary transition-colors text-center group rounded-lg bg-white shadow-sm">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block">work</span>
                <h4 className="font-headline-sm text-headline-sm mb-3">Commercial</h4>
                <p className="text-on-surface-variant mb-6 leading-relaxed">Elevating brands through sophisticated visual storytelling and premium product photography.</p>
                <a className="font-label-md text-label-md uppercase text-primary tracking-widest hover:underline" href="#services">Explore Commercial</a>
              </div>
            </div>
          </div>
        </section>

        {/* Photographing Emotions Section (Split Layout with PHOTO SOON) */}
        <section className="py-section-padding bg-surface-container-lowest border-t border-outline-variant/30">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1">
                <span className="text-primary font-label-lg uppercase tracking-[0.2em] block mb-4">Our Philosophy</span>
                <h2 className="font-headline-lg text-headline-lg mb-8 leading-tight">Photographing Emotions and Stories</h2>
                <div className="space-y-6 text-on-surface-variant font-body-md leading-relaxed">
                  <p>What makes a moment everlasting? The proof of it. Using technology's beautiful invention to the best possible potential, Editorial Lens aims to capture not just the moments, but also the story behind, the jokes being cracked, the tears being wiped.</p>
                  <p>Those priceless moments of happiness we look at, decades later, and feel the same rush of emotion. Our approach is discreet yet intentional, ensuring every frame feels authentic and timeless.</p>
                </div>
                <div className="mt-10">
                  <a className="inline-flex items-center gap-2 text-primary font-label-lg uppercase tracking-widest group" href="#services">
                    Learn More About Us
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl bg-neutral-900 border border-outline-variant/40 flex flex-col items-center justify-center text-center p-6">
                  <span className="material-symbols-outlined text-5xl text-primary mb-3">photo_camera</span>
                  <span className="font-label-lg text-sm font-bold uppercase tracking-[0.25em] text-surface-variant">PHOTO SOON</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us (Bento-style Features) */}
        <section id="why-choose" className="py-section-padding bg-white">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center mb-16">
            <span className="material-symbols-outlined text-primary text-5xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>camera</span>
            <h2 className="font-headline-lg text-headline-lg mb-4">Why Choose Us</h2>
            <p className="max-w-2xl mx-auto text-on-surface-variant font-body-md">Professionalism meets artistic vision. We bring a magazine-quality aesthetic to every project, ensuring your memories are preserved with the highest level of craftsmanship.</p>
          </div>
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Feature 1 */}
              <div className="p-10 border border-outline-variant hover:border-primary transition-colors group rounded-lg">
                <div className="mb-6">
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform block">auto_awesome</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4">Artistic Direction</h3>
                <p className="text-on-surface-variant font-body-md leading-relaxed">We don't just take photos; we curate experiences. Our team provides full artistic direction to ensure every shoot has a cohesive, premium look.</p>
              </div>
              {/* Feature 2 */}
              <div className="p-10 border border-outline-variant hover:border-primary transition-colors group rounded-lg">
                <div className="mb-6">
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform block">high_quality</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4">Masterful Editing</h3>
                <p className="text-on-surface-variant font-body-md leading-relaxed">Our post-production process is meticulous, focusing on natural skin tones, balanced color grading, and timeless editorial finishes.</p>
              </div>
              {/* Feature 3 */}
              <div className="p-10 border border-outline-variant hover:border-primary transition-colors group rounded-lg">
                <div className="mb-6">
                  <span className="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform block">event_available</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4">Reliability</h3>
                <p className="text-on-surface-variant font-body-md leading-relaxed">With over a decade of experience in high-stakes environments, we guarantee professional delivery and seamless coordination for every session.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Services Showcase (9 Services with PHOTO SOON) */}
        <section id="services" className="py-section-padding bg-surface-container-low">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="text-center mb-16 max-w-2xl mx-auto">
              <span className="text-primary font-label-lg uppercase tracking-[0.2em] block mb-3">Professional Services</span>
              <h2 className="font-headline-lg text-headline-lg mb-4">Our Specialized Photography Services</h2>
              <p className="text-on-surface-variant font-body-md">From timeless traditional ceremonies to fashion editorials and intimate family celebrations, explore our range of photography packages.</p>
            </div>

            {/* 9 Services Grid with PHOTO SOON Placeholders */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service) => (
                <div 
                  key={service.id} 
                  id={service.id}
                  className="bg-white overflow-hidden group shadow-sm hover:shadow-xl rounded-xl border border-outline-variant/60 hover:border-primary transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden relative bg-neutral-900 flex flex-col items-center justify-center text-center p-4">
                      <span className="material-symbols-outlined text-4xl text-primary mb-2 group-hover:scale-110 transition-transform">photo_camera</span>
                      <span className="font-label-lg text-xs font-bold uppercase tracking-[0.2em] text-surface-variant">PHOTO SOON</span>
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
                      className="font-label-lg text-label-lg uppercase tracking-widest text-primary hover:text-primary/80 transition-colors flex items-center gap-2 group-hover:translate-x-1 transition-transform"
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
              <a href="#contact" className="bg-primary-container text-on-primary-container px-10 py-5 font-label-lg uppercase tracking-widest hover:brightness-110 transition-all rounded inline-block">
                Book a Session
              </a>
              <a href="#contact" className="border border-white/20 px-10 py-5 font-label-lg uppercase tracking-widest hover:bg-white/10 transition-all rounded inline-block">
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
            <div className="flex gap-4">
              <a className="text-primary hover:opacity-80 transition-opacity" href="#"><span className="material-symbols-outlined">public</span></a>
              <a className="text-primary hover:opacity-80 transition-opacity" href="#"><span className="material-symbols-outlined">mail</span></a>
              <a className="text-primary hover:opacity-80 transition-opacity" href="#"><span className="material-symbols-outlined">call</span></a>
            </div>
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
              <button className="bg-primary text-on-primary py-3 uppercase font-label-lg tracking-widest hover:bg-primary/90 transition-all rounded">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="px-margin-mobile md:px-margin-desktop py-8 border-t border-outline-variant/30 max-w-container-max mx-auto text-center md:text-left">
          <p className="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant opacity-80">
            © 2026 DreamLenz Professional Photography. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`fixed bottom-10 right-10 p-3 bg-surface text-on-surface shadow-lg hover:bg-primary hover:text-white transition-all duration-300 rounded-full z-50 ${
          showBackToTop ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-90'
        }`}
        aria-label="Back to top"
      >
        <span className="material-symbols-outlined block">arrow_upward</span>
      </button>
    </div>
  );
};
