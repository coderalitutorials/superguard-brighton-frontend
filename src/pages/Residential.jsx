// import { useState } from "react";
// import { ArrowUpRight, Phone } from "lucide-react";
// import { Link } from "react-router-dom";
// import { getServicePath, servicesBySection } from "../data/services.js";

// const questions = [
//   {
//     question: "Do you cover my part of London?",
//     answer:
//       "Superguard Pest Control UK covers London. Share your postcode and tell us what you’ve noticed so we can discuss your property and the next step.",
//   },
//   {
//     question: "Can I get help if I don’t know which pest I have?",
//     answer:
//       "Yes. Tell us where you’ve noticed the activity, when it started and what you’ve seen or heard. A clear photo can help if you already have one.",
//   },
//   {
//     question: "What affects the cost of residential pest control?",
//     answer:
//       "The quote can depend on the pest, the affected areas, access and the work involved. Tell us about the property and the signs you’ve noticed so we can discuss the likely scope.",
//   },
//   {
//     question: "Can tenants contact Superguard?",
//     answer:
//       "Yes. Tell us if you rent the property and whether your landlord or managing agent is already involved, especially if access to shared areas may be needed.",
//   },
// ];

// function ServicePhoto({ src, alt }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div className="sg-res-card-image">
//       {!failed && (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           decoding="async"
//           onError={() => setFailed(true)}
//         />
//       )}
//     </div>
//   );
// }

// export default function Residential() {
//   const [heroFailed, setHeroFailed] = useState(false);

//   return (
//     <main className="sg-res-page">
//       <style>{`
//         .sg-res-page {
//           --ink: #221530;
//           --plum: #371B4F;
//           --violet: #6055A6;
//           background: var(--ink);
//           color: white;
//         }

//         .sg-res-page a:focus-visible,
//         .sg-res-page summary:focus-visible {
//           outline: 2px solid white;
//           outline-offset: 5px;
//         }

//         .sg-res-wrap {
//           width: min(100% - 40px, 1400px);
//           margin-inline: auto;
//         }

//         .sg-res-hero {
//           overflow: hidden;
//           border-bottom: 1px solid #ffffff24;
//           background: radial-gradient(ellipse at 83% 42%, var(--plum), var(--ink) 68%);
//         }

//         .sg-res-hero-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           align-items: center;
//           gap: clamp(24px, 6vw, 100px);
//           min-height: clamp(530px, 78svh, 790px);
//           padding-block: clamp(54px, 8vw, 108px);
//         }

//         .sg-res-context {
//           margin: 0 0 15px;
//           color: #ffffffbe;
//           font-size: .875rem;
//           font-weight: 650;
//         }

//         .sg-res-hero h1,
//         .sg-res-page h2 {
//           margin: 0;
//           font-weight: 760;
//           letter-spacing: -.065em;
//           line-height: 1;
//           text-wrap: balance;
//         }

//         .sg-res-hero h1 { font-size: clamp(3rem, 6.5vw, 6.7rem); }
//         .sg-res-page h2 { font-size: clamp(2.25rem, 4.5vw, 4.65rem); }

//         .sg-res-intro {
//           max-width: 48ch;
//           margin: 20px 0 0;
//           color: #ffffffd0;
//           font-size: clamp(1rem, 1.4vw, 1.2rem);
//           line-height: 1.65;
//         }

//         .sg-res-actions {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 10px;
//           margin-top: 27px;
//         }

//         .sg-res-button {
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 9px;
//           min-height: 48px;
//           padding: 10px 16px;
//           border: 1px solid #ffffff35;
//           border-radius: 8px;
//           color: white;
//           font-size: .9375rem;
//           font-weight: 700;
//           text-decoration: none;
//           background: var(--violet);
//         }

//         .sg-res-button:hover { background: var(--plum); }
//         .sg-res-button-secondary { background: transparent; }

//         .sg-res-stage {
//           position: relative;
//           isolation: isolate;
//           perspective: 1050px;
//           margin: 0 15px 0 0;
//         }

//         .sg-res-stage::before,
//         .sg-res-stage::after {
//           content: "";
//           position: absolute;
//           inset: 0;
//           border: 1px solid #ffffff34;
//           border-radius: 22px;
//         }

//         .sg-res-stage::before {
//           background: var(--plum);
//           transform: translate(13px, 13px) rotate(4deg);
//         }

//         .sg-res-stage::after {
//           z-index: -1;
//           background: var(--violet);
//           transform: translate(22px, 20px) rotate(7deg);
//           opacity: .6;
//         }

//         .sg-res-stage-face {
//           position: relative;
//           overflow: hidden;
//           aspect-ratio: 5 / 4;
//           border: 1px solid #ffffff3d;
//           border-radius: 22px;
//           background: radial-gradient(ellipse at 25% 20%, var(--violet), var(--plum) 60%, var(--ink));
//           box-shadow: 0 30px 70px #221530b8;
//           transform: rotateY(-9deg) rotateX(3deg);
//           transition: transform 400ms cubic-bezier(.2,.7,.2,1);
//         }

//         .sg-res-stage:hover .sg-res-stage-face {
//           transform: rotateY(2deg) rotateX(0);
//         }

//         .sg-res-stage-face img,
//         .sg-res-card-image img {
//           width: 100%;
//           height: 100%;
//           display: block;
//           object-fit: cover;
//         }

//         .sg-res-section { padding-block: clamp(60px, 8vw, 108px); }
//         .sg-res-services { scroll-margin-top: 100px; }

//         .sg-res-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 16px;
//           margin-top: 32px;
//         }

//         .sg-res-card-slot { display: flex; perspective: 1000px; }

//         .sg-res-card {
//           display: flex;
//           flex: 1;
//           flex-direction: column;
//           overflow: hidden;
//           border: 1px solid #ffffff24;
//           border-radius: 14px;
//           color: white;
//           text-decoration: none;
//           background: var(--plum);
//           transition: transform 230ms ease, border-color 230ms ease;
//         }

//         .sg-res-card:hover,
//         .sg-res-card:focus-visible {
//           transform: translate3d(0, -4px, 14px) rotateX(2deg);
//           border-color: #ffffff75;
//         }

//         .sg-res-card-image {
//           aspect-ratio: 16 / 9;
//           overflow: hidden;
//           background: linear-gradient(130deg, var(--violet), var(--plum));
//         }

//         .sg-res-card-body {
//           display: flex;
//           flex: 1;
//           flex-direction: column;
//           padding: 19px;
//         }

//         .sg-res-card h3 {
//           margin: 0;
//           font-size: clamp(1.15rem, 1.6vw, 1.5rem);
//           font-weight: 740;
//           letter-spacing: -.03em;
//         }

//         .sg-res-card p {
//           margin: 8px 0 15px;
//           color: #ffffffce;
//           line-height: 1.55;
//         }

//         .sg-res-card-action {
//           display: inline-flex;
//           align-items: center;
//           gap: 7px;
//           margin-top: auto;
//           font-size: .875rem;
//           font-weight: 700;
//         }

//         .sg-res-faq {
//           background: var(--plum);
//           border-block: 1px solid #ffffff24;
//         }

//         .sg-res-faq-grid {
//           display: grid;
//           grid-template-columns: .8fr 1.2fr;
//           gap: clamp(26px, 6vw, 95px);
//         }

//         .sg-res-faq-list { border-top: 1px solid #ffffff35; }
//         .sg-res-faq details { border-bottom: 1px solid #ffffff35; }

