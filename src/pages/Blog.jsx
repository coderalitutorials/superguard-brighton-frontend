// import { useState } from "react";
// import { ArrowDown, ArrowLeft, ArrowUpRight, BookOpen, Clock, Plus } from "lucide-react";
// import { Link, useParams } from "react-router-dom";
// import { blogPosts, blogRoutes } from "../data/blogPosts.js";

// const origin = "https://superguardpestcontrol.uk";
// const publisher = { "@type": "Organization", name: "Superguard Pest Control UK", url: origin };
// const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16";
// const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
// const action = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold transition-colors motion-reduce:transition-none ${focus}`;
// const headline = "text-[clamp(2.75rem,6.8vw,6.55rem)] font-semibold leading-[.96] tracking-[-.065em] text-balance";
// const topicNames = ["All guides", ...new Set(blogPosts.map(({ category }) => category))];
// const articlePath = (slug) => `/blog/${slug}/`;

// function readingTime(post) {
//   const copy = [post.answer, ...post.sections.flatMap(({ paragraphs }) => paragraphs)].join(" ");
//   return Math.max(1, Math.ceil(copy.split(/\s+/).length / 200));
// }

// function Photo({ post, eager = false }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <div className="absolute inset-0 overflow-hidden bg-[#371B4F]">
//       {failed ? (
//         <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_65%_20%,#6055A6,#371B4F_66%,#221530)] text-white/70">
//           <span className="grid size-20 place-items-center rounded-full border border-white/30 shadow-[0_0_0_1.5rem_#ffffff0f,0_0_0_3rem_#ffffff08]">
//             <BookOpen size={34} strokeWidth={1.3} />
//           </span>
//         </div>
//       ) : (
//         <img src={post.image} alt={post.imageAlt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined}
//           decoding="async" onError={() => setFailed(true)}
//           className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
//       )}
//     </div>
//   );
// }

// function Breadcrumb({ post }) {
//   return (
//     <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 border-b border-current/20 py-4 text-sm">
//       <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
//       <span aria-hidden="true">/</span>
//       {post ? (
//         <>
//           <Link to="/blog/" className={`hover:underline ${focus}`}>Blog</Link>
//           <span aria-hidden="true">/</span>
//           <span aria-current="page">{post.title}</span>
//         </>
//       ) : <span aria-current="page">Blog</span>}
//     </nav>
//   );
// }

// function ArticleCard({ post, featured = false }) {
//   return (
//     <Link to={articlePath(post.slug)} className={`group grid overflow-hidden rounded-[1.65rem] border border-[#371B4F]/15 bg-white text-[#221530] shadow-[0_10px_32px_#2215300d] hover:border-[#6055A6] ${featured ? "lg:grid-cols-[1.13fr_.87fr]" : ""} ${focus}`}>
//       <div className={`relative overflow-hidden ${featured ? "min-h-64 lg:min-h-[27rem]" : "aspect-[16/9]"}`}>
//         <Photo post={post} eager={featured} />
//       </div>
//       <div className={`flex min-w-0 flex-col items-start justify-center p-6 ${featured ? "sm:p-11" : "sm:p-8"}`}>
//         <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#6055A6]">
//           {post.category}
//           <span className="inline-flex items-center gap-1.5"><Clock size={14} aria-hidden="true" /> {readingTime(post)} min read</span>
//         </p>
//         <h3 className={`mt-4 font-semibold leading-[1.05] tracking-[-.045em] text-balance ${featured ? "text-[clamp(2.2rem,4.5vw,4.4rem)]" : "text-[clamp(1.65rem,3vw,2.55rem)]"}`}>{post.title}</h3>
//         <p className="mt-4 max-w-[49ch] leading-relaxed text-[#371B4F]">{post.description}</p>
//         <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#eee7f8] px-4 py-2 text-sm font-bold group-hover:bg-[#371B4F] group-hover:text-white">Read guide <ArrowUpRight size={16} aria-hidden="true" /></span>
//       </div>
//     </Link>
//   );
// }

// export default function Blog() {
//   const [topic, setTopic] = useState("All guides");
//   const visible = topic === "All guides" ? blogPosts : blogPosts.filter((post) => post.category === topic);
//   const [featured, ...rest] = visible;
//   const schema = {
//     "@context": "https://schema.org",
//     "@type": "CollectionPage",
//     name: blogRoutes[0].title,
//     description: blogRoutes[0].description,
//     url: `${origin}/blog/`,
//     inLanguage: "en-GB",
//     publisher,
//     mainEntity: {
//       "@type": "ItemList",
//       itemListElement: blogPosts.map(({ slug, title }, index) => ({
//         "@type": "ListItem", position: index + 1, name: title, url: origin + articlePath(slug),
//       })),
//     },
//   };

