import { useState } from "react";
import { ArrowUpRight, MapPin, Phone, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { londonLocations, locationsMetadata } from "../data/londonLocations.js";

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";

function CoveragePhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="relative isolate min-h-64 overflow-hidden rounded-[1.5rem] rounded-br-[4rem] bg-linear-to-br from-[#6055A6] to-[#221530] sm:min-h-88">
      {failed ? (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center text-white/60">
          <span className="grid size-24 place-items-center rounded-full border border-white/30"><MapPin size={39} strokeWidth={1.25} /></span>
        </div>
      ) : (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover" />
      )}
    </figure>
  );
}

const propertyOptions = [
  {
    id: "locations-homes", title: "Homes, flats and rentals",
    image: "/images/london-residential-pest-control.webp",
    alt: "Superguard technician inspecting kitchen pipework inside a London home",
    text: "If you’ve noticed scratching near kitchen units, signs around a bed or insect activity near a window, tell us the exact room and when it started. For a rented flat, let us know who can arrange access to shared cupboards or waste areas.",
    path: "/residential-pest-control/", label: "Explore residential services",
  },
  {
    id: "locations-businesses", title: "Businesses and managed properties",
    image: "/images/london-commercial-pest-control.webp",
    alt: "Superguard technician checking a pest monitoring point at a London commercial property",
    text: "For a restaurant, office or warehouse, identify the affected part of the site and give a named contact. Include your opening hours, delivery windows and any areas that need an escort when discussing an inspection or ongoing monitoring.",
    path: "/commercial-pest-control/", label: "Explore commercial services",
  },
];

const coverageQuestions = [
  ["How do I find pest control for my neighbourhood?", "Choose your borough above and open its Areas covered section. Select your neighbourhood from that list, or send us your full postcode to discuss access and visit options."],
  ["Can I enquire if I’m unsure which borough my address is in?", "Yes. Use the postcode of the affected property and tell us the room or area where you’ve noticed activity. This is especially useful near borough boundaries."],
  ["What should I include when booking a visit?", "Share the postcode, property type, signs you’ve noticed and when they began. Mention previous work and any shared or restricted areas that require a keyholder."],
  ["Can I request pest control for more than one London site?", "Yes. List each site postcode, premises type, access contact and affected area separately. Include trading hours and any monitoring or reporting requirements."],
];

