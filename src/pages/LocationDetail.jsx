import { ArrowUpRight, MapPin, Phone, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getNeighbourhoodPath, londonLocations, londonNeighbourhoods, locationRoutes } from "../data/londonLocations.js";
import { getServicePath, serviceSections, servicesBySection } from "../data/services.js";

const origin = "https://superguardpestcontrol.uk";
const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const action = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${focus}`;
const heading = "text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-.05em] text-balance";

function LocalServices({ section, name }) {
  const home = section === "residential";
  return (
    <section className="min-w-0 rounded-[1.5rem] border border-[#371B4F]/15 bg-white p-5 sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">{home ? "Homes and rentals" : "Businesses and managed sites"}</h3>
      <p className="mt-3 max-w-[53ch] leading-relaxed text-[#371B4F]">
        {home
          ? `For houses and flats in ${name}, share the affected room and mention any shared pipework or communal storage that may need access.`
          : `For commercial premises in ${name}, identify the affected site area and tell us when staff can provide access around operating hours.`}
      </p>
      <ul className="mt-5 grid gap-x-5 divide-y divide-[#371B4F]/10 border-y border-[#371B4F]/15">
        {servicesBySection[section].map(({ name: label, slug }) => (
          <li key={slug}>
            <Link to={getServicePath(section, slug)} className={`flex min-h-11 items-center justify-between gap-3 py-2.5 text-sm font-semibold hover:text-[#6055A6] ${focus}`}>
              <span>{label} in {name}</span> <ArrowUpRight size={15} className="shrink-0 text-[#6055A6]" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <Link to={serviceSections[section].path} className={`${action} mt-5 border border-[#371B4F]/25 hover:bg-[#eee7f8]`}>
        Browse {section} services
      </Link>
    </section>
  );
}

const pestGuides = [
  {
    slug: "rat-control", title: "Rat control",
    describe: (area) => `If you need rat control in ${area}, tell us whether you spotted activity indoors, along a garden boundary or near a communal bin store. Give the nearest fixed landmark, when you noticed the signs and who can provide access.`,
  },
  {
    slug: "mice-control", title: "Mouse control",
    describe: (area) => `For a mouse inspection at a home or flat in ${area}, note the affected room and the nearest fixture, such as a kitchen unit or pipework beneath the sink. Mention any shared service cupboard that needs a separate keyholder.`,
  },
  {
    slug: "bed-bug-treatment", title: "Bed bug treatment",
    describe: (area) => `When enquiring about bed bug treatment in ${area}, list the affected bedrooms, bed frames and upholstered furniture. Tell us whether belongings have been moved between rooms or previous work has taken place, and ask how to prepare for the visit.`,
  },
  {
    slug: "cockroach-control", title: "Cockroach control",
    describe: (area) => `For cockroach activity at a property in ${area}, record which kitchen, bathroom or utility area is affected. Mention sightings near appliances or water points, and flag any adjoining units or shared spaces that may need access.`,
  },
  {
    slug: "ant-control", title: "Ant control",
    describe: (area) => `If you’re looking for ant control in ${area}, describe where the insects appeared and whether a trail leads towards a doorway, wall or food storage area. If you already have a photo, tell us when and where you took it.`,
  },
  {
    slug: "carpet-moth-treatment", title: "Carpet moth treatment",
    describe: (area) => `For possible carpet moth damage in a property in ${area}, list the affected rugs, fitted carpets or textiles. Say where each item was kept and mention heavy furniture that may limit access to carpet edges.`,
  },
  {
    slug: "carpet-beetle-treatment", title: "Carpet beetle treatment",
    describe: (area) => `When booking a carpet beetle inspection in ${area}, note any insects and textile damage separately. Give the room, affected item and storage location so that each finding can be discussed clearly.`,
  },
  {
    slug: "wasp-nest-treatment", title: "Wasp nest treatment",
    describe: (area) => `For a suspected wasp nest at an address in ${area}, describe the opening, approximate height and proximity to a doorway or shared path. Mention who can arrange access to the affected part of the property.`,
  },
  {
    slug: "bird-proofing", title: "Bird proofing",
    describe: (area) => `For bird proofing in ${area}, identify the ledge, balcony or roofline in use and describe any entrance or walkway affected below. Tell us who manages the exterior and can arrange survey access.`,
  },
];

