// import { useState } from "react";
// import { Phone } from "lucide-react";
// import { Link } from "react-router-dom";
// import { getServicePath, servicesBySection } from "../data/services.js";

// const services = servicesBySection.commercial;

// const sectorGroups = [
//   {
//     title: "Food & hospitality",
//     slugs: [
//       "restaurant-pest-control",
//       "hotel-pest-control",
//       "pub-bar-cafe-pest-control",
//       "food-manufacturing-pest-control",
//     ],
//   },
//   {
//     title: "Workplaces & distribution",
//     slugs: [
//       "office-pest-control",
//       "warehouse-pest-control",
//       "retail-pest-control",
//       "property-management-pest-control",
//     ],
//   },
//   {
//     title: "Facilities & ongoing protection",
//     slugs: [
//       "school-pest-control",
//       "healthcare-pest-control",
//       "pest-management-contracts",
//       "bird-proofing",
//     ],
//   },
// ].map(({ title, slugs }) => ({
//   title,
//   items: slugs.map((slug) => services.find((service) => service.slug === slug)),
// }));

// const questions = [
//   {
//     question: "Do you provide commercial pest control across London?",
//     answer:
//       "Yes. Tell us your business postcode, the type of premises you manage and where you’ve noticed activity. We can then discuss a visit and any access requirements.",
//   },
//   {
//     question: "Can I enquire about ongoing pest management?",
//     answer:
//       "Yes. Tell us whether you’re dealing with an immediate issue or looking for scheduled inspections. We can discuss the areas you need covered, visit frequency and the scope of the work.",
//   },
//   {
//     question: "What affects a commercial pest control quote?",
//     answer:
//       "A quote can depend on the pest, the size and layout of the premises, access restrictions and the work involved. For ongoing management, visit frequency and the number of sites can also affect the scope.",
//   },
//   {
//     question: "Can you work around our opening hours?",
//     answer:
//       "Share your opening hours and any times when access is restricted. We’ll discuss suitable appointment options before arranging a visit.",
//   },
// ];

// function CommercialPhoto({ src, alt, priority = false }) {
//   const [failed, setFailed] = useState(false);

//   return failed ? null : (
//     <img
//       src={src}
//       alt={alt}
//       width={priority ? 1440 : 900}
//       height={priority ? 1080 : 720}
//       loading={priority ? "eager" : "lazy"}
//       fetchPriority={priority ? "high" : undefined}
//       decoding="async"
//       onError={() => setFailed(true)}
//     />
//   );
// }

// export default function Commercial() {
//   const [selected, setSelected] = useState(services[0]);

//   return (
//     <main className="sg-com">
//       <style>{`
//         .sg-com {
//           --ink: #221530;
//           --plum: #371B4F;
//           --violet: #6055A6;
//           background: var(--ink);
//           color: white;
//         }

//         .sg-com :is(a, summary):focus-visible {
//           outline: 2px solid white;
//           outline-offset: 4px;
//         }

//         .sg-com-wrap {
//           width: min(calc(100% - 40px), 1400px);
//           margin-inline: auto;
//         }

//         .sg-com-hero {
//           overflow: hidden;
//           border-bottom: 1px solid #ffffff27;
//           background: radial-gradient(ellipse at 78% 42%, var(--plum), var(--ink) 72%);
//         }

//         .sg-com-hero-grid {
//           display: grid;
//           grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr);
//           align-items: center;
//           gap: clamp(28px, 6vw, 96px);
//           min-height: clamp(525px, 75svh, 775px);
//           padding-block: clamp(52px, 8vw, 112px);
//         }

//         .sg-com-brand {
//           margin: 0 0 15px;
//           color: #ffffffca;
//           font-size: .875rem;
//           font-weight: 700;
//         }

//         .sg-com :is(h1, h2) {
//           margin: 0;
//           letter-spacing: -.06em;
//           line-height: 1.02;
//           font-weight: 760;
//           text-wrap: balance;
//         }

//         .sg-com h1 { font-size: clamp(2.85rem, 6.2vw, 6.5rem); }
//         .sg-com h2 { font-size: clamp(2.25rem, 4.8vw, 4.75rem); }

//         .sg-com-lead {
//           max-width: 53ch;
//           margin: 18px 0 0;
//           color: #ffffffd1;
//           line-height: 1.65;
//           font-size: clamp(1rem, 1.5vw, 1.18rem);
//         }

//         .sg-com-actions {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 10px;
//           margin-top: 24px;
//         }

//         .sg-com-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           min-height: 48px;
//           padding: 10px 16px;
//           color: white;
//           background: var(--violet);
//           border: 1px solid #ffffff3c;
//           border-radius: 8px;
//           text-decoration: none;
//           font-size: .9375rem;
//           font-weight: 750;
//         }

//         .sg-com-button:hover { background: var(--plum); }
//         .sg-com-button-alt { background: transparent; }

//         .sg-com-stage {
//           position: relative;
//           isolation: isolate;
//           perspective: 950px;
//           margin-right: 14px;
//         }

//         .sg-com-stage::before,
//         .sg-com-stage::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           z-index: -1;
//           border: 1px solid #ffffff32;
//           border-radius: 16px;
//         }

//         .sg-com-stage::before {
//           background: var(--violet);
//           transform: translate(15px, 16px) rotate(4deg);
//           opacity: .55;
//         }

//         .sg-com-stage::after {
//           background: var(--plum);
//           transform: translate(8px, 8px) rotate(2deg);
//         }

//         .sg-com-stage-image {
//           aspect-ratio: 4 / 3;
//           overflow: hidden;
//           border: 1px solid #ffffff40;
//           border-radius: 16px;
//           background: var(--plum);
//           background-image: linear-gradient(140deg, var(--violet), var(--plum) 60%, var(--ink));
//           box-shadow: 0 26px 58px #221530b8;
//           transform: rotateY(-8deg) rotateX(2deg);
//           transition: transform 380ms cubic-bezier(.2,.7,.2,1);
//         }

//         .sg-com-stage:hover .sg-com-stage-image { transform: rotateY(0) rotateX(0); }

//         .sg-com-stage-image img,
//         .sg-com-preview-media img {
//           display: block;
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .sg-com-section { padding-block: clamp(56px, 8vw, 105px); }
//         #commercial-sectors { scroll-margin-top: 100px; }

//         .sg-com-directory {
//           display: grid;
//           grid-template-columns: minmax(0, 1.25fr) minmax(0, .85fr);
//           align-items: start;
//           gap: clamp(28px, 5vw, 72px);
//           margin-top: 36px;
//         }

//         .sg-com-group + .sg-com-group { margin-top: 25px; }

//         .sg-com-group h3 {
//           margin: 0 0 10px;
//           color: #ffffffbd;
//           font-size: .875rem;
//           font-weight: 750;
//         }

//         .sg-com-group ul {
//           margin: 0;
//           padding: 0;
//           list-style: none;
//           border-top: 1px solid #ffffff29;
//         }

//         .sg-com-row {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           min-height: 54px;
//           padding: 10px 13px;
//           border-bottom: 1px solid #ffffff29;
//           border-left: 2px solid transparent;
//           color: white;
//           font-size: clamp(1rem, 1.4vw, 1.13rem);
//           font-weight: 680;
//           line-height: 1.35;
//           text-decoration: none;
//         }

//         .sg-com-row:hover,
//         .sg-com-row:focus-visible,
//         .sg-com-row[data-previewed="true"] {
//           background: var(--plum);
//           border-left-color: var(--violet);
//         }

//         .sg-com-preview {
//           position: sticky;
//           top: 103px;
//           display: block;
//           overflow: hidden;
//           border: 1px solid #ffffff35;
//           border-radius: 16px;
//           color: white;
//           background: var(--plum);
//           box-shadow: 0 16px 36px #2215308c;
//           text-decoration: none;
//         }

//         .sg-com-preview:hover { border-color: #ffffff74; }

//         .sg-com-preview-media {
//           aspect-ratio: 5 / 4;
//           overflow: hidden;
//           background: radial-gradient(ellipse at 70% 20%, var(--violet), var(--plum) 70%);
//         }

//         .sg-com-preview-media img { animation: sg-com-photo-in 250ms ease-out both; }

//         @keyframes sg-com-photo-in {
//           from { opacity: .55; transform: scale(1.045); }
//           to { opacity: 1; transform: scale(1); }
//         }

//         .sg-com-preview-copy { padding: clamp(16px, 2.4vw, 25px); }
//         .sg-com-preview-copy strong { font-size: 1.22rem; }
//         .sg-com-preview-copy p { margin: 8px 0 0; color: #ffffffd0; line-height: 1.55; }

//         .sg-com-faq {
//           border-top: 1px solid #ffffff29;
//           background: var(--plum);
//         }

//         .sg-com-faq-grid {
//           display: grid;
//           grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
//           gap: clamp(25px, 6vw, 90px);
//         }

//         .sg-com-faq-list { border-top: 1px solid #ffffff36; }
//         .sg-com-faq details { border-bottom: 1px solid #ffffff36; }
//         .sg-com-faq summary { padding-block: 15px; cursor: pointer; font-weight: 700; }
//         .sg-com-faq details p { margin: 0 0 17px; color: #ffffffcf; line-height: 1.65; }

