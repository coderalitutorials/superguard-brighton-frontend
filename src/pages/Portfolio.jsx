// import { useRef, useState } from "react";
// import { ArrowDown, ArrowUpRight, Building2, House, MapPin, X } from "lucide-react";
// import { Link } from "react-router-dom";

// export const portfolioMetadata = {
//   path: "/portfolio/",
//   title: "Pest Control Portfolio London | Superguard Pest Control UK",
//   description: "Explore examples of residential inspections, commercial pest management and bird proofing for London properties.",
// };

// const projects = [
//   {
//     id: "flat-mouse-inspection", sector: "Residential", type: "Mouse control", title: "Behind the kitchen units",
//     image: "/images/portfolio/london-flat-mouse-inspection.webp",
//     alt: "Inspection of the pipe openings beneath a kitchen sink in a London flat",
//     summary: "A flat inspection shaped by kitchen sightings and shared pipework.",
//     checks: "Start with the cupboard or appliance where activity was reported. Establish which nearby pipe openings and common service areas are accessible.",
//     decisions: "Record the locations that can be checked from inside the flat and identify where a managing agent would need to provide access.",
//     link: "/residential-pest-control/mice-control/",
//   },
//   {
//     id: "kitchen-inspection", sector: "Commercial", type: "Restaurant pest control", title: "From prep station to delivery door",
//     image: "/images/portfolio/london-restaurant-kitchen-inspection.webp",
//     alt: "Technician inspecting beneath stainless steel equipment in a commercial kitchen",
//     summary: "Planning a kitchen inspection around service, stock and shared waste areas.",
//     checks: "Map the sightings against prep surfaces, under-counter areas, dry stores and the route to the bin area. Note trading hours and delivery windows.",
//     decisions: "Agree which areas are in scope and name the person who can open shared stores or arrange landlord access.",
//     link: "/commercial-pest-control/restaurant-pest-control/",
//   },
//   {
//     id: "balcony-proofing", sector: "Bird proofing", type: "Residential bird proofing", title: "A balcony beneath a busy ledge",
//     image: "/images/portfolio/london-balcony-bird-proofing.webp",
//     alt: "London brick apartment building with balcony rails and exterior ledges",
//     summary: "How perching locations, affected surfaces and exterior access shape a survey.",
//     checks: "Identify the ledge or rail in use and note the area affected below. Confirm the elevation, approximate height and whether nesting activity has been observed.",
//     decisions: "Confirm who manages the exterior and discuss whether spikes or netting are appropriate once the position and access have been assessed.",
//     link: "/residential-pest-control/bird-proofing/",
//   },
//   {
//     id: "bedroom-inspection", sector: "Residential", type: "Bed bug treatment", title: "A room-by-room bedroom inspection",
//     image: "/images/portfolio/london-bedroom-inspection.webp",
//     alt: "Technician examining mattress stitching beside a bedroom headboard",
//     summary: "Documenting observations by room, furnishing and date.",
//     checks: "List the affected rooms, bed frames and seating. Note where evidence was found, what has already been moved and whether work has taken place before.",
//     decisions: "Confirm which furnishings and rooms are in scope and discuss preparation and follow-up for the proposed work.",
//     link: "/residential-pest-control/bed-bug-treatment/",
//   },
//   {
//     id: "warehouse-inspection", sector: "Commercial", type: "Warehouse pest control", title: "Goods-in, racking and the shared yard",
//     image: "/images/portfolio/london-warehouse-inspection.webp",
//     alt: "Loading shutter and numbered storage aisles inside a London warehouse",
//     summary: "Using bay and aisle references to plan a visit around site operations.",
//     checks: "Match reports to loading doors, racking zones and external routes. Identify the access window, escort requirements and site contact.",
//     decisions: "Discuss what can be inspected, what requires a separate appointment and who will receive findings across shifts.",
//     link: "/commercial-pest-control/warehouse-pest-control/",
//   },
//   {
//     id: "commercial-bird-proofing", sector: "Bird proofing", type: "Commercial bird proofing", title: "Above a customer entrance",
//     image: "/images/portfolio/london-commercial-bird-proofing.webp",
//     alt: "Exterior canopy and upper ledges above a commercial entrance in London",
//     summary: "An exterior survey planned around customer access and trading hours.",
//     checks: "Record which canopy or upper ledges are used and whether activity affects a doorway, public walkway or goods entrance.",
//     decisions: "Confirm building management and access requirements, then discuss the exact surfaces and options relevant to the site.",
//     link: "/commercial-pest-control/bird-proofing/",
//   },
// ];

