import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our work", href: "#our-work" },
  { label: "Areas", href: "#areas" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    title: "Oil service",
    price: "£40 + parts",
    description: "Oil, oil filter and fluids check · Digital health check",
  },
  {
    title: "Medium service",
    price: "£70 + parts",
    description:
      "Oil, oil filter, air filter and cabin filter · Fluids check · Digital health check · Tyre check",
  },
  {
    title: "Major service",
    price: "£120 + parts",
    description:
      "Oil, oil filter, air filter, cabin air and fuel filter · Spark plugs or glow plugs · Fluids check · Digital health check · Tyres and brakes check",
  },
  {
    title: "Diagnostics",
    price: "£40",
    description:
      "Fault finding · Full OBD scan with report · Battery and alternator tests with report",
  },
  {
    title: "General maintenance",
    price: "Contact for prices",
    description: "Brakes · Suspension · Brake bleed or flush",
  },
  {
    title: "Modifications",
    price: "Contact for prices",
    description:
      "Bodykits and styling · Cold air intakes · Reverse cameras · Performance upgrades",
  },
  {
    title: "CarPlay & Android Auto",
    price: "From £139 installed",
    description: "Screen upgrades · Wireless CarPlay · Android Auto",
  },
];

const TESTIMONIALS = [
  {
    name: "Ramish",
    reviewerDetails: "1 review",
    time: "a week ago",
    rating: 5,
    text: "Amazing service came down on the same day and fixed the issue on my car. Also taught me how to do the job myself if I needed to do it again and jump started my car within a very reasonable price. I spoke to other mechanics, but he was by far the best when it comes to efficiency, time and price. Really knowledgeable and has a great passion for his job. Need more mechanics like him. I will definitely use his service again and recommend him to others.",
    initials: "R",
  },
  {
    name: "Suraj Singh",
    reviewerDetails: "5 reviews · 4 photos",
    time: "3 weeks ago",
    rating: 5,
    text: "Broke down on the motorway and I had to change a tire in a dangerous position, he came quick and did the job professionally. Great guy, great service, will call again when needed. Thanks again.",
    initials: "S",
  },
];

const SERVICE_AREAS = [
  "Manchester",
  "Stockport",
];

const WORK_PHOTOS = [
  { src: "/assets/work-01.jpg", alt: "Mechanic working beneath the open bonnet of a SEAT" },
  { src: "/assets/work-02.jpg", alt: "Interior dashboard repair in progress" },
  { src: "/assets/work-03.jpg", alt: "Close-up of a vehicle repair in progress" },
  { src: "/assets/work-04.jpg", alt: "Mechanic working beneath a car" },
  { src: "/assets/work-05.jpg", alt: "Brake repair in progress" },
  { src: "/assets/work-06.jpg", alt: "On-site engine work on an Audi" },
];

const TIKTOK_VIDEOS = [
  { src: "/assets/tiktok-clip-01.mp4", poster: WORK_PHOTOS[0].src },
  { src: "/assets/tiktok-clip-02.mp4", poster: WORK_PHOTOS[1].src },
  { src: "/assets/tiktok-clip-03.mp4", poster: WORK_PHOTOS[3].src },
  { src: "/assets/tiktok-clip-04.mp4", poster: WORK_PHOTOS[4].src },
  { src: "/assets/tiktok-clip-05.mp4", poster: WORK_PHOTOS[5].src },
];

const HERO_PHRASES = ["Good work.\nWhere you are.", "It's your boy\nKANI"];