//         @media (max-width: 850px) {
//           .sg-com-hero-grid, .sg-com-directory, .sg-com-faq-grid {
//             grid-template-columns: 1fr;
//           }

//           .sg-com-stage { max-width: 650px; }
//           .sg-com-preview { display: none; }
//         }

//         @media (max-width: 560px) {
//           .sg-com-stage-image { transform: none; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .sg-com-stage-image { transition: none; }
//           .sg-com-stage:hover .sg-com-stage-image { transform: none; }
//           .sg-com-preview-media img { animation: none; }
//         }
//       `}</style>

//       <section className="sg-com-hero" aria-labelledby="commercial-title">
//         <div className="sg-com-wrap sg-com-hero-grid">
//           <div>
//             <p className="sg-com-brand">Superguard Pest Control UK</p>
//             <h1 id="commercial-title">Commercial pest control in London</h1>
//             <p className="sg-com-lead">
//               Pest inspections, treatment and proofing for London businesses.
//               Find support for your type of premises or talk to us about pest
//               activity and ongoing monitoring.
//             </p>

//             <div className="sg-com-actions">
//               <a className="sg-com-button" href="#commercial-sectors">
//                 Find your business sector
//               </a>
//               <a className="sg-com-button sg-com-button-alt" href="tel:+447448701144">
//                 <Phone size={17} aria-hidden="true" />
//                 07448 701144
//               </a>
//             </div>
//           </div>

//           <div className="sg-com-stage">
//             <div className="sg-com-stage-image">
//               <CommercialPhoto
//                 src="/images/commercial-pest-control-hero.webp"
//                 alt="Superguard pest control technician inspecting commercial premises in London"
//                 priority
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section
//         id="commercial-sectors"
//         className="sg-com-wrap sg-com-section"
//         aria-labelledby="commercial-sectors-title"
//       >
//         <h2 id="commercial-sectors-title">Pest control for your premises</h2>
//         <p className="sg-com-lead">
//           Choose your sector to see the areas we can inspect, what to include
//           in your enquiry and how to arrange a visit.
//         </p>

//         <div className="sg-com-directory">
//           <div>
//             {sectorGroups.map(({ title, items }) => (
//               <div className="sg-com-group" key={title}>
//                 <h3>{title}</h3>
//                 <ul>
//                   {items.map((service) => (
//                     <li key={service.slug}>
//                       <Link
//                         to={getServicePath("commercial", service.slug)}
//                         className="sg-com-row"
//                         data-previewed={selected.slug === service.slug || undefined}
//                         onPointerEnter={(event) => {
//                           if (event.pointerType === "mouse") setSelected(service);
//                         }}
//                         onFocus={() => setSelected(service)}
//                       >
//                         {service.name}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}
//           </div>

//           <Link
//             to={getServicePath("commercial", selected.slug)}
//             className="sg-com-preview"
//           >
//             <div className="sg-com-preview-media">
//               <CommercialPhoto
//                 key={selected.image}
//                 src={selected.image}
//                 alt={selected.imageAlt}
//               />
//             </div>
//             <div className="sg-com-preview-copy">
//               <strong>{selected.name}</strong>
//               <p>{selected.summary}</p>
//             </div>
//           </Link>
//         </div>
//       </section>

//       <section className="sg-com-faq" aria-labelledby="commercial-faq-title">
//         <div className="sg-com-wrap sg-com-section sg-com-faq-grid">
//           <div>
//             <h2 id="commercial-faq-title">Discuss your site requirements</h2>
//             <p className="sg-com-lead">
//               Include your business postcode, premises type and the areas
//               affected. If you manage more than one site, mention that in your
//               enquiry.
//             </p>
//             <div className="sg-com-actions">
//               <Link to="/contact-us/" className="sg-com-button">
//                 Send a commercial enquiry
//               </Link>
//             </div>
//           </div>

//           <div className="sg-com-faq-list">
//             {questions.map(({ question, answer }) => (
//               <details key={question}>
//                 <summary>{question}</summary>
//                 <p>{answer}</p>
//               </details>
//             ))}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }















// import { useState } from "react";
// import {
//   ArrowDown,
//   ArrowUpRight,
//   Building2,
//   ClipboardList,
//   Factory,
//   MapPin,
//   Phone,
//   Plus,
//   Utensils,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { getServicePath, servicesBySection } from "../data/services.js";

// const PHONE = "07448 701144";
// const CALL = "tel:+447448701144";
// const CONTACT = "/contact-us/";
// const HERO = "/images/commercial-pest-control-hero.webp";

// const wrap = "mx-auto w-full max-w-[1480px] px-5 sm:px-10 xl:px-16";
// const focus =
//   "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
// const display =
//   "text-[clamp(2.35rem,5.2vw,5.1rem)] font-semibold leading-[.98] tracking-[-.06em] text-balance";
// const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-colors ${focus}`;
// const solid = `${button} bg-[#371B4F] text-white hover:bg-[#6055A6]`;
// const white = `${button} bg-white text-[#221530] hover:bg-[#eee8fb]`;
// const outline = `${button} border border-white/50 text-white hover:bg-white/15`;

// const groups = [
//   {
//     id: "food-hospitality",
//     name: "Food & hospitality",
//     intro:
//       "Plan around prep, service, deliveries and housekeeping. Start with the type of premises you manage.",
//     Icon: Utensils,
//     background: "bg-[#f2edf9] text-[#221530]",
//     services: [
//       [
//         "restaurant-pest-control",
//         "Restaurants & Kitchens Pest Control",
//         "Tell us whether activity is around prep stations, equipment, deliveries or waste storage. Share service and cleaning hours so we can discuss access to those areas.",
//       ],
//       [
//         "hotel-pest-control",
//         "Hotels & Guest Houses Pest Control",
//         "Give the room numbers and dates of any reports, and mention linked areas such as linen stores, housekeeping rooms or back-of-house corridors.",
//       ],
//       [
//         "pub-bar-cafe-pest-control",
//         "Pubs, Bars & Cafés Pest Control",
//         "Describe activity behind counters, in cellars or near shared bins. Let us know when staff can open stockrooms and under-counter areas.",
//       ],
//       [
//         "food-manufacturing-pest-control",
//         "Food Manufacturing Pest Control",
//         "Identify the affected production line, storage area or loading bay. Share site induction, hygiene and reporting requirements when discussing the visit.",
//       ],
//     ],
//   },
//   {
//     id: "workplaces-distribution",
//     name: "Workplaces & logistics",
//     intro:
//       "Use floor, aisle or bay references to pinpoint activity. Flag shared spaces and restricted access when you enquire.",
//     Icon: Factory,
//     background: "bg-[#371B4F] text-white",
//     services: [
//       [
//         "office-pest-control",
//         "Office Pest Control",
//         "Log which floors, kitchenettes or utility areas are affected. If the issue crosses tenancy boundaries, identify who can open shared rooms and service areas.",
//       ],
//       [
//         "retail-pest-control",
//         "Retail & Supermarkets Pest Control",
//         "Identify the aisle, stockroom or goods entrance involved. Tell us your trading hours and whether centre management controls access to shared areas.",
//       ],
//       [
//         "warehouse-pest-control",
//         "Warehouses & Distribution Pest Control",
//         "Give bay and aisle numbers, and explain any restrictions around racking, forklift routes or loading schedules before arranging a visit.",
//       ],
//       [
//         "industrial-pest-control",
//         "Industrial Premises Pest Control",
//         "Share the affected building or work zone, shift patterns and any spaces that require authorisation, an escort or a site induction.",
//       ],
//     ],
//   },
//   {
//     id: "facilities-protection",
//     name: "Facilities & protection",
//     intro:
//       "Find support for managed buildings, sensitive sites, scheduled monitoring and exterior proofing.",
//     Icon: ClipboardList,
//     background: "bg-[#6055A6] text-white",
//     services: [
//       [
//         "property-management-pest-control",
//         "Managed Properties Pest Control",
//         "List affected units and communal spaces separately. Name the keyholder or managing contact who can coordinate access across the building.",
//       ],
//       [
//         "school-pest-control",
//         "Schools & Education Pest Control",
//         "Provide room or building references and a named facilities contact. Share site sign-in requirements and when the affected spaces can be accessed.",
//       ],
//       [
//         "healthcare-pest-control",
//         "Healthcare Facilities Pest Control",
//         "Tell us which department, store or service area is affected. Confirm local access requirements and who can coordinate a visit around site operations.",
//       ],
//       [
//         "pest-management-contracts",
//         "Commercial Pest Management Contracts",
//         "Send your site list and highlight recurring problem areas. Discuss inspection frequency, reporting contacts and the scope required at each location.",
//       ],
//       [
//         "bird-proofing",
//         "Commercial Bird Proofing",
//         "Identify the ledges, signs, canopies or rooflines in use and any entrances or loading areas affected. Mention who manages the exterior and can authorise access.",
//       ],
//     ],
//   },
// ];

// const commercialServices = servicesBySection.commercial;
// const serviceBySlug = new Map(
//   commercialServices.map((service) => [service.slug, service]),
// );