//   return (
//     <main className="bg-[#f5f0fa] text-[#221530]">
//       <script type="application/ld+json">{JSON.stringify(schema)}</script>
//       <header className="relative isolate overflow-hidden bg-[#221530] text-white">
//         <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,#6055A6,#371B4F_36%,#221530_76%)]" />
//         <div className={wrap}>
//           <Breadcrumb />
//           <div className="grid gap-6 py-14 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-14">
//             <h1 className={headline}>London pest control <span className="text-[#e2d5fd]">guides</span></h1>
//             <p className="max-w-[42ch] border-l border-white/40 pl-5 text-lg leading-relaxed text-white/90 sm:text-xl">Practical advice for London homes and workplaces. Find out what to record, how to plan access and what to ask before arranging a visit.</p>
//           </div>
//         </div>
//       </header>

//       <section className={`${wrap} py-10 sm:py-16`} aria-labelledby="blog-guides">
//         <div className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-[#371B4F]/20 pb-5">
//           <div>
//             <h2 id="blog-guides" className="text-3xl font-semibold tracking-tight sm:text-4xl">Browse the guides</h2>
//             <p role="status" className="mt-1 text-sm text-[#371B4F]">{visible.length} {visible.length === 1 ? "guide" : "guides"}</p>
//           </div>
//           <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
//             {topicNames.map((name) => (
//               <button key={name} type="button" onClick={() => setTopic(name)} aria-pressed={name === topic}
//                 className={`${action} cursor-pointer border border-[#371B4F]/20 bg-white hover:bg-[#e9e0f7] aria-pressed:bg-[#371B4F] aria-pressed:text-white`}>
//                 {name}
//               </button>
//             ))}
//           </div>
//         </div>
//         {featured && <ArticleCard key={featured.slug} post={featured} featured />}
//         {!!rest.length && (
//           <div className="mt-5 grid gap-5 sm:grid-cols-2">
//             {rest.map((post) => <ArticleCard key={post.slug} post={post} />)}
//           </div>
//         )}
//       </section>
//     </main>
//   );
// }

// export function BlogDetail() {
//   const { slug } = useParams();
//   const post = blogPosts.find((entry) => entry.slug === slug);
//   if (!post) {
//     return (
//       <main className={`${wrap} py-20 text-[#221530]`}>
//         <h1 className="text-4xl font-semibold tracking-tight">Guide unavailable</h1>
//         <Link to="/blog/" className={`${action} mt-6 bg-[#371B4F] text-white`}><ArrowLeft size={16} aria-hidden="true" /> Browse all guides</Link>
//       </main>
//     );
//   }

//   const canonical = origin + articlePath(post.slug);
//   const related = blogPosts.filter((entry) => entry.slug !== slug).slice(0, 2);
//   const schema = {
//     "@context": "https://schema.org",
//     "@type": "BlogPosting",
//     headline: post.title,
//     description: post.description,
//     image: origin + post.image,
//     mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
//     url: canonical,
//     author: publisher,
//     publisher,
//     inLanguage: "en-GB",
//     contentLocation: { "@type": "City", name: "London" },
//     articleSection: post.category,
//   };

//   return (
//     <main className="bg-white text-[#221530]">
//       <script type="application/ld+json">{JSON.stringify(schema)}</script>
//       <article>
//         <header className="bg-[#221530] text-white">
//           <div className={wrap}>
//             <Breadcrumb post={post} />
//             <div className="max-w-[64rem] py-10 sm:py-16">
//               <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#e2d5fd]">
//                 {post.category} <span className="inline-flex items-center gap-1.5"><Clock size={15} aria-hidden="true" /> {readingTime(post)} min read</span>
//               </p>
//               <h1 className={`${headline} mt-5`}>{post.title}</h1>
//               <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-white/90">{post.description}</p>
//               <p className="mt-5 text-sm font-semibold text-[#e2d5fd]">By Superguard Pest Control UK</p>
//             </div>
//             <figure className="relative min-h-56 overflow-hidden rounded-t-[1.5rem] sm:min-h-96 lg:min-h-[27rem]">
//               <Photo key={post.slug} post={post} eager />
//             </figure>
//           </div>
//         </header>