//         .sg-res-faq summary {
//           padding: 15px 0;
//           cursor: pointer;
//           font-weight: 700;
//         }

//         .sg-res-faq details p {
//           margin: 0 0 17px;
//           color: #ffffffce;
//           line-height: 1.65;
//         }

//         @media (max-width: 900px) {
//           .sg-res-hero-grid, .sg-res-faq-grid { grid-template-columns: 1fr; }
//           .sg-res-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
//           .sg-res-stage { max-width: 620px; }
//         }

//         @media (max-width: 560px) {
//           .sg-res-grid { grid-template-columns: 1fr; }
//           .sg-res-stage-face { transform: none; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .sg-res-stage-face, .sg-res-card { transition: none; }
//           .sg-res-stage:hover .sg-res-stage-face,
//           .sg-res-card:hover,
//           .sg-res-card:focus-visible { transform: none; }
//         }
//       `}</style>

//       <section className="sg-res-hero" aria-labelledby="residential-title">
//         <div className="sg-res-wrap sg-res-hero-grid">
//           <div>
//             <p className="sg-res-context">Superguard Pest Control UK</p>
//             <h1 id="residential-title">Residential pest control in London</h1>
//             <p className="sg-res-intro">
//               Seen a mouse in the kitchen, found signs of bed bugs or noticed
//               wasps returning to the same spot? Choose a service below or tell
//               us what you’ve noticed at your property.
//             </p>

//             <div className="sg-res-actions">
//               <a className="sg-res-button" href="#residential-services">
//                 Explore residential services
//               </a>
//               <a
//                 className="sg-res-button sg-res-button-secondary"
//                 href="tel:+447448701144"
//               >
//                 <Phone size={17} aria-hidden="true" />
//                 07448 701144
//               </a>
//             </div>
//           </div>

//           <div className="sg-res-stage">
//             <div className="sg-res-stage-face">
//               {!heroFailed && (
//                 <img
//                   src="/images/residential-pest-control-hero.webp"
//                   alt="Superguard pest control technician inspecting a London home"
//                   width="1200"
//                   height="960"
//                   fetchPriority="high"
//                   onError={() => setHeroFailed(true)}
//                 />
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

//       <section
//         id="residential-services"
//         className="sg-res-wrap sg-res-section sg-res-services"
//         aria-labelledby="residential-services-title"
//       >
//         <h2 id="residential-services-title">Find help for your pest problem</h2>
//         <p className="sg-res-intro">
//           Select a service to see what to look for and how to arrange an enquiry.
//         </p>

//         <div className="sg-res-grid">
//           {servicesBySection.residential.map((service) => (
//             <article className="sg-res-card-slot" key={service.slug}>
//               <Link
//                 to={getServicePath("residential", service.slug)}
//                 className="sg-res-card"
//               >
//                 <ServicePhoto src={service.image} alt={service.imageAlt} />
//                 <div className="sg-res-card-body">
//                   <h3>{service.name}</h3>
//                   <p>{service.summary}</p>
//                   <span className="sg-res-card-action">
//                     Service details
//                     <ArrowUpRight size={16} aria-hidden="true" />
//                   </span>
//                 </div>
//               </Link>
//             </article>
//           ))}
//         </div>
//       </section>

//       <section className="sg-res-faq" aria-labelledby="residential-faq-title">
//         <div className="sg-res-wrap sg-res-section sg-res-faq-grid">
//           <div>
//             <h2 id="residential-faq-title">Before you book</h2>
//             <p className="sg-res-intro">
//               Tell us your postcode, the affected area and what you’ve seen or
//               heard. That gives us a clearer starting point for your enquiry.
//             </p>
//             <div className="sg-res-actions">
//               <Link to="/contact-us/" className="sg-res-button">
//                 Send an enquiry
//               </Link>
//             </div>
//           </div>

//           <div className="sg-res-faq-list">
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














// import { useRef, useState } from "react";
// import { motion, AnimatePresence, MotionConfig } from "framer-motion";
// import {
//   ArrowDown,
//   ArrowUpRight,
//   CheckCircle2,
//   ChevronRight,
//   Clock,
//   Home,
//   Key,
//   Building2,
//   MapPin,
//   Phone,
//   Plus,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";
// import axios from "axios";
// import { Link } from "react-router-dom";
// import { Toaster, toast } from "react-hot-toast";
// import { getServicePath, servicesBySection } from "../data/services.js";

// const PHONE = "07448 701144";
// const CALL = "tel:+447448701144";
// const CALLBACK_API =
//   "https://superguard-brighton-backend.vercel.app/api/callback";

// const residentialServices = servicesBySection.residential;

// const serviceGroups = [
//   {
//     id: "rodents",
//     title: "Scratching or droppings",
//     category: "Rats & mice",
//     description:
//       "If you’ve heard activity behind kitchen units, under floors or around pipework, tell us which areas are affected and when you first noticed it.",
//     slugs: ["mice-control", "rat-control"],
//   },
//   {
//     id: "indoor-insects",
//     title: "Insects around beds or kitchens",
//     category: "Indoor pests",
//     description:
//       "Start with the place you’re seeing activity. Mattress seams, appliance recesses and recurring trails can give different clues about the pest involved.",
//     slugs: ["bed-bug-treatment", "cockroach-control", "ant-control"],
//   },
//   {
//     id: "textiles",
//     title: "Damage to carpets or fabrics",
//     category: "Textile pests",
//     description:
//       "Tell us which materials are affected and where you’ve found damage. Carpet moths and carpet beetles need different identification checks.",
//     slugs: ["carpet-moth-treatment", "carpet-beetle-treatment"],
//   },
//   {
//     id: "exterior",
//     title: "Activity around eaves or ledges",
//     category: "Nests & birds",
//     description:
//       "Describe where the activity is happening and which part of the property is affected. We can discuss nest assessment or suitable bird proofing.",
//     slugs: ["wasp-nest-treatment", "bumblebee-nest-assessment", "bird-proofing"],
//   },
// ].map((group) => ({
//   ...group,
//   services: group.slugs
//     .map((slug) => residentialServices.find((service) => service.slug === slug))
//     .filter(Boolean),
// }));

// const inspectionSteps = [
//   {
//     heading: "Tell us what you’ve noticed",
//     description:
//       "Share your postcode, property type and the rooms or areas affected. Mention when the activity started and whether it has happened before.",
//   },
//   {
//     heading: "Discuss what needs checking",
//     description:
//       "We discuss access and where an inspection should focus, such as kitchen units, furnishings, external openings or shared areas.",
//   },
//   {
//     heading: "Understand the next step",
//     description:
//       "The findings help determine which treatment, proofing or follow-up options may suit your property.",
//   },
// ];

// const questions = [
//   {
//     question: "Do you cover my part of London?",
//     answer:
//       "Superguard Pest Control UK covers London. Share your full postcode and property type so we can discuss the issue and available appointment options.",
//   },
//   {
//     question: "Can I enquire if I don’t know which pest I have?",
//     answer:
//       "Yes. Describe what you’ve seen or heard and where it happened. If you already have a clear photo of the pest or the affected area, mention that when you enquire.",
//   },
//   {
//     question: "What affects the cost of residential pest control?",
//     answer:
//       "The pest, the affected areas, access and the work involved can all affect the quote. Any suitable proofing or follow-up can be discussed once the scope is clear.",
//   },
//   {
//     question: "Can tenants request a visit?",
//     answer:
//       "Tenants can get in touch to discuss an issue. Tell us if your landlord or managing agent is already involved and who can arrange access if shared areas are affected.",
//   },
//   {
//     question: "What should I tell you before a bed bug inspection?",
//     answer:
//       "Tell us which rooms are affected, what you’ve found and whether anyone has already treated or moved items from those rooms. Ask about preparation when arranging the visit.",
//   },
//   {
//     question: "What is a bumblebee nest assessment?",
//     answer:
//       "An assessment helps identify the insects and understand where the suspected nest is located. The next steps depend on what is found and how the surrounding area is used.",
//   },
// ];