// function findCommercialService(slug) {
//   if (slug === "industrial-pest-control") {
//     return (
//       serviceBySlug.get(slug) ??
//       commercialServices.find(({ slug: entrySlug }) =>
//         entrySlug.includes("industrial"),
//       )
//     );
//   }

//   return serviceBySlug.get(slug);
// }

// const listedSlugs = new Set(
//   groups.flatMap(({ services }) =>
//     services.map(([slug]) => findCommercialService(slug)?.slug ?? slug),
//   ),
// );

// const additionalServices = commercialServices.filter(
//   ({ slug }) => !listedSlugs.has(slug),
// );

// const visitSteps = [
//   [
//     "Pinpoint the affected areas",
//     "Give the postcode and premises type. Describe where activity was reported, when it began and whether it has appeared elsewhere on site.",
//   ],
//   [
//     "Arrange site access",
//     "Name a site contact and share your opening hours, delivery windows and access requirements. Flag areas that need a keyholder or escort.",
//   ],
//   [
//     "Agree the scope",
//     "Discuss which areas the visit should cover, who needs to receive the findings and whether further work or scheduled monitoring is appropriate.",
//   ],
// ];

// const questions = [
//   [
//     "Do you cover commercial premises across London?",
//     "Yes. Send your full business postcode and premises type so we can discuss access and suitable appointment options.",
//   ],
//   [
//     "Can we arrange a visit around our opening hours?",
//     "Share your trading hours, delivery schedule and when staff can provide access to the affected areas. We’ll discuss appointment options with you.",
//   ],
//   [
//     "Can I enquire about more than one location?",
//     "Yes. Include the postcode, premises type and access contact for each location. Flag any site with an active issue so it can be discussed separately.",
//   ],
//   [
//     "What affects a commercial pest control quote?",
//     "The premises layout, areas affected, access and work involved can all affect the quote. For ongoing management, the number of sites and proposed visit frequency also matter.",
//   ],
//   [
//     "Can I discuss an ongoing pest management contract?",
//     "Yes. Share the premises you manage, previous problem areas and your reporting needs so we can discuss the scope and visit frequency.",
//   ],
//   [
//     "What if the affected area is managed by our landlord?",
//     "Tell us which area is affected and who controls access. If it’s a shared riser, bin store or service corridor, a landlord or managing agent may need to coordinate entry.",
//   ],
// ];

// function Photo({ src, alt, priority = false, Icon = Building2 }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div className="absolute inset-0 overflow-hidden bg-[#371B4F]">
//       {failed || !src ? (
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_75%_25%,#6055A6,#371B4F_60%,#221530)] text-white/70"
//         >
//           <div className="grid size-24 place-items-center rounded-3xl border border-white/30 shadow-[0_0_0_1.5rem_#ffffff0d,0_0_0_3rem_#ffffff08]">
//             <Icon size={40} strokeWidth={1.25} />
//           </div>
//         </div>
//       ) : (
//         <img
//           src={src}
//           alt={alt}
//           loading={priority ? "eager" : "lazy"}
//           fetchPriority={priority ? "high" : undefined}
//           decoding="async"
//           onError={() => setFailed(true)}
//           className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
//         />
//       )}
//     </div>
//   );
// }

// function ServiceFeature({ slug, title, description, index, Icon }) {
//   const service = findCommercialService(slug);
//   const industrial = slug === "industrial-pest-control";
//   const image =
//     service?.image ??
//     (industrial ? "/images/industrial-pest-control.webp" : undefined);
//   const imageAlt =
//     service?.imageAlt ??
//     (industrial ? "Pest inspection at an industrial premises in London" : "");
//   const destination = service
//     ? getServicePath("commercial", service.slug)
//     : CONTACT;

//   return (
//     <article
//       className="grid overflow-hidden rounded-[1.5rem] bg-white text-[#221530] shadow-[0_14px_45px_#2215301a] ring-1 ring-[#221530]/10 lg:grid-cols-2"
//       aria-labelledby={`commercial-${slug}-title`}
//     >
//       <div
//         className={`group relative min-h-52 overflow-hidden sm:min-h-72 ${
//           index % 2 === 1 ? "lg:order-last" : ""
//         }`}
//       >
//         <Photo key={image} src={image} alt={imageAlt} Icon={Icon} />
//       </div>

//       <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-10 sm:py-10 xl:px-14">
//         <h3
//           id={`commercial-${slug}-title`}
//           className="max-w-[19ch] text-[clamp(1.85rem,3.25vw,3.4rem)] font-semibold leading-[1.04] tracking-[-.05em] text-balance"
//         >
//           {title}
//         </h3>

//         <p className="mt-4 max-w-[52ch] leading-relaxed text-[#371B4F] sm:text-lg">
//           {description}
//         </p>

//         <Link
//           to={destination}
//           aria-label={service ? `View details for ${title}` : `Enquire about ${title}`}
//           className={`${solid} mt-6`}
//         >
//           {service ? "View service details" : "Enquire about this service"}
//           <ArrowUpRight size={17} aria-hidden="true" />
//         </Link>
//       </div>
//     </article>
//   );
// }

// export default function Commercial() {
//   return (
//     <main className="bg-white text-[#221530]">
//       <header className="bg-[#221530] text-white" aria-labelledby="commercial-title">
//         <div className={wrap}>
//           <nav
//             aria-label="Breadcrumb"
//             className="flex flex-wrap items-center gap-2 border-b border-white/20 py-4 text-sm text-white/85"
//           >
//             <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
//             <span aria-hidden="true">/</span>
//             <span aria-current="page">Commercial pest control</span>
//           </nav>

//           <div className="relative isolate my-6 grid min-h-[32rem] items-end overflow-hidden rounded-[1.75rem] sm:my-8 sm:min-h-[39rem]">
//             <Photo
//               src={HERO}
//               alt="Superguard technician inspecting commercial premises in London"
//               priority
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#221530] via-[#221530]/85 to-[#221530]/15 sm:bg-linear-to-r sm:from-[#221530] sm:via-[#221530]/85 sm:to-[#221530]/15"
//             />

//             <div className="relative max-w-[54rem] px-6 py-10 sm:px-12 sm:py-14 xl:px-16">
//               <p className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#e8ddff]">
//                 <MapPin size={17} aria-hidden="true" /> Serving London businesses
//               </p>
//               <h1
//                 id="commercial-title"
//                 className="text-[clamp(2.6rem,7.2vw,7rem)] font-semibold leading-[.94] tracking-[-.065em] text-balance"
//               >
//                 Commercial pest control <span className="text-[#d9caff]">in London</span>
//               </h1>
//               <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-white/90 sm:text-lg">
//                 Pest inspection, treatment, proofing and ongoing management for
//                 restaurants, workplaces and facilities across London.
//               </p>
//               <div className="mt-7 flex flex-wrap gap-3">
//                 <Link to={CONTACT} className={white}>
//                   Send a commercial enquiry <ArrowUpRight size={17} aria-hidden="true" />
//                 </Link>
//                 <a href={CALL} className={outline}>
//                   <Phone size={16} aria-hidden="true" /> {PHONE}
//                 </a>
//               </div>
//             </div>
//           </div>

//           <nav
//             aria-label="Jump to a commercial sector"
//             className="grid gap-px overflow-hidden rounded-t-xl bg-white/25 sm:grid-cols-3"
//           >
//             {groups.map(({ id, name, Icon }) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 className={`flex min-h-14 items-center gap-3 bg-[#371B4F] px-4 py-3 text-sm font-semibold hover:bg-[#6055A6] sm:px-6 ${focus}`}
//               >
//                 <Icon size={18} aria-hidden="true" />
//                 {name}
//                 <ArrowDown size={15} className="ml-auto" aria-hidden="true" />
//               </a>
//             ))}
//           </nav>
//         </div>
//       </header>

//       <section id="commercial-sectors" className="scroll-mt-36" aria-labelledby="commercial-services-title">
//         <div className={`${wrap} grid items-end gap-5 py-12 sm:py-16 lg:grid-cols-[1fr_.7fr] lg:gap-12`}>
//           <h2 id="commercial-services-title" className={display}>
//             Pest control for your premises
//           </h2>
//           <p className="max-w-[48ch] text-lg leading-relaxed text-[#371B4F]">
//             Find the service that matches your site. Each listing explains what
//             information to have ready when you get in touch.
//           </p>
//         </div>

//         {groups.map(({ id, name, intro, Icon, background, services }) => (
//           <section
//             key={id}
//             id={id}
//             aria-labelledby={`${id}-title`}
//             className={`scroll-mt-36 ${background}`}
//           >
//             <div className={`${wrap} py-12 sm:py-16 xl:py-20`}>
//               <div className="mb-8 flex flex-wrap items-start gap-4 sm:mb-10 sm:gap-5">
//                 <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#371B4F] ring-1 ring-[#371B4F]/10">
//                   <Icon size={23} aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2 id={`${id}-title`} className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
//                     {name}
//                   </h2>
//                   <p className="mt-3 max-w-[62ch] leading-relaxed">{intro}</p>
//                 </div>
//               </div>

//               <div className="grid gap-5 sm:gap-7">
//                 {services.map(([slug, title, description], index) => (
//                   <ServiceFeature
//                     key={slug}
//                     slug={slug}
//                     title={title}
//                     description={description}
//                     index={index}
//                     Icon={Icon}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>
//         ))}