//         <div className={`${wrap} grid items-start gap-9 py-10 sm:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16`}>
//           <aside className="lg:sticky lg:top-36">
//             <nav aria-label="On this page" className="rounded-[1.25rem] border border-[#371B4F]/15 bg-[#f5f0fa] p-4">
//               <p className="px-2 pb-2 text-sm font-bold">On this page</p>
//               {[...post.sections.map(({ title }, i) => [title, `section-${i+1}`]), ["Common questions", "common-questions"]].map(([title, id]) => (
//                 <a key={id} href={`#${id}`} className={`flex min-h-10 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-semibold hover:bg-[#e9e0f7] ${focus}`}>
//                   {title} <ArrowDown size={13} className="shrink-0 text-[#6055A6]" aria-hidden="true" />
//                 </a>
//               ))}
//             </nav>
//           </aside>

//           <div className="min-w-0 max-w-[880px]">
//             <section aria-label="Quick answer" className="rounded-r-[1.25rem] border-l-4 border-[#6055A6] bg-[#eee7f8] p-6 sm:p-8">
//               <h2 className="text-xl font-semibold">Quick answer</h2>
//               <p className="mt-3 text-lg leading-relaxed text-[#371B4F]">{post.answer}</p>
//             </section>
//             {post.sections.map(({ title, paragraphs, checklist }, index) => (
//               <section key={title} id={`section-${index+1}`} className="scroll-mt-36 border-b border-[#371B4F]/15 py-9 sm:py-12">
//                 <h2 className="text-[clamp(1.9rem,4.2vw,3.55rem)] font-semibold leading-[1.03] tracking-[-.045em] text-balance">{title}</h2>
//                 {paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 max-w-[68ch] text-lg leading-[1.8] text-[#371B4F]">{paragraph}</p>)}
//                 {checklist && (
//                   <div className="mt-7 rounded-[1.25rem] bg-[#371B4F] p-6 text-white sm:p-8">
//                     <h3 className="text-xl font-semibold">Enquiry checklist</h3>
//                     <ul className="mt-4 grid list-disc gap-x-8 gap-y-2 pl-5 marker:text-[#d8c8fa] sm:grid-cols-2">
//                       {checklist.map((item) => <li key={item} className="pl-1">{item}</li>)}
//                     </ul>
//                   </div>
//                 )}
//               </section>
//             ))}

//             <section id="common-questions" className="scroll-mt-36 pt-10">
//               <h2 className="mb-5 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Common questions</h2>
//               <div className="divide-y divide-[#371B4F]/20 border-y border-[#371B4F]/20">
//                 {post.questions.map(([question, answer]) => (
//                   <details key={question} className="group open:bg-[#f5f0fa]">
//                     <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
//                       {question} <Plus size={18} className="shrink-0 text-[#6055A6] group-open:rotate-45" aria-hidden="true" />
//                     </summary>
//                     <p className="max-w-[66ch] px-4 pb-5 leading-relaxed text-[#371B4F]">{answer}</p>
//                   </details>
//                 ))}
//               </div>
//             </section>

//             <section className="mt-10 rounded-[1.35rem] bg-[#221530] p-6 text-white sm:p-9" aria-label="Get help in London">
//               <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Discuss your London property</h2>
//               <p className="mt-3 max-w-[52ch] leading-relaxed text-white/85">Share your postcode and the area affected so we can discuss the next step.</p>
//               <div className="mt-5 flex flex-wrap gap-3">
//                 <Link to={post.service[0]} className={`${action} bg-white text-[#221530] hover:bg-[#eee7f8]`}>{post.service[1]} <ArrowUpRight size={16} aria-hidden="true" /></Link>
//                 <Link to="/contact-us/" className={`${action} border border-white/45 hover:bg-white/10`}>Send an enquiry</Link>
//               </div>
//             </section>
//           </div>
//         </div>
//       </article>

//       <section className="bg-[#f5f0fa]" aria-labelledby="related-guides">
//         <div className={`${wrap} py-12 sm:py-16`}>
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//             <h2 id="related-guides" className="text-3xl font-semibold tracking-tight sm:text-4xl">More London pest control guides</h2>
//             <Link to="/blog/" className={`${action} border border-[#371B4F]/25 bg-white hover:bg-[#eee7f8]`}>All guides <ArrowUpRight size={16} aria-hidden="true" /></Link>
//           </div>
//           <div className="grid gap-5 sm:grid-cols-2">
//             {related.map((entry) => <ArticleCard key={entry.slug} post={entry} />)}
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }























