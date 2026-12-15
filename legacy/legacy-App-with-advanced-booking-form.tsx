import { useEffect, useState, type FormEvent } from "react";
import "./App.css";

type TripType =
  | "One Way"
  | "Round Trip"
  | "Airport Transfer"
  | "Outstation"
  | "Local Rental";

type VehiclePreference = "Sedan" | "SUV" | "Premium" | "";
type AirportDirection = "Airport Pickup" | "Airport Drop-off" | "";

type BookingFormData = {
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  tripType: TripType;
  customerName: string;
  mobileNumber: string;
  vehiclePreference: VehiclePreference;
  returnDate: string;
  airportDirection: AirportDirection;
  rentalDurationHours: string;
};

type FormErrors = Partial<Record<keyof BookingFormData, string>>;

type Service = {
  icon: string;
  title: string;
  description: string;
  tripType: TripType;
};

type Route = {
  origin: string;
  destination: string;
  tripType: TripType;
  airport?: boolean;
};

const BUSINESS_CONTACT = {
  phoneDisplay: "+91 97032 30850",
  phoneHref: "tel:+919703230850",
  // Add a verified WhatsApp link here only after confirming the business number.
  whatsappHref: null as string | null,
  // Add a verified business email here when one is available.
  email: null as string | null,
  // This location is retained from the existing website content.
  location: "Tirupati, Andhra Pradesh",
};

const INITIAL_FORM: BookingFormData = {
  pickupLocation: "",
  dropLocation: "",
  pickupDate: "",
  pickupTime: "",
  tripType: "One Way",
  customerName: "",
  mobileNumber: "",
  vehiclePreference: "",
  returnDate: "",
  airportDirection: "",
  rentalDurationHours: "",
};

const SERVICES: Service[] = [
  {
    icon: "↗",
    title: "One-Way Cab Services",
    description: "Convenient private transportation for single-destination journeys.",
    tripType: "One Way",
  },
  {
    icon: "↔",
    title: "Round-Trip Cab Services",
    description: "Plan an onward journey and a return trip in one enquiry.",
    tripType: "Round Trip",
  },
  {
    icon: "✈",
    title: "Airport Transfers",
    description: "Prepare an airport pickup or drop-off travel enquiry.",
    tripType: "Airport Transfer",
  },
  {
    icon: "⌁",
    title: "Outstation Travel",
    description: "Private cab enquiries for travel between cities.",
    tripType: "Outstation",
  },
  {
    icon: "◷",
    title: "Local Hourly Rentals",
    description: "Plan local travel by entering the number of rental hours needed.",
    tripType: "Local Rental",
  },
];

const FLEET = [
  {
    name: "Sedan" as const,
    description: "A category for individuals and smaller family journeys.",
    detail: "Comfort-focused category",
  },
  {
    name: "SUV" as const,
    description: "A spacious vehicle category for group travel requirements.",
    detail: "Additional cabin space",
  },
  {
    name: "Premium" as const,
    description: "A category for customers who prefer an enhanced travel experience.",
    detail: "Subject to availability",
  },
];

const ROUTES: Route[] = [
  { origin: "Bangalore", destination: "Mysore", tripType: "Outstation" },
  { origin: "Bangalore", destination: "Chennai", tripType: "Outstation" },
  { origin: "Bangalore", destination: "Hyderabad", tripType: "Outstation" },
  {
    origin: "Bangalore",
    destination: "Airport",
    tripType: "Airport Transfer",
    airport: true,
  },
  { origin: "Chennai", destination: "Pondicherry", tripType: "Outstation" },
];

const BOOKING_FIELD_IDS: Record<keyof BookingFormData, string> = {
  pickupLocation: "pickupLocation",
  dropLocation: "dropLocation",
  pickupDate: "pickupDate",
  pickupTime: "pickupTime",
  tripType: "tripType",
  customerName: "customerName",
  mobileNumber: "mobileNumber",
  vehiclePreference: "vehiclePreference",
  returnDate: "returnDate",
  airportDirection: "airportDirection",
  rentalDurationHours: "rentalDurationHours",
};