//         {additionalServices.length > 0 && (
//           <section className="bg-[#f2edf9]" aria-labelledby="additional-commercial-title">
//             <div className={`${wrap} py-12 sm:py-16`}>
//               <h2 id="additional-commercial-title" className={`${display} mb-8`}>
//                 More commercial services
//               </h2>
//               <div className="grid gap-5 sm:gap-7">
//                 {additionalServices.map((service, index) => (
//                   <ServiceFeature
//                     key={service.slug}
//                     slug={service.slug}
//                     title={service.name}
//                     description={service.summary}
//                     index={index}
//                     Icon={Building2}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}
//       </section>

//       <section className={`${wrap} py-14 sm:py-20`} aria-labelledby="commercial-visit-title">
//         <h2 id="commercial-visit-title" className={display}>Plan the visit around your site</h2>
//         <ol className="mt-8 grid overflow-hidden rounded-2xl border border-[#371B4F]/15 md:grid-cols-3">
//           {visitSteps.map(([title, text], index) => (
//             <li
//               key={title}
//               className="border-b border-[#371B4F]/15 bg-[#f8f5fc] p-6 last:border-b-0 sm:p-8 md:border-r md:border-b-0 md:last:border-r-0"
//             >
//               <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-[#6055A6] text-sm font-bold text-white">
//                 {index + 1}
//               </span>
//               <h3 className="mt-4 text-2xl font-semibold tracking-tight">{title}</h3>
//               <p className="mt-3 leading-relaxed text-[#371B4F]">{text}</p>
//             </li>
//           ))}
//         </ol>
//       </section>

//       <section className="bg-[#f2edf9]" aria-labelledby="commercial-faq-title">
//         <div className={`${wrap} grid gap-8 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
//           <h2 id="commercial-faq-title" className={display}>Before you arrange a visit</h2>
//           <div className="divide-y divide-[#371B4F]/15 overflow-hidden rounded-2xl bg-white ring-1 ring-[#371B4F]/10">
//             {questions.map(([question, answer]) => (
//               <details key={question} className="group">
//                 <summary
//                   className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold hover:bg-[#f8f5fc] sm:px-6 [&::-webkit-details-marker]:hidden focus-visible:outline-offset-[-3px] ${focus}`}
//                 >
//                   {question}
//                   <Plus size={19} aria-hidden="true" className="shrink-0 text-[#6055A6] group-open:rotate-45 motion-safe:transition-transform" />
//                 </summary>
//                 <p className="max-w-[65ch] px-5 pb-5 leading-relaxed text-[#371B4F] sm:px-6">
//                   {answer}
//                 </p>
//               </details>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section id="commercial-enquiry" className="scroll-mt-36 bg-[#221530] text-white" aria-labelledby="commercial-enquiry-title">
//         <div className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-14 sm:py-20`}>
//           <div>
//             <h2 id="commercial-enquiry-title" className={display}>Talk to us about your premises</h2>
//             <p className="mt-4 max-w-[49ch] text-lg leading-relaxed text-white/85">
//               Share the postcode, premises type and areas affected. If you’re
//               enquiring about several locations, include each site.
//             </p>
//           </div>
//           <div className="flex flex-wrap gap-3">
//             <Link to={CONTACT} className={white}>
//               Send an enquiry <ArrowUpRight size={17} aria-hidden="true" />
//             </Link>
//             <a href={CALL} className={outline}>
//               <Phone size={16} aria-hidden="true" /> {PHONE}
//             </a>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }




















// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowDown,
//   ArrowUpRight,
//   Building2,
//   ClipboardList,
//   Factory,
//   MapPin,
//   Phone,
//   Plus,
//   Utensils,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { getServicePath, servicesBySection } from "../data/services.js";

// const PHONE = "07448 701144";
// const CALL = "tel:+447448701144";
// const CONTACT = "/contact-us/";
// const HERO = "/images/commercial-pest-control-hero.webp";

// const wrap = "mx-auto w-full max-w-[1480px] px-5 sm:px-10 xl:px-16";
// const focus =
//   "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
// const display =
//   "text-[clamp(2.35rem,5.2vw,5.1rem)] font-semibold leading-[.98] tracking-[-.06em] text-balance";
// const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-all motion-safe:duration-300 ${focus}`;
// const solid = `${button} bg-[#371B4F] text-white hover:-translate-y-0.5 hover:bg-[#6055A6] hover:shadow-lg hover:shadow-[#371B4F]/25`;
// const white = `${button} bg-white text-[#221530] hover:-translate-y-0.5 hover:bg-[#eee8fb] hover:shadow-lg`;
// const outline = `${button} border border-white/50 text-white hover:-translate-y-0.5 hover:bg-white/15`;

// function useInView(options = { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }) {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;

//     const prefersReduced =
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReduced || typeof IntersectionObserver === "undefined") {
//       setVisible(true);
//       return;
//     }

//     const observer = new IntersectionObserver(([entry]) => {
//       if (entry.isIntersecting) {
//         setVisible(true);
//         observer.unobserve(entry.target);
//       }
//     }, options);

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [options.threshold, options.rootMargin]);

//   return [ref, visible];
// }

// function Reveal({
//   children,
//   className = "",
//   delay = 0,
//   direction = "up", // "up" | "left" | "right" | "none"
// }) {
//   const [ref, visible] = useInView();

//   const hiddenTransform =
//     direction === "left"
//       ? "motion-safe:-translate-x-7"
//       : direction === "right"
//         ? "motion-safe:translate-x-7"
//         : direction === "up"
//           ? "motion-safe:translate-y-7"
//           : "";

//   return (
//     <div
//       ref={ref}
//       style={{ transitionDelay: `${delay}ms` }}
//       className={`motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
//         visible
//           ? "opacity-100 translate-x-0 translate-y-0"
//           : `opacity-0 ${hiddenTransform}`
//       } ${className}`}
//     >
//       {children}
//     </div>
//   );
// }

// const groups = [
//   {
//     id: "food-hospitality",
//     name: "Food & hospitality",
//     intro:
//       "Plan around prep, service, deliveries and housekeeping. Start with the type of premises you manage.",
//     Icon: Utensils,
//     background: "bg-[#f2edf9] text-[#221530]",
//     services: [
//       [
//         "restaurant-pest-control",
//         "Restaurants & Kitchens Pest Control",
//         "Tell us whether activity is around prep stations, equipment, deliveries or waste storage. Share service and cleaning hours so we can discuss access to those areas.",
//       ],
//       [
//         "hotel-pest-control",
//         "Hotels & Guest Houses Pest Control",
//         "Give the room numbers and dates of any reports, and mention linked areas such as linen stores, housekeeping rooms or back-of-house corridors.",
//       ],
//       [
//         "pub-bar-cafe-pest-control",
//         "Pubs, Bars & Cafés Pest Control",
//         "Describe activity behind counters, in cellars or near shared bins. Let us know when staff can open stockrooms and under-counter areas.",
//       ],
//       [
//         "food-manufacturing-pest-control",
//         "Food Manufacturing Pest Control",
//         "Identify the affected production line, storage area or loading bay. Share site induction, hygiene and reporting requirements when discussing the visit.",
//       ],
//     ],
//   },
//   {
//     id: "workplaces-distribution",
//     name: "Workplaces & logistics",
//     intro:
//       "Use floor, aisle or bay references to pinpoint activity. Flag shared spaces and restricted access when you enquire.",
//     Icon: Factory,
//     background: "bg-[#371B4F] text-white",
//     services: [
//       [
//         "office-pest-control",
//         "Office Pest Control",
//         "Log which floors, kitchenettes or utility areas are affected. If the issue crosses tenancy boundaries, identify who can open shared rooms and service areas.",
//       ],
//       [
//         "retail-pest-control",
//         "Retail & Supermarkets Pest Control",
//         "Identify the aisle, stockroom or goods entrance involved. Tell us your trading hours and whether centre management controls access to shared areas.",
//       ],
//       [
//         "warehouse-pest-control",
//         "Warehouses & Distribution Pest Control",
//         "Give bay and aisle numbers, and explain any restrictions around racking, forklift routes or loading schedules before arranging a visit.",
//       ],
//       [
//         "industrial-pest-control",
//         "Industrial Premises Pest Control",
//         "Share the affected building or work zone, shift patterns and any spaces that require authorisation, an escort or a site induction.",
//       ],
//     ],
//   },
//   {
//     id: "facilities-protection",
//     name: "Facilities & protection",
//     intro:
//       "Find support for managed buildings, sensitive sites, scheduled monitoring and exterior proofing.",
//     Icon: ClipboardList,
//     background: "bg-[#6055A6] text-white",
//     services: [
//       [
//         "property-management-pest-control",
//         "Managed Properties Pest Control",
//         "List affected units and communal spaces separately. Name the keyholder or managing contact who can coordinate access across the building.",
//       ],
//       [
//         "school-pest-control",
//         "Schools & Education Pest Control",
//         "Provide room or building references and a named facilities contact. Share site sign-in requirements and when the affected spaces can be accessed.",
//       ],
//       [
//         "healthcare-pest-control",
//         "Healthcare Facilities Pest Control",
//         "Tell us which department, store or service area is affected. Confirm local access requirements and who can coordinate a visit around site operations.",
//       ],
//       [
//         "pest-management-contracts",
//         "Commercial Pest Management Contracts",
//         "Send your site list and highlight recurring problem areas. Discuss inspection frequency, reporting contacts and the scope required at each location.",
//       ],
//       [
//         "bird-proofing",
//         "Commercial Bird Proofing",
//         "Identify the ledges, signs, canopies or rooflines in use and any entrances or loading areas affected. Mention who manages the exterior and can authorise access.",
//       ],
//     ],
//   },
// ];