// const filters = ["All examples", "Residential", "Commercial", "Bird proofing"];
// const wrap = "mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16";
// const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
// const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-colors ${focus}`;

// function ProjectPhoto({ project, eager = false }) {
//   const [failed, setFailed] = useState(false);
//   const Icon = project.sector === "Residential" ? House : Building2;

//   return (
//     <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_75%_18%,#6055A6,#371B4F_57%,#221530)]">
//       {failed ? (
//         <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
//           <span className="grid size-24 place-items-center rounded-full border border-white/30 text-white/75 shadow-[0_0_0_1.5rem_#ffffff10,0_0_0_3rem_#ffffff09]">
//             <Icon size={35} strokeWidth={1.25} />
//           </span>
//         </div>
//       ) : (
//         <img
//           src={project.image}
//           alt={project.alt}
//           loading={eager ? "eager" : "lazy"}
//           decoding="async"
//           onError={() => setFailed(true)}
//           className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
//         />
//       )}
//     </div>
//   );
// }

// export default function Portfolio() {
//   const [filter, setFilter] = useState(filters[0]);
//   const [active, setActive] = useState(null);
//   const dialog = useRef(null);
//   const trigger = useRef(null);
//   const visible = filter === filters[0] ? projects : projects.filter((project) => project.sector === filter);

//   function openProject(project, event) {
//     trigger.current = event.currentTarget;
//     setActive(project);
//     dialog.current.showModal();
//   }

//   function closeProject() {
//     setActive(null);
//     trigger.current?.focus();
//     trigger.current = null;
//   }

//   return (
//     <main className="bg-[#f6f1fa] text-[#221530]">
//       <header className="relative isolate overflow-hidden bg-[#221530] text-white">
//         <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_88%_0%,#6055A6,#371B4F_39%,#221530_77%)]" />
//         <div className={wrap}>
//           <nav aria-label="Breadcrumb" className="flex items-center gap-2 border-b border-white/20 py-4 text-sm text-white/90">
//             <Link to="/" className={`hover:underline ${focus}`}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">Portfolio</span>
//           </nav>
//           <div className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-14">
//             <h1 className="text-[clamp(2.85rem,7.3vw,7.4rem)] leading-[.94] font-semibold tracking-[-.067em] text-balance">
//               London pest control <span className="text-[#e4d6ff]">portfolio</span>
//             </h1>
//             <div className="border-l border-white/40 pl-5 sm:pl-7">
//               <p className="max-w-[42ch] text-lg leading-relaxed text-white/90">
//                 Explore illustrative examples of what an inspection or proofing survey can involve across London homes and businesses.
//               </p>
//               <a href="#portfolio-gallery" className={`${button} mt-5 bg-white text-[#221530] hover:bg-[#eee7f8]`}>
//                 Explore the gallery <ArrowDown size={17} aria-hidden="true" />
//               </a>
//             </div>
//           </div>
//         </div>
//       </header>

