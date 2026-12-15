import { useEffect, useMemo, useRef, useState, type SyntheticEvent } from "react";
import "./App.css";
import { BUSINESS, getWhatsAppHref } from "./config/business";
import { ROUTE_DESTINATIONS, GALLERY_DESTINATIONS } from "./data/destinations";
import { SERVICES } from "./data/services";
import { VEHICLES } from "./data/vehicles";

type IconName =
  | "car"
  | "person"
  | "receipt"
  | "calendar"
  | "map"
  | "arrow-up-right"
  | "repeat"
  | "plane"
  | "road"
  | "clock"
  | "temple"
  | "mountain"
  | "phone"
  | "whatsapp"
  | "pin"
  | "search"
  | "chevron-left"
  | "chevron-right"
  | "check"
  | "shield"
  | "hand"
  | "route"
  | "sparkle"
  | "menu"
  | "close";

const ICON_PATHS: Record<IconName, string> = {
  car: "M5 17h14l1.5-5.5a2 2 0 0 0-1.9-2.5H5.4a2 2 0 0 0-1.9 1.5L2 17h3Zm0 0v2m14-2v2M5 9l1.2-3h11.6L19 9M6 14h.01M18 14h.01M3 17h18",
  person: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-5h5m-2.5-2.5v5",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6m-6 4h3",
  calendar: "M4 5h16v16H4zM8 3v4m8-4v4M4 9h16m-11 4h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01",
  map: "M3 6 8 3l8 3 5-3v15l-5 3-8-3-5 3V6Zm5-3v15m8-12v15",
  "arrow-up-right": "M7 17 17 7M8 7h9v9",
  repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-3v2a3 3 0 0 1-3 3H3",
  plane: "M2 12 22 3l-7 19-3-8-10-2Zm10 2 5-6",
  road: "M7 21 10 3m4 0 3 18M12 6v3m0 4v3m0 3v2",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l3 2",
  temple: "M3 10h18M5 10v9m4-9v9m6-9v9m4-9v9M2 21h20M12 3 2 8h20L12 3Z",
  mountain: "m3 19 6-10 4 6 3-4 5 8H3Zm6-10 2-4 2 4",
  phone: "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm4 15h4",
  whatsapp: "M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.2A8.5 8.5 0 1 1 20 11.5Zm-11-2c.7 2 2.2 3.4 4.4 4.2l1.2-1.2 2 .9c-.2 1.1-.9 1.8-2 1.9-3.4-.2-6.6-3.4-6.8-6.8.1-1.1.8-1.8 1.9-2l.9 2L9 9.5Z",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  search: "m20 20-4.5-4.5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  "chevron-left": "m15 18-6-6 6-6",
  "chevron-right": "m9 18 6-6-6-6",
  check: "m5 12 4 4L19 6",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-11 3 3 5-6",
  hand: "M8 11V5a2 2 0 0 1 4 0v5-6a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v8c0 4-3 7-7 7h-1c-2 0-3-1-4-2l-4-4a2 2 0 0 1 3-3l1 1",
  route: "M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.5 13.5l7-7M15 17h4v-4",
  sparkle: "m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m6 6 12 12M18 6 6 18",
};