// const commercialServices = servicesBySection.commercial;
// const serviceBySlug = new Map(
//   commercialServices.map((service) => [service.slug, service]),
// );

// function findCommercialService(slug) {
//   if (slug === "industrial-pest-control") {
//     return (
//       serviceBySlug.get(slug) ??
//       commercialServices.find(({ slug: entrySlug }) =>
//         entrySlug.includes("industrial"),
//       )
//     );
//   }

//   return serviceBySlug.get(slug);
// }

// const listedSlugs = new Set(
//   groups.flatMap(({ services }) =>
//     services.map(([slug]) => findCommercialService(slug)?.slug ?? slug),
//   ),
// );

// const additionalServices = commercialServices.filter(
//   ({ slug }) => !listedSlugs.has(slug),
// );

// const visitSteps = [
//   [
//     "Pinpoint the affected areas",
//     "Give the postcode and premises type. Describe where activity was reported, when it began and whether it has appeared elsewhere on site.",
//   ],
//   [
//     "Arrange site access",
//     "Name a site contact and share your opening hours, delivery windows and access requirements. Flag areas that need a keyholder or escort.",
//   ],
//   [
//     "Agree the scope",
//     "Discuss which areas the visit should cover, who needs to receive the findings and whether further work or scheduled monitoring is appropriate.",
//   ],
// ];

// const questions = [
//   [
//     "Do you cover commercial premises across London?",
//     "Yes. Send your full business postcode and premises type so we can discuss access and suitable appointment options.",
//   ],
//   [
//     "Can we arrange a visit around our opening hours?",
//     "Share your trading hours, delivery schedule and when staff can provide access to the affected areas. We’ll discuss appointment options with you.",
//   ],
//   [
//     "Can I enquire about more than one location?",
//     "Yes. Include the postcode, premises type and access contact for each location. Flag any site with an active issue so it can be discussed separately.",
//   ],
//   [
//     "What affects a commercial pest control quote?",
//     "The premises layout, areas affected, access and work involved can all affect the quote. For ongoing management, the number of sites and proposed visit frequency also matter.",
//   ],
//   [
//     "Can I discuss an ongoing pest management contract?",
//     "Yes. Share the premises you manage, previous problem areas and your reporting needs so we can discuss the scope and visit frequency.",
//   ],
//   [
//     "What if the affected area is managed by our landlord?",
//     "Tell us which area is affected and who controls access. If it’s a shared riser, bin store or service corridor, a landlord or managing agent may need to coordinate entry.",
//   ],
// ];

// function Photo({ src, alt, priority = false, Icon = Building2 }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div className="absolute inset-0 overflow-hidden bg-[#371B4F]">
//       {failed || !src ? (
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_75%_25%,#6055A6,#371B4F_60%,#221530)] text-white/70"
//         >
//           <div className="grid size-24 place-items-center rounded-3xl border border-white/30 shadow-[0_0_0_1.5rem_#ffffff0d,0_0_0_3rem_#ffffff08] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105">
//             <Icon size={40} strokeWidth={1.25} />
//           </div>
//         </div>
//       ) : (
//         <img
//           src={src}
//           alt={alt}
//           loading={priority ? "eager" : "lazy"}
//           fetchPriority={priority ? "high" : undefined}
//           decoding="async"
//           onError={() => setFailed(true)}
//           className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.045]"
//         />
//       )}
//     </div>
//   );
// }

// function ServiceFeature({ slug, title, description, index, Icon }) {
//   const service = findCommercialService(slug);
//   const industrial = slug === "industrial-pest-control";
//   const image =
//     service?.image ??
//     (industrial ? "/images/industrial-pest-control.webp" : undefined);
//   const imageAlt =
//     service?.imageAlt ??
//     (industrial ? "Pest inspection at an industrial premises in London" : "");
//   const destination = service
//     ? getServicePath("commercial", service.slug)
//     : CONTACT;

//   const isOdd = index % 2 === 1;

//   return (
//     <Reveal direction={isOdd ? "left" : "right"} delay={Math.min(index * 60, 180)}>
//       <article
//         className="group grid overflow-hidden rounded-[1.5rem] bg-white text-[#221530] shadow-[0_14px_45px_#2215301a] ring-1 ring-[#221530]/10 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_#22153026] lg:grid-cols-2"
//         aria-labelledby={`commercial-${slug}-title`}
//       >
//         <div
//           className={`relative min-h-52 overflow-hidden sm:min-h-72 ${
//             isOdd ? "lg:order-last" : ""
//           }`}
//         >
//           <Photo key={image} src={image} alt={imageAlt} Icon={Icon} />
//         </div>

//         <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-10 sm:py-10 xl:px-14">
//           <h3
//             id={`commercial-${slug}-title`}
//             className="max-w-[19ch] text-[clamp(1.85rem,3.25vw,3.4rem)] font-semibold leading-[1.04] tracking-[-.05em] text-balance"
//           >
//             {title}
//           </h3>

//           <p className="mt-4 max-w-[52ch] leading-relaxed text-[#371B4F] sm:text-lg">
//             {description}
//           </p>

//           <Link
//             to={destination}
//             aria-label={
//               service ? `View details for ${title}` : `Enquire about ${title}`
//             }
//             className={`${solid} mt-6`}
//           >
//             {service ? "View service details" : "Enquire about this service"}
//             <ArrowUpRight
//               size={17}
//               aria-hidden="true"
//               className="motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             />
//           </Link>
//         </div>
//       </article>
//     </Reveal>
//   );
// }

// export default function Commercial() {
//   const [heroReady, setHeroReady] = useState(false);

//   useEffect(() => {
//     const raf = requestAnimationFrame(() => setHeroReady(true));
//     return () => cancelAnimationFrame(raf);
//   }, []);

//   return (
//     <main className="overflow-x-clip bg-white text-[#221530]">
//       <header className="bg-[#221530] text-white" aria-labelledby="commercial-title">
//         <div className={wrap}>
//           <nav
//             aria-label="Breadcrumb"
//             className="flex flex-wrap items-center gap-2 border-b border-white/20 py-4 text-sm text-white/85"
//           >
//             <Link to="/" className={`hover:underline ${focus}`}>
//               Home
//             </Link>
//             <span aria-hidden="true">/</span>
//             <span aria-current="page">Commercial pest control</span>
//           </nav>

//           <div className="relative isolate my-6 grid min-h-[32rem] items-end overflow-hidden rounded-[1.75rem] sm:my-8 sm:min-h-[39rem]">
//             <div
//               className={`absolute inset-0 motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out ${
//                 heroReady ? "scale-100" : "scale-105"
//               }`}
//             >
//               <Photo
//                 src={HERO}
//                 alt="Superguard technician inspecting commercial premises in London"
//                 priority
//               />
//             </div>

//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#221530] via-[#221530]/85 to-[#221530]/15 sm:bg-linear-to-r sm:from-[#221530] sm:via-[#221530]/85 sm:to-[#221530]/15"
//             />

//             <div className="relative max-w-[54rem] px-6 py-10 sm:px-12 sm:py-14 xl:px-16">
//               <p
//                 style={{ transitionDelay: "80ms" }}
//                 className={`mb-5 flex items-center gap-2 text-sm font-semibold text-[#e8ddff] motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
//                   heroReady
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 translate-y-4"
//                 }`}
//               >
//                 <MapPin size={17} aria-hidden="true" /> Serving London businesses
//               </p>

//               <h1
//                 id="commercial-title"
//                 style={{ transitionDelay: "160ms" }}
//                 className={`text-[clamp(2.6rem,7.2vw,7rem)] font-semibold leading-[.94] tracking-[-.065em] text-balance motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
//                   heroReady
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 translate-y-6"
//                 }`}
//               >
//                 Commercial pest control{" "}
//                 <span className="text-[#d9caff]">in London</span>
//               </h1>

//               <p
//                 style={{ transitionDelay: "240ms" }}
//                 className={`mt-5 max-w-[48ch] text-base leading-relaxed text-white/90 sm:text-lg motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
//                   heroReady
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 translate-y-5"
//                 }`}
//               >
//                 Pest inspection, treatment, proofing and ongoing management for
//                 restaurants, workplaces and facilities across London.
//               </p>

//               <div
//                 style={{ transitionDelay: "320ms" }}
//                 className={`mt-7 flex flex-wrap gap-3 motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
//                   heroReady
//                     ? "opacity-100 translate-y-0"
//                     : "opacity-0 translate-y-5"
//                 }`}
//               >
//                 <Link to={CONTACT} className={white}>
//                   Send a commercial enquiry <ArrowUpRight size={17} aria-hidden="true" />
//                 </Link>
//                 <a href={CALL} className={outline}>
//                   <Phone size={16} aria-hidden="true" /> {PHONE}
//                 </a>
//               </div>
//             </div>
//           </div>