export default function KaniAutosMobileMechanic() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroPhraseIndex, setHeroPhraseIndex] = useState(0);
  const [heroCharacterCount, setHeroCharacterCount] = useState(0);
  const [heroIsDeleting, setHeroIsDeleting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeroCharacterCount(HERO_PHRASES[heroPhraseIndex].length);
      return;
    }

    const phrase = HERO_PHRASES[heroPhraseIndex];
    let timeoutId: number;

    if (heroIsDeleting && heroCharacterCount === 0) {
      timeoutId = window.setTimeout(() => {
        setHeroPhraseIndex((current) => (current + 1) % HERO_PHRASES.length);
        setHeroIsDeleting(false);
      }, 220);
    } else if (heroIsDeleting) {
      timeoutId = window.setTimeout(
        () => setHeroCharacterCount((current) => current - 1),
        28,
      );
    } else if (heroCharacterCount < phrase.length) {
      timeoutId = window.setTimeout(
        () => setHeroCharacterCount((current) => current + 1),
        heroCharacterCount === 0 ? 320 : 62,
      );
    } else {
      timeoutId = window.setTimeout(() => setHeroIsDeleting(true), 1900);
    }

    return () => window.clearTimeout(timeoutId);
  }, [heroCharacterCount, heroIsDeleting, heroPhraseIndex]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(
      "[data-reveal], section[id] > div > div",
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  function handleInputChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
    setFormData({ name: "", phone: "", email: "", service: "" });
  }

  function handleBookingRequest(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "");
    const body = [
      `Name: ${value("booking-name")}`,
      `Phone: ${value("booking-phone")}`,
      `Email: ${value("booking-email")}`,
      `Vehicle: ${value("booking-vehicle")}`,
      `Service: ${value("booking-service")}`,
      `Location: ${value("booking-location")}`,
      `Preferred date: ${value("booking-date")}`,
      `Preferred time: ${value("booking-time")}`,
      `Notes: ${value("booking-notes") || "None"}`,
    ].join("\n");
    const mailto = `mailto:contactkaniautos@gmail.com?subject=${encodeURIComponent("Kani Autos booking request")}&body=${encodeURIComponent(body)}`;
    window.location.assign(mailto);
  }

  const visibleHeroText = HERO_PHRASES[heroPhraseIndex].slice(
    0,
    heroCharacterCount,
  );

  return (
    <div
      className="min-h-screen bg-transparent"
      style={{
        backgroundColor: "#f2efe9",
        backgroundImage:
          'linear-gradient(rgba(242, 239, 233, 0.58), rgba(242, 239, 233, 0.58)), url("/assets/driveway-repair-scene.jpg")',
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="bg-[#18242b]/98 text-white text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 font-medium">
            <span className="mr-1 text-[#2e6481]">●</span> Mobile repairs, at your location
          </p>
          <div className="hidden items-center gap-6 text-gray-300 md:flex">
            <span>Call or text · Open 24/7</span>
            <span>Serving Manchester & Stockport</span>
          </div>
        </div>
      </div>

      <nav className="sticky top-0 z-50 border-b border-[#e7e2db] bg-[#fbfaf7]/95">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/assets/kani-autos-emblem.png"
                alt="Kani Autos"
                className="h-12 w-12 object-contain lg:h-14 lg:w-14"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#74756f] lg:text-xs">
                Mobile Mechanic
              </span>
            </a>

            <div className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#18242b] transition-colors hover:text-[#2e6481]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 sm:flex">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-500">Call us</p>
                <a
                  href="tel:+447414074746"
                  className="text-lg font-bold text-[#18242b] transition-colors hover:text-[#2e6481]"
                >
                  +44 7414 074746
                </a>
              </div>
            </div>

            <button
              className="rounded-lg p-2 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-100 active:scale-95 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="mobile-menu-enter border-t border-gray-100 pb-4 pt-4 lg:hidden">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2 font-medium text-[#18242b] transition-all duration-200 hover:translate-x-1 hover:text-[#2e6481]"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+447414074746"
                className="mt-3 block rounded-sm bg-[#2e6481] py-3 text-center font-semibold text-white"
              >
                +44 7414 074746
              </a>
            </div>
          )}
        </div>
      </nav>

      <section id="home" className="bg-[#f2efe9]/80">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:px-8 lg:pt-28">
          <div className="hero-intro">
            <h1 aria-label="Good work. Where you are. It's your boy KANI." className="hero-headline mb-6 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight text-[#18242b] md:text-6xl lg:text-7xl">
              <span className="block min-h-[2.12em]" aria-hidden="true">
                {visibleHeroText.includes("\n") ? (
                  <>
                    <span>{visibleHeroText.split("\n")[0]}</span>
                    <br />
                    <span className="text-[#2e6481]">
                      {visibleHeroText.split("\n")[1]}
                    </span>
                    <span className="typing-caret" />
                  </>
                ) : (
                  <>
                    {visibleHeroText}
                    <span className="typing-caret" />
                  </>
                )}
              </span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-8 text-[#5e625f]">
              Reliable auto repair without the trip to the shop. A qualified
              mechanic comes to your home, workplace, or roadside.
            </p>

            <div className="mb-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#booking"
                className="flex items-center justify-center gap-2 bg-[#2e6481] px-7 py-4 text-center text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#214c64] hover:shadow-lg active:translate-y-0 active:scale-[0.99]"
              >
                REQUEST SERVICE <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#services"
                className="border border-[#b9b3a9] px-7 py-4 text-center text-sm font-semibold tracking-wide text-[#18242b] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#18242b] hover:bg-white/70 active:translate-y-0"
              >
                VIEW SERVICES
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#555b58]">
              <span>
                <span className="mr-2 text-[#2e6481]">—</span>Certified mechanics
              </span>
              <span>
                <span className="mr-2 text-[#2e6481]">—</span>Same-day availability
              </span>
              <span>
                <span className="mr-2 text-[#2e6481]">—</span>Clear pricing
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-[#d8d1c7] pt-5">
              <span className="font-semibold text-[#18242b]">★★★★★ 5 / 5</span>
              <span className="text-sm text-[#74756f]">
                25 reviews on Google
              </span>
            </div>
          </div>

          <div
            className="relative flex min-h-[320px] flex-col justify-between border border-white/30 bg-cover bg-[position:55%_center] p-8 md:min-h-[410px] md:p-10"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(24, 36, 43, 0.26), rgba(24, 36, 43, 0.72)), url('/assets/driveway-repair-scene.jpg')",
            }}
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-white/85">
              <span>On-site repairs</span>
              <span>Manchester, UK</span>
            </div>
            <p className="max-w-sm text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl">
              Your day stays yours. We bring the workshop to you.
            </p>
            <div className="flex items-end justify-between border-t border-white/40 pt-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-white/75">
                  Service area
                </p>
                <p className="mt-1 font-semibold text-white">
                  Manchester & Stockport
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/YvNpq82Pn1jHKPP97"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Kani Autos on Google Maps"
                title="Open in Google Maps"
                className="text-4xl font-light text-[#77b7dc] transition-colors hover:text-white"
              >
                ↗
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="border border-[#e4dfd7] bg-[#fbfaf7]/95 p-6 md:p-8"
          >
            <h2 className="mb-6 text-xl font-semibold text-[#18242b]">
              Get a Free Estimate
            </h2>

            {formSubmitted && (
              <div role="status" className="status-enter mb-4 rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                Thanks! We will contact you shortly with your estimate.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label
                  htmlFor="estimate-name"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]"
                >
                  Name
                </label>
                <input
                  id="estimate-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full rounded-sm border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2e6481]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="estimate-phone"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]"
                >
                  Phone
                </label>
                <input
                  id="estimate-phone"
                  name="phone"
                  type="tel"
                  placeholder="(xxx) xxx-xxxx"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full rounded-sm border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2e6481]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="estimate-email"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]"
                >
                  Email
                </label>
                <input
                  id="estimate-email"
                  name="email"
                  type="email"
                  placeholder="you@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full rounded-sm border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2e6481]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="estimate-service"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]"
                >
                  Service
                </label>
                <select
                  id="estimate-service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#2e6481]"
                  required
                >
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#2e6481] py-3 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#214c64] hover:shadow-md active:translate-y-0 active:scale-[0.99]"
                >
                  GET ESTIMATE <span>→</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section id="services" className="bg-gray-50/86 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <p className="mb-3 text-sm font-semibold tracking-widest text-[#2e6481]">
              MOBILE SERVICES
            </p>
            <h2 className="text-3xl font-extrabold text-[#18242b] md:text-4xl lg:text-5xl">
              Servicing & upgrades
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-500">
              Choose a service package or ask us about maintenance and upgrades.
              Prices are shown as listed; parts are extra where noted.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-[#e4dfd7] bg-[#e4dfd7] sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <div
                key={service.title}
                className="group bg-[#fbfaf7]/95 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_28px_rgba(24,36,43,0.09)] md:p-8"
              >
                <div className="mb-8 text-xs font-semibold tracking-[0.16em] text-[#2e6481]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-[#18242b]">
                  {service.title}
                </h3>
                <p className="mb-3 font-semibold text-[#2e6481]">
                  {service.price}
                </p>
                <p className="leading-relaxed text-gray-500">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="our-work" className="bg-[#fbfaf7]/95 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-[#2e6481]">RECENT WORK</p>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#18242b] md:text-5xl">Good work, out in the real world.</h2>
            </div>
            <p className="max-w-md leading-relaxed text-[#5e625f]">A few snapshots from the jobs we take on across Manchester and Stockport.</p>
          </div>

          <div className="grid grid-cols-2 auto-rows-[175px] gap-3 sm:auto-rows-[220px] md:grid-cols-12 md:auto-rows-[90px] md:gap-4 lg:auto-rows-[108px]">
            {WORK_PHOTOS.map((photo, index) => (
              <figure
                key={photo.src}
                data-reveal
                style={{ transitionDelay: `${Math.min(index, 4) * 70}ms` }}
                className={`media-frame group relative overflow-hidden bg-[#e5e0d7] ${
                  index === 0
                    ? "col-span-2 row-span-2 md:col-span-6 md:row-span-4"
                    : index === 5
                      ? "col-span-2 row-span-2 md:col-span-6 md:row-span-4"
                      : "col-span-1 row-span-2 md:col-span-3 md:row-span-4"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  onLoad={(event) => event.currentTarget.parentElement?.classList.add("is-loaded")}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 z-[2] flex items-center justify-between bg-gradient-to-t from-[#101a20]/85 to-transparent px-4 pb-4 pt-12 text-xs font-medium uppercase tracking-[0.12em] text-white sm:px-5 sm:pb-5">
                  <span>On-site work</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="tiktok" className="bg-[#18242b]/96 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-[#8dbbd2]">FOLLOW THE WORK</p>
              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Our latest TikTok videos</h2>
            </div>
            <a
              href="https://www.tiktok.com/@kani_autos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 border-b border-white/40 pb-2 text-sm font-medium transition-colors hover:border-white hover:text-[#b9d8e8]"
            >
              Follow @kani_autos <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
            {TIKTOK_VIDEOS.map((video, index) => (
              <article
                key={video.src}
                data-reveal
                style={{ transitionDelay: `${index * 65}ms` }}
                className="group overflow-hidden border border-white/15 bg-[#101a20] transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:shadow-[0_14px_32px_rgba(0,0,0,0.24)]"
              >
                <video
                  className="aspect-[9/16] w-full object-cover"
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  aria-label={`Kani Autos TikTok video ${index + 1}`}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <p className="px-3 py-3 text-xs font-medium uppercase tracking-[0.12em] text-white/75 sm:px-4">
                  Field clip {String(index + 1).padStart(2, "0")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-white/86 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold tracking-widest text-[#2e6481]">
                ABOUT US
              </p>
              <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#18242b] md:text-4xl lg:text-5xl">
                Your Trusted
                <br />
                Mobile Mechanic
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-gray-500">
                At Kani Autos, we believe auto repair should be convenient,
                transparent, and stress-free. Our mechanics come
                to your location fully equipped to handle everything from oil
                changes to engine diagnostics — saving you time and the hassle
                of visiting a shop.
              </p>

              <div className="mb-8 space-y-4">
                {[
                  "Upfront & Transparent Pricing",
                  "Same-Day Service Available",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="text-xl text-[#2e6481]">—</span>
                    <span className="font-medium text-[#18242b]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#booking"
                  className="flex items-center justify-center gap-2 rounded-sm bg-[#2e6481] px-8 py-4 text-center font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#214c64] hover:shadow-md active:translate-y-0 active:scale-[0.99]"
                >
                  BOOK NOW <span>→</span>
                </a>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold uppercase text-gray-500">
                    Call Us
                  </span>
                  <a
                    href="tel:+447414074746"
                    className="text-xl font-bold text-[#18242b] transition-colors hover:text-[#2e6481]"
                  >
                    +44 7414 074746
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { number: "10+", label: "Years Experience" },
                { number: "100+", label: "Happy Customers" },
                { number: "1,000+", label: "Services Completed" },
                { number: "5.0", label: "Average Rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-t border-[#d8d1c7] bg-[#fbfaf7]/95 p-6 text-left"
                >
                  <p className="text-3xl font-semibold text-[#18242b] md:text-4xl">
                    {stat.number}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className="bg-gray-50/86 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold tracking-widest text-[#2e6481]">
            SERVICE AREAS
          </p>
          <h2 className="mb-4 text-3xl font-extrabold text-[#18242b] md:text-4xl lg:text-5xl">
            We Come To You
          </h2>
          <p className="mb-8 text-lg text-gray-500">
            We serve Manchester and Stockport, bringing our mobile repair
            service directly to your location.
          </p>

          <div className="mb-8 grid max-w-sm grid-cols-2 gap-3">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 font-medium text-[#18242b]"
              >
                <span className="mr-2 text-[#2e6481]">—</span> {area}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#booking"
              className="flex items-center gap-2 rounded-sm bg-[#2e6481] px-8 py-4 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#214c64] hover:shadow-md active:translate-y-0 active:scale-[0.99]"
            >
              BOOK NOW <span>→</span>
            </a>
            <div>
              <p className="text-xs font-semibold uppercase text-gray-500">
                Call Us
              </p>
              <a
                href="tel:+447414074746"
                className="text-xl font-bold text-[#18242b] transition-colors hover:text-[#2e6481]"
              >
                +44 7414 074746
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-white/86 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center md:mb-16">
            <p className="mb-3 text-sm font-semibold tracking-widest text-[#2e6481]">
              GOOGLE REVIEWS
            </p>
            <h2 className="text-3xl font-extrabold text-[#18242b] md:text-4xl lg:text-5xl">
              What Our Customers Say
            </h2>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {TESTIMONIALS.map((review) => (
              <div
                key={review.name}
                className="rounded-sm border border-gray-100 bg-gray-50/92 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d8d1c7] hover:shadow-[0_12px_28px_rgba(24,36,43,0.08)] md:p-8"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center border border-[#d8d1c7] text-sm font-semibold text-[#2e6481]"
                  >
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-bold text-[#18242b]">{review.name}</p>
                    <p className="text-xs text-gray-400">
                      {review.reviewerDetails}
                    </p>
                    <p className="text-sm text-gray-400">{review.time}</p>
                  </div>
                </div>
                <div
                  className="mb-4 text-sm tracking-[0.16em] text-[#2e6481]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"★".repeat(review.rating)}
                </div>
                <p className="italic leading-relaxed text-gray-600">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="bg-[#f2efe9]/80 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-8">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-widest text-[#2e6481]">
              BOOK A SERVICE
            </p>
            <h2 className="mb-5 text-3xl font-extrabold text-[#18242b] md:text-4xl">
              Request an appointment
            </h2>
            <p className="mb-6 leading-relaxed text-gray-600">
              Tell us what you need and when suits you. Your email app will open
              with the details ready to send; we’ll confirm the appointment with
              you.
            </p>
            <p className="text-sm text-gray-600">
              Prefer to call?{" "}
              <a
                href="tel:+447414074746"
                className="font-semibold text-[#2e6481] hover:underline"
              >
                +44 7414 074746
              </a>
            </p>
          </div>

          <form
            onSubmit={handleBookingRequest}
            className="border border-[#e4dfd7] bg-[#fbfaf7]/95 p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Name
                </label>
                <input id="booking-name" name="booking-name" type="text" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Phone
                </label>
                <input id="booking-phone" name="booking-phone" type="tel" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Email
                </label>
                <input id="booking-email" name="booking-email" type="email" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-vehicle" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Vehicle (make, model, or registration)
                </label>
                <input id="booking-vehicle" name="booking-vehicle" type="text" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Service
                </label>
                <select id="booking-service" name="booking-service" required defaultValue="" className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]">
                  <option value="" disabled>Select a service</option>
                  {SERVICES.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="booking-location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Postcode or location
                </label>
                <input id="booking-location" name="booking-location" type="text" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Preferred date
                </label>
                <input id="booking-date" name="booking-date" type="date" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div>
                <label htmlFor="booking-time" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Preferred time
                </label>
                <input id="booking-time" name="booking-time" type="time" required className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#18242b]">
                  Anything else we should know?
                </label>
                <textarea id="booking-notes" name="booking-notes" rows={3} className="w-full rounded-sm border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#2e6481]" />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full rounded-sm bg-[#2e6481] px-6 py-4 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#214c64] hover:shadow-md active:translate-y-0 active:scale-[0.99] sm:w-auto">
                  PREPARE BOOKING REQUEST
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[#18242b]/94 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-white/20 bg-[#2e6481]/94 p-8 text-center md:p-16">
            <h2 className="mb-4 text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
              Ready to Get Your Car Fixed?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-white/80">
              Book your mobile mechanic today. No towing, no waiting rooms —
              just expert service at your location.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="tel:+447414074746"
                className="rounded-sm bg-white px-10 py-4 text-lg font-bold text-[#2e6481] transition-colors hover:bg-gray-100"
              >
                +44 7414 074746
              </a>
              <a
                href="#booking"
                className="rounded-sm border-2 border-white px-10 py-4 text-lg font-bold text-white transition-colors hover:bg-white hover:text-[#2e6481]"
              >
                REQUEST A BOOKING
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#18242b]/96 pb-8 pt-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-1 text-2xl font-extrabold">KANI AUTOS</h3>
              <p className="mb-4 text-sm text-gray-400">Mobile Mechanic</p>
              <p className="text-sm leading-relaxed text-gray-400">
                Expert auto repair and maintenance services delivered to your
                doorstep across Manchester and Stockport.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-bold">Quick Links</h4>
              <div className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block text-sm text-gray-400 transition-colors hover:text-[#2e6481]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-bold">Services</h4>
              <div className="space-y-2">
                {SERVICES.map((s) => (
                  <p key={s.title} className="text-sm text-gray-400">
                    {s.title}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-bold">Contact</h4>
              <div className="space-y-3 text-sm text-gray-400">
                <p>Serving Manchester, UK & Stockport</p>
                <p>contactkaniautos@gmail.com</p>
                <a
                  href="tel:+447414074746"
                  className="block transition-colors hover:text-[#2e6481]"
                >
                  +44 7414 074746
                </a>
                <p>Call or text · Open 24/7</p>
              </div>
              <div className="mt-5 border-t border-gray-700 pt-4">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
                  Follow our daily work
                </p>
                <a
                  href="https://www.tiktok.com/@kani_autos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-2 block text-sm text-gray-400 transition-colors hover:text-[#2e6481]"
                >
                  TikTok · @kani_autos
                </a>
                <a
                  href="https://www.instagram.com/kani.autos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-gray-400 transition-colors hover:text-[#2e6481]"
                >
                  Instagram · kani.autos
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 text-sm text-gray-500 md:flex-row">
            <p>
              © {new Date().getFullYear()} Kani Autos Mobile Mechanic. All
              rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="transition-colors hover:text-[#2e6481]"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="transition-colors hover:text-[#2e6481]"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