function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-mark ${compact ? "brand-mark-compact" : ""}`} aria-hidden="true">
      <img
        src="/images/sri-vinayaka-travels-logo.webp"
        alt=""
        width={96}
        height={96}
        decoding="async"
      />
    </span>
  );
}

function handleImageFallback(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  const fallback = image.dataset.fallback;
  if (fallback) {
    image.removeAttribute("data-fallback");
    image.src = fallback;
  }
}

function scrollToSection(sectionId: string) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = [
    { label: "Home", id: "home" },
    { label: "Our Fleet", id: "fleet" },
    { label: "Services", id: "services" },
    { label: "Destinations", id: "routes" },
    { label: "About Us", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header" id="home">
      <div className="topbar">
        <div className="topbar-inner">
          <p>Safe Journeys <span>·</span> Comfortable Rides <span>·</span> Across India</p>
          <a href={BUSINESS.phoneHref} className="topbar-phone">
            <Icon name="phone" size={13} /> Call: {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="nav-bar">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label={`${BUSINESS.name} home`}>
            <BrandMark />
            <span className="brand-copy">
              <strong>SRI VINAYAKA TRAVELS</strong>
              <small>{BUSINESS.tagline}</small>
            </span>
          </a>
          <button
            className="mobile-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
          <nav id="site-navigation" className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="nav-cta" href="#fleet" onClick={() => setMenuOpen(false)}>Book Your Cab</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-scene" aria-hidden="true" />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <p className="hero-eyebrow">TRAVEL WITH FAITH, COMFORT AND CARE</p>
          <h1 id="hero-title">Your Journey,<br />Our Responsibility</h1>
          <p className="hero-description">
            Explore India with Sri Vinayaka Travels. Comfortable, convenient and reliable cab services for your journeys.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#fleet">Book Your Cab</a>
            <a className="button button-hero-outline" href="#routes">Explore Destinations</a>
          </div>
        </div>
      </div>
    </section>
  );
}

const HIGHLIGHTS: { icon: IconName; title: string }[] = [
  { icon: "car", title: "Comfortable Vehicles" },
  { icon: "person", title: "Personal Travel Assistance" },
  { icon: "receipt", title: "Clear Travel Tariffs" },
  { icon: "calendar", title: "Convenient Booking" },
  { icon: "map", title: "Travel Enquiries Across India" },
];

function Highlights() {
  return (
    <section className="highlights-bar" aria-label="Travel service highlights">
      <div className="highlights-inner page-container">
        {HIGHLIGHTS.map((item) => (
          <div className="highlight-item" key={item.title}>
            <Icon name={item.icon} size={22} />
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ id, eyebrow, title, subtitle }: { id?: string; eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

function FleetSection() {
  return (
    <section className="fleet-section section-pad" id="fleet" aria-labelledby="fleet-heading">
      <div className="page-container">
        <SectionHeading
          id="fleet-heading"
          title="Our Fleet Categories"
          subtitle="Choose the right vehicle for your journey. Transparent tariffs. Direct booking through call or WhatsApp."
        />
        <div className="fleet-intro">
          <h3>Your Journey Matters. Your Comfort Is Our Priority.</h3>
          <p>Every memorable journey begins with the right ride. Explore our travel options, compare clear tariffs and let Sri Vinayaka Travels help you plan a comfortable journey.</p>
          <span>Choose Your Perfect Ride · Contact us to discuss availability and travel details.</span>
        </div>
        <div className="vehicle-grid">
          {VEHICLES.map((vehicle) => {
            const whatsAppMessage = `Hello Sri Vinayaka Travels, I would like to enquire about booking an ${vehicle.enquiryName}. Please share availability and final fare details.`;
            const whatsAppHref = getWhatsAppHref(whatsAppMessage);
            return (
              <article className="vehicle-card" key={vehicle.id}>
                <div className="vehicle-photo-wrap">
                  <img src={vehicle.image} data-fallback={vehicle.fallbackImage} onError={handleImageFallback} alt={vehicle.imageAlt} className="vehicle-photo" loading="lazy" />
                </div>
                <div className="vehicle-card-body">
                  <h3>{vehicle.name}</h3>
                  <ul className="vehicle-facts">
                    <li><Icon name="person" size={13} /><span>Seating: {vehicle.seating}</span></li>
                    <li><Icon name="receipt" size={13} /><span>₹ {vehicle.ratePerKm} / km</span></li>
                    <li><Icon name="clock" size={13} /><span>Minimum: {vehicle.minimumKmPerDay} km/day</span></li>
                  </ul>
                  <p className="tariff-caption">Outstation tariff · additional charges apply</p>
                  <div className="vehicle-actions">
                    <a className="small-book-button" href={BUSINESS.phoneHref}><Icon name="phone" size={13} /> Call to Book</a>
                    {whatsAppHref ? (
                      <a className="small-whatsapp-button" href={whatsAppHref} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={13} /> WhatsApp Enquiry</a>
                    ) : (
                      <button className="small-whatsapp-button is-disabled" type="button" disabled title="WhatsApp will be enabled after business confirmation"><Icon name="whatsapp" size={13} /> WhatsApp Enquiry</button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="additional-charges">
          <div className="notice-icon">i</div>
          <div>
            <strong>Additional Charges</strong>
            <p>Toll charges, parking fees, applicable permits and driver food expenses are payable by the customer.</p>
            <small>Vehicle availability and final trip pricing will be confirmed directly by Sri Vinayaka Travels.</small>
          </div>
        </div>
        <p className="tariff-disclaimer">Published rates are shown as outstation tariff information. Their applicability to other trip types and the final fare must be confirmed with Sri Vinayaka Travels before booking.</p>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services-section section-pad" id="services" aria-labelledby="services-heading">
      <div className="page-container">
        <SectionHeading id="services-heading" title="Our Services" subtitle="We provide reliable cab services for all your travel needs across India." />
        <div className="service-grid">
          {SERVICES.map((service) => (
            <article className="service-card" key={service.id}>
              <span className="service-icon"><Icon name={service.icon as IconName} size={27} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button type="button" className="service-action" onClick={() => scrollToSection("fleet")}>Book a Cab <span>→</span></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularRoutes() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const move = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };
  return (
    <section className="routes-section section-pad" id="routes" aria-labelledby="routes-heading">
      <div className="page-container">
        <div className="routes-heading-row">
          <SectionHeading id="routes-heading" title="Popular Routes from Tirupati" subtitle="Discover popular temples, pilgrimage destinations and scenic journeys across South India." />
          <button className="view-more-link" type="button" onClick={() => move(1)}>View More Routes <span>→</span></button>
        </div>
        <div className="route-carousel-wrap">
          <button className="carousel-arrow carousel-prev" type="button" aria-label="Scroll routes left" onClick={() => move(-1)}><Icon name="chevron-left" /></button>
          <div className="route-track" ref={trackRef}>
            {ROUTE_DESTINATIONS.map((destination) => (
              <article className="route-card" key={destination.id}>
                <img src={destination.image} data-fallback={destination.fallbackImage} onError={handleImageFallback} alt={`Representative ${destination.category.toLowerCase()} travel image for ${destination.name}`} loading="lazy" />
                <div className="route-card-caption">
                  <h3>{destination.name}</h3>
                  <span>{destination.region}</span>
                  <button type="button" onClick={() => scrollToSection("fleet")}>Book a Cab <span>→</span></button>
                </div>
              </article>
            ))}
          </div>
          <button className="carousel-arrow carousel-next" type="button" aria-label="Scroll routes right" onClick={() => move(1)}><Icon name="chevron-right" /></button>
        </div>
      </div>
    </section>
  );
}

const GALLERY_FILTERS = ["All", "Temples", "Hill Stations", "Heritage", "Beaches", "Nature"] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

function DestinationGallery() {
  const [category, setCategory] = useState<GalleryFilter>("All");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredDestinations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return GALLERY_DESTINATIONS.filter((destination) => {
      const matchesCategory = category === "All" || destination.category === category;
      const matchesSearch = !normalizedSearch || `${destination.name} ${destination.region} ${destination.category}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const visibleDestinations = showAll || search.trim() || category !== "All"
    ? filteredDestinations
    : filteredDestinations.slice(0, 8);

  return (
    <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-heading">
      <div className="page-container">
        <SectionHeading id="gallery-heading" title="Explore Incredible India" subtitle="Famous temples, hill stations, heritage sites, beaches and nature." />
        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label="Filter destinations by category">
            {GALLERY_FILTERS.map((filter) => (
              <button key={filter} type="button" className={category === filter ? "filter-pill is-active" : "filter-pill"} onClick={() => { setCategory(filter); setShowAll(false); }}>{filter}</button>
            ))}
          </div>
          <label className="destination-search">
            <Icon name="search" size={15} />
            <span className="sr-only">Search destinations</span>
            <input type="search" placeholder="Search destinations" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
        </div>
        <div className="destination-grid">
          {visibleDestinations.map((destination) => (
            <article className="destination-card" key={destination.id}>
              <img src={destination.image} data-fallback={destination.fallbackImage} onError={handleImageFallback} alt={`Representative ${destination.category.toLowerCase()} image; ${destination.name}, ${destination.region}`} loading="lazy" />
              <div className="destination-card-copy">
                <h3>{destination.name}</h3>
                <span>{destination.region}</span>
                <button type="button" onClick={() => scrollToSection("fleet")}>Book a Cab <span>→</span></button>
              </div>
            </article>
          ))}
        </div>
        {visibleDestinations.length === 0 && <p className="no-results">No destinations match your search. Try another name or category.</p>}
        {category === "All" && !search.trim() && (
          <button className="gallery-view-all" type="button" onClick={() => setShowAll((value) => !value)}>
            {showAll ? "Show Featured Destinations" : "View All Destinations"} <span>→</span>
          </button>
        )}
      </div>
    </section>
  );
}