//       <section id="portfolio-gallery" aria-labelledby="gallery-title" className={`${wrap} scroll-mt-36 py-12 sm:py-18`}>
//         <div className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-[#371B4F]/20 pb-5">
//           <div>
//             <h2 id="gallery-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Explore by property or service</h2>
//             <p role="status" className="mt-2 text-sm text-[#371B4F]">{visible.length} examples</p>
//           </div>
//           <div role="group" aria-label="Filter portfolio examples" className="flex flex-wrap gap-2">
//             {filters.map((label) => (
//               <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}
//                 className={`${button} cursor-pointer border border-[#371B4F]/20 bg-white hover:bg-[#eee7f8] aria-pressed:bg-[#371B4F] aria-pressed:text-white`}>
//                 {label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
//           {visible.map((project, index) => (
//             <button key={project.id} type="button" aria-haspopup="dialog" onClick={(event) => openProject(project, event)}
//               className={`group relative isolate flex min-h-[21rem] cursor-pointer items-end overflow-hidden rounded-[1.5rem] bg-[#221530] text-left text-white sm:min-h-[25rem] ${index % 4 === 0 || index % 4 === 3 ? "xl:col-span-7" : "xl:col-span-5"} ${focus}`}>
//               <ProjectPhoto project={project} eager={index === 0} />
//               <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#221530] via-[#221530]/65 to-transparent" />
//               <span className="relative flex w-full items-end justify-between gap-4 p-5 sm:p-8">
//                 <span>
//                   <span className="text-sm font-bold text-[#e4d6ff]">{project.type}</span>
//                   <span className="mt-2 block max-w-[20ch] text-[clamp(1.7rem,3.35vw,3.4rem)] leading-[1.03] font-semibold tracking-[-.045em]">{project.title}</span>
//                   <span className="mt-3 block max-w-[45ch] text-sm leading-relaxed text-white/90 sm:text-base">{project.summary}</span>
//                 </span>
//                 <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/45 bg-white/15 group-hover:bg-white group-hover:text-[#221530] motion-safe:transition-colors" aria-hidden="true">
//                   <ArrowUpRight size={20} />
//                 </span>
//               </span>
//             </button>
//           ))}
//         </div>
//       </section>

//       <section className={`${wrap} pb-14 sm:pb-20`} aria-labelledby="portfolio-contact">
//         <div className="flex flex-wrap items-end justify-between gap-7 rounded-[1.6rem] bg-linear-to-br from-[#221530] to-[#6055A6] p-6 text-white sm:p-10 xl:p-14">
//           <div>
//             <p className="mb-3 flex items-center gap-2 text-sm font-bold text-[#e4d6ff]"><MapPin size={16} aria-hidden="true" /> London homes and businesses</p>
//             <h2 id="portfolio-contact" className="text-[clamp(2rem,5vw,4.5rem)] leading-none font-semibold tracking-[-.05em]">Discuss your property</h2>
//             <p className="mt-4 max-w-[47ch] leading-relaxed text-white/90">Share the postcode, affected area and what you’ve noticed so we can discuss the next step.</p>
//           </div>
//           <div className="flex flex-wrap gap-3">
//             <Link to="/contact-us/" className={`${button} bg-white text-[#221530] hover:bg-[#eee7f8]`}>Send an enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
//             <a href="tel:+447448701144" className={`${button} border border-white/50 hover:bg-white/15`}>Call 07448 701144</a>
//           </div>
//         </div>
//       </section>

//       <dialog ref={dialog} aria-labelledby="portfolio-detail-title" onClose={closeProject}
//         className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[720px] overflow-y-auto rounded-[1.5rem] bg-white p-0 text-[#221530] shadow-2xl backdrop:bg-[#221530]/80">
//         {active && (
//           <>
//             <div className="relative min-h-48 sm:min-h-64">
//               <ProjectPhoto key={active.id} project={active} eager />
//             </div>
//             <div className="px-6 pt-6 pb-8 sm:px-9">
//               <p className="text-sm font-bold text-[#6055A6]">{active.type} · Illustrative example</p>
//               <h2 id="portfolio-detail-title" className="mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{active.title}</h2>
//               <p className="mt-3 leading-relaxed text-[#371B4F]">{active.summary}</p>
//               <dl className="mt-5 divide-y divide-[#371B4F]/15 border-y border-[#371B4F]/15">
//                 <div className="py-4"><dt className="font-bold">What we’d assess</dt><dd className="mt-1 leading-relaxed text-[#371B4F]">{active.checks}</dd></div>
//                 <div className="py-4"><dt className="font-bold">What we’d discuss next</dt><dd className="mt-1 leading-relaxed text-[#371B4F]">{active.decisions}</dd></div>
//               </dl>
//               <Link to={active.link} onClick={() => dialog.current.close()} className={`${button} mt-6 bg-[#371B4F] text-white hover:bg-[#6055A6]`}>View service <ArrowUpRight size={17} aria-hidden="true" /></Link>
//             </div>
//           </>
//         )}
//         <form method="dialog" className="absolute top-3 right-3">
//           <button type="submit" aria-label="Close project details" className={`grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[#221530] shadow ${focus}`}>
//             <X size={21} aria-hidden="true" />
//           </button>
//         </form>
//       </dialog>
//     </main>
//   );
// }




