// const propertyNotes = [
//   {
//     name: "Homeowners",
//     icon: Home,
//     tag: "Full property scope",
//     note: "Tell us which rooms, external walls or outbuildings are affected. If signs have appeared in more than one spot, explain which you noticed first.",
//   },
//   {
//     name: "Tenants",
//     icon: Key,
//     tag: "Rented accommodation",
//     note: "Let us know if your landlord or managing agent is already involved and who can arrange access to any shared spaces.",
//   },
//   {
//     name: "Landlords and managing agents",
//     icon: Building2,
//     tag: "Multi-unit & communal",
//     note: "Include the affected units, communal spaces and the contact for access. Share any previous reports from the same part of the building.",
//   },
// ];

// function PagePhoto({ src, alt, className = "", priority = false }) {
//   const [failed, setFailed] = useState(false);

//   if (failed) return null;

//   return (
//     <img
//       className={className}
//       src={src}
//       alt={alt}
//       loading={priority ? "eager" : "lazy"}
//       fetchPriority={priority ? "high" : undefined}
//       decoding="async"
//       onError={() => setFailed(true)}
//     />
//   );
// }

// function CallbackForm() {
//   const pending = useRef(false);
//   const [sending, setSending] = useState(false);
//   const [result, setResult] = useState("");

//   async function handleSubmit(event) {
//     event.preventDefault();
//     if (pending.current) return;

//     const form = event.currentTarget;
//     const fields = new FormData(form);
//     const name = String(fields.get("name") ?? "").trim();
//     const postcode = String(fields.get("postcode") ?? "").trim().toUpperCase();
//     const phone = String(fields.get("phone") ?? "").trim();

//     if (!name || !postcode || !phone) {
//       const message = "Enter your name, postcode and phone number.";
//       setResult(message);
//       toast.error(message);
//       return;
//     }

//     pending.current = true;
//     setSending(true);
//     setResult("");

//     try {
//       await axios.post(CALLBACK_API, {
//         name,
//         postcode,
//         phone,
//         area: "London",
//         business: "Superguard Pest Control UK",
//         address: "London, UK",
//       });

//       form.reset();
//       const message = "Thanks. We’ll call you to discuss your enquiry.";
//       setResult(message);
//       toast.success(message);
//     } catch (error) {
//       const message =
//         error?.response?.data?.message ||
//         "We couldn’t send your request. Please try again or call us.";
//       setResult(message);
//       toast.error(message);
//     } finally {
//       pending.current = false;
//       setSending(false);
//     }
//   }