import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, Clock, Phone, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { blogPosts, blogRoutes } from "../data/blogPosts.js";

const origin = "https://superguardpestcontrol.uk";
const publisher = { "@type": "Organization", name: "Superguard Pest Control UK", url: origin };
const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 xl:px-16";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const action = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-bold transition-colors motion-reduce:transition-none ${focus}`;
const headline = "text-[clamp(2.75rem,6.8vw,6.55rem)] font-semibold leading-[.96] tracking-[-.065em] text-balance";
const topicNames = ["All guides", ...new Set(blogPosts.map(({ category }) => category))];
const articlePath = (slug) => `/blog/${slug}/`;

function readingTime(post) {
  const copy = [post.answer, ...post.sections.flatMap(({ paragraphs }) => paragraphs)].join(" ");
  return Math.max(1, Math.ceil(copy.split(/\s+/).length / 200));
}

const editions = {
  "mice-signs-london-flat": { date: "2026-11-02", minutes: 3 },
  "bed-bug-inspection-london": { date: "2026-11-10", minutes: 5 },
  "restaurant-pest-control-london-guide": { date: "2026-11-08", minutes: 4 },
  "rat-activity-london-garden": { date: "2026-11-12", minutes: 2 },
  "cockroach-sightings-london-flats": { date: "2026-11-16", minutes: 3 },
  "carpet-moth-damage-london-home": { date: "2026-11-20", minutes: 4 },
  "bird-proofing-london-balconies-ledges": { date: "2026-11-24", minutes: 2 },
  "warehouse-pest-inspection-london": { date: "2026-11-28", minutes: 5 },
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

function ArticleMeta({ post }) {
  const edition = editions[post.slug];
  return (
    <>
      {edition && (
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays size={14} aria-hidden="true" />
          <time dateTime={edition.date}>{dateFormat.format(new Date(edition.date))}</time>
        </span>
      )}
      <span className="inline-flex items-center gap-1.5" title="Estimated reading time">
        <Clock size={14} aria-hidden="true" /> {edition?.minutes ?? readingTime(post)} min read
      </span>
    </>
  );
}

function BlogCTA({ post }) {
  return (
    <section aria-labelledby="blog-contact-title" className={`${wrap} py-12 sm:py-16`}>
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#221530] p-6 text-white sm:p-10 lg:p-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_95%_0%,#6055A6,#371B4F_42%,#221530_80%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-36 -right-24 -z-10 size-[30rem] rounded-full border border-white/25 shadow-[0_0_0_2rem_#ffffff10,0_0_0_4rem_#ffffff08]" />
        <h2 id="blog-contact-title" className="max-w-[19ch] text-[clamp(2.1rem,5.2vw,5rem)] font-semibold leading-[.98] tracking-[-.055em] text-balance">
          Need pest control for your London property?
        </h2>
        <p className="mt-4 max-w-[53ch] text-lg leading-relaxed text-white/90">
          Tell us your postcode, where you’ve noticed activity and when it started. We’ll discuss what needs checking and how to arrange a visit.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact-us/" className={`${action} bg-white text-[#221530] hover:bg-[#eee7f8]`}>
            Send an enquiry <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
          <a href="tel:+447448701144" className={`${action} border border-white/55 hover:bg-white/15`}>
            <Phone size={16} aria-hidden="true" /> Call 07448 701144
          </a>
          {post && (
            <Link to={post.service[0]} className={`${action} border border-white/55 hover:bg-white/15`}>
              {post.service[1]} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function Photo({ post, eager = false }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#371B4F]">
      {failed ? (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_65%_20%,#6055A6,#371B4F_66%,#221530)] text-white/70">
          <span className="grid size-20 place-items-center rounded-full border border-white/30 shadow-[0_0_0_1.5rem_#ffffff0f,0_0_0_3rem_#ffffff08]">
            <BookOpen size={34} strokeWidth={1.3} />
          </span>
        </div>
      ) : (
        <img src={post.image} alt={post.imageAlt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined}
          decoding="async" onError={() => setFailed(true)}
          className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
      )}
    </div>
  );
}

function Breadcrumb({ post }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 border-b border-current/20 py-4 text-sm">
      <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
      <span aria-hidden="true">/</span>
      {post ? (
        <>
          <Link to="/blog/" className={`hover:underline ${focus}`}>Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{post.title}</span>
        </>
      ) : <span aria-current="page">Blog</span>}
    </nav>
  );
}

function ArticleCard({ post, featured = false }) {
  return (
    <Link to={articlePath(post.slug)} className={`group grid overflow-hidden rounded-[1.65rem] border border-[#371B4F]/15 bg-white text-[#221530] shadow-[0_10px_32px_#2215300d] hover:border-[#6055A6] ${featured ? "lg:grid-cols-[1.13fr_.87fr]" : ""} ${focus}`}>
      <div className={`relative overflow-hidden ${featured ? "min-h-64 lg:min-h-[27rem]" : "aspect-[16/9]"}`}>
        <Photo post={post} eager={featured} />
      </div>
      <div className={`flex min-w-0 flex-col items-start justify-center p-6 ${featured ? "sm:p-11" : "sm:p-8"}`}>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#6055A6]">
          {post.category}
          <ArticleMeta post={post} />
        </p>
        <h3 className={`mt-4 font-semibold leading-[1.05] tracking-[-.045em] text-balance ${featured ? "text-[clamp(2.2rem,4.5vw,4.4rem)]" : "text-[clamp(1.65rem,3vw,2.55rem)]"}`}>{post.title}</h3>
        <p className="mt-4 max-w-[49ch] leading-relaxed text-[#371B4F]">{post.description}</p>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#eee7f8] px-4 py-2 text-sm font-bold group-hover:bg-[#371B4F] group-hover:text-white">Read guide <ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export default function Blog() {
  const [topic, setTopic] = useState("All guides");
  const visible = topic === "All guides" ? blogPosts : blogPosts.filter((post) => post.category === topic);
  const [featured, ...rest] = visible;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: blogRoutes[0].title,
    description: blogRoutes[0].description,
    url: `${origin}/blog/`,
    inLanguage: "en-GB",
    publisher,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogPosts.map(({ slug, title }, index) => ({
        "@type": "ListItem", position: index + 1, name: title, url: origin + articlePath(slug),
      })),
    },
  };

  return (
    <main className="bg-[#f5f0fa] text-[#221530]">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <header className="relative isolate overflow-hidden bg-[#221530] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,#6055A6,#371B4F_36%,#221530_76%)]" />
        <div className={wrap}>
          <Breadcrumb />
          <div className="grid gap-6 py-14 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-14">
            <h1 className={headline}>London pest control <span className="text-[#e2d5fd]">guides</span></h1>
            <p className="max-w-[42ch] border-l border-white/40 pl-5 text-lg leading-relaxed text-white/90 sm:text-xl">Practical advice for London homes and workplaces. Find out what to record, how to plan access and what to ask before arranging a visit.</p>
          </div>
        </div>
      </header>

      <section className={`${wrap} py-10 sm:py-16`} aria-labelledby="blog-guides">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-[#371B4F]/20 pb-5">
          <div>
            <h2 id="blog-guides" className="text-3xl font-semibold tracking-tight sm:text-4xl">Browse the guides</h2>
            <p role="status" className="mt-1 text-sm text-[#371B4F]">{visible.length} {visible.length === 1 ? "guide" : "guides"}</p>
          </div>
          <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
            {topicNames.map((name) => (
              <button key={name} type="button" onClick={() => setTopic(name)} aria-pressed={name === topic}
                className={`${action} cursor-pointer border border-[#371B4F]/20 bg-white hover:bg-[#e9e0f7] aria-pressed:bg-[#371B4F] aria-pressed:text-white`}>
                {name}
              </button>
            ))}
          </div>
        </div>
        {featured && <ArticleCard key={featured.slug} post={featured} featured />}
        {!!rest.length && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {rest.map((post) => <ArticleCard key={post.slug} post={post} />)}
          </div>
        )}
      </section>
      <BlogCTA />
    </main>
  );
}

export function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) {
    return (
      <main className={`${wrap} py-20 text-[#221530]`}>
        <h1 className="text-4xl font-semibold tracking-tight">Guide unavailable</h1>
        <Link to="/blog/" className={`${action} mt-6 bg-[#371B4F] text-white`}><ArrowLeft size={16} aria-hidden="true" /> Browse all guides</Link>
      </main>
    );
  }

  const canonical = origin + articlePath(post.slug);
  const related = blogPosts.filter((entry) => entry.slug !== slug).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: origin + post.image,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    url: canonical,
    author: publisher,
    publisher,
    inLanguage: "en-GB",
    contentLocation: { "@type": "City", name: "London" },
    articleSection: post.category,
  };

  return (
    <main className="bg-white text-[#221530]">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <article>
        <header className="bg-[#221530] text-white">
          <div className={wrap}>
            <Breadcrumb post={post} />
            <div className="max-w-[64rem] py-10 sm:py-16">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#e2d5fd]">
                {post.category} <ArticleMeta post={post} />
              </p>
              <h1 className={`${headline} mt-5`}>{post.title}</h1>
              <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-white/90">{post.description}</p>
              <p className="mt-5 text-sm font-semibold text-[#e2d5fd]">By Superguard Pest Control UK</p>
            </div>
            <figure className="relative min-h-56 overflow-hidden rounded-t-[1.5rem] sm:min-h-96 lg:min-h-[27rem]">
              <Photo key={post.slug} post={post} eager />
            </figure>
          </div>
        </header>

        <div className={`${wrap} grid items-start gap-9 py-10 sm:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16`}>
          <aside className="lg:sticky lg:top-36">
            <nav aria-label="On this page" className="rounded-[1.25rem] border border-[#371B4F]/15 bg-[#f5f0fa] p-4">
              <p className="px-2 pb-2 text-sm font-bold">On this page</p>
              {[...post.sections.map(({ title }, i) => [title, `section-${i+1}`]), ["Common questions", "common-questions"]].map(([title, id]) => (
                <a key={id} href={`#${id}`} className={`flex min-h-10 items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-semibold hover:bg-[#e9e0f7] ${focus}`}>
                  {title} <ArrowDown size={13} className="shrink-0 text-[#6055A6]" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 max-w-[880px]">
            <section aria-label="Quick answer" className="rounded-r-[1.25rem] border-l-4 border-[#6055A6] bg-[#eee7f8] p-6 sm:p-8">
              <h2 className="text-xl font-semibold">Quick answer</h2>
              <p className="mt-3 text-lg leading-relaxed text-[#371B4F]">{post.answer}</p>
            </section>
            {post.sections.map(({ title, paragraphs, checklist }, index) => (
              <section key={title} id={`section-${index+1}`} className="scroll-mt-36 border-b border-[#371B4F]/15 py-9 sm:py-12">
                <h2 className="text-[clamp(1.9rem,4.2vw,3.55rem)] font-semibold leading-[1.03] tracking-[-.045em] text-balance">{title}</h2>
                {paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 max-w-[68ch] text-lg leading-[1.8] text-[#371B4F]">{paragraph}</p>)}
                {checklist && (
                  <div className="mt-7 rounded-[1.25rem] bg-[#371B4F] p-6 text-white sm:p-8">
                    <h3 className="text-xl font-semibold">Enquiry checklist</h3>
                    <ul className="mt-4 grid list-disc gap-x-8 gap-y-2 pl-5 marker:text-[#d8c8fa] sm:grid-cols-2">
                      {checklist.map((item) => <li key={item} className="pl-1">{item}</li>)}
                    </ul>
                  </div>
                )}
              </section>
            ))}

            <section id="common-questions" className="scroll-mt-36 pt-10">
              <h2 className="mb-5 text-3xl font-semibold tracking-[-.035em] sm:text-4xl">Common questions</h2>
              <div className="divide-y divide-[#371B4F]/20 border-y border-[#371B4F]/20">
                {post.questions.map(([question, answer]) => (
                  <details key={question} className="group open:bg-[#f5f0fa]">
                    <summary className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                      {question} <Plus size={18} className="shrink-0 text-[#6055A6] group-open:rotate-45" aria-hidden="true" />
                    </summary>
                    <p className="max-w-[66ch] px-4 pb-5 leading-relaxed text-[#371B4F]">{answer}</p>
                  </details>
                ))}
              </div>
            </section>


          </div>
        </div>
      </article>

      <section className="bg-[#f5f0fa]" aria-labelledby="related-guides">
        <div className={`${wrap} py-12 sm:py-16`}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 id="related-guides" className="text-3xl font-semibold tracking-tight sm:text-4xl">More London pest control guides</h2>
            <Link to="/blog/" className={`${action} border border-[#371B4F]/25 bg-white hover:bg-[#eee7f8]`}>All guides <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((entry) => <ArticleCard key={entry.slug} post={entry} />)}
          </div>
        </div>
      </section>
      <BlogCTA post={post} />
    </main>
  );
}