//           <nav
//             aria-label="Jump to a commercial sector"
//             className="grid gap-px overflow-hidden rounded-t-xl bg-white/25 sm:grid-cols-3"
//           >
//             {groups.map(({ id, name, Icon }) => (
//               <a
//                 key={id}
//                 href={`#${id}`}
//                 className={`group flex min-h-14 items-center gap-3 bg-[#371B4F] px-4 py-3 text-sm font-semibold motion-safe:transition-colors hover:bg-[#6055A6] sm:px-6 ${focus}`}
//               >
//                 <Icon
//                   size={18}
//                   aria-hidden="true"
//                   className="motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110"
//                 />
//                 {name}
//                 <ArrowDown
//                   size={15}
//                   className="ml-auto motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-y-0.5"
//                   aria-hidden="true"
//                 />
//               </a>
//             ))}
//           </nav>
//         </div>
//       </header>

//       <section
//         id="commercial-sectors"
//         className="scroll-mt-36"
//         aria-labelledby="commercial-services-title"
//       >
//         <div
//           className={`${wrap} grid items-end gap-5 py-12 sm:py-16 lg:grid-cols-[1fr_.7fr] lg:gap-12`}
//         >
//           <Reveal>
//             <h2 id="commercial-services-title" className={display}>
//               Pest control for your premises
//             </h2>
//           </Reveal>
//           <Reveal delay={120}>
//             <p className="max-w-[48ch] text-lg leading-relaxed text-[#371B4F]">
//               Find the service that matches your site. Each listing explains what
//               information to have ready when you get in touch.
//             </p>
//           </Reveal>
//         </div>

//         {groups.map(({ id, name, intro, Icon, background, services }) => (
//           <section
//             key={id}
//             id={id}
//             aria-labelledby={`${id}-title`}
//             className={`scroll-mt-36 ${background}`}
//           >
//             <div className={`${wrap} py-12 sm:py-16 xl:py-20`}>
//               <Reveal className="mb-8 flex flex-wrap items-start gap-4 sm:mb-10 sm:gap-5">
//                 <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#371B4F] ring-1 ring-[#371B4F]/10 motion-safe:transition-transform motion-safe:duration-300 hover:rotate-6">
//                   <Icon size={23} aria-hidden="true" />
//                 </span>
//                 <div>
//                   <h2
//                     id={`${id}-title`}
//                     className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
//                   >
//                     {name}
//                   </h2>
//                   <p className="mt-3 max-w-[62ch] leading-relaxed">{intro}</p>
//                 </div>
//               </Reveal>

//               <div className="grid gap-5 sm:gap-7">
//                 {services.map(([slug, title, description], index) => (
//                   <ServiceFeature
//                     key={slug}
//                     slug={slug}
//                     title={title}
//                     description={description}
//                     index={index}
//                     Icon={Icon}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>
//         ))}

//         {additionalServices.length > 0 && (
//           <section
//             className="bg-[#f2edf9]"
//             aria-labelledby="additional-commercial-title"
//           >
//             <div className={`${wrap} py-12 sm:py-16`}>
//               <Reveal>
//                 <h2 id="additional-commercial-title" className={`${display} mb-8`}>
//                   More commercial services
//                 </h2>
//               </Reveal>
//               <div className="grid gap-5 sm:gap-7">
//                 {additionalServices.map((service, index) => (
//                   <ServiceFeature
//                     key={service.slug}
//                     slug={service.slug}
//                     title={service.name}
//                     description={service.summary}
//                     index={index}
//                     Icon={Building2}
//                   />
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}
//       </section>

//       <section
//         className={`${wrap} py-14 sm:py-20`}
//         aria-labelledby="commercial-visit-title"
//       >
//         <Reveal>
//           <h2 id="commercial-visit-title" className={display}>
//             Plan the visit around your site
//           </h2>
//         </Reveal>

//         <ol className="mt-8 grid overflow-hidden rounded-2xl border border-[#371B4F]/15 md:grid-cols-3">
//           {visitSteps.map(([title, text], index) => (
//             <li
//               key={title}
//               className="border-b border-[#371B4F]/15 bg-[#f8f5fc] p-6 last:border-b-0 motion-safe:transition-colors hover:bg-white sm:p-8 md:border-r md:border-b-0 md:last:border-r-0"
//             >
//               <Reveal delay={index * 110}>
//                 <span
//                   aria-hidden="true"
//                   className="grid size-9 place-items-center rounded-full bg-[#6055A6] text-sm font-bold text-white shadow-sm"
//                 >
//                   {index + 1}
//                 </span>
//                 <h3 className="mt-4 text-2xl font-semibold tracking-tight">
//                   {title}
//                 </h3>
//                 <p className="mt-3 leading-relaxed text-[#371B4F]">{text}</p>
//               </Reveal>
//             </li>
//           ))}
//         </ol>
//       </section>

//       <section className="bg-[#f2edf9]" aria-labelledby="commercial-faq-title">
//         <div
//           className={`${wrap} grid gap-8 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}
//         >
//           <Reveal>
//             <h2 id="commercial-faq-title" className={display}>
//               Before you arrange a visit
//             </h2>
//           </Reveal>

//           <Reveal delay={120}>
//             <div className="divide-y divide-[#371B4F]/15 overflow-hidden rounded-2xl bg-white ring-1 ring-[#371B4F]/10">
//               {questions.map(([question, answer]) => (
//                 <details key={question} className="group">
//                   <summary
//                     className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold motion-safe:transition-colors hover:bg-[#f8f5fc] sm:px-6 [&::-webkit-details-marker]:hidden focus-visible:outline-offset-[-3px] ${focus}`}
//                   >
//                     {question}
//                     <Plus
//                       size={19}
//                       aria-hidden="true"
//                       className="shrink-0 text-[#6055A6] group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300"
//                     />
//                   </summary>
//                   <p className="max-w-[65ch] px-5 pb-5 leading-relaxed text-[#371B4F] sm:px-6">
//                     {answer}
//                   </p>
//                 </details>
//               ))}
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       <section
//         id="commercial-enquiry"
//         className="scroll-mt-36 bg-[#221530] text-white"
//         aria-labelledby="commercial-enquiry-title"
//       >
//         <div
//           className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-14 sm:py-20`}
//         >
//           <Reveal className="max-w-[49ch]">
//             <h2 id="commercial-enquiry-title" className={display}>
//               Talk to us about your premises
//             </h2>
//             <p className="mt-4 text-lg leading-relaxed text-white/85">
//               Share the postcode, premises type and areas affected. If you’re
//               enquiring about several locations, include each site.
//             </p>
//           </Reveal>

//           <Reveal delay={140} className="flex flex-wrap gap-3">
//             <Link to={CONTACT} className={white}>
//               Send an enquiry <ArrowUpRight size={17} aria-hidden="true" />
//             </Link>
//             <a href={CALL} className={outline}>
//               <Phone size={16} aria-hidden="true" /> {PHONE}
//             </a>
//           </Reveal>
//         </div>
//       </section>
//     </main>
//   );
// }






















import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  ClipboardList,
  Factory,
  MapPin,
  Phone,
  Plus,
  Utensils,
} from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";
import { getServicePath, servicesBySection } from "../data/services.js";

const PHONE = "07448 701144";
const CALL = "tel:+447448701144";
const CONTACT = "/contact-us/";
const CALLBACK_API = "https://superguard-brighton-backend.vercel.app/api/callback";
const HERO = "/images/commercial-pest-control-hero.webp";

const wrap = "mx-auto w-full max-w-[1480px] px-5 sm:px-10 xl:px-16";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const display =
  "text-[clamp(2.35rem,5.2vw,5.1rem)] font-semibold leading-[.98] tracking-[-.06em] text-balance";