//   return (
//     <div className="relative">
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-[#6055A6]/40 via-white/10 to-[#6055A6]/30 blur-xl"
//       />

//       <form
//         onSubmit={handleSubmit}
//         aria-busy={sending}
//         className="relative grid gap-5 rounded-[2rem] border border-white/20 bg-white p-7 text-[#221530] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.55)] sm:p-10"
//       >
//         <div className="flex items-start justify-between gap-4 border-b border-[#371B4F]/10 pb-5">
//           <div>
//             <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6055A6]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6055A6]">
//               <Sparkles size={12} aria-hidden="true" /> Fast response
//             </span>
//             <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#221530]">
//               Your callback details
//             </h3>
//           </div>
//         </div>

//         <label className="grid gap-2 text-sm font-semibold text-[#221530]">
//           Full name
//           <input
//             className={input}
//             name="name"
//             placeholder="e.g. Sarah Jenkins"
//             autoComplete="name"
//             required
//           />
//         </label>

//         <div className="grid gap-4 sm:grid-cols-2">
//           <label className="grid gap-2 text-sm font-semibold text-[#221530]">
//             Property postcode
//             <input
//               className={input}
//               name="postcode"
//               placeholder="e.g. SW1A 1AA"
//               autoComplete="postal-code"
//               autoCapitalize="characters"
//               required
//             />
//           </label>
//           <label className="grid gap-2 text-sm font-semibold text-[#221530]">
//             Phone number
//             <input
//               className={input}
//               name="phone"
//               type="tel"
//               placeholder="e.g. 07700 900077"
//               autoComplete="tel"
//               required
//             />
//           </label>
//         </div>

//         <button
//           className={`${action} mt-2 w-full cursor-pointer bg-[#221530] text-white shadow-lg shadow-[#221530]/25 hover:bg-[#6055A6] disabled:cursor-wait disabled:opacity-65`}
//           type="submit"
//           disabled={sending}
//         >
//           {sending ? "Sending your request…" : "Request a callback"}
//           <ArrowUpRight size={17} aria-hidden="true" />
//         </button>

//         <p
//           className="rounded-xl bg-[#6055A6]/10 px-4 py-3 text-center text-sm font-medium text-[#371B4F] empty:sr-only"
//           role="status"
//         >
//           {result}
//         </p>
//       </form>
//     </div>
//   );
// }

// function FaqAccordion({ items }) {
//   const [openIndex, setOpenIndex] = useState(0);

//   return (
//     <div className="grid gap-3.5">
//       {items.map(({ question, answer }, idx) => {
//         const isOpen = openIndex === idx;
//         return (
//           <div
//             key={question}
//             className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
//               isOpen
//                 ? "border-[#6055A6]/40 bg-[#6055A6]/[0.06] shadow-sm"
//                 : "border-[#371B4F]/15 bg-white hover:border-[#6055A6]/35"
//             }`}
//           >
//             <button
//               type="button"
//               onClick={() => setOpenIndex(isOpen ? -1 : idx)}
//               aria-expanded={isOpen}
//               className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#221530] sm:px-6 sm:text-lg ${focus}`}
//             >
//               <span>{question}</span>
//               <span
//                 className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
//                   isOpen
//                     ? "rotate-45 border-[#6055A6] bg-[#6055A6] text-white"
//                     : "border-[#6055A6]/30 bg-white text-[#6055A6]"
//                 }`}
//               >
//                 <Plus size={17} aria-hidden="true" />
//               </span>
//             </button>
//             <AnimatePresence initial={false}>
//               {isOpen && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
//                 >
//                   <p className="max-w-[64ch] px-5 pb-6 pt-1 text-base leading-relaxed text-[#371B4F] sm:px-6">
//                     {answer}
//                   </p>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16";
// const heading =
//   "text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.045em] text-balance";
// const label = "text-xs font-bold uppercase tracking-[0.18em]";
// const focus =
//   "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
// const action = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 active:scale-[0.98] motion-reduce:transition-none ${focus}`;
// const input = `min-h-12 w-full min-w-0 rounded-xl border border-[#371B4F]/20 bg-[#6055A6]/[0.04] px-4 text-base font-normal text-[#221530] placeholder:text-[#371B4F]/45 transition-colors focus:border-[#6055A6] focus:bg-white ${focus}`;

// function Rise({ children, className, delay = 0 }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.12 }}
//       transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// export default function Residential() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <main className="bg-[#FAFAFC] text-[#221530] selection:bg-[#6055A6] selection:text-white">
//         <Toaster position="top-center" />

//         {/* HERO SECTION */}
//         <section
//           className="relative isolate overflow-hidden bg-[#221530] text-white"
//           aria-labelledby="sgr-title"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-0 -z-10"
//           >
//             <div className="absolute -left-32 -top-32 size-[34rem] rounded-full bg-[#6055A6]/30 blur-[130px]" />
//             <div className="absolute -bottom-40 right-0 size-[32rem] rounded-full bg-[#371B4F] blur-[120px]" />
//             <div
//               className="absolute inset-0 opacity-[0.07]"
//               style={{
//                 backgroundImage:
//                   "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
//                 backgroundSize: "48px 48px",
//               }}
//             />
//           </div>

//           <div className={wrap}>
//             <nav
//               aria-label="Breadcrumb"
//               className="flex flex-wrap items-center gap-2 border-b border-white/15 py-4 text-sm text-white/75"
//             >
//               <Link to="/" className={`transition-colors hover:text-white ${focus}`}>
//                 Home
//               </Link>
//               <ChevronRight size={14} className="text-white/45" aria-hidden="true" />
//               <span aria-current="page" className="font-medium text-white">
//                 Residential pest control
//               </span>
//             </nav>

//             <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
//               {/* Left Copy Column */}
//               <div className="relative z-10 lg:col-span-7">
//                 <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md">
//                   <MapPin size={15} className="text-[#A89FE6]" aria-hidden="true" />
//                   <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/95">
//                     Serving London Homes
//                   </span>
//                 </div>

//                 <h1
//                   id="sgr-title"
//                   className="text-[clamp(2.9rem,6.5vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
//                 >
//                   Residential
//                   <br />
//                   pest control
//                   <span className="mt-2 block bg-gradient-to-r from-white via-white/90 to-[#B8B0EB] bg-clip-text text-[0.72em] text-transparent">
//                     in London
//                   </span>
//                 </h1>

//                 <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80 sm:text-xl">
//                   Pest inspections, treatment and proofing for houses and flats.
//                   Tell us what you’ve noticed and we’ll discuss the next step
//                   for your home.
//                 </p>

//                 <div className="mt-8 flex flex-wrap items-center gap-3.5">
//                   <a
//                     href="#sgr-callback"
//                     className={`${action} bg-white text-[#221530] shadow-xl shadow-black/25 hover:bg-[#F2F0FA]`}
//                   >
//                     Request a callback
//                     <ArrowUpRight size={17} aria-hidden="true" />
//                   </a>
//                   <a
//                     href={CALL}
//                     className={`${action} border border-white/25 bg-white/5 backdrop-blur-sm hover:border-white/50 hover:bg-white/15`}
//                   >
//                     <Phone size={16} aria-hidden="true" />
//                     {PHONE}
//                   </a>
//                 </div>

//                 {/* Quick Trust Highlights */}
//                 <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/80">
//                   <span className="inline-flex items-center gap-2">
//                     <ShieldCheck size={17} className="text-[#A89FE6]" aria-hidden="true" />
//                     Discreet residential visits
//                   </span>
//                   <span className="inline-flex items-center gap-2">
//                     <CheckCircle2 size={17} className="text-[#A89FE6]" aria-hidden="true" />
//                     Houses, flats & rented homes
//                   </span>
//                   <a
//                     href="#sgr-services"
//                     className={`inline-flex items-center gap-1.5 font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white ${focus}`}
//                   >
//                     Explore services
//                     <ArrowDown size={14} aria-hidden="true" />
//                   </a>
//                 </div>
//               </div>

//               {/* Right Visual Card */}
//               <div className="lg:col-span-5">
//                 <figure className="group relative isolate min-h-[22rem] overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#371B4F] to-[#6055A6] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] sm:min-h-[28rem] lg:min-h-[36rem]">
//                   <div
//                     aria-hidden="true"
//                     className="absolute inset-0 grid place-items-center text-white/45"
//                   >
//                     <div className="grid size-40 place-items-center rounded-full border border-white/25 shadow-[0_0_0_30px_#ffffff0d,0_0_0_60px_#ffffff08]">
//                       <MapPin size={42} strokeWidth={1} />
//                     </div>
//                   </div>

//                   <PagePhoto
//                     src="/images/residential-pest-control-hero.webp"
//                     alt="Superguard pest control technician inspecting beneath a fitted kitchen unit in a London home"
//                     className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
//                     priority
//                   />

//                   <div
//                     aria-hidden="true"
//                     className="absolute inset-0 bg-gradient-to-t from-[#221530]/85 via-[#221530]/15 to-transparent"
//                   />

//                   <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#221530]/75 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
//                     <div className="flex items-center justify-between gap-4">
//                       <div>
//                         <p className="text-xs font-bold uppercase tracking-wider text-[#B8B0EB]">
//                           London Coverage
//                         </p>
//                         <p className="mt-1 text-sm font-medium text-white/95">
//                           Targeted inspections, treatment & proofing tailored to your property
//                         </p>
//                       </div>
//                       <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
//                         <Clock size={18} aria-hidden="true" />
//                       </span>
//                     </div>
//                   </figcaption>
//                 </figure>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* SERVICES DIRECTORY SECTION */}
//         <section
//           id="sgr-services"
//           aria-labelledby="sgr-services-title"
//           className={`${wrap} scroll-mt-28 py-20 sm:py-28`}
//         >
//           <Rise className="grid items-end gap-6 border-b border-[#371B4F]/15 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
//             <div>
//               <p className={`${label} mb-3 text-[#6055A6]`}>Symptom-led guide</p>
//               <h2 id="sgr-services-title" className={heading}>
//                 Find help by what you’ve noticed.
//               </h2>
//             </div>
//             <p className="max-w-[46ch] text-lg leading-relaxed text-[#371B4F]">
//               Start with the sign you see at home. Each service guide explains
//               what an inspection can cover and what to tell us.
//             </p>
//           </Rise>

//           <div className="mt-10 lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-12 xl:gap-16">
//             {/* Sticky Category Filter Nav */}
//             <aside>
//               <nav
//                 aria-label="Find a residential pest service"
//                 className="flex flex-wrap gap-2 pb-6 lg:sticky lg:top-28 lg:flex-col lg:gap-2.5 lg:pb-0"
//               >
//                 <p className="mb-1 hidden px-2 text-xs font-bold uppercase tracking-wider text-[#371B4F]/60 lg:block">
//                   Jump to category
//                 </p>
//                 {serviceGroups.map((group) => (
//                   <a
//                     key={group.id}
//                     href={`#sgr-${group.id}`}
//                     className={`group flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#371B4F]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#221530] shadow-2xs transition-all hover:border-[#6055A6] hover:bg-[#6055A6] hover:text-white ${focus}`}
//                   >
//                     <span>{group.category}</span>
//                     <ArrowDown
//                       size={14}
//                       className="text-[#6055A6] transition-transform group-hover:translate-y-0.5 group-hover:text-white"
//                       aria-hidden="true"
//                     />
//                   </a>
//                 ))}
//               </nav>
//             </aside>

//             {/* Service Groups */}
//             <div className="space-y-12 sm:space-y-16">
//               {serviceGroups.map((group) => (
//                 <section
//                   key={group.id}
//                   id={`sgr-${group.id}`}
//                   aria-labelledby={`sgr-${group.id}-title`}
//                   className="scroll-mt-28 rounded-[2rem] border border-[#371B4F]/12 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(34,21,48,0.12)] sm:p-9"
//                 >
//                   <Rise className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:gap-10">
//                     <div className="flex flex-col justify-between">
//                       <div>
//                         <span className="inline-block rounded-full bg-[#6055A6]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#6055A6]">
//                           {group.category}
//                         </span>
//                         <h3
//                           id={`sgr-${group.id}-title`}
//                           className="mt-4 text-2xl leading-tight font-bold tracking-[-0.03em] text-[#221530] text-balance sm:text-3xl"
//                         >
//                           {group.title}
//                         </h3>
//                         <p className="mt-3.5 max-w-[46ch] text-base leading-relaxed text-[#371B4F]">
//                           {group.description}
//                         </p>
//                       </div>
//                     </div>

//                     <ul className="grid gap-3.5">
//                       {group.services.map((service) => (
//                         <li key={service.slug}>
//                           <Link
//                             to={getServicePath("residential", service.slug)}
//                             className={`group flex items-center gap-4 rounded-2xl border border-[#371B4F]/12 bg-[#FAFAFC] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6055A6] hover:bg-[#6055A6] hover:shadow-lg hover:shadow-[#6055A6]/25 sm:p-4 ${focus}`}
//                           >
//                             <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#6055A6]/10 sm:size-20">
//                               <PagePhoto
//                                 src={service.image}
//                                 alt={service.imageAlt}
//                                 className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
//                               />
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <span className="block text-base font-bold text-[#221530] transition-colors group-hover:text-white sm:text-lg">
//                                 {service.name}
//                               </span>
//                               <span className="mt-1 line-clamp-2 hidden text-sm leading-relaxed text-[#371B4F] transition-colors group-hover:text-white/90 sm:block">
//                                 {service.summary}
//                               </span>
//                             </div>

//                             <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#371B4F]/15 bg-white text-[#221530] transition-all group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white">
//                               <ArrowUpRight size={18} aria-hidden="true" />
//                             </span>
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   </Rise>
//                 </section>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* INSPECTION PROCESS SECTION */}
//         <section
//           className="relative isolate overflow-hidden bg-[#371B4F] text-white"
//           aria-labelledby="sgr-inspection-title"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute right-0 top-0 -z-10 size-[30rem] rounded-full bg-[#6055A6]/35 blur-[130px]"
//           />

//           <Rise
//             className={`${wrap} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20`}
//           >
//             <div>
//               <p className={`${label} mb-4 text-[#C4BDF2]`}>How it works</p>
//               <h2 id="sgr-inspection-title" className={heading}>
//                 From the first call to an inspection.
//               </h2>

//               <div className="relative mt-8 min-h-60 overflow-hidden rounded-[2rem] border border-white/15 bg-[#221530] shadow-2xl sm:min-h-80">
//                 <PagePhoto
//                   src="/images/rodents.webp"
//                   alt="Pest control technician checking beneath a kitchen cupboard during a rodent inspection"
//                   className="absolute inset-0 size-full object-cover"
//                 />
//                 <div
//                   aria-hidden="true"
//                   className="absolute inset-0 bg-gradient-to-t from-[#221530]/60 via-transparent to-transparent"
//                 />
//               </div>
//             </div>

//             <div>
//               <ol className="relative space-y-6 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-white/20">
//                 {inspectionSteps.map(({ heading: step, description }, index) => (
//                   <li
//                     key={step}
//                     className="relative grid grid-cols-[3rem_1fr] gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.1]"
//                   >
//                     <span
//                       aria-hidden="true"
//                       className="relative z-10 grid size-12 place-items-center rounded-2xl border border-white/25 bg-[#221530] text-sm font-bold text-[#C4BDF2] shadow-md"
//                     >
//                       0{index + 1}
//                     </span>
//                     <div>
//                       <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
//                         {step}
//                       </h3>
//                       <p className="mt-2 max-w-[54ch] text-base leading-relaxed text-white/80">
//                         {description}
//                       </p>
//                     </div>
//                   </li>
//                 ))}
//               </ol>

//               <div className="mt-8">
//                 <a
//                   href="#sgr-callback"
//                   className={`${action} bg-white text-[#221530] shadow-lg hover:bg-[#F2F0FA]`}
//                 >
//                   Tell us about your property
//                   <ArrowUpRight size={17} aria-hidden="true" />
//                 </a>
//               </div>
//             </div>
//           </Rise>
//         </section>

//         {/* PROPERTY TYPES BENTO SECTION */}
//         <section
//           className={`${wrap} py-20 sm:py-28`}
//           aria-labelledby="sgr-property-title"
//         >
//           <Rise>
//             <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
//               <div>
//                 <p className={`${label} mb-3 text-[#6055A6]`}>Property access</p>
//                 <h2 id="sgr-property-title" className={heading}>
//                   Houses, flats and rented homes.
//                 </h2>
//               </div>
//               <p className="max-w-[46ch] text-lg leading-relaxed text-[#371B4F]">
//                 Shared pipework, communal areas and restricted access can change
//                 what needs checking. Tell us how your property is laid out and
//                 who can provide access.
//               </p>
//             </div>

//             <dl className="mt-12 grid gap-6 md:grid-cols-3">
//               {propertyNotes.map(({ name, icon: Icon, tag, note }) => (
//                 <div
//                   key={name}
//                   className="group flex flex-col justify-between rounded-[2rem] border border-[#371B4F]/12 bg-white p-7 shadow-[0_10px_35px_-18px_rgba(34,21,48,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6055A6]/40 sm:p-9"
//                 >
//                   <div>
//                     <div className="flex items-center justify-between gap-3">
//                       <span className="grid size-12 place-items-center rounded-2xl bg-[#6055A6]/12 text-[#6055A6] transition-colors group-hover:bg-[#6055A6] group-hover:text-white">
//                         <Icon size={22} aria-hidden="true" />
//                       </span>
//                       <span className="rounded-full bg-[#FAFAFC] px-3 py-1 text-xs font-semibold text-[#371B4F]/80">
//                         {tag}
//                       </span>
//                     </div>

//                     <dt className="mt-6 text-xl font-bold tracking-tight text-[#221530]">
//                       {name}
//                     </dt>
//                     <dd className="mt-3 text-base leading-relaxed text-[#371B4F]">
//                       {note}
//                     </dd>
//                   </div>
//                 </div>
//               ))}
//             </dl>
//           </Rise>
//         </section>

//         {/* FAQ SECTION */}
//         <section
//           className={`${wrap} pb-20 sm:pb-28`}
//           aria-labelledby="sgr-faq-title"
//         >
//           <Rise className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
//             <div className="lg:sticky lg:top-28">
//               <p className={`${label} mb-3 text-[#6055A6]`}>Questions & answers</p>
//               <h2 id="sgr-faq-title" className={heading}>
//                 Before you book.
//               </h2>
//               <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-[#371B4F]">
//                 Common questions about arranging residential pest control in
//                 London.
//               </p>
//             </div>

//             <FaqAccordion items={questions} />
//           </Rise>
//         </section>

//         {/* FINAL CALLBACK CTA SECTION */}
//         <section
//           id="sgr-callback"
//           aria-labelledby="sgr-callback-title"
//           className="relative isolate scroll-mt-24 overflow-hidden bg-[#221530] text-white"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-[32rem] rounded-full bg-[#6055A6]/25 blur-[130px]"
//           />

//           <div
//             className={`${wrap} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_0.9fr] lg:gap-20`}
//           >
//             <div>
//               <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C4BDF2]">
//                 Speak with our team
//               </span>
//               <h2 id="sgr-callback-title" className={`${heading} mt-5`}>
//                 Let’s talk about your home.
//               </h2>
//               <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/80">
//                 Leave your name, postcode and phone number. When we call, tell
//                 us which areas are affected and what you’ve noticed.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3.5">
//                 <a
//                   href={CALL}
//                   className={`${action} border border-white/25 bg-white/5 hover:border-white/50 hover:bg-white/15`}
//                 >
//                   <Phone size={16} aria-hidden="true" />
//                   {PHONE}
//                 </a>
//                 <Link
//                   to="/contact-us/"
//                   className={`${action} border border-white/25 bg-white/5 hover:border-white/50 hover:bg-white/15`}
//                 >
//                   Send a detailed enquiry
//                   <ArrowUpRight size={16} aria-hidden="true" />
//                 </Link>
//               </div>
//             </div>

//             <CallbackForm />
//           </div>
//         </section>
//       </main>
//     </MotionConfig>
//   );
// }




























import { useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Home,
  Key,
  Building2,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { getServicePath, servicesBySection } from "../data/services.js";

const PHONE = "07448 701144";
const CALL = "tel:+447448701144";
const CALLBACK_API =
  "https://superguard-brighton-backend.vercel.app/api/callback";

const residentialServices = servicesBySection.residential;

const serviceGroups = [
  {
    id: "rodents",
    title: "Scratching or droppings",
    category: "Rats & mice",
    description:
      "If you’ve heard activity behind kitchen units, under floors or around pipework, tell us which areas are affected and when you first noticed it.",
    slugs: ["mice-control", "rat-control"],
  },
  {
    id: "indoor-insects",
    title: "Insects around beds or kitchens",
    category: "Indoor pests",
    description:
      "Start with the place you’re seeing activity. Mattress seams, appliance recesses and recurring trails can give different clues about the pest involved.",
    slugs: ["bed-bug-treatment", "cockroach-control", "ant-control"],
  },
  {
    id: "textiles",
    title: "Damage to carpets or fabrics",
    category: "Textile pests",
    description:
      "Tell us which materials are affected and where you’ve found damage. Carpet moths and carpet beetles need different identification checks.",
    slugs: ["carpet-moth-treatment", "carpet-beetle-treatment"],
  },
  {
    id: "exterior",
    title: "Activity around eaves or ledges",
    category: "Nests & birds",
    description:
      "Describe where the activity is happening and which part of the property is affected. We can discuss nest assessment or suitable bird proofing.",
    slugs: ["wasp-nest-treatment", "bumblebee-nest-assessment", "bird-proofing"],
  },
].map((group) => ({
  ...group,
  services: group.slugs
    .map((slug) => residentialServices.find((service) => service.slug === slug))
    .filter(Boolean),
}));

const inspectionSteps = [
  {
    heading: "Tell us what you’ve noticed",
    description:
      "Share your postcode, property type and the rooms or areas affected. Mention when the activity started and whether it has happened before.",
  },
  {
    heading: "Discuss what needs checking",
    description:
      "We discuss access and where an inspection should focus, such as kitchen units, furnishings, external openings or shared areas.",
  },
  {
    heading: "Understand the next step",
    description:
      "The findings help determine which treatment, proofing or follow-up options may suit your property.",
  },
];

const questions = [
  {
    question: "Do you cover my part of London?",
    answer:
      "Superguard Pest Control UK covers London. Share your full postcode and property type so we can discuss the issue and available appointment options.",
  },
  {
    question: "Can I enquire if I don’t know which pest I have?",
    answer:
      "Yes. Describe what you’ve seen or heard and where it happened. If you already have a clear photo of the pest or the affected area, mention that when you enquire.",
  },
  {
    question: "What affects the cost of residential pest control?",
    answer:
      "The pest, the affected areas, access and the work involved can all affect the quote. Any suitable proofing or follow-up can be discussed once the scope is clear.",
  },
  {
    question: "Can tenants request a visit?",
    answer:
      "Tenants can get in touch to discuss an issue. Tell us if your landlord or managing agent is already involved and who can arrange access if shared areas are affected.",
  },
  {
    question: "What should I tell you before a bed bug inspection?",
    answer:
      "Tell us which rooms are affected, what you’ve found and whether anyone has already treated or moved items from those rooms. Ask about preparation when arranging the visit.",
  },
  {
    question: "What is a bumblebee nest assessment?",
    answer:
      "An assessment helps identify the insects and understand where the suspected nest is located. The next steps depend on what is found and how the surrounding area is used.",
  },
];

const propertyNotes = [
  {
    name: "Homeowners",
    icon: Home,
    tag: "Full property scope",
    note: "Tell us which rooms, external walls or outbuildings are affected. If signs have appeared in more than one spot, explain which you noticed first.",
  },
  {
    name: "Tenants",
    icon: Key,
    tag: "Rented accommodation",
    note: "Let us know if your landlord or managing agent is already involved and who can arrange access to any shared spaces.",
  },
  {
    name: "Landlords and managing agents",
    icon: Building2,
    tag: "Multi-unit & communal",
    note: "Include the affected units, communal spaces and the contact for access. Share any previous reports from the same part of the building.",
  },
];

function PagePhoto({ src, alt, className = "", priority = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function CallbackForm() {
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
      const message = "Enter your name, postcode and phone number.";
      setResult(message);
      toast.error(message);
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
      const message = "Thanks. We’ll call you to discuss your enquiry.";
      setResult(message);
      toast.success(message);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "We couldn’t send your request. Please try again or call us.";
      setResult(message);
      toast.error(message);
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-[2.25rem] bg-gradient-to-tr from-[#6055A6]/40 via-white/10 to-[#6055A6]/30 blur-xl"
      />

      <form
        onSubmit={handleSubmit}
        aria-busy={sending}
        className="relative grid gap-5 rounded-[2rem] border border-white/20 bg-white p-7 text-[#221530] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.55)] sm:p-10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#371B4F]/10 pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6055A6]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6055A6]">
              <Sparkles size={12} aria-hidden="true" /> Fast response
            </span>
            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[#221530]">
              Your callback details
            </h3>
          </div>
        </div>

        <label className="grid gap-2 text-sm font-semibold text-[#221530]">
          Full name
          <input
            className={input}
            name="name"
            placeholder="e.g. Sarah Jenkins"
            autoComplete="name"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold text-[#221530]">
            Property postcode
            <input
              className={input}
              name="postcode"
              placeholder="e.g. SW1A 1AA"
              autoComplete="postal-code"
              autoCapitalize="characters"
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-[#221530]">
            Phone number
            <input
              className={input}
              name="phone"
              type="tel"
              placeholder="e.g. 07700 900077"
              autoComplete="tel"
              required
            />
          </label>
        </div>

        <button
          className={`${action} mt-2 w-full cursor-pointer bg-[#221530] text-white shadow-lg shadow-[#221530]/25 hover:bg-[#6055A6] disabled:cursor-wait disabled:opacity-65`}
          type="submit"
          disabled={sending}
        >
          {sending ? "Sending your request…" : "Request a callback"}
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>

        <p
          className="rounded-xl bg-[#6055A6]/10 px-4 py-3 text-center text-sm font-medium text-[#371B4F] empty:sr-only"
          role="status"
        >
          {result}
        </p>
      </form>
    </div>
  );
}

function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="grid gap-3.5">
      {items.map(({ question, answer }, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={question}
            className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
              isOpen
                ? "border-[#6055A6]/40 bg-[#6055A6]/[0.06] shadow-sm"
                : "border-[#371B4F]/15 bg-white hover:border-[#6055A6]/35"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#221530] sm:px-6 sm:text-lg ${focus}`}
            >
              <span>{question}</span>
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 border-[#6055A6] bg-[#6055A6] text-white"
                    : "border-[#6055A6]/30 bg-white text-[#6055A6]"
                }`}
              >
                <Plus size={17} aria-hidden="true" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="max-w-[64ch] px-5 pb-6 pt-1 text-base leading-relaxed text-[#371B4F] sm:px-6">
                    {answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16";
const heading =
  "text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.045em] text-balance";
const label = "text-xs font-bold uppercase tracking-[0.18em]";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const action = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 active:scale-[0.98] motion-reduce:transition-none ${focus}`;
const input = `min-h-12 w-full min-w-0 rounded-xl border border-[#371B4F]/20 bg-[#6055A6]/[0.04] px-4 text-base font-normal text-[#221530] placeholder:text-[#371B4F]/45 transition-colors focus:border-[#6055A6] focus:bg-white ${focus}`;

function Rise({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Residential() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#FAFAFC] text-[#221530] selection:bg-[#6055A6] selection:text-white">
        <Toaster position="top-center" />

        {/* HERO SECTION */}
        <section
          className="relative isolate overflow-hidden bg-[#221530] text-white"
          aria-labelledby="sgr-title"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="absolute -left-32 -top-32 size-[34rem] rounded-full bg-[#6055A6]/30 blur-[130px]" />
            <div className="absolute -bottom-40 right-0 size-[32rem] rounded-full bg-[#371B4F] blur-[120px]" />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className={wrap}>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 border-b border-white/15 py-4 text-sm text-white/75"
            >
              <Link to="/" className={`transition-colors hover:text-white ${focus}`}>
                Home
              </Link>
              <ChevronRight size={14} className="text-white/45" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-white">
                Residential pest control
              </span>
            </nav>

            <div className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
              {/* Left Copy Column */}
              <div className="relative z-10 lg:col-span-7">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-md">
                  <MapPin size={15} className="text-[#A89FE6]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/95">
                    Serving London Homes
                  </span>
                </div>

                <h1
                  id="sgr-title"
                  className="text-[clamp(2.9rem,6.5vw,6.2rem)] leading-[0.94] font-bold tracking-[-0.055em]"
                >
                  Residential
                  <br />
                  pest control
                  <span className="mt-2 block bg-gradient-to-r from-white via-white/90 to-[#B8B0EB] bg-clip-text text-[0.72em] text-transparent">
                    in London
                  </span>
                </h1>

                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/80 sm:text-xl">
                  Pest inspections, treatment and proofing for houses and flats.
                  Tell us what you’ve noticed and we’ll discuss the next step
                  for your home.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#sgr-callback"
                    className={`${action} bg-white text-[#221530] shadow-xl shadow-black/25 hover:bg-[#F2F0FA]`}
                  >
                    Request a callback
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={CALL}
                    className={`${action} border border-white/25 bg-white/5 backdrop-blur-sm hover:border-white/50 hover:bg-white/15`}
                  >
                    <Phone size={16} aria-hidden="true" />
                    {PHONE}
                  </a>
                </div>

                {/* Quick Trust Highlights */}
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/80">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck size={17} className="text-[#A89FE6]" aria-hidden="true" />
                    Discreet residential visits
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 size={17} className="text-[#A89FE6]" aria-hidden="true" />
                    Houses, flats & rented homes
                  </span>
                  <a
                    href="#sgr-services"
                    className={`inline-flex items-center gap-1.5 font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white ${focus}`}
                  >
                    Explore services
                    <ArrowDown size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Visual Card */}
              <div className="lg:col-span-5">
                <figure className="group relative isolate min-h-[22rem] overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#371B4F] to-[#6055A6] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] sm:min-h-[28rem] lg:min-h-[36rem]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center text-white/45"
                  >
                    <div className="grid size-40 place-items-center rounded-full border border-white/25 shadow-[0_0_0_30px_#ffffff0d,0_0_0_60px_#ffffff08]">
                      <MapPin size={42} strokeWidth={1} />
                    </div>
                  </div>

                  <PagePhoto
                    src="/images/residential-pest-control-hero.webp"
                    alt="Superguard pest control technician inspecting beneath a fitted kitchen unit in a London home"
                    className="absolute inset-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    priority
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#221530]/85 via-[#221530]/15 to-transparent"
                  />

                  <figcaption className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#221530]/75 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#B8B0EB]">
                          London Coverage
                        </p>
                        <p className="mt-1 text-sm font-medium text-white/95">
                          Targeted inspections, treatment & proofing tailored to your property
                        </p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
                        <Clock size={18} aria-hidden="true" />
                      </span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES DIRECTORY SECTION */}
        <section
          id="sgr-services"
          aria-labelledby="sgr-services-title"
          className={`${wrap} scroll-mt-28 py-20 sm:py-28`}
        >
          <Rise className="grid items-end gap-6 border-b border-[#371B4F]/15 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className={`${label} mb-3 text-[#6055A6]`}>Symptom-led guide</p>
              <h2 id="sgr-services-title" className={heading}>
                Find help by what you’ve noticed.
              </h2>
            </div>
            <p className="max-w-[46ch] text-lg leading-relaxed text-[#371B4F]">
              Start with the sign you see at home. Each service guide explains
              what an inspection can cover and what to tell us.
            </p>
          </Rise>

          <div className="mt-10 lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            {/* Sticky Category Filter Nav */}
            <aside>
              <nav
                aria-label="Find a residential pest service"
                className="flex flex-wrap gap-2 pb-6 lg:sticky lg:top-28 lg:flex-col lg:gap-2.5 lg:pb-0"
              >
                <p className="mb-1 hidden px-2 text-xs font-bold uppercase tracking-wider text-[#371B4F]/60 lg:block">
                  Jump to category
                </p>
                {serviceGroups.map((group) => (
                  <a
                    key={group.id}
                    href={`#sgr-${group.id}`}
                    className={`group flex min-h-11 items-center justify-between gap-3 rounded-xl border border-[#371B4F]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#221530] shadow-2xs transition-all hover:border-[#6055A6] hover:bg-[#6055A6] hover:text-white ${focus}`}
                  >
                    <span>{group.category}</span>
                    <ArrowDown
                      size={14}
                      className="text-[#6055A6] transition-transform group-hover:translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>
            </aside>

            {/* Service Groups */}
            <div className="space-y-12 sm:space-y-16">
              {serviceGroups.map((group) => (
                <section
                  key={group.id}
                  id={`sgr-${group.id}`}
                  aria-labelledby={`sgr-${group.id}-title`}
                  className="scroll-mt-28 rounded-[2rem] border border-[#371B4F]/12 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(34,21,48,0.12)] sm:p-9"
                >
                  <Rise className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:gap-10">
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full bg-[#6055A6]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#6055A6]">
                          {group.category}
                        </span>
                        <h3
                          id={`sgr-${group.id}-title`}
                          className="mt-4 text-2xl leading-tight font-bold tracking-[-0.03em] text-[#221530] text-balance sm:text-3xl"
                        >
                          {group.title}
                        </h3>
                        <p className="mt-3.5 max-w-[46ch] text-base leading-relaxed text-[#371B4F]">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <ul className="grid gap-3.5">
                      {group.services.map((service) => (
                        <li
                          key={service.slug}
                          className="rounded-2xl border border-[#371B4F]/12 bg-[#FAFAFC] transition-colors hover:border-[#6055A6] focus-within:border-[#6055A6]"
                        >
                          <Link
                            to={getServicePath("residential", service.slug)}
                            className={`group flex items-center gap-4 rounded-t-2xl p-3.5 transition-colors duration-200 hover:bg-[#6055A6] sm:p-4 ${focus}`}
                          >
                            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#6055A6]/10 sm:size-20">
                              <PagePhoto
                                src={service.image}
                                alt={service.imageAlt}
                                className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <span className="block text-base font-bold text-[#221530] transition-colors group-hover:text-white sm:text-lg">
                                {service.name}
                              </span>
                              <span className="mt-1 line-clamp-2 hidden text-sm leading-relaxed text-[#371B4F] transition-colors group-hover:text-white/90 sm:block">
                                {service.summary}
                              </span>
                            </div>

                            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#371B4F]/15 bg-white text-[#221530] transition-all group-hover:border-white/30 group-hover:bg-white/15 group-hover:text-white">
                              <ArrowUpRight size={18} aria-hidden="true" />
                            </span>
                          </Link>

                          <div className="flex flex-wrap gap-2 border-t border-[#371B4F]/10 px-3.5 py-3 sm:px-4">
                            <Link
                              to={getServicePath("residential", service.slug)}
                              aria-label={`View details for ${service.name}`}
                              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#6055A6] px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-[#371B4F] motion-reduce:transition-none ${focus}`}
                            >
                              View details
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </Link>
                            <Link
                              to="/contact-us/"
                              aria-label={`Contact us about ${service.name}`}
                              className={`inline-flex min-h-11 items-center justify-center rounded-xl border border-[#371B4F]/20 bg-white px-3.5 py-2 text-sm font-bold text-[#371B4F] transition-colors hover:border-[#6055A6] hover:bg-[#6055A6]/8 motion-reduce:transition-none ${focus}`}
                            >
                              Contact us
                            </Link>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </Rise>
                </section>
              ))}
            </div>
          </div>
        </section>

        {/* INSPECTION PROCESS SECTION */}
        <section
          className="relative isolate overflow-hidden bg-[#371B4F] text-white"
          aria-labelledby="sgr-inspection-title"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 -z-10 size-[30rem] rounded-full bg-[#6055A6]/35 blur-[130px]"
          />

          <Rise
            className={`${wrap} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20`}
          >
            <div>
              <p className={`${label} mb-4 text-[#C4BDF2]`}>How it works</p>
              <h2 id="sgr-inspection-title" className={heading}>
                From the first call to an inspection.
              </h2>

              <div className="relative mt-8 min-h-60 overflow-hidden rounded-[2rem] border border-white/15 bg-[#221530] shadow-2xl sm:min-h-80">
                <PagePhoto
                  src="/images/rodents.webp"
                  alt="Pest control technician checking beneath a kitchen cupboard during a rodent inspection"
                  className="absolute inset-0 size-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#221530]/60 via-transparent to-transparent"
                />
              </div>
            </div>

            <div>
              <ol className="relative space-y-6 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-white/20">
                {inspectionSteps.map(({ heading: step, description }, index) => (
                  <li
                    key={step}
                    className="relative grid grid-cols-[3rem_1fr] gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.1]"
                  >
                    <span
                      aria-hidden="true"
                      className="relative z-10 grid size-12 place-items-center rounded-2xl border border-white/25 bg-[#221530] text-sm font-bold text-[#C4BDF2] shadow-md"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                        {step}
                      </h3>
                      <p className="mt-2 max-w-[54ch] text-base leading-relaxed text-white/80">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <a
                  href="#sgr-callback"
                  className={`${action} bg-white text-[#221530] shadow-lg hover:bg-[#F2F0FA]`}
                >
                  Tell us about your property
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Rise>
        </section>

        {/* PROPERTY TYPES BENTO SECTION */}
        <section
          className={`${wrap} py-20 sm:py-28`}
          aria-labelledby="sgr-property-title"
        >
          <Rise>
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
              <div>
                <p className={`${label} mb-3 text-[#6055A6]`}>Property access</p>
                <h2 id="sgr-property-title" className={heading}>
                  Houses, flats and rented homes.
                </h2>
              </div>
              <p className="max-w-[46ch] text-lg leading-relaxed text-[#371B4F]">
                Shared pipework, communal areas and restricted access can change
                what needs checking. Tell us how your property is laid out and
                who can provide access.
              </p>
            </div>

            <dl className="mt-12 grid gap-6 md:grid-cols-3">
              {propertyNotes.map(({ name, icon: Icon, tag, note }) => (
                <div
                  key={name}
                  className="group flex flex-col justify-between rounded-[2rem] border border-[#371B4F]/12 bg-white p-7 shadow-[0_10px_35px_-18px_rgba(34,21,48,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6055A6]/40 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid size-12 place-items-center rounded-2xl bg-[#6055A6]/12 text-[#6055A6] transition-colors group-hover:bg-[#6055A6] group-hover:text-white">
                        <Icon size={22} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#FAFAFC] px-3 py-1 text-xs font-semibold text-[#371B4F]/80">
                        {tag}
                      </span>
                    </div>

                    <dt className="mt-6 text-xl font-bold tracking-tight text-[#221530]">
                      {name}
                    </dt>
                    <dd className="mt-3 text-base leading-relaxed text-[#371B4F]">
                      {note}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Rise>
        </section>

        {/* FAQ SECTION */}
        <section
          className={`${wrap} pb-20 sm:pb-28`}
          aria-labelledby="sgr-faq-title"
        >
          <Rise className="grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <p className={`${label} mb-3 text-[#6055A6]`}>Questions & answers</p>
              <h2 id="sgr-faq-title" className={heading}>
                Before you book.
              </h2>
              <p className="mt-4 max-w-[38ch] text-lg leading-relaxed text-[#371B4F]">
                Common questions about arranging residential pest control in
                London.
              </p>
            </div>

            <FaqAccordion items={questions} />
          </Rise>
        </section>

        {/* FINAL CALLBACK CTA SECTION */}
        <section
          id="sgr-callback"
          aria-labelledby="sgr-callback-title"
          className="relative isolate scroll-mt-24 overflow-hidden bg-[#221530] text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 -z-10 size-[32rem] rounded-full bg-[#6055A6]/25 blur-[130px]"
          />

          <div
            className={`${wrap} grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_0.9fr] lg:gap-20`}
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C4BDF2]">
                Speak with our team
              </span>
              <h2 id="sgr-callback-title" className={`${heading} mt-5`}>
                Let’s talk about your home.
              </h2>
              <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-white/80">
                Leave your name, postcode and phone number. When we call, tell
                us which areas are affected and what you’ve noticed.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={CALL}
                  className={`${action} border border-white/25 bg-white/5 hover:border-white/50 hover:bg-white/15`}
                >
                  <Phone size={16} aria-hidden="true" />
                  {PHONE}
                </a>
                <Link
                  to="/contact-us/"
                  className={`${action} border border-white/25 bg-white/5 hover:border-white/50 hover:bg-white/15`}
                >
                  Send a detailed enquiry
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <CallbackForm />
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}