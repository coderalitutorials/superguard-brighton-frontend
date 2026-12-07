import { useDeferredValue, useState } from "react";
import {
  ArrowUpRight, Building2, CalendarDays, House, Mail,
  MapPin, Phone, Plus, Search, X,
} from "lucide-react";
import { Link } from "react-router-dom";

export const faqMetadata = {
  path: "/faqs/",
  title: "Pest Control FAQs London | Superguard Pest Control UK",
  description:
    "Find answers about booking pest control in London, preparing for a home or business visit, pest proofing and ongoing monitoring.",
};

const categories = [
  { id: "booking", title: "Booking & pricing", Icon: CalendarDays },
  { id: "home", title: "Homes & rentals", Icon: House },
  { id: "business", title: "Businesses & facilities", Icon: Building2 },
  { id: "coverage", title: "London coverage", Icon: MapPin },
];

const faqs = [
  {
    id: "book-a-visit", category: "booking", terms: "appointment call phone enquiry contact",
    question: "How do I arrange a pest control visit?",
    answer: "Call 07448 701144 or send an enquiry with the property postcode, the areas affected and when you first noticed activity. We can then discuss access, what the visit should cover and appointment options.",
    link: ["/contact-us/", "Send an enquiry"],
  },
  {
    id: "quote", category: "booking", terms: "price rates charges cost estimate fee",
    question: "What affects the cost of pest control?",
    answer: "A quote depends on the issue, how much of the property is affected, access and the work involved. If you’re asking about proofing or scheduled visits, discuss what would be included and whether follow-up would be quoted separately.",
  },
  {
    id: "identify", category: "booking", terms: "unknown which pest photo signs scratching droppings",
    question: "Can I get help if I don’t know which pest it is?",
    answer: "Yes. Describe what you saw, heard or found and exactly where it happened. If you already have a photograph, mention it when you enquire. The location and timing help us discuss what an inspection should focus on.",
  },
  {
    id: "availability", category: "booking", terms: "quick urgency urgent same day response time availability",
    question: "How soon can you visit?",
    answer: "Appointment options depend on your postcode, the type of issue and access. Call 07448 701144 if you need to discuss the earliest available visit.",
  },
  {
    id: "preparation", category: "home", terms: "prepare furniture pets children instructions",
    question: "How should I prepare for an inspection at home?",
    answer: "Tell us which rooms, cupboards or outside areas are involved and whether any are difficult to access. Ask what preparation is appropriate before moving furnishings or belongings, and mention children, pets or any household access needs when arranging the visit.",
    link: ["/residential-pest-control/", "Explore residential services"],
  },
  {
    id: "tenants", category: "home", terms: "rental landlord agent flats flat",
    question: "Can tenants arrange pest control?",
    answer: "Tenants can get in touch to discuss a pest problem. Tell us whether your landlord or managing agent is involved, and who can arrange access if a shared bin store, service cupboard or neighbouring unit is affected.",
  },
  {
    id: "rodents", category: "home", terms: "rats rat mice mouse rodents scratching loft",
    question: "What should I report if I suspect mice or rats?",
    answer: "Describe where you noticed signs, such as under kitchen units, around bins or near an external wall. Mention whether activity has appeared in several places or returned after previous work. That helps define which accessible areas need checking.",
    link: ["/residential-pest-control/mice-control/", "See the mouse control guide"],
  },
  {
    id: "bed-bugs", category: "home", terms: "bedbug bedbugs mattress bed bugs bedroom",
    question: "What details help with a bed bug enquiry?",
    answer: "List the affected bedrooms and furnishings, what you found and whether any work has already been carried out. Mention if items have moved between rooms and ask about preparation when booking.",
    link: ["/residential-pest-control/bed-bug-treatment/", "See the bed bug treatment guide"],
  },
  {
    id: "bird-proofing", category: "home", terms: "pigeons pigeon birds spikes netting balcony",
    question: "Can you discuss bird proofing for a balcony or roofline?",
    answer: "Yes. Identify the surfaces birds are using and tell us who manages the exterior. Suitable options depend on the building, access and what is found during assessment.",
    link: ["/residential-pest-control/bird-proofing/", "See the residential bird proofing guide"],
  },
  {
    id: "trading-hours", category: "business", terms: "opening hours restaurant kitchen office warehouse shop",
    question: "Can a commercial visit be arranged around opening hours?",
    answer: "Tell us your opening hours, delivery windows and when a site contact can provide access. Mention areas that need an escort or induction so we can discuss suitable arrangements.",
    link: ["/commercial-pest-control/", "Explore commercial services"],
  },
  {
    id: "contracts", category: "business", terms: "contract monitoring programme schedule frequency",
    question: "Do you offer ongoing pest management for businesses?",
    answer: "Yes. We can discuss inspection frequency, the areas to include and who should receive site findings. Share any previous reports, recurring problem areas and your reporting requirements.",
    link: ["/commercial-pest-control/pest-management-contracts/", "Explore pest management contracts"],
  },
  {
    id: "multi-site", category: "business", terms: "multiple locations premises sites multisite",
    question: "Can I enquire about more than one site?",
    answer: "Yes. Include the postcode, premises type and access contact for each site. Flag any location with an active issue and explain whether site access or reporting requirements vary.",
  },
  {
    id: "shared-areas", category: "business", terms: "facilities landlord managing agent communal",
    question: "What if the problem is in an area managed by someone else?",
    answer: "Tell us which area is affected and who controls it. For a shared yard, plant room or bin store, a facilities team or managing agent may need to coordinate access before a visit can be arranged.",
  },
  {
    id: "postcodes", category: "coverage", terms: "borough near me service area greater london postcode postcodes",
    question: "Do you cover my London postcode?",
    answer: "Superguard Pest Control UK covers residential and commercial properties across London. Send your full postcode so we can discuss your property, any access needs and appointment options.",
  },
  {
    id: "rental-coverage", category: "coverage", terms: "london flat apartment rental housing",
    question: "Do you cover flats and rented properties in London?",
    answer: "Yes. Share the full property postcode and identify the affected unit, room or shared space. If several flats are involved, include a contact who can coordinate access.",
    link: ["/residential-pest-control/", "See pest control for London homes"],
  },
];