const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-all motion-safe:duration-300 ${focus}`;
const solid = `${button} bg-[#371B4F] text-white hover:-translate-y-0.5 hover:bg-[#6055A6] hover:shadow-lg hover:shadow-[#371B4F]/25`;
const white = `${button} bg-white text-[#221530] hover:-translate-y-0.5 hover:bg-[#eee8fb] hover:shadow-lg`;
const outline = `${button} border border-white/50 text-white hover:-translate-y-0.5 hover:bg-white/15`;

function useInView(options = { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    observer.observe(el);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, visible];
}

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up", // "up" | "left" | "right" | "none"
}) {
  const [ref, visible] = useInView();

  const hiddenTransform =
    direction === "left"
      ? "motion-safe:-translate-x-7"
      : direction === "right"
        ? "motion-safe:translate-x-7"
        : direction === "up"
          ? "motion-safe:translate-y-7"
          : "";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "opacity-100 translate-x-0 translate-y-0"
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

const groups = [
  {
    id: "food-hospitality",
    name: "Food & hospitality",
    intro:
      "Plan around prep, service, deliveries and housekeeping. Start with the type of premises you manage.",
    Icon: Utensils,
    background: "bg-[#f2edf9] text-[#221530]",
    services: [
      [
        "restaurant-pest-control",
        "Restaurants & Kitchens Pest Control",
        "Tell us whether activity is around prep stations, equipment, deliveries or waste storage. Share service and cleaning hours so we can discuss access to those areas.",
      ],
      [
        "hotel-pest-control",
        "Hotels & Guest Houses Pest Control",
        "Give the room numbers and dates of any reports, and mention linked areas such as linen stores, housekeeping rooms or back-of-house corridors.",
      ],
      [
        "pub-bar-cafe-pest-control",
        "Pubs, Bars & Cafés Pest Control",
        "Describe activity behind counters, in cellars or near shared bins. Let us know when staff can open stockrooms and under-counter areas.",
      ],
      [
        "food-manufacturing-pest-control",
        "Food Manufacturing Pest Control",
        "Identify the affected production line, storage area or loading bay. Share site induction, hygiene and reporting requirements when discussing the visit.",
      ],
    ],
  },
  {
    id: "workplaces-distribution",
    name: "Workplaces & logistics",
    intro:
      "Use floor, aisle or bay references to pinpoint activity. Flag shared spaces and restricted access when you enquire.",
    Icon: Factory,
    background: "bg-[#371B4F] text-white",
    services: [
      [
        "office-pest-control",
        "Office Pest Control",
        "Log which floors, kitchenettes or utility areas are affected. If the issue crosses tenancy boundaries, identify who can open shared rooms and service areas.",
      ],
      [
        "retail-pest-control",
        "Retail & Supermarkets Pest Control",
        "Identify the aisle, stockroom or goods entrance involved. Tell us your trading hours and whether centre management controls access to shared areas.",
      ],
      [
        "warehouse-pest-control",
        "Warehouses & Distribution Pest Control",
        "Give bay and aisle numbers, and explain any restrictions around racking, forklift routes or loading schedules before arranging a visit.",
      ],
      [
        "industrial-pest-control",
        "Industrial Premises Pest Control",
        "Share the affected building or work zone, shift patterns and any spaces that require authorisation, an escort or a site induction.",
      ],
    ],
  },
  {
    id: "facilities-protection",
    name: "Facilities & protection",
    intro:
      "Find support for managed buildings, sensitive sites, scheduled monitoring and exterior proofing.",
    Icon: ClipboardList,
    background: "bg-[#6055A6] text-white",
    services: [
      [
        "property-management-pest-control",
        "Managed Properties Pest Control",
        "List affected units and communal spaces separately. Name the keyholder or managing contact who can coordinate access across the building.",
      ],
      [
        "school-pest-control",
        "Schools & Education Pest Control",
        "Provide room or building references and a named facilities contact. Share site sign-in requirements and when the affected spaces can be accessed.",
      ],
      [
        "healthcare-pest-control",
        "Healthcare Facilities Pest Control",
        "Tell us which department, store or service area is affected. Confirm local access requirements and who can coordinate a visit around site operations.",
      ],
      [
        "pest-management-contracts",
        "Commercial Pest Management Contracts",
        "Send your site list and highlight recurring problem areas. Discuss inspection frequency, reporting contacts and the scope required at each location.",
      ],
      [
        "bird-proofing",
        "Commercial Bird Proofing",
        "Identify the ledges, signs, canopies or rooflines in use and any entrances or loading areas affected. Mention who manages the exterior and can authorise access.",
      ],
    ],
  },
];

const commercialServices = servicesBySection.commercial;
const serviceBySlug = new Map(
  commercialServices.map((service) => [service.slug, service]),
);

function findCommercialService(slug) {
  if (slug === "industrial-pest-control") {
    return (
      serviceBySlug.get(slug) ??
      commercialServices.find(({ slug: entrySlug }) =>
        entrySlug.includes("industrial"),
      )
    );
  }

  return serviceBySlug.get(slug);
}

const listedSlugs = new Set(
  groups.flatMap(({ services }) =>
    services.map(([slug]) => findCommercialService(slug)?.slug ?? slug),
  ),
);

const additionalServices = commercialServices.filter(
  ({ slug }) => !listedSlugs.has(slug),
);

const visitSteps = [
  [
    "Pinpoint the affected areas",
    "Give the postcode and premises type. Describe where activity was reported, when it began and whether it has appeared elsewhere on site.",
  ],
  [
    "Arrange site access",
    "Name a site contact and share your opening hours, delivery windows and access requirements. Flag areas that need a keyholder or escort.",
  ],
  [
    "Agree the scope",
    "Discuss which areas the visit should cover, who needs to receive the findings and whether further work or scheduled monitoring is appropriate.",
  ],
];

const questions = [
  [
    "Do you cover commercial premises across London?",
    "Yes. Send your full business postcode and premises type so we can discuss access and suitable appointment options.",
  ],
  [
    "Can we arrange a visit around our opening hours?",
    "Share your trading hours, delivery schedule and when staff can provide access to the affected areas. We’ll discuss appointment options with you.",
  ],
  [
    "Can I enquire about more than one location?",
    "Yes. Include the postcode, premises type and access contact for each location. Flag any site with an active issue so it can be discussed separately.",
  ],
  [
    "What affects a commercial pest control quote?",
    "The premises layout, areas affected, access and work involved can all affect the quote. For ongoing management, the number of sites and proposed visit frequency also matter.",
  ],
  [
    "Can I discuss an ongoing pest management contract?",
    "Yes. Share the premises you manage, previous problem areas and your reporting needs so we can discuss the scope and visit frequency.",
  ],
  [
    "What if the affected area is managed by our landlord?",
    "Tell us which area is affected and who controls access. If it’s a shared riser, bin store or service corridor, a landlord or managing agent may need to coordinate entry.",
  ],
];

function Photo({ src, alt, priority = false, Icon = Building2 }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#371B4F]">
      {failed || !src ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_75%_25%,#6055A6,#371B4F_60%,#221530)] text-white/70"
        >
          <div className="grid size-24 place-items-center rounded-3xl border border-white/30 shadow-[0_0_0_1.5rem_#ffffff0d,0_0_0_3rem_#ffffff08] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105">
            <Icon size={40} strokeWidth={1.25} />
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.045]"
        />
      )}
    </div>
  );
}