function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function scrollToBooking(): void {
  const bookingSection = document.getElementById("booking");
  if (!bookingSection) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  bookingSection.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

function VehicleIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 360 180"
      role="img"
      aria-label="Illustration of a private travel vehicle"
    >
      <path
        d="M55 119h250l-15 23H73z"
        fill="#d4af37"
        opacity=".2"
      />
      <path
        d="M75 111l19-38c5-10 14-16 26-16h112c12 0 22 5 29 15l26 39 16 8v26H58v-25z"
        fill="#f8f6f0"
        stroke="#d4af37"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M111 67h54v42H91l13-32c2-6 4-10 7-10zm66 0h48c7 0 13 3 17 9l22 33H177z"
        fill="#16345b"
        stroke="#d4af37"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M177 67v42" stroke="#d4af37" strokeWidth="3" />
      <path d="M60 119h13m222 0h10" stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
      <circle cx="112" cy="143" r="18" fill="#0b1f3a" stroke="#d4af37" strokeWidth="5" />
      <circle cx="112" cy="143" r="7" fill="#f8f6f0" />
      <circle cx="267" cy="143" r="18" fill="#0b1f3a" stroke="#d4af37" strokeWidth="5" />
      <circle cx="267" cy="143" r="7" fill="#f8f6f0" />
      <path d="M295 111l15 5v12h-15z" fill="#d4af37" />
      <path d="M58 111l-12 5v12h12z" fill="#d4af37" />
    </svg>
  );
}