import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Building2, House, MapPin, X } from "lucide-react";
import { Link } from "react-router-dom";
import { getServicePath, serviceSections, servicesBySection } from "../data/services.js";

export const portfolioMetadata = {
  path: "/portfolio/",
  title: "Pest Control Portfolio London | Superguard Pest Control UK",
  description: "Explore examples of residential inspections, commercial pest management and bird proofing for London properties.",
};

const projects = [
  {
    id: "flat-mouse-inspection", sector: "Residential", type: "Mouse control", title: "Behind the kitchen units",
    image: "/images/london-flat-mouse-inspection.webp",
    alt: "Inspection of the pipe openings beneath a kitchen sink in a London flat",
    summary: "A flat inspection shaped by kitchen sightings and shared pipework.",
    checks: "Start with the cupboard or appliance where activity was reported. Establish which nearby pipe openings and common service areas are accessible.",
    decisions: "Record the locations that can be checked from inside the flat and identify where a managing agent would need to provide access.",
    link: "/residential-pest-control/mice-control/",
  },
  {
    id: "kitchen-inspection", sector: "Commercial", type: "Restaurant pest control", title: "From prep station to delivery door",
    image: "/images/london-restaurant-kitchen-inspection.webp",
    alt: "Technician inspecting beneath stainless steel equipment in a commercial kitchen",
    summary: "Planning a kitchen inspection around service, stock and shared waste areas.",
    checks: "Map the sightings against prep surfaces, under-counter areas, dry stores and the route to the bin area. Note trading hours and delivery windows.",
    decisions: "Agree which areas are in scope and name the person who can open shared stores or arrange landlord access.",
    link: "/commercial-pest-control/restaurant-pest-control/",
  },
  {
    id: "balcony-proofing", sector: "Bird proofing", type: "Residential bird proofing", title: "A balcony beneath a busy ledge",
    image: "/images/london-balcony-bird-proofing.webp",
    alt: "London brick apartment building with balcony rails and exterior ledges",
    summary: "How perching locations, affected surfaces and exterior access shape a survey.",
    checks: "Identify the ledge or rail in use and note the area affected below. Confirm the elevation, approximate height and whether nesting activity has been observed.",
    decisions: "Confirm who manages the exterior and discuss whether spikes or netting are appropriate once the position and access have been assessed.",
    link: "/residential-pest-control/bird-proofing/",
  },
  {
    id: "bedroom-inspection", sector: "Residential", type: "Bed bug treatment", title: "A room-by-room bedroom inspection",
    image: "/images/london-bedroom-inspection.webp",
    alt: "Technician examining mattress stitching beside a bedroom headboard",
    summary: "Documenting observations by room, furnishing and date.",
    checks: "List the affected rooms, bed frames and seating. Note where evidence was found, what has already been moved and whether work has taken place before.",
    decisions: "Confirm which furnishings and rooms are in scope and discuss preparation and follow-up for the proposed work.",
    link: "/residential-pest-control/bed-bug-treatment/",
  },
  {
    id: "warehouse-inspection", sector: "Commercial", type: "Warehouse pest control", title: "Goods-in, racking and the shared yard",
    image: "/images/london-warehouse-inspection.webp",
    alt: "Loading shutter and numbered storage aisles inside a London warehouse",
    summary: "Using bay and aisle references to plan a visit around site operations.",
    checks: "Match reports to loading doors, racking zones and external routes. Identify the access window, escort requirements and site contact.",
    decisions: "Discuss what can be inspected, what requires a separate appointment and who will receive findings across shifts.",
    link: "/commercial-pest-control/warehouse-pest-control/",
  },
  {
    id: "commercial-bird-proofing", sector: "Bird proofing", type: "Commercial bird proofing", title: "Above a customer entrance",
    image: "/images/london-commercial-bird-proofing.webp",
    alt: "Exterior canopy and upper ledges above a commercial entrance in London",
    summary: "An exterior survey planned around customer access and trading hours.",
    checks: "Record which canopy or upper ledges are used and whether activity affects a doorway, public walkway or goods entrance.",
    decisions: "Confirm building management and access requirements, then discuss the exact surfaces and options relevant to the site.",
    link: "/commercial-pest-control/bird-proofing/",
  },
  {
    id: "terrace-rat-inspection", sector: "Residential", type: "Rat control", title: "Along the garden boundary",
    image: "/images/london-garden-rat-inspection.webp",
    alt: "Rear garden and shared fence behind a London terraced home",
    summary: "Tracing reported outdoor activity around a garden, shed and bin store.",
    checks: "Record sighting locations and distinguish outdoor reports from signs inside the home. Check which boundaries and shared areas can be accessed.",
    decisions: "Discuss which areas an inspection should cover and who can provide access to any adjoining space.",
    link: "/residential-pest-control/rat-control/",
  },
  {
    id: "textile-inspection", sector: "Residential", type: "Carpet moth treatment", title: "Where the rug meets the skirting",
    image: "/images/london-carpet-moth-inspection.webp",
    alt: "Wool rug edge and skirting board beside a wardrobe in a London home",
    summary: "Looking at reported textile damage by room, furnishing and carpet edge.",
    checks: "List affected rugs and carpets, note their original locations and identify any furniture that limits access.",
    decisions: "Discuss which items can be inspected and what evidence may help distinguish moth activity from other causes.",
    link: "/residential-pest-control/carpet-moth-treatment/",
  },
  {
    id: "hotel-room-inspection", sector: "Commercial", type: "Hotel pest control", title: "Between guest rooms and housekeeping",
    image: "/images/london-hotel-room-inspection.webp",
    alt: "Hotel bedroom with upholstered headboard, bedside furniture and access along the bed frame",
    summary: "Organising inspection access around occupancy and linen routes.",
    checks: "Record room numbers and dates of reports. Ask which neighbouring rooms, linen stores and service areas can be opened.",
    decisions: "Agree the visit window with the duty manager and confirm how guest-room findings will be shared.",
    link: "/commercial-pest-control/hotel-pest-control/",
  },
  {
    id: "office-site-inspection", sector: "Commercial", type: "Office pest control", title: "Across a shared office floor",
    image: "/images/london-office-pest-inspection.webp",
    alt: "Shared office kitchenette with fitted cupboards and a utility door in a London workplace",
    summary: "Pinpointing reports near a staff kitchen and communal service areas.",
    checks: "Identify the floor, room and fixture closest to each report. Check which service cupboards need building-management access.",
    decisions: "Confirm what can be inspected and nominate the facilities contact who should receive the findings.",
    link: "/commercial-pest-control/office-pest-control/",
  },
];