function ServiceFeature({ slug, title, description, index, Icon }) {
  const service = findCommercialService(slug);
  const industrial = slug === "industrial-pest-control";
  const image =
    service?.image ??
    (industrial ? "/images/industrial-pest-control.webp" : undefined);
  const imageAlt =
    service?.imageAlt ??
    (industrial ? "Pest inspection at an industrial premises in London" : "");
  const destination = service
    ? getServicePath("commercial", service.slug)
    : CONTACT;

  const isOdd = index % 2 === 1;

  return (
    <Reveal direction={isOdd ? "left" : "right"} delay={Math.min(index * 60, 180)}>
      <article
        className="group grid overflow-hidden rounded-[1.5rem] bg-white text-[#221530] shadow-[0_14px_45px_#2215301a] ring-1 ring-[#221530]/10 motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_#22153026] lg:grid-cols-2"
        aria-labelledby={`commercial-${slug}-title`}
      >
        <div
          className={`relative min-h-52 overflow-hidden sm:min-h-72 ${
            isOdd ? "lg:order-last" : ""
          }`}
        >
          <Photo key={image} src={image} alt={imageAlt} Icon={Icon} />
        </div>

        <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-10 sm:py-10 xl:px-14">
          <h3
            id={`commercial-${slug}-title`}
            className="max-w-[19ch] text-[clamp(1.85rem,3.25vw,3.4rem)] font-semibold leading-[1.04] tracking-[-.05em] text-balance"
          >
            {title}
          </h3>

          <p className="mt-4 max-w-[52ch] leading-relaxed text-[#371B4F] sm:text-lg">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {service && (
              <Link to={destination} aria-label={`View details for ${title}`} className={solid}>
                View service details <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            )}
            <Link to={CONTACT} aria-label={`Contact us about ${title}`}
              className={`${button} border border-[#371B4F]/25 bg-white text-[#371B4F] hover:border-[#6055A6] hover:bg-[#f2edf9]`}>
              Contact us
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CommercialCallback() {
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const postcode = String(fields.get("postcode") ?? "").trim().toUpperCase();
    const phone = String(fields.get("phone") ?? "").trim();

    if (!name || !postcode || !phone) {
      setResult("Enter your name, premises postcode and phone number.");
      return;
    }

    pending.current = true;
    setSending(true);
    setResult("");

    try {
      await axios.post(CALLBACK_API, {
        name,
        postcode,
        phone,
        area: "London",
        business: "Superguard Pest Control UK",
        address: "London, UK",
      });

      form.reset();
      setResult("Thanks. We’ll call you to discuss your enquiry.");
    } catch (error) {
      const reason = error?.response?.data?.message;
      setResult(
        typeof reason === "string" && reason.trim()
          ? reason
          : "We couldn’t send your request. Please try again or call 07448 701144.",
      );
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  const input = `min-h-12 w-full min-w-0 rounded-xl border border-[#371B4F]/20 bg-[#f8f5fc] px-4 py-3 text-base font-normal ${focus}`;

  return (
    <section id="commercial-callback" aria-labelledby="commercial-callback-title" className="scroll-mt-36 border-t border-white/15 bg-[#371B4F] text-white">
      <div className={`${wrap} grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_.85fr] lg:gap-16`}>
        <Reveal direction="left">
          <h2 id="commercial-callback-title" className={display}>Request a commercial callback</h2>
          <p className="mt-4 max-w-[47ch] text-lg leading-relaxed text-white/85">
            Leave your name, premises postcode and phone number. When we call, tell us about the affected areas, access requirements or the sites you manage.
          </p>
        </Reveal>

        <Reveal direction="right">
          <form onSubmit={handleSubmit} aria-busy={sending}
            className="rounded-[1.5rem] bg-white p-6 text-[#221530] shadow-xl shadow-[#221530]/25 sm:p-8">
            <fieldset disabled={sending} className="grid min-w-0 gap-4">
              <label className="grid gap-2 text-sm font-semibold">
                Full name
                <input className={input} name="name" autoComplete="name" required />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Premises postcode
                <input className={input} name="postcode" autoComplete="postal-code" autoCapitalize="characters" required />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                Phone number
                <input className={input} name="phone" type="tel" autoComplete="tel" required />
              </label>
              <button type="submit" className={`${solid} mt-2 cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
                {sending ? "Sending…" : "Request a callback"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </fieldset>
            <p role="status" className="mt-3 text-sm text-[#371B4F] empty:mt-0">{result}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default function Commercial() {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <main className="overflow-x-clip bg-white text-[#221530]">
      <header className="bg-[#221530] text-white" aria-labelledby="commercial-title">
        <div className={wrap}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 border-b border-white/20 py-4 text-sm text-white/85"
          >
            <Link to="/" className={`hover:underline ${focus}`}>
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Commercial pest control</span>
          </nav>

          <div className="relative isolate my-6 grid min-h-[32rem] items-end overflow-hidden rounded-[1.75rem] sm:my-8 sm:min-h-[39rem]">
            <div
              className={`absolute inset-0 motion-safe:transition-transform motion-safe:duration-1000 motion-safe:ease-out ${
                heroReady ? "scale-100" : "scale-105"
              }`}
            >
              <Photo
                src={HERO}
                alt="Superguard technician inspecting commercial premises in London"
                priority
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#221530] via-[#221530]/85 to-[#221530]/15 sm:bg-linear-to-r sm:from-[#221530] sm:via-[#221530]/85 sm:to-[#221530]/15"
            />

            <div className="relative max-w-[54rem] px-6 py-10 sm:px-12 sm:py-14 xl:px-16">
              <p
                style={{ transitionDelay: "80ms" }}
                className={`mb-5 flex items-center gap-2 text-sm font-semibold text-[#e8ddff] motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
                  heroReady
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <MapPin size={17} aria-hidden="true" /> Serving London businesses
              </p>

              <h1
                id="commercial-title"
                style={{ transitionDelay: "160ms" }}
                className={`text-[clamp(2.6rem,7.2vw,7rem)] font-semibold leading-[.94] tracking-[-.065em] text-balance motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  heroReady
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
              >
                Commercial pest control{" "}
                <span className="text-[#d9caff]">in London</span>
              </h1>

              <p
                style={{ transitionDelay: "240ms" }}
                className={`mt-5 max-w-[48ch] text-base leading-relaxed text-white/90 sm:text-lg motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
                  heroReady
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                Pest inspection, treatment, proofing and ongoing management for
                restaurants, workplaces and facilities across London.
              </p>

              <div
                style={{ transitionDelay: "320ms" }}
                className={`mt-7 flex flex-wrap gap-3 motion-safe:transition-[opacity,transform] motion-safe:duration-700 ${
                  heroReady
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                <Link to={CONTACT} className={white}>
                  Send a commercial enquiry <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <a href={CALL} className={outline}>
                  <Phone size={16} aria-hidden="true" /> {PHONE}
                </a>
              </div>
            </div>
          </div>

          <nav
            aria-label="Jump to a commercial sector"
            className="grid gap-px overflow-hidden rounded-t-xl bg-white/25 sm:grid-cols-3"
          >
            {groups.map(({ id, name, Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className={`group flex min-h-14 items-center gap-3 bg-[#371B4F] px-4 py-3 text-sm font-semibold motion-safe:transition-colors hover:bg-[#6055A6] sm:px-6 ${focus}`}
              >
                <Icon
                  size={18}
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-110"
                />
                {name}
                <ArrowDown
                  size={15}
                  className="ml-auto motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section
        id="commercial-sectors"
        className="scroll-mt-36"
        aria-labelledby="commercial-services-title"
      >
        <div
          className={`${wrap} grid items-end gap-5 py-12 sm:py-16 lg:grid-cols-[1fr_.7fr] lg:gap-12`}
        >
          <Reveal>
            <h2 id="commercial-services-title" className={display}>
              Pest control for your premises
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-[48ch] text-lg leading-relaxed text-[#371B4F]">
              Find the service that matches your site. Each listing explains what
              information to have ready when you get in touch.
            </p>
          </Reveal>
        </div>

        {groups.map(({ id, name, intro, Icon, background, services }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className={`scroll-mt-36 ${background}`}
          >
            <div className={`${wrap} py-12 sm:py-16 xl:py-20`}>
              <Reveal className="mb-8 flex flex-wrap items-start gap-4 sm:mb-10 sm:gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-[#371B4F] ring-1 ring-[#371B4F]/10 motion-safe:transition-transform motion-safe:duration-300 hover:rotate-6">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id={`${id}-title`}
                    className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
                  >
                    {name}
                  </h2>
                  <p className="mt-3 max-w-[62ch] leading-relaxed">{intro}</p>
                </div>
              </Reveal>

              <div className="grid gap-5 sm:gap-7">
                {services.map(([slug, title, description], index) => (
                  <ServiceFeature
                    key={slug}
                    slug={slug}
                    title={title}
                    description={description}
                    index={index}
                    Icon={Icon}
                  />
                ))}
              </div>
            </div>
          </section>
        ))}

        {additionalServices.length > 0 && (
          <section
            className="bg-[#f2edf9]"
            aria-labelledby="additional-commercial-title"
          >
            <div className={`${wrap} py-12 sm:py-16`}>
              <Reveal>
                <h2 id="additional-commercial-title" className={`${display} mb-8`}>
                  More commercial services
                </h2>
              </Reveal>
              <div className="grid gap-5 sm:gap-7">
                {additionalServices.map((service, index) => (
                  <ServiceFeature
                    key={service.slug}
                    slug={service.slug}
                    title={service.name}
                    description={service.summary}
                    index={index}
                    Icon={Building2}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </section>

      <section
        className={`${wrap} py-14 sm:py-20`}
        aria-labelledby="commercial-visit-title"
      >
        <Reveal>
          <h2 id="commercial-visit-title" className={display}>
            Plan the visit around your site
          </h2>
        </Reveal>

        <ol className="mt-8 grid overflow-hidden rounded-2xl border border-[#371B4F]/15 md:grid-cols-3">
          {visitSteps.map(([title, text], index) => (
            <li
              key={title}
              className="border-b border-[#371B4F]/15 bg-[#f8f5fc] p-6 last:border-b-0 motion-safe:transition-colors hover:bg-white sm:p-8 md:border-r md:border-b-0 md:last:border-r-0"
            >
              <Reveal delay={index * 110}>
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-[#6055A6] text-sm font-bold text-white shadow-sm"
                >
                  {index + 1}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#371B4F]">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[#f2edf9]" aria-labelledby="commercial-faq-title">
        <div
          className={`${wrap} grid gap-8 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16`}
        >
          <Reveal>
            <h2 id="commercial-faq-title" className={display}>
              Before you arrange a visit
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="divide-y divide-[#371B4F]/15 overflow-hidden rounded-2xl bg-white ring-1 ring-[#371B4F]/10">
              {questions.map(([question, answer]) => (
                <details key={question} className="group">
                  <summary
                    className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-semibold motion-safe:transition-colors hover:bg-[#f8f5fc] sm:px-6 [&::-webkit-details-marker]:hidden focus-visible:outline-offset-[-3px] ${focus}`}
                  >
                    {question}
                    <Plus
                      size={19}
                      aria-hidden="true"
                      className="shrink-0 text-[#6055A6] group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300"
                    />
                  </summary>
                  <p className="max-w-[65ch] px-5 pb-5 leading-relaxed text-[#371B4F] sm:px-6">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="commercial-enquiry"
        className="scroll-mt-36 bg-[#221530] text-white"
        aria-labelledby="commercial-enquiry-title"
      >
        <div
          className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-14 sm:py-20`}
        >
          <Reveal className="max-w-[49ch]">
            <h2 id="commercial-enquiry-title" className={display}>
              Talk to us about your premises
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">
              Share the postcode, premises type and areas affected. If you’re
              enquiring about several locations, include each site.
            </p>
          </Reveal>

          <Reveal delay={140} className="flex flex-wrap gap-3">
            <Link to={CONTACT} className={white}>
              Send an enquiry <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a href={CALL} className={outline}>
              <Phone size={16} aria-hidden="true" /> {PHONE}
            </a>
          </Reveal>
        </div>
      </section>
      <CommercialCallback />
    </main>
  );
}