function App() {
  const [form, setForm] = useState<BookingFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [menuOpen]);

  function updateFormField<K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });
    setSubmitted(false);
  }

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!form.pickupLocation.trim()) {
      nextErrors.pickupLocation = "Enter your pickup location.";
    }

    if (!form.dropLocation.trim()) {
      nextErrors.dropLocation = "Enter your destination.";
    }

    if (!form.pickupDate) {
      nextErrors.pickupDate = "Select your pickup date.";
    } else if (!isValidDate(form.pickupDate)) {
      nextErrors.pickupDate = "Enter a valid travel date.";
    } else if (form.pickupDate < getTodayDate()) {
      nextErrors.pickupDate = "Past travel dates are not allowed.";
    }

    if (!form.pickupTime) {
      nextErrors.pickupTime = "Select your pickup time.";
    }

    if (!form.customerName.trim()) {
      nextErrors.customerName = "Enter your name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.mobileNumber)) {
      nextErrors.mobileNumber =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
    }

    if (!form.vehiclePreference) {
      nextErrors.vehiclePreference = "Select a vehicle category.";
    }

    if (form.tripType === "Round Trip") {
      if (!form.returnDate) {
        nextErrors.returnDate = "Select your return date.";
      } else if (!isValidDate(form.returnDate)) {
        nextErrors.returnDate = "Enter a valid return date.";
      } else if (form.pickupDate && form.returnDate < form.pickupDate) {
        nextErrors.returnDate =
          "Return date cannot be earlier than the pickup date.";
      }
    }

    if (form.tripType === "Airport Transfer" && !form.airportDirection) {
      nextErrors.airportDirection =
        "Choose airport pickup or airport drop-off.";
    }

    if (form.tripType === "Local Rental") {
      const hours = Number(form.rentalDurationHours);
      if (
        !form.rentalDurationHours ||
        !Number.isInteger(hours) ||
        hours < 1
      ) {
        nextErrors.rentalDurationHours =
          "Enter a rental duration of at least 1 whole hour.";
      }
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // A second click cannot create another local submission until the form changes.
    if (submitted) return;

    const nextErrors = validateForm();
    setErrors(nextErrors);

    const firstInvalidField = Object.keys(nextErrors)[0] as
      | keyof BookingFormData
      | undefined;

    if (firstInvalidField) {
      document.getElementById(BOOKING_FIELD_IDS[firstInvalidField])?.focus();
      return;
    }

    // Frontend-only validation: no information is sent or stored.
    setSubmitted(true);
  }

  function chooseService(tripType: TripType) {
    updateFormField("tripType", tripType);
    setMenuOpen(false);
    scrollToBooking();
  }

  function chooseVehicle(vehicle: Exclude<VehiclePreference, "">) {
    updateFormField("vehiclePreference", vehicle);
    scrollToBooking();
  }

  function chooseRoute(route: Route) {
    setForm((current) => ({
      ...current,
      tripType: route.tripType,
      ...(route.airport
        ? { airportDirection: "" as AirportDirection }
        : {
            pickupLocation: route.origin,
            dropLocation: route.destination,
          }),
    }));
    setErrors({});
    setSubmitted(false);
    scrollToBooking();
  }

  function handleNavigationClick(sectionId: string) {
    setActiveNav(sectionId);
    setMenuOpen(false);
  }

  const navigationItems = [
    { label: "Home", id: "home" },
    { label: "Book a Cab", id: "booking" },
    { label: "Our Services", id: "services" },
    { label: "Our Fleet", id: "fleet" },
    { label: "About Us", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="app-container">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand-area"
            href="#home"
            onClick={() => handleNavigationClick("home")}
            aria-label="Sri Vinayaka Travels home"
          >
            <img
              src="/sri-vinayaka-travels-logo.webp"
              alt="Sri Vinayaka Travels logo"
              className="brand-logo"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <span className="brand-text">
              <span className="brand-small">PRIVATE CAB & TRAVEL SERVICE</span>
              <span className="brand-name">Sri Vinayaka Travels</span>
              <span className="brand-tagline">
                Your Journey, Our Responsibility
              </span>
            </span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            id="primary-navigation"
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeNav === item.id ? "active" : ""}
                aria-current={activeNav === item.id ? "location" : undefined}
                onClick={() => handleNavigationClick(item.id)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="nav-book-button"
              href="#booking"
              onClick={() => handleNavigationClick("booking")}
            >
              Book Now
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">PRIVATE CAB BOOKING & TRAVEL</p>
              <h1 id="hero-title">
                Your Journey,
                <br />
                <span>Our Responsibility.</span>
              </h1>
              <p className="hero-description">
                Experience comfortable, reliable and convenient private cab
                travel with Sri Vinayaka Travels.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#booking">
                  Book Your Cab <span aria-hidden="true">→</span>
                </a>
                <a className="button button-outline" href="#services">
                  Explore Services
                </a>
              </div>
              <div className="hero-trust-points" aria-label="Travel enquiry options">
                <span><b>01</b> One Way</span>
                <span><b>02</b> Round Trip</span>
                <span><b>03</b> Airport & Outstation</span>
              </div>
            </div>

            <div className="hero-visual" aria-label="Illustrative travel image placeholder">
              <div className="visual-ring visual-ring-one" />
              <div className="visual-ring visual-ring-two" />
              <div className="visual-kicker">TRAVEL WITH COMFORT</div>
              <VehicleIllustration className="hero-vehicle-illustration" />
              <div className="visual-road" />
              <span className="visual-caption">Illustrative travel visual</span>
            </div>
          </div>
          <div className="hero-bottom-rule" />
        </section>

        <section className="booking-section section-shell" id="booking" aria-labelledby="booking-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">PLAN YOUR NEXT JOURNEY</p>
            <h2 id="booking-title">Book Your <span>Cab</span></h2>
            <p>
              Enter your journey and contact details. The form currently checks
              your details in this browser only.
            </p>
          </div>

          <div className="booking-layout">
            <div className="booking-card">
              <div className="booking-card-heading">
                <div>
                  <span className="card-overline">TRAVEL ENQUIRY</span>
                  <h3>Booking Details</h3>
                </div>
                <span className="card-monogram" aria-hidden="true">SVT</span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-section-title">
                  <span className="step-number">01</span>
                  <div>
                    <h4>Journey Information</h4>
                    <p>Where and when would you like to travel?</p>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="pickupLocation">Pickup location <span>*</span></label>
                    <input
                      id="pickupLocation"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Enter pickup city or location"
                      value={form.pickupLocation}
                      onChange={(event) => updateFormField("pickupLocation", event.target.value)}
                      aria-invalid={Boolean(errors.pickupLocation)}
                      aria-describedby={errors.pickupLocation ? "pickupLocation-error" : undefined}
                      required
                    />
                    {errors.pickupLocation && <p className="field-error" id="pickupLocation-error">{errors.pickupLocation}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="dropLocation">Destination <span>*</span></label>
                    <input
                      id="dropLocation"
                      type="text"
                      placeholder="Enter destination city or location"
                      value={form.dropLocation}
                      onChange={(event) => updateFormField("dropLocation", event.target.value)}
                      aria-invalid={Boolean(errors.dropLocation)}
                      aria-describedby={errors.dropLocation ? "dropLocation-error" : undefined}
                      required
                    />
                    {errors.dropLocation && <p className="field-error" id="dropLocation-error">{errors.dropLocation}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="pickupDate">Pickup date <span>*</span></label>
                    <input
                      id="pickupDate"
                      type="date"
                      min={getTodayDate()}
                      value={form.pickupDate}
                      onChange={(event) => updateFormField("pickupDate", event.target.value)}
                      aria-invalid={Boolean(errors.pickupDate)}
                      aria-describedby={errors.pickupDate ? "pickupDate-error" : undefined}
                      required
                    />
                    {errors.pickupDate && <p className="field-error" id="pickupDate-error">{errors.pickupDate}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="pickupTime">Pickup time <span>*</span></label>
                    <input
                      id="pickupTime"
                      type="time"
                      value={form.pickupTime}
                      onChange={(event) => updateFormField("pickupTime", event.target.value)}
                      aria-invalid={Boolean(errors.pickupTime)}
                      aria-describedby={errors.pickupTime ? "pickupTime-error" : undefined}
                      required
                    />
                    {errors.pickupTime && <p className="field-error" id="pickupTime-error">{errors.pickupTime}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="tripType">Trip category <span>*</span></label>
                    <select
                      id="tripType"
                      value={form.tripType}
                      onChange={(event) => updateFormField("tripType", event.target.value as TripType)}
                      required
                    >
                      <option value="One Way">One Way</option>
                      <option value="Round Trip">Round Trip</option>
                      <option value="Airport Transfer">Airport Transfer</option>
                      <option value="Outstation">Outstation</option>
                      <option value="Local Rental">Local Rental</option>
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="vehiclePreference">Vehicle preference <span>*</span></label>
                    <select
                      id="vehiclePreference"
                      value={form.vehiclePreference}
                      onChange={(event) => updateFormField("vehiclePreference", event.target.value as VehiclePreference)}
                      aria-invalid={Boolean(errors.vehiclePreference)}
                      aria-describedby={errors.vehiclePreference ? "vehiclePreference-error" : undefined}
                      required
                    >
                      <option value="">Select a category</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Premium">Premium</option>
                    </select>
                    {errors.vehiclePreference && <p className="field-error" id="vehiclePreference-error">{errors.vehiclePreference}</p>}
                  </div>
                </div>

                {form.tripType === "Round Trip" && (
                  <div className="conditional-panel">
                    <div className="form-field">
                      <label htmlFor="returnDate">Return date <span>*</span></label>
                      <input
                        id="returnDate"
                        type="date"
                        min={form.pickupDate || getTodayDate()}
                        value={form.returnDate}
                        onChange={(event) => updateFormField("returnDate", event.target.value)}
                        aria-invalid={Boolean(errors.returnDate)}
                        aria-describedby={errors.returnDate ? "returnDate-error" : undefined}
                        required
                      />
                      {errors.returnDate && <p className="field-error" id="returnDate-error">{errors.returnDate}</p>}
                    </div>
                  </div>
                )}

                {form.tripType === "Airport Transfer" && (
                  <div className="conditional-panel">
                    <div className="form-field">
                      <label htmlFor="airportDirection">Airport journey direction <span>*</span></label>
                      <select
                        id="airportDirection"
                        value={form.airportDirection}
                        onChange={(event) => updateFormField("airportDirection", event.target.value as AirportDirection)}
                        aria-invalid={Boolean(errors.airportDirection)}
                        aria-describedby={errors.airportDirection ? "airportDirection-error" : "airportDirection-help"}
                        required
                      >
                        <option value="">Choose airport pickup or drop-off</option>
                        <option value="Airport Pickup">Airport pickup</option>
                        <option value="Airport Drop-off">Airport drop-off</option>
                      </select>
                      <p className="field-help" id="airportDirection-help">Choose the direction; the form will not assume it for you.</p>
                      {errors.airportDirection && <p className="field-error" id="airportDirection-error">{errors.airportDirection}</p>}
                    </div>
                  </div>
                )}

                {form.tripType === "Local Rental" && (
                  <div className="conditional-panel">
                    <div className="form-field">
                      <label htmlFor="rentalDurationHours">Rental duration (hours) <span>*</span></label>
                      <input
                        id="rentalDurationHours"
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        placeholder="Enter number of hours"
                        value={form.rentalDurationHours}
                        onChange={(event) => updateFormField("rentalDurationHours", event.target.value)}
                        aria-invalid={Boolean(errors.rentalDurationHours)}
                        aria-describedby={errors.rentalDurationHours ? "rentalDurationHours-error" : undefined}
                        required
                      />
                      {errors.rentalDurationHours && <p className="field-error" id="rentalDurationHours-error">{errors.rentalDurationHours}</p>}
                    </div>
                  </div>
                )}

                <div className="form-section-title customer-section-title">
                  <span className="step-number">02</span>
                  <div>
                    <h4>Customer Information</h4>
                    <p>How can the travel team identify your enquiry?</p>
                  </div>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="customerName">Customer name <span>*</span></label>
                    <input
                      id="customerName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={form.customerName}
                      onChange={(event) => updateFormField("customerName", event.target.value)}
                      aria-invalid={Boolean(errors.customerName)}
                      aria-describedby={errors.customerName ? "customerName-error" : undefined}
                      required
                    />
                    {errors.customerName && <p className="field-error" id="customerName-error">{errors.customerName}</p>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="mobileNumber">Indian mobile number <span>*</span></label>
                    <div className={`mobile-number-control ${errors.mobileNumber ? "has-error" : ""}`}>
                      <span aria-hidden="true">+91</span>
                      <input
                        id="mobileNumber"
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[6-9][0-9]{9}"
                        placeholder="10-digit number"
                        value={form.mobileNumber}
                        onChange={(event) =>
                          updateFormField(
                            "mobileNumber",
                            event.target.value.replace(/\D/g, "").slice(0, 10),
                          )
                        }
                        aria-invalid={Boolean(errors.mobileNumber)}
                        aria-describedby={errors.mobileNumber ? "mobileNumber-error" : "mobileNumber-help"}
                        required
                      />
                    </div>
                    <p className="field-help" id="mobileNumber-help">Enter 10 digits, starting with 6, 7, 8 or 9.</p>
                    {errors.mobileNumber && <p className="field-error" id="mobileNumber-error">{errors.mobileNumber}</p>}
                  </div>
                </div>

                {Object.keys(errors).length > 0 && (
                  <div className="form-error-summary" role="alert" aria-live="assertive">
                    Please review the highlighted fields before continuing.
                  </div>
                )}

                <button className="submit-button" type="submit" disabled={submitted}>
                  {submitted ? "REQUEST DETAILS VALIDATED" : "VALIDATE BOOKING REQUEST"}
                  <span aria-hidden="true">→</span>
                </button>
                <p className="form-privacy-note">
                  Demo form only. Your information stays in this browser and is
                  not transmitted or saved to a database.
                </p>
              </form>

              {submitted && (
                <div className="submission-message" role="status" aria-live="polite">
                  <span className="submission-check" aria-hidden="true">✓</span>
                  <div>
                    <h4>Booking details validated</h4>
                    <p>
                      Booking request details validated. This is currently a demo
                      form. Your request has not been sent to Sri Vinayaka Travels.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <aside className="booking-aside" aria-label="Sri Vinayaka Travels information">
              <div className="aside-top-mark" aria-hidden="true">SVT</div>
              <p className="aside-eyebrow">SRI VINAYAKA TRAVELS</p>
              <h3>Your journey deserves thoughtful planning.</h3>
              <p className="aside-copy">
                Choose a trip category, enter your travel details and select a
                vehicle preference. Booking availability is not checked by this
                frontend form.
              </p>
              <div className="aside-rule" />
              <div className="aside-fact">
                <span>TRAVEL OPTIONS</span>
                <strong>One Way · Round Trip · Airport · Outstation · Local</strong>
              </div>
              <div className="aside-fact">
                <span>BUSINESS LOCATION</span>
                <strong>{BUSINESS_CONTACT.location}</strong>
              </div>
              <div className="aside-callout">
                <span>TELEPHONE ENQUIRIES</span>
                <a href={BUSINESS_CONTACT.phoneHref}>{BUSINESS_CONTACT.phoneDisplay}</a>
                <small>Telephone link retained from the existing website.</small>
              </div>
            </aside>
          </div>
        </section>

        <section className="services-section section-shell section-ivory" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">TRAVEL OPTIONS</p>
            <h2 id="services-title">Our <span>Services</span></h2>
            <p>Choose a journey type to preselect it in the enquiry form.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button
                  type="button"
                  className="text-action"
                  onClick={() => chooseService(service.tripType)}
                >
                  Book this service <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="fleet-section section-shell" id="fleet" aria-labelledby="fleet-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">CHOOSE A CATEGORY</p>
            <h2>Our <span>Fleet Categories</span></h2>
            <p>Select your preferred vehicle category. Specific vehicles and availability require confirmation.</p>
          </div>
          <div className="fleet-grid">
            {FLEET.map((vehicle) => (
              <article
                className={`fleet-card ${form.vehiclePreference === vehicle.name ? "is-selected" : ""}`}
                key={vehicle.name}
              >
                <div className="fleet-image-placeholder">
                  <VehicleIllustration className="fleet-vehicle-illustration" />
                  <span>Illustrative vehicle image</span>
                </div>
                <div className="fleet-card-body">
                  <div className="fleet-card-title-row">
                    <h3>{vehicle.name}</h3>
                    {form.vehiclePreference === vehicle.name && <span className="selected-label">Selected</span>}
                  </div>
                  <p>{vehicle.description}</p>
                  <small>{vehicle.detail}</small>
                  <button
                    type="button"
                    className="fleet-select-button"
                    aria-pressed={form.vehiclePreference === vehicle.name}
                    onClick={() => chooseVehicle(vehicle.name)}
                  >
                    {form.vehiclePreference === vehicle.name ? "Selected" : "Select vehicle"}
                  </button>
                </div>
              </article>
            ))}
          </div>
          <p className="fleet-note">
            Vehicle images are illustrative placeholders. Vehicle models,
            seating capacities and availability have not been specified.
          </p>
        </section>

        <section className="routes-section section-shell section-ivory" id="routes" aria-labelledby="routes-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">PLAN A ROUTE</p>
            <h2>Popular <span>Routes</span></h2>
            <p>These sample routes are illustrative. Select one to prefill the enquiry form.</p>
          </div>
          <div className="route-grid">
            {ROUTES.map((route) => (
              <article className="route-card" key={`${route.origin}-${route.destination}`}>
                <div className="route-icon" aria-hidden="true">⌁</div>
                <div className="route-points">
                  <span>{route.origin}</span>
                  <span className="route-arrow" aria-hidden="true">{route.airport ? "↔" : "→"}</span>
                  <span>{route.destination}</span>
                </div>
                <button type="button" className="route-button" onClick={() => chooseRoute(route)}>
                  Check availability <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
          <p className="routes-note">
            Selecting a route does not check live availability, calculate a fare
            or reserve a vehicle.
          </p>
        </section>

        <section className="why-section section-shell" id="why-us" aria-labelledby="why-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">THE CUSTOMER EXPERIENCE</p>
            <h2>Why Choose <span>Sri Vinayaka Travels?</span></h2>
            <p>Clear travel choices and straightforward enquiry planning.</p>
          </div>
          <div className="benefit-grid">
            <article className="benefit-card">
              <span aria-hidden="true">✧</span>
              <h3>Comfortable Travel</h3>
              <p>Choose a vehicle category that suits the kind of journey you are planning.</p>
            </article>
            <article className="benefit-card">
              <span aria-hidden="true">₹</span>
              <h3>Fare Discussions</h3>
              <p>Fare information can be discussed with the business before any booking is confirmed.</p>
            </article>
            <article className="benefit-card">
              <span aria-hidden="true">▤</span>
              <h3>Clear Enquiry Details</h3>
              <p>Organize your trip type, locations, date and contact details in one form.</p>
            </article>
            <article className="benefit-card">
              <span aria-hidden="true">⇄</span>
              <h3>Multiple Trip Options</h3>
              <p>Explore one-way, return, airport, outstation and local rental categories.</p>
            </article>
            <article className="benefit-card">
              <span aria-hidden="true">☎</span>
              <h3>Personal Assistance</h3>
              <p>The stated business process uses manual booking confirmation by telephone.</p>
            </article>
          </div>
        </section>

        <section className="process-section section-shell section-navy" id="how-it-works" aria-labelledby="process-title">
          <div className="section-heading section-heading-light">
            <p className="eyebrow">A SIMPLE PLANNED PROCESS</p>
            <h2 id="process-title">How Booking <span>Works</span></h2>
            <p>The following describes the intended business process once enquiry communication is connected.</p>
          </div>
          <ol className="process-grid">
            <li><span>01</span><h3>Enter journey details</h3><p>Choose your trip category and add the required travel details.</p></li>
            <li><span>02</span><h3>Submit a booking enquiry</h3><p>Enquiry transmission is planned for a future development stage.</p></li>
            <li><span>03</span><h3>Vehicle availability check</h3><p>The team checks the requested vehicle category and availability.</p></li>
            <li><span>04</span><h3>Receive a confirmation call</h3><p>The intended confirmation process is through telephone communication.</p></li>
            <li><span>05</span><h3>Finalize your journey</h3><p>Finalize travel arrangements after the business confirms the booking.</p></li>
          </ol>
          <p className="booking-availability-notice">
            All bookings are subject to vehicle availability and confirmation by Sri Vinayaka Travels.
          </p>
          <p className="process-demo-note">
            Current status: this website form only validates details in your
            browser. It does not send an enquiry or initiate any of these later steps.
          </p>
        </section>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <div className="about-mark" aria-hidden="true">SVT</div>
          <div className="about-copy">
            <p className="eyebrow eyebrow-dark">A LITTLE ABOUT US</p>
            <h2 id="about-title">Sri Vinayaka Travels</h2>
            <p className="about-tagline">Your Journey, Our Responsibility</p>
            <p>
              Sri Vinayaka Travels is a private cab and travel service focused
              on convenient journey planning and personalized booking assistance.
              The business model includes own vehicles and partner drivers.
            </p>
            <p>
              The intended booking process uses manual confirmation by telephone.
              The form on this website is currently a frontend-only experience
              and does not transmit enquiries.
            </p>
            <div className="about-points">
              <span>Own vehicles</span>
              <span>Partner drivers</span>
              <span>Manual confirmation</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-shell section-ivory" id="contact" aria-labelledby="contact-title">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">GET IN TOUCH</p>
            <h2 id="contact-title">Contact <span>Information</span></h2>
            <p>Use the configured telephone contact, or check back for other contact channels.</p>
          </div>
          <div className="contact-grid">
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">☎</span>
              <h3>Telephone</h3>
              <a href={BUSINESS_CONTACT.phoneHref}>{BUSINESS_CONTACT.phoneDisplay}</a>
              <small>Existing business number displayed on the website.</small>
            </article>
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">◉</span>
              <h3>WhatsApp</h3>
              {BUSINESS_CONTACT.whatsappHref ? (
                <a href={BUSINESS_CONTACT.whatsappHref} target="_blank" rel="noreferrer">Message on WhatsApp</a>
              ) : (
                <span className="unavailable-label">Not configured yet</span>
              )}
              <small>A WhatsApp link will appear after the business confirms the number.</small>
            </article>
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">✉</span>
              <h3>Email</h3>
              {BUSINESS_CONTACT.email ? (
                <a href={`mailto:${BUSINESS_CONTACT.email}`}>{BUSINESS_CONTACT.email}</a>
              ) : (
                <span className="unavailable-label">Not configured yet</span>
              )}
              <small>No email address has been added to this website.</small>
            </article>
            <article className="contact-card">
              <span className="contact-icon" aria-hidden="true">⌖</span>
              <h3>Business location</h3>
              <span className="contact-value">{BUSINESS_CONTACT.location}</span>
              <small>Location shown in the existing website content.</small>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main section-shell">
          <div className="footer-brand-block">
            <a className="footer-brand" href="#home">Sri Vinayaka Travels</a>
            <p>Your Journey, Our Responsibility</p>
            <p className="footer-description">
              Private cab and travel enquiry experience. Booking requests are
              not transmitted by this frontend-only form.
            </p>
          </div>

          <div className="footer-links-group">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#booking">Book a Cab</a>
            <a href="#services">Our Services</a>
            <a href="#fleet">Our Fleet</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-links-group">
            <h3>Travel Options</h3>
            <a href="#services">One Way & Round Trip</a>
            <a href="#services">Airport Transfers</a>
            <a href="#services">Outstation Travel</a>
            <a href="#services">Local Rentals</a>
            <a href="#routes">Popular Routes</a>
          </div>

          <div className="footer-links-group">
            <h3>Contact</h3>
            <a href={BUSINESS_CONTACT.phoneHref}>{BUSINESS_CONTACT.phoneDisplay}</a>
            <span>{BUSINESS_CONTACT.location}</span>
            <span className="footer-coming-soon">Privacy Policy · Coming soon</span>
            <span className="footer-coming-soon">Terms & Conditions · Coming soon</span>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Sri Vinayaka Travels. All Rights Reserved.</p>
          <p>Designed around comfort, clarity and responsible booking information.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