const filters = ["All examples", "Residential", "Commercial", "Bird proofing"];
const wrap = "mx-auto w-full max-w-[1460px] px-5 sm:px-10 xl:px-16";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-colors ${focus}`;

function ProjectPhoto({ project, eager = false }) {
  const [failed, setFailed] = useState(false);
  const Icon = project.sector === "Residential" ? House : Building2;

  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_75%_18%,#6055A6,#371B4F_57%,#221530)]">
      {failed ? (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <span className="grid size-24 place-items-center rounded-full border border-white/30 text-white/75 shadow-[0_0_0_1.5rem_#ffffff10,0_0_0_3rem_#ffffff09]">
            <Icon size={35} strokeWidth={1.25} />
          </span>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
        />
      )}
    </div>
  );
}

const featuredServiceLinks = [
  {
    section: "residential",
    title: "Residential pest control",
    slugs: ["mice-control", "rat-control", "bed-bug-treatment", "cockroach-control", "wasp-nest-treatment"],
  },
  {
    section: "commercial",
    title: "Commercial pest control",
    slugs: ["restaurant-pest-control", "office-pest-control", "warehouse-pest-control", "pest-management-contracts", "bird-proofing"],
  },
];

function PortfolioServiceLinks() {
  return (
    <section aria-labelledby="portfolio-service-links" className={`${wrap} pb-10 sm:pb-14`}>
      <div className="rounded-2xl border border-[#371B4F]/15 bg-white px-5 py-5 sm:px-7">
        <h2 id="portfolio-service-links" className="text-xl font-semibold tracking-tight text-[#221530]">
          Explore pest control services in London
        </h2>
        <div className="mt-4 grid gap-4 border-t border-[#371B4F]/15 pt-4 md:grid-cols-2 md:gap-7">
          {featuredServiceLinks.map(({ section, title, slugs }) => (
            <nav key={section} aria-label={title} className="min-w-0">
              <h3 className="text-sm font-bold text-[#371B4F]">
                <Link to={serviceSections[section].path}
                  className={`inline-flex items-center gap-1.5 hover:underline ${focus}`}>
                  {title} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </h3>
              <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                {slugs.map((slug) => {
                  const service = servicesBySection[section].find((item) => item.slug === slug);
                  return service && (
                    <li key={slug}>
                      <Link to={getServicePath(section, slug)}
                        className={`inline-flex min-h-9 items-center text-sm font-medium text-[#371B4F] underline decoration-[#6055A6]/40 underline-offset-4 hover:text-[#6055A6] ${focus}`}>
                        {service.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState(filters[0]);
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const visible = filter === filters[0] ? projects : projects.filter((project) => project.sector === filter);

  function openProject(project, event) {
    trigger.current = event.currentTarget;
    setActive(project);
    dialog.current.showModal();
  }

  function closeProject() {
    setActive(null);
    trigger.current?.focus();
    trigger.current = null;
  }

  return (
    <main className="bg-[#f6f1fa] text-[#221530]">
      <header className="relative isolate overflow-hidden bg-[#221530] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_88%_0%,#6055A6,#371B4F_39%,#221530_77%)]" />
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 border-b border-white/20 py-4 text-sm text-white/90">
            <Link to="/" className={`hover:underline ${focus}`}>Home</Link><span aria-hidden="true">/</span><span aria-current="page">Portfolio</span>
          </nav>
          <div className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-14">
            <h1 className="text-[clamp(2.85rem,7.3vw,7.4rem)] leading-[.94] font-semibold tracking-[-.067em] text-balance">
              London pest control <span className="text-[#e4d6ff]">portfolio</span>
            </h1>
            <div className="border-l border-white/40 pl-5 sm:pl-7">
              <p className="max-w-[42ch] text-lg leading-relaxed text-white/90">
                Explore illustrative examples of what an inspection or proofing survey can involve across London homes and businesses.
              </p>
              <a href="#portfolio-gallery" className={`${button} mt-5 bg-white text-[#221530] hover:bg-[#eee7f8]`}>
                Explore the gallery <ArrowDown size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="portfolio-gallery" aria-labelledby="gallery-title" className={`${wrap} scroll-mt-36 py-12 sm:py-18`}>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-[#371B4F]/20 pb-5">
          <div>
            <h2 id="gallery-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Explore by property or service</h2>
            <p role="status" className="mt-2 text-sm text-[#371B4F]">{visible.length} examples</p>
          </div>
          <div role="group" aria-label="Filter portfolio examples" className="flex flex-wrap gap-2">
            {filters.map((label) => (
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}
                className={`${button} cursor-pointer border border-[#371B4F]/20 bg-white hover:bg-[#eee7f8] aria-pressed:bg-[#371B4F] aria-pressed:text-white`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
          {visible.map((project, index) => (
            <button key={project.id} type="button" aria-haspopup="dialog" onClick={(event) => openProject(project, event)}
              className={`group relative isolate flex min-h-[21rem] cursor-pointer items-end overflow-hidden rounded-[1.5rem] bg-[#221530] text-left text-white sm:min-h-[25rem] ${index % 4 === 0 || index % 4 === 3 ? "xl:col-span-7" : "xl:col-span-5"} ${focus}`}>
              <ProjectPhoto project={project} eager={index === 0} />
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#221530] via-[#221530]/65 to-transparent" />
              <span className="relative flex w-full items-end justify-between gap-4 p-5 sm:p-8">
                <span>
                  <span className="text-sm font-bold text-[#e4d6ff]">{project.type}</span>
                  <span className="mt-2 block max-w-[20ch] text-[clamp(1.7rem,3.35vw,3.4rem)] leading-[1.03] font-semibold tracking-[-.045em]">{project.title}</span>
                  <span className="mt-3 block max-w-[45ch] text-sm leading-relaxed text-white/90 sm:text-base">{project.summary}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/45 bg-white/15 group-hover:bg-white group-hover:text-[#221530] motion-safe:transition-colors" aria-hidden="true">
                  <ArrowUpRight size={20} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-14 sm:pb-20`} aria-labelledby="portfolio-contact">
        <div className="flex flex-wrap items-end justify-between gap-7 rounded-[1.6rem] bg-linear-to-br from-[#221530] to-[#6055A6] p-6 text-white sm:p-10 xl:p-14">
          <div>
            <p className="mb-3 flex items-center gap-2 text-sm font-bold text-[#e4d6ff]"><MapPin size={16} aria-hidden="true" /> London homes and businesses</p>
            <h2 id="portfolio-contact" className="text-[clamp(2rem,5vw,4.5rem)] leading-none font-semibold tracking-[-.05em]">Discuss your property</h2>
            <p className="mt-4 max-w-[47ch] leading-relaxed text-white/90">Share the postcode, affected area and what you’ve noticed so we can discuss the next step.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact-us/" className={`${button} bg-white text-[#221530] hover:bg-[#eee7f8]`}>Send an enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a href="tel:+447448701144" className={`${button} border border-white/50 hover:bg-white/15`}>Call 07448 701144</a>
          </div>
        </div>
      </section>

      <PortfolioServiceLinks />

      <dialog ref={dialog} aria-labelledby="portfolio-detail-title" onClose={closeProject}
        className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[720px] overflow-y-auto rounded-[1.5rem] bg-white p-0 text-[#221530] shadow-2xl backdrop:bg-[#221530]/80">
        {active && (
          <>
            <div className="relative min-h-48 sm:min-h-64">
              <ProjectPhoto key={active.id} project={active} eager />
            </div>
            <div className="px-6 pt-6 pb-8 sm:px-9">
              <p className="text-sm font-bold text-[#6055A6]">{active.type} · Illustrative example</p>
              <h2 id="portfolio-detail-title" className="mt-2 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{active.title}</h2>
              <p className="mt-3 leading-relaxed text-[#371B4F]">{active.summary}</p>
              <dl className="mt-5 divide-y divide-[#371B4F]/15 border-y border-[#371B4F]/15">
                <div className="py-4"><dt className="font-bold">What we’d assess</dt><dd className="mt-1 leading-relaxed text-[#371B4F]">{active.checks}</dd></div>
                <div className="py-4"><dt className="font-bold">What we’d discuss next</dt><dd className="mt-1 leading-relaxed text-[#371B4F]">{active.decisions}</dd></div>
              </dl>
              <Link to={active.link} onClick={() => dialog.current.close()} className={`${button} mt-6 bg-[#371B4F] text-white hover:bg-[#6055A6]`}>View service <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </>
        )}
        <form method="dialog" className="absolute top-3 right-3">
          <button type="submit" aria-label="Close project details" className={`grid size-11 cursor-pointer place-items-center rounded-full bg-white text-[#221530] shadow ${focus}`}>
            <X size={21} aria-hidden="true" />
          </button>
        </form>
      </dialog>
    </main>
  );
}