const wrap = "mx-auto w-full max-w-[1400px] px-5 sm:px-10 xl:px-16";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const action = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold motion-safe:transition-colors ${focus}`;
const popular = [
  ["Pricing", "price"],
  ["Bed bugs", "bed bugs"],
  ["London postcodes", "postcode"],
  ["Business contracts", "contract"],
];

function tokens(value) {
  return value.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

const searchIndex = faqs.map((faq) => ({
  ...faq,
  keywords: tokens(`${faq.question} ${faq.answer} ${faq.terms}`),
}));

function matchesSearch(faq, queryTokens) {
  return queryTokens.every((token) =>
    faq.keywords.some((keyword) => keyword.startsWith(token)),
  );
}

const schema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  url: `https://superguardpestcontrol.uk${faqMetadata.path}`,
  name: faqMetadata.title,
  inLanguage: "en-GB",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

function FaqItem({ faq }) {
  return (
    <details className="group rounded-[1.2rem] border border-[#371B4F]/15 bg-white open:border-[#6055A6]/45 open:bg-[#f7f3fc]">
      <summary
        className={`flex min-h-17 cursor-pointer list-none items-center justify-between gap-4 rounded-[1.2rem] px-5 py-4 text-left font-semibold leading-snug hover:bg-[#6055A6]/5 sm:px-7 sm:text-lg [&::-webkit-details-marker]:hidden ${focus}`}
      >
        {faq.question}
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#eee7f8] text-[#371B4F] group-open:bg-[#6055A6] group-open:text-white">
          <Plus size={18} className="group-open:rotate-45 motion-safe:transition-transform" aria-hidden="true" />
        </span>
      </summary>

      <div className="px-5 pb-5 sm:px-7 sm:pb-6">
        <p className="max-w-[66ch] leading-relaxed text-[#371B4F]">{faq.answer}</p>
        {faq.link && (
          <Link to={faq.link[0]} className={`mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#371B4F] underline underline-offset-4 ${focus}`}>
            {faq.link[1]} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
    </details>
  );
}

export default function FAQs() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const deferredQuery = useDeferredValue(query);
  const queryTokens = tokens(deferredQuery);
  const matching = searchIndex.filter((faq) => matchesSearch(faq, queryTokens));
  const filtered = matching.filter((faq) => category === "all" || faq.category === category);

  function searchAll(value) {
    setQuery(value);
    setCategory("all");
  }

  return (
    <main className="bg-[#f7f4fb] text-[#221530]">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>

      <header className="relative isolate overflow-hidden bg-[#221530] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_90%_15%,#6055A6_0%,#371B4F_37%,transparent_70%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -bottom-96 -z-10 aspect-square w-[58rem] rounded-full border border-white/15 shadow-[0_0_0_3rem_#ffffff0a,0_0_0_6rem_#ffffff07,0_0_0_9rem_#ffffff04]" />
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 border-b border-white/20 py-4 text-sm text-white/85">
            <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">FAQs</span>
          </nav>

          <div className="grid gap-9 pt-12 pb-16 sm:pt-17 lg:grid-cols-[1.07fr_.93fr] lg:items-end lg:gap-14 lg:pb-22">
            <div>
              <h1 className="max-w-[12ch] text-[clamp(2.85rem,7.1vw,7.25rem)] leading-[.92] font-semibold tracking-[-.065em]">
                London pest control <span className="text-[#d9cafa]">FAQs</span>
              </h1>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">
                Find out how to book, what to tell us about your property and what to expect when arranging a visit.
              </p>
            </div>
            <div className="rounded-[1.6rem] border border-white/25 bg-white p-5 text-[#221530] shadow-[0_22px_70px_#1b102c55] sm:p-7">
              <label htmlFor="faq-search" className="text-lg font-semibold tracking-tight">Search questions and answers</label>
              <div className="relative mt-3">
                <Search size={20} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#6055A6]" aria-hidden="true" />
                <input
                  id="faq-search"
                  type="search"
                  autoComplete="off"
                  aria-controls="faq-results"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “quote” or “bed bugs”"
                  className={`min-h-14 w-full rounded-xl border border-[#371B4F]/25 bg-[#f7f3fc] pr-13 pl-12 text-base [&::-webkit-search-cancel-button]:hidden ${focus}`}
                />
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => setQuery("")}
                    className={`absolute top-1/2 right-1 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-xl hover:bg-[#eee7f8] ${focus}`}>
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Popular searches">
                {popular.map(([label, value]) => (
                  <button type="button" key={value} onClick={() => searchAll(value)} aria-pressed={query === value && category === "all"}
                    className={`min-h-10 cursor-pointer rounded-full border border-[#371B4F]/20 px-3 text-sm font-semibold hover:bg-[#eee7f8] aria-pressed:border-[#6055A6] aria-pressed:bg-[#eee7f8] ${focus}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className={`${wrap} grid gap-7 py-11 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] xl:gap-12`} aria-labelledby="browse-faqs">
        <aside>
          <div className="rounded-[1.45rem] border border-[#371B4F]/15 bg-white p-4 lg:sticky lg:top-36">
            <h2 id="browse-faqs" className="mb-3 px-2 text-lg font-semibold tracking-tight">Browse by topic</h2>
            <div className="grid grid-cols-1 gap-1 min-[540px]:grid-cols-2 lg:grid-cols-1">
              {[{ id: "all", title: "All questions", Icon: Search }, ...categories].map(({ id, title, Icon }) => {
                const count = id === "all" ? matching.length : matching.filter((faq) => faq.category === id).length;
                return (
                  <button key={id} type="button" aria-controls="faq-results" aria-pressed={category === id}
                    onClick={() => setCategory(id)}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-[#eee7f8] aria-pressed:bg-[#371B4F] aria-pressed:text-white ${focus}`}>
                    <Icon size={17} className="shrink-0" aria-hidden="true" />
                    <span className="flex-1">{title}</span>
                    <span className="tabular-nums opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <div id="faq-results" className="min-w-0">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#371B4F]/20 pb-4">
            <h2 className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">
              {categories.find(({ id }) => id === category)?.title ?? "All questions"}
            </h2>
            <p role="status" className="text-sm font-medium text-[#371B4F]">{filtered.length} {filtered.length === 1 ? "answer" : "answers"} found</p>
          </div>

          {filtered.length ? (
            <div className="grid gap-3">
              {filtered.map((faq) => <FaqItem key={faq.id} faq={faq} />)}
            </div>
          ) : (
            <div className="rounded-[1.4rem] border border-[#371B4F]/15 bg-white p-6 sm:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">No matching answers</h3>
              <p className="mt-2 max-w-[47ch] leading-relaxed text-[#371B4F]">Try a shorter search or browse all topics. You can also send us your question.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={() => searchAll("")} className={`${action} cursor-pointer bg-[#371B4F] text-white hover:bg-[#6055A6]`}>Reset filters</button>
                <Link to="/contact-us/" className={`${action} border border-[#371B4F]/25 hover:bg-[#eee7f8]`}>Contact us <ArrowUpRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={`${wrap} pb-14 sm:pb-20`} aria-labelledby="faq-contact">
        <div className="grid items-end gap-8 rounded-[1.6rem] bg-linear-to-br from-[#221530] via-[#371B4F] to-[#6055A6] p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto] xl:p-14">
          <div>
            <h2 id="faq-contact" className="text-[clamp(2rem,4.4vw,4.3rem)] leading-none font-semibold tracking-[-.055em]">Still have a question?</h2>
            <p className="mt-4 max-w-[52ch] leading-relaxed text-white/90">Tell us the London postcode, property type and what you’ve noticed. We’ll discuss the next step for your home or business.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact-us/" className={`${action} bg-white text-[#221530] hover:bg-[#eee7f8]`}>Send an enquiry <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a href="tel:+447448701144" className={`${action} border border-white/50 hover:bg-white/10`}><Phone size={16} aria-hidden="true" /> 07448 701144</a>
            <a href="mailto:info@superguardpestcontrol.uk" className={`${action} border border-white/50 hover:bg-white/10`}><Mail size={16} aria-hidden="true" /> Email us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