function CoverageExtras() {
  return (
    <>
      <section aria-labelledby="location-property-types" className="bg-[#f4edf8]">
        <div className={`${wrap} py-14 sm:py-22`}>
          <h2 id="location-property-types" className="mb-8 text-[clamp(2.25rem,5.4vw,4.9rem)] leading-none font-semibold tracking-[-.055em] text-balance">
            Pest control for London properties
          </h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {propertyOptions.map(({ id, title, image, alt, text, path, label }) => (
              <article key={id} aria-labelledby={id} className="flex flex-col overflow-hidden rounded-[1.5rem] border border-[#371B4F]/15 bg-white">
                <CoveragePhoto src={image} alt={alt} />
                <div className="flex grow flex-col items-start px-6 py-7 sm:px-9 sm:py-10">
                  <h3 id={id} className="text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">{title}</h3>
                  <p className="mt-4 max-w-[52ch] leading-relaxed text-[#371B4F]">{text}</p>
                  <div className="mt-auto pt-6">
                    <Link to={path} className={`inline-flex min-h-12 items-center gap-3 rounded-full bg-[#371B4F] px-5 py-3 text-sm font-bold text-white hover:bg-[#6055A6] ${focus}`}>
                      {label} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="location-coverage-faq" className={`${wrap} grid gap-7 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-15`}>
        <h2 id="location-coverage-faq" className="text-[clamp(2.15rem,5vw,4.5rem)] leading-[.98] font-semibold tracking-[-.055em] text-balance">
          Before you book a London visit
        </h2>
        <div className="divide-y divide-[#371B4F]/15 border-y border-[#371B4F]/15">
          {coverageQuestions.map(([question, answer]) => (
            <details key={question} className="group open:bg-[#f4edf8]">
              <summary className={`flex min-h-15 cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                {question}
                <Plus size={18} aria-hidden="true" className="shrink-0 text-[#6055A6] group-open:rotate-45 motion-safe:transition-transform" />
              </summary>
              <p className="max-w-[63ch] px-4 pb-5 leading-relaxed text-[#371B4F]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default function OurLocations() {
  return (
    <main className="bg-white text-[#221530]">
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: locationsMetadata.title,
        description: locationsMetadata.description,
        url: "https://superguardpestcontrol.uk/our-locations/",
        inLanguage: "en-GB",
        spatialCoverage: { "@type": "Place", name: "Greater London" },
      })}</script>

      <header className="bg-linear-to-br from-[#221530] via-[#371B4F] to-[#6055A6] text-white">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="flex gap-3 border-b border-white/25 py-4 text-sm">
            <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our locations</span>
          </nav>
          <div className="grid gap-6 py-12 sm:py-19 lg:grid-cols-[1.25fr_.75fr] lg:items-end lg:gap-12">
            <h1 className="max-w-[13ch] text-[clamp(2.7rem,7vw,7rem)] font-semibold leading-[.94] tracking-[-.065em]">
              Pest control across <span className="text-[#e7d8ff]">London</span>
            </h1>
            <div>
              <p className="max-w-[44ch] text-lg leading-relaxed text-white/90">
                Superguard covers homes and businesses in all 32 London boroughs and the City of London. Tell us your postcode, which part of the property is affected and what you’ve noticed.
              </p>
              <a href="#london-coverage" className={`mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#221530] hover:bg-[#eee7f8] ${focus}`}>
                See areas covered <MapPin size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="london-coverage" aria-labelledby="coverage-title" className="scroll-mt-36 bg-[#ebe2f4]">
        <div className={`${wrap} py-12 sm:py-18`}>
          <h2 id="coverage-title" className="text-3xl font-semibold tracking-tight sm:text-5xl">London areas we cover</h2>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-[#371B4F]">
            Choose a borough to see its pest control services and covered neighbourhoods.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {londonLocations.map(({ name, path }) => (
              <li key={path} className="min-w-0">
                <Link to={path}
                  className={`group flex h-full min-h-16 items-center gap-3 rounded-[1.1rem] rounded-br-[1.8rem] border border-[#6055A6]/20 bg-white px-4 py-3 font-semibold transition-colors hover:border-[#6055A6] hover:bg-[#371B4F] hover:text-white motion-reduce:transition-none ${focus}`}>
                  <MapPin size={18} className="shrink-0 text-[#6055A6] group-hover:text-[#e7d8ff]" aria-hidden="true" />
                  <span className="grow">{name}</span>
                  <ArrowUpRight size={16} className="shrink-0 text-[#6055A6] group-hover:text-[#e7d8ff]" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CoverageExtras />

      <section aria-labelledby="locations-enquiry" className={`${wrap} pb-12 sm:pb-16`}>
        <div className="rounded-[1.6rem] bg-[#371B4F] p-6 text-white sm:p-10">
          <h2 id="locations-enquiry" className="text-3xl font-semibold tracking-tight sm:text-4xl">Arrange pest control in London</h2>
          <p className="mt-3 max-w-[56ch] leading-relaxed text-white/90">
            We can discuss rat and mouse control, bed bug treatment, cockroach control, bird proofing and commercial pest management. Share the site postcode so we can discuss access and appointment options.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-bold">
            <Link to="/residential-pest-control/" className={`rounded-full bg-white px-4 py-3 text-[#221530] ${focus}`}>Residential services</Link>
            <Link to="/commercial-pest-control/" className={`rounded-full bg-white px-4 py-3 text-[#221530] ${focus}`}>Commercial services</Link>
            <Link to="/contact-us/" className={`inline-flex items-center gap-2 rounded-full border border-white/55 px-4 py-3 ${focus}`}>Contact us <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a href="tel:+447448701144" className={`inline-flex items-center gap-2 rounded-full border border-white/55 px-4 py-3 ${focus}`}><Phone size={16} aria-hidden="true" /> 07448 701144</a>
          </div>
        </div>
      </section>
    </main>
  );
}