const BOOKING_STEPS: { number: string; icon: IconName; title: string; description: string }[] = [
  { number: "01", icon: "car", title: "Choose Your Cab", description: "Select your preferred vehicle from our fleet." },
  { number: "02", icon: "phone", title: "Call or WhatsApp", description: "Contact us directly to enquire about your journey." },
  { number: "03", icon: "calendar", title: "Share Journey Details", description: "Tell us pickup, destination, date, time and passengers." },
  { number: "04", icon: "person", title: "Get Fare & Availability", description: "We will check availability and share the final details." },
  { number: "05", icon: "check", title: "Confirm Your Booking", description: "Finalize your trip with our team." },
];

function BookingProcess() {
  return (
    <section className="booking-process section-pad" id="how-to-book" aria-labelledby="booking-process-heading">
      <div className="page-container">
        <SectionHeading id="booking-process-heading" title="How to Book Your Cab" subtitle="Simple steps to plan your journey with Sri Vinayaka Travels." />
        <ol className="booking-steps">
          {BOOKING_STEPS.map((step) => (
            <li className="booking-step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <span className="step-icon"><Icon name={step.icon} size={23} /></span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="booking-confirmation-note">All bookings are subject to vehicle availability and confirmation by Sri Vinayaka Travels.</p>
      </div>
    </section>
  );
}

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "car", title: "Comfortable Travel", text: "Choose from vehicle options suited to your journey." },
  { icon: "receipt", title: "Transparent Tariffs", text: "Review published rates and applicable additional charges." },
  { icon: "person", title: "Personal Assistance", text: "Speak directly with our team about travel requirements." },
  { icon: "route", title: "Multiple Travel Options", text: "Enquire about local, outstation, airport and pilgrimage trips." },
  { icon: "shield", title: "Simple Booking", text: "Choose your vehicle and contact us directly." },
];

function WhyChooseUs() {
  return (
    <section className="why-section section-pad" id="why-us" aria-labelledby="why-heading">
      <div className="page-container">
        <SectionHeading id="why-heading" title="Why Choose Sri Vinayaka Travels?" />
        <div className="benefit-grid">
          {BENEFITS.map((benefit) => (
            <article className="benefit-item" key={benefit.title}>
              <span className="benefit-icon"><Icon name={benefit.icon} size={21} /></span>
              <div><h3>{benefit.title}</h3><p>{benefit.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutAndContact() {
  const whatsAppHref = getWhatsAppHref("Hello Sri Vinayaka Travels, I would like to enquire about a cab booking. Please share availability and fare details.");
  return (
    <section className="about-contact-section section-pad" id="about">
      <div className="page-container about-contact-grid">
        <article className="about-panel">
          <div className="panel-heading"><p className="section-eyebrow">ABOUT SRI VINAYAKA TRAVELS</p><h2>A Little About Us</h2></div>
          <div className="about-content">
            <img src="/images/about-temple.webp" alt="Temple architecture in the Tirupati region" loading="lazy" />
            <div>
              <p>Sri Vinayaka Travels, based in Tirupati, Andhra Pradesh, provides private cab enquiries for local journeys, outstation travel, temple visits and sightseeing trips across India.</p>
              <p>Our approach focuses on comfortable travel, transparent information and personal assistance for all your travel needs.</p>
              <strong>Proprietor: {BUSINESS.proprietor}</strong>
            </div>
          </div>
        </article>
        <article className="contact-panel" id="contact">
          <div className="panel-heading"><p className="section-eyebrow">WE ARE HERE TO HELP</p><h2>Contact Us</h2></div>
          <div className="contact-details">
            <p><Icon name="phone" size={17} /><span><a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a></span></p>
            <p><Icon name="whatsapp" size={17} /><span>{whatsAppHref ? <a href={whatsAppHref} target="_blank" rel="noreferrer">WhatsApp Enquiry</a> : "WhatsApp: Configure after confirmation"}</span></p>
            <p><Icon name="pin" size={17} /><span>{BUSINESS.location}</span></p>
            <p><Icon name="person" size={17} /><span>Proprietor: {BUSINESS.proprietor}</span></p>
          </div>
          <div className="contact-actions">
            <a className="button button-navy" href={BUSINESS.phoneHref}><Icon name="phone" size={15} /> Call Now</a>
            {whatsAppHref ? <a className="button button-whatsapp" href={whatsAppHref} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={15} /> WhatsApp</a> : <button className="button button-whatsapp is-disabled" type="button" disabled title="WhatsApp will be enabled after business confirmation"><Icon name="whatsapp" size={15} /> WhatsApp</button>}
          </div>
        </article>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#home"><BrandMark compact /><span><strong>SRI VINAYAKA TRAVELS</strong><small>{BUSINESS.tagline}</small></span></a>
          <p>Private cab enquiries from Tirupati for local journeys, outstation travel, pilgrimage and sightseeing.</p>
        </div>
        <div className="footer-links-block">
          <h3>Quick Links</h3>
          <div className="footer-link-grid">
            <a href="#home">Home</a><a href="#services">Services</a>
            <a href="#gallery">Destinations</a><a href="#about">About Us</a>
            <a href="#fleet">Our Fleet</a><a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-contact-block">
          <h3>Business Contact</h3>
          <a href={BUSINESS.phoneHref}><Icon name="phone" size={14} /> {BUSINESS.phoneDisplay}</a>
          <span><Icon name="pin" size={14} /> {BUSINESS.location}</span>
        </div>
        <div className="footer-ornament" aria-hidden="true">✦</div>
      </div>
      <div className="footer-bottom">
        <div className="page-container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Sri Vinayaka Travels. All Rights Reserved.</p>
          <p>Travel the Divine. Explore the Incredible.</p>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Highlights />
        <FleetSection />
        <ServicesSection />
        <PopularRoutes />
        <DestinationGallery />
        <BookingProcess />
        <WhyChooseUs />
        <AboutAndContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