const visitSteps = [
  ["Tell us what you’ve noticed", "Send your postcode, property type and the affected areas. Add dates for sightings or damage, and tell us whether there has been an earlier inspection or treatment. If you are unsure of the pest, describe the observations you can confirm."],
  ["Discuss inspection access", "Confirm who can open the property and any spaces beyond it. A tenant may have access to their own flat while a building manager controls a bin store. At a business, give the named site contact and explain trading, delivery or escort arrangements."],
  ["Agree the proposed work", "Ask which areas and visits are included, what should be prepared beforehand and who will receive the findings. If proofing or further visits are proposed, discuss them as part of the scope so you know what each part covers."],
  ["Keep track of new activity", "Use the same room, floor or site references when reporting further observations. Include the new date and say whether the activity is in the same spot or somewhere different. This helps the team compare it with earlier findings."],
];

function PestGuidance({ name }) {
  const available = new Set(servicesBySection.residential.map(({ slug }) => slug));

  return (
    <section id="location-pests" aria-labelledby="location-pests-title" className={`${wrap} scroll-mt-36 py-12 sm:py-18`}>
      <h2 id="location-pests-title" className={heading}>Find help for a specific pest in {name}</h2>
      <p className="mt-4 max-w-[63ch] leading-relaxed text-[#371B4F]">
        Start with what you saw, where it happened and when it began. These guides explain what to include when contacting Superguard about inspections, treatment or proofing.
      </p>
      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pestGuides.filter(({ slug }) => available.has(slug)).map(({ slug, title, describe }) => (
          <article key={slug} className="flex flex-col rounded-[1.35rem] border border-[#371B4F]/15 bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold tracking-tight">{title} in {name}</h3>
            <p className="mt-3 leading-relaxed text-[#371B4F]">{describe(name)}</p>
            <div className="mt-auto pt-4">
              <Link to={getServicePath("residential", slug)} className={`inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#371B4F] underline underline-offset-4 ${focus}`}>
                Explore {title.toLowerCase()} <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function VisitProcess({ name }) {
  return (
    <section id="location-visit" aria-labelledby="location-visit-title" className="scroll-mt-36 bg-[#371B4F] text-white">
      <div className={`${wrap} grid gap-8 py-12 sm:py-18 lg:grid-cols-[.9fr_1.1fr] lg:gap-16`}>
        <div>
          <h2 id="location-visit-title" className={heading}>How to arrange pest control in {name}</h2>
          <p className="mt-5 max-w-[43ch] text-lg leading-relaxed text-white/90">
            From the first enquiry to follow-up, keeping a clear record helps everyone understand which parts of the property are involved and what needs to happen next.
          </p>
        </div>
        <ol className="divide-y divide-white/25 border-y border-white/25">
          {visitSteps.map(([title, text], index) => (
            <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-4 py-5">
              <span className="grid size-9 place-items-center rounded-full border border-white/40 text-sm font-bold" aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-white/90">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const localFocus = {
  "belsize-park": ["Mouse control for flats in Belsize Park", "If you’ve noticed scratching beside fitted kitchen units, note the room, floor and exact cupboard. For a flat, tell us whether the visible pipework connects to a shared service cupboard.", "residential", "mice-control", "Explore mouse control", "If reports come from both your flat and a communal space, keep separate notes for each location. Include the dates and the building contact who can open shared areas."],
  "west-hampstead": ["Pest control for shops and flats in West Hampstead", "For a shop near West Hampstead town centre, label reports by stockroom, customer area or rear entrance. If there are flats above the premises, identify which unit reported the issue.", "commercial", "retail-pest-control", "Explore retail pest control", "When waste storage or the rear delivery route is shared, confirm who controls the gate and which times are practical for inspection access."],
  "kentish-town": ["Restaurant and café pest control in Kentish Town", "For a food premises around Kentish Town town centre, pinpoint sightings by equipment, dry storage or waste collection point. Give the manager’s contact and a suitable time to reach those areas.", "commercial", "restaurant-pest-control", "Explore restaurant pest control", "If deliveries use a different entrance from customers, describe both entrances and where stock is held on arrival. This helps when discussing which access routes are relevant to the report."],
  "swiss-cottage": ["Bed bug inspection enquiries in Swiss Cottage", "List the affected bedrooms and upholstered furnishings. A room number or flat number is especially useful when a managing agent coordinates the visit for several occupants.", "residential", "bed-bug-treatment", "Explore bed bug treatment", "For an address near the Finchley Road and Swiss Cottage centre, give the postcode and building entrance alongside the flat number so the visitor can reach the correct unit."],
  "kilburn": ["Cockroach control enquiries in Kilburn", "For a property around Kilburn High Road, state whether the report came from a kitchen, a staff room, a stock area or a flat above the premises. Provide the full postcode because Kilburn coverage spans borough boundaries.", "residential", "cockroach-control", "Explore cockroach control", "If separate occupants have reported activity, list each location and the person who can provide access. Mention earlier inspections and which rooms or service cupboards were included."],
  "bloomsbury": ["Pest inspections for guest accommodation in Bloomsbury", "Give the room reference, furnishing and dates for each reported sign. If arranging access for a guest room, name the duty contact and note when the room can be made available.", "residential", "bed-bug-treatment", "Explore bed bug treatment", "Tell us if the report also concerns a linen store, staff room or adjacent unit. Identify which parts of the building are in the enquiry and who can grant entry to each."],
  "harlesden": ["Pest control for shops and food premises in Harlesden", "For businesses around Harlesden town centre, record findings by floor and fixed landmark. A rear goods entrance or dry-stock cupboard gives more useful context than a general note about the shop.", "commercial", "restaurant-pest-control", "Explore kitchen pest control", "For shared yard or refuse access, identify the keyholder and flag any windows when the area is used by delivery vehicles. Confirm who should receive any follow-up questions."],
  "willesden": ["Rat control enquiries in Willesden", "Separate outdoor reports around a yard or bin store from sightings or sounds inside. Use a gate, wall or room as a fixed reference and tell us what was observed directly.", "residential", "rat-control", "Explore rat control", "For premises near Willesden town centre, include the exact entrance and indicate whether the rear area is reached through a different door or shared passage."],
  "neasden": ["Warehouse and stock-area pest control in Neasden", "When arranging an inspection for a stock area or storage unit, identify the aisle, loading entrance or outside area referred to by staff. Include a named access contact.", "commercial", "warehouse-pest-control", "Explore warehouse pest control", "For premises around Neasden, add the unit identifier as well as the postcode. Explain any delivery windows or areas where an escort is required."],
  "wembley-park": ["Pest control enquiries for managed properties in Wembley Park", "For a property around Wembley Park, give the building and entrance along with the postcode. Distinguish the affected apartment, home or commercial unit from any communal spaces mentioned in the report.", "commercial", "property-management-pest-control", "Explore managed-property pest control", "If building staff control a refuse room or service corridor, include their contact details. Note what was seen and whether similar reports were made in another part of the property."],
  "deptford": ["Restaurant pest control in Deptford", "For a food business near Deptford town centre, label any activity by prep area, store or refuse route. Share delivery and trading hours and confirm who can open rear spaces.", "commercial", "restaurant-pest-control", "Explore restaurant pest control", "Record which doorway or under-counter area is affected, and distinguish observations inside the premises from reports in a shared yard. That helps scope what can be checked with the access available."],
  "forest-hill": ["Textile pest inspection enquiries in Forest Hill", "List damaged rugs or fitted carpets separately and record the room and position for each item. If a rug was moved, include its original location.", "residential", "carpet-moth-treatment", "Explore carpet moth treatment", "If your address is near Forest Hill town centre, include any flat or entrance reference. Describe heavy furniture or built-in units that could limit access to carpet edges."],
  "new-cross": ["Mouse control for flats in New Cross", "Record the exact room and nearest cupboard, door or appliance. If sightings happened in several parts of a shared building, keep separate notes for each floor and unit.", "residential", "mice-control", "Explore mouse control", "For properties around New Cross or New Cross Gate, confirm the postcode and entrance. Mention if another resident or manager can open the communal bin room or service cupboard."],
  wembley: ["Rat and mouse control in Wembley", "For a property in Wembley, record whether the report concerns a kitchen, a garden boundary or a communal bin store. If building staff control access to a shared service cupboard, name the contact who can open it.", "residential", "mice-control", "Explore mouse control"],
  "camden-town": ["Bed bug inspections in Camden Town", "For bedrooms, rented flats or guest accommodation, identify the affected room and bed frame or seating. Share the dates and mention whether furnishings or belongings have already moved to another room.", "residential", "bed-bug-treatment", "Explore bed bug treatment"],
  hampstead: ["Pest inspections for homes and flats in Hampstead", "Tell us what you have noticed and where it was found, for example by a kitchen pipe, skirting board or garden boundary. Flag any loft, basement or shared service space that requires a keyholder.", "residential", "mice-control", "Explore mouse control"],
  catford: ["Rat control in Catford homes and shared spaces", "Describe the nearest fixed landmark for each sighting. Keep reports from a flat separate from sightings near a shared bin store, gate or courtyard, and tell us who manages access.", "residential", "rat-control", "Explore rat control"],
  bermondsey: ["Restaurant pest control in Bermondsey", "Identify the affected prep area, dry store or waste route and provide the name of a site contact. Share trading hours and delivery windows so the areas can be discussed before arranging access.", "commercial", "restaurant-pest-control", "Explore restaurant pest control"],
  brent: ["Pest control in Wembley", "For a flat, house or business in Wembley, tell us the postcode, which room or work area is affected and how to access it. If you’ve noticed mice near kitchen units, record the nearest appliance or pipe opening. For activity in shared stores or service corridors, include the managing contact.", "residential", "mice-control", "Explore mouse control"],
  croydon: ["Rat and mouse control in Croydon", "If you’ve seen a rat outdoors or noticed possible mouse activity indoors, keep the observations separate. Give a room, garden boundary or bin-store reference and say when you first noticed it. For multi-unit properties, identify who can grant access to shared spaces and whether another unit has reported activity.", "residential", "rat-control", "Explore rat control"],
  enfield: ["Warehouse pest control in Enfield", "Identify the affected loading bay, stock aisle or yard entrance and note when activity was reported. For ongoing monitoring, share the site’s operating hours, any escort requirements and the person who should receive findings. If a gate or aisle is access-controlled, mention it before the visit.", "commercial", "warehouse-pest-control", "Explore warehouse pest control"],
  lewisham: ["Rats and mice in rented flats and shared bin stores", "If your report concerns a flat in Catford, Deptford or New Cross, include the door number and where you first noticed activity. Keep a separate note for shared bin stores or meter cupboards so the property manager can confirm who holds the keys.", "residential", "rat-control", "Explore rat control"],
  camden: ["Bed bug enquiries for flats and guest accommodation", "For a room in Camden Town, Kentish Town or Bloomsbury, give the room reference, the furnishings involved and when they can be accessed. If a guest or tenant has already moved belongings, include their original location when requesting an inspection.", "residential", "bed-bug-treatment", "Explore bed bug treatment"],
  wandsworth: ["Mouse sightings in flats and converted houses", "For a property in Battersea, Putney or Tooting, record which floor and room are affected. If noise is near a ceiling or pipe boxing, explain whether neighbouring flats share that wall or service route and who can coordinate access.", "residential", "mice-control", "Explore mouse control"],
  southwark: ["Restaurant pest control around kitchens and shared yards", "For hospitality enquiries in Bermondsey, Peckham or Bankside, give a named site contact and distinguish the prep area, dry store and outdoor bin route. State which areas are accessible outside food preparation and delivery windows.", "commercial", "restaurant-pest-control", "Explore restaurant pest control"],
  greenwich: ["Rat activity around gardens and communal refuse areas", "When reporting sightings in Abbey Wood, Charlton or Woolwich, describe exactly where you saw activity. If the closest landmark is a shared fence, bin enclosure or gate, tell us which side is accessible and who can open it.", "residential", "rat-control", "Explore rat control"],
  "city-of-london": ["Office pest control in the City of London", "For an office or managed property in the City, include the floor, suite and facilities contact. List separately the areas accessed through reception and service areas that require an escort, key or out-of-hours appointment.", "commercial", "office-pest-control", "Explore office pest control"],
};

function LocalInspectionGuide({ place }) {
  const { name, slug } = place;
  const [topic, localNote, serviceSection, serviceSlug, serviceLabel, accessNote] = localFocus[slug] ?? [
    "Planning access to the affected property",
    `For an enquiry in ${name}, give the postcode and exact location of the signs. For a flat or shared building, include the floor and unit. For a shop, restaurant or office, describe the affected room or work area and tell us who can arrange entry.`,
  ];

  const service = servicesBySection[serviceSection]?.find((entry) => entry.slug === serviceSlug);

  return (
    <section id="location-inspection" aria-labelledby="local-inspection-title" className="scroll-mt-36 border-y border-[#371B4F]/15 bg-white">
      <div className={`${wrap} grid gap-8 py-12 sm:py-18 lg:grid-cols-[.85fr_1.15fr] lg:gap-16`}>
        <div>
          <h2 id="local-inspection-title" className={heading}>{topic}</h2>
          <p className="mt-5 max-w-[53ch] leading-relaxed text-[#371B4F]">{localNote}</p>
          {accessNote && <p className="mt-3 max-w-[53ch] leading-relaxed text-[#371B4F]">{accessNote}</p>}
          <Link to="/contact-us/" className={`${action} mt-6 bg-[#371B4F] text-white hover:bg-[#6055A6]`}>
            Discuss an inspection <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {service && (
            <Link to={getServicePath(serviceSection, service.slug)} className={`${action} mt-3 ml-0 border border-[#371B4F]/25 hover:bg-[#eee7f8] sm:ml-2`}>
              {serviceLabel} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
        <dl className="divide-y divide-[#371B4F]/15 rounded-2xl border border-[#371B4F]/15 bg-[#f7f3fb] px-5 sm:px-8">
          <div className="py-5">
            <dt className="font-bold">Inspection, treatment and proofing</dt>
            <dd className="mt-2 leading-relaxed text-[#371B4F]">An inspection helps establish what has been reported, which areas can be checked and what the next step might be. If treatment or proofing is discussed, ask what each part covers, whether additional access is needed and what follow-up would involve.</dd>
          </div>
          <div className="py-5">
            <dt className="font-bold">One-off visit or ongoing pest monitoring?</dt>
            <dd className="mt-2 leading-relaxed text-[#371B4F]">For a specific incident, start with the affected location and dates. For a business monitoring enquiry, send each site postcode and tell us which areas should be included, when staff can provide access and who needs to receive findings.</dd>
          </div>
          <div className="py-5">
            <dt className="font-bold">What should a pest control quote cover?</dt>
            <dd className="mt-2 leading-relaxed text-[#371B4F]">Confirm which rooms, external areas or sites are in scope. Ask whether the price includes inspection, proposed treatment, monitoring or return visits, and who will organise access if a shared or restricted area needs to be checked.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function LocationDetail() {
  const { slug, areaSlug } = useParams();
  const isNeighbourhood = Boolean(areaSlug);
  const place = isNeighbourhood
    ? londonNeighbourhoods.find((entry) => entry.slug === areaSlug)
    : londonLocations.find((entry) => entry.slug === slug);

  if (!place) {
    return (
      <main className={`${wrap} py-16 text-[#221530]`}>
        <h1 className={heading}>Location unavailable</h1>
        <Link to="/our-locations/" className={`${action} mt-6 bg-[#371B4F] text-white`}>See London coverage</Link>
      </main>
    );
  }

  const { name, path, areas = [], boroughs = [] } = place;
  const examples = new Intl.ListFormat("en-GB").format(areas.slice(0, 3));
  const page = locationRoutes.find((entry) => entry.path === path);
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: origin + path,
    name: page.title,
    description: page.description,
    inLanguage: "en-GB",
    mainEntity: {
      "@type": "Service",
      serviceType: "Pest control",
      provider: { "@type": "Organization", name: "Superguard Pest Control UK", url: origin },
      areaServed: { "@type": isNeighbourhood ? "Place" : "AdministrativeArea", name, containedInPlace: { "@type": "Place", name: "Greater London" } },
    },
  };
  const questions = [
    [`Do you cover homes and businesses in ${name}?`, `Yes. Superguard covers homes and commercial premises across ${name}. Share the full property postcode and affected area so we can discuss access and appointment options.`],
    [`What should I report if I suspect rats or mice in ${name}?`, "Note where you saw activity, droppings or damage and when you first noticed it. For flats, mention communal bin stores or service cupboards and who can open them."],
    ["What affects the price of a pest control visit?", "The quote depends on the pest, areas affected, access and proposed work. Ask what is included and whether proofing, monitoring or follow-up visits would be quoted separately."],
    [`Can tenants and landlords request pest control in ${name}?`, "Both can enquire. Identify the affected flat, landlord or managing agent and the person who can arrange access. If activity appears in a communal area, report that separately from findings inside the flat."],
    ["What information helps with restaurant or office pest control?", "Share the premises postcode and precise location, such as the prep counter, dry store or staff kitchenette. Include trading hours, delivery windows and a site contact who can organise access."],
    ["Can you quote for more than one business location?", "Include a separate postcode, premises type and access contact for each site. Flag locations with an active issue and outline reporting or scheduled monitoring requirements."],
    ["What if I’m unsure which pest is involved?", "Describe what you saw, heard or found and add the date and exact location. If you already have photos, label them by room or site area so the technician can understand the context."],
  ];

  return (
    <main className="bg-[#f7f3fb] text-[#221530]">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <header className="bg-linear-to-br from-[#221530] via-[#371B4F] to-[#6055A6] text-white">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 border-b border-white/25 py-4 text-sm">
            <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/our-locations/" className={`hover:underline ${focus}`}>Our locations</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{name}</span>
          </nav>
          <div className="grid gap-7 py-12 sm:py-18 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <h1 className="text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[.95] tracking-[-.06em] text-balance">Pest control in <span className="text-[#e7d8ff]">{name}</span></h1>
            <div>
              <p className="max-w-[47ch] text-lg leading-relaxed text-white/90">Superguard Pest Control UK provides inspections, treatment and proofing for homes and businesses in {name}. Tell us where you’ve noticed activity and we’ll discuss your options.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact-us/" className={`${action} bg-white text-[#221530] hover:bg-[#eee7f8]`}>Send an enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <a href="tel:+447448701144" className={`${action} border border-white/55 hover:bg-white/15`}><Phone size={16} aria-hidden="true" /> 07448 701144</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="border-b border-[#371B4F]/15 bg-white">
        <nav aria-label="On this page" className={`${wrap} flex flex-wrap gap-x-6 gap-y-2 py-4 text-sm font-semibold`}>
          {[
            ["Pest guidance", "location-pests"], ["Home and business services", "local-services"],
            ["Inspection and quotes", "location-inspection"], ["Areas covered", "local-coverage"], ["Arrange a visit", "location-visit"], ["FAQs", "location-faqs"],
          ].map(([label, id]) => <a key={id} href={`#${id}`} className={`inline-flex min-h-10 items-center hover:underline ${focus}`}>{label}</a>)}
        </nav>
      </div>

      <PestGuidance name={name} />

      <section id="local-services" aria-labelledby="local-services-title" className={`${wrap} scroll-mt-36 pb-12 sm:pb-16`}>
        <h2 id="local-services-title" className={heading}>Find the service you need in {name}</h2>
        <div className="mt-6 grid items-start gap-4 lg:grid-cols-2">
          <LocalServices name={name} section="residential" />
          <LocalServices name={name} section="commercial" />
        </div>
      </section>

      <section aria-labelledby="local-coverage" className="scroll-mt-36 border-y border-[#371B4F]/15 bg-white">
        <div className={`${wrap} grid gap-6 py-10 sm:py-14 lg:grid-cols-[.85fr_1.15fr]`}>
          <div>
            <MapPin size={24} className="mb-3 text-[#6055A6]" aria-hidden="true" />
            <h2 id="local-coverage" className={heading}>{isNeighbourhood ? "Explore borough coverage" : `Areas covered in ${name}`}</h2>
            <p className="mt-3 max-w-[45ch] leading-relaxed">{isNeighbourhood
              ? `When booking pest control in ${name}, give the full property postcode and tell us whether the issue is in a home, business or shared part of a building. Use the borough links to browse wider coverage.`
              : `Coverage includes ${examples}. Use the affected property’s full postcode when you enquire, especially near borough boundaries.`}</p>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {(isNeighbourhood
              ? boroughs
              : areas.map((area) => ({ name: area, path: getNeighbourhoodPath(area) }))
            ).map(({ name: label, path: target }) => (
              <li key={target}>
                <Link to={target} className={`inline-flex min-h-10 items-center gap-2 rounded-full border border-[#371B4F]/15 bg-[#f7f3fb] px-3 text-sm font-medium hover:border-[#6055A6] hover:text-[#6055A6] ${focus}`}>
                  {label} <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocalInspectionGuide place={place} />
      <VisitProcess name={name} />

      <section aria-labelledby="location-faqs" className={`${wrap} grid scroll-mt-36 gap-6 py-12 sm:py-16 lg:grid-cols-[.85fr_1.15fr]`}>
        <h2 id="location-faqs" className={heading}>Before you arrange a visit</h2>
        <div className="divide-y divide-[#371B4F]/15 rounded-2xl border border-[#371B4F]/15 bg-white">
          {questions.map(([question, answer]) => (
            <details key={question} className="group">
              <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                {question} <Plus size={17} className="shrink-0 text-[#6055A6] group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="px-4 pb-4 leading-relaxed text-[#371B4F]">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section aria-labelledby="location-contact-title" className={`${wrap} pb-14 sm:pb-20`}>
        <div className="flex flex-wrap items-end justify-between gap-7 rounded-[1.7rem] bg-linear-to-br from-[#221530] via-[#371B4F] to-[#6055A6] p-6 text-white sm:p-10">
          <div>
            <h2 id="location-contact-title" className={heading}>Talk to us about your property in {name}</h2>
            <p className="mt-4 max-w-[50ch] leading-relaxed text-white/90">Share the postcode and affected areas so we can discuss the right next step for your home or business.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact-us/" className={`${action} bg-white text-[#221530] hover:bg-[#eee7f8]`}>Send an enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a href="tel:+447448701144" className={`${action} border border-white/55 hover:bg-white/15`}><Phone size={16} aria-hidden="true" /> 07448 701144</a>
          </div>
        </div>
      </section>
    </main>
  );
}