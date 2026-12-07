import { useId, useState } from "react";
import { Link } from "react-router-dom";
import {
  getServicePath,
  serviceSections,
  servicesBySection,
} from "../data/services.js";

const pages = {
  residential: {
    heading: "Residential pest control in London",
    intro:
      "Explore the areas around your home where pest activity is often noticed. Select an area to find the right service.",
    sceneLabel: "Explore the house",
    zones: [
      {
        name: "Kitchen",
        heading: "Kitchen & utility spaces",
        description:
          "If you’ve noticed scratching behind units, sightings near appliances or an ant trail by a doorway, start here.",
        slugs: ["mice-control", "rat-control", "cockroach-control", "ant-control"],
        angle: -29,
        lift: 0,
        position: [28, 54],
      },
      {
        name: "Bedroom",
        heading: "Bedrooms & furnishings",
        description:
          "If you suspect bed bug activity, see what an inspection looks for around mattresses, bed frames and nearby furniture.",
        slugs: ["bed-bug-treatment"],
        angle: 19,
        lift: -12,
        position: [65, 28],
      },
      {
        name: "Textiles",
        heading: "Carpets & stored textiles",
        description:
          "Damage along carpet edges or on stored wool items can be a useful clue. Explore the two textile pest services.",
        slugs: ["carpet-moth-treatment", "carpet-beetle-treatment"],
        angle: -10,
        lift: 14,
        position: [49, 55],
      },
      {
        name: "Exterior",
        heading: "Eaves, ledges & outside spaces",
        description:
          "Choose help with wasp activity, suspected bumblebee nests or birds regularly gathering on part of your building.",
        slugs: ["wasp-nest-treatment", "bumblebee-nest-assessment", "bird-proofing"],
        angle: 40,
        lift: -17,
        position: [79, 48],
      },
    ],
    questions: [
      [
        "Can you help if I’m unsure which pest I have?",
        "Yes. Tell us where you noticed the activity and what you saw or heard. If you already have a clear photo, let us know when you enquire.",
      ],
      [
        "Do you cover my London postcode?",
        "Superguard covers London. Share your full postcode and the type of property so we can discuss your enquiry.",
      ],
      [
        "What affects the price of residential pest control?",
        "The pest, the areas affected, access and the work involved can all affect the quote. Describe the issue when you contact us.",
      ],
    ],
  },
  commercial: {
    heading: "Commercial pest control in London",
    intro:
      "Explore pest control by type of premises. Select the part of the site that best matches your business to see the relevant services.",
    sceneLabel: "Explore commercial premises",
    zones: [
      {
        name: "Food & hospitality",
        heading: "Food & hospitality",
        description:
          "Find support for guest rooms, kitchens, prep areas, cellars and production spaces. Tell us about trading hours and restricted areas when you enquire.",
        slugs: [
          "restaurant-pest-control",
          "hotel-pest-control",
          "pub-bar-cafe-pest-control",
          "food-manufacturing-pest-control",
        ],
        angle: -35,
        lift: 4,
        position: [23, 53],
      },
      {
        name: "Workplaces",
        heading: "Workplaces, retail & distribution",
        description:
          "Explore services for shared office kitchens, shop stockrooms, loading bays and warehouse storage.",
        slugs: ["office-pest-control", "warehouse-pest-control", "retail-pest-control"],
        angle: 14,
        lift: -6,
        position: [58, 38],
      },
      {
        name: "Managed facilities",
        heading: "Managed facilities & ongoing protection",
        description:
          "Find services for property managers, education and healthcare premises, or enquire about scheduled inspections and bird proofing.",
        slugs: [
          "property-management-pest-control",
          "school-pest-control",
          "healthcare-pest-control",
          "pest-management-contracts",
          "bird-proofing",
        ],
        angle: 38,
        lift: -17,
        position: [78, 29],
      },
    ],
    questions: [
      [
        "Can I enquire about scheduled pest management?",
        "Yes. Tell us how many sites you manage, your current concerns and your preferred visit schedule so we can discuss the scope.",
      ],
      [
        "What should a business include in an enquiry?",
        "Share your premises postcode, business type, affected rooms or areas, and any time or access restrictions.",
      ],
      [
        "Can we discuss inspection times around trading hours?",
        "Yes. Include your opening hours and any periods when access is limited so we can discuss suitable appointment options.",
      ],
    ],
  },
};

const models = {
  residential: [
    { name: "kitchen", x: -84, z: 30, width: 122, height: 74, depth: 97, bottom: 0 },
    { name: "textiles", x: 46, z: 30, width: 124, height: 74, depth: 97, bottom: 0 },
    { name: "bedroom", x: -13, z: 15, width: 264, height: 81, depth: 129, bottom: 76 },
    { name: "exterior", x: -13, z: 15, width: 283, height: 16, depth: 148, bottom: 157 },
  ],
  commercial: [
    { name: "hospitality", x: -105, z: 44, width: 134, height: 77, depth: 115, bottom: 0 },
    { name: "workplaces", x: 35, z: 1, width: 134, height: 148, depth: 123, bottom: 0 },
    { name: "facilities", x: 132, z: -85, width: 92, height: 202, depth: 104, bottom: 0 },
  ],
};

const zoneParts = {
  residential: ["kitchen", "bedroom", "textiles", "exterior"],
  commercial: ["hospitality", "workplaces", "facilities"],
};

function ModelPart({ part, active }) {
  return (
    <div
      className="sgx-part"
      data-lit={active}
      style={{
        "--x": `${part.x}px`,
        "--z": `${part.z}px`,
        "--w": `${part.width}px`,
        "--h": `${part.height}px`,
        "--d": `${part.depth}px`,
        "--bottom": `${part.bottom}px`,
      }}
    >
      <div className="sgx-face sgx-front" />
      <div className="sgx-face sgx-back" />
      <div className="sgx-face sgx-right" />
      <div className="sgx-face sgx-left" />
      <div className="sgx-face sgx-top" />
      <div className="sgx-face sgx-bottom" />
    </div>
  );
}

function ServiceImage({ service }) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <div className="sgx-photo">
      <img
        src={service.image}
        alt={service.imageAlt}
        width="960"
        height="600"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function PropertyExplorer({ section }) {
  const id = useId();
  const page = pages[section];
  const services = servicesBySection[section];
  const [selected, setSelected] = useState(0);
  const [inspectedSlug, setInspectedSlug] = useState(null);
  const zone = page.zones[selected];

  const zoneServices = zone.slugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter(Boolean);

  const inspected =
    zoneServices.find((service) => service.slug === inspectedSlug) ??
    zoneServices[0];

  function selectZone(index) {
    setSelected(index);
    setInspectedSlug(null);
  }

  return (
    <main className="sgx" data-site-type={section}>
      <style>{styles}</style>

      <section className="sgx-wrap sgx-opening" aria-labelledby={`${id}-title`}>
        <nav className="sgx-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services/">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{serviceSections[section].label}</span>
        </nav>

        <div className="sgx-intro">
          <h1 id={`${id}-title`}>{page.heading}</h1>
          <p>{page.intro}</p>
        </div>

        <div className="sgx-explorer">
          <div className="sgx-stage">
            <div className="sgx-stage-head">
              <p>{page.sceneLabel}</p>
              <p>{zone.name}</p>
            </div>

            <div className="sgx-camera" aria-hidden="true">
              <div className="sgx-scale">
                <div
                  className="sgx-world"
                  style={{
                    "--angle": `${zone.angle}deg`,
                    "--lift": `${zone.lift}px`,
                  }}
                >
                  <div className="sgx-floor" />
                  {models[section].map((part) => (
                    <ModelPart
                      key={part.name}
                      part={part}
                      active={zoneParts[section][selected] === part.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="sgx-hotspots" aria-hidden="true">
              {page.zones.map((item, index) => (
                <span
                  key={item.name}
                  data-active={selected === index}
                  style={{ left: `${item.position[0]}%`, top: `${item.position[1]}%` }}
                />
              ))}
            </div>

            <div className="sgx-zones" role="group" aria-label={page.sceneLabel}>
              {page.zones.map((item, index) => (
                <button
                  type="button"
                  key={item.name}
                  aria-pressed={selected === index}
                  aria-controls={`${id}-panel`}
                  onClick={() => selectZone(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div id={`${id}-panel`} className="sgx-panel">
            <div aria-live="polite">
              <h2>{zone.heading}</h2>
              <p className="sgx-zone-description">{zone.description}</p>
            </div>

            <ul className="sgx-zone-links">
              {zoneServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={getServicePath(section, service.slug)}
                    data-previewed={inspected?.slug === service.slug}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setInspectedSlug(service.slug);
                    }}
                    onFocus={() => setInspectedSlug(service.slug)}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>

            {inspected && (
              <ServiceImage key={inspected.image} service={inspected} />
            )}
          </div>
        </div>
      </section>

      <section className="sgx-wrap sgx-directory" aria-labelledby={`${id}-directory`}>
        <div>
          <h2 id={`${id}-directory`}>All {section} services</h2>
          <p>Choose a service to see what the inspection covers and what to include in your enquiry.</p>
        </div>

        <ul>
          {services.map((service) => (
            <li key={service.slug}>
              <Link to={getServicePath(section, service.slug)}>
                <strong>{service.name}</strong>
                <span>{service.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sgx-footer">
        <div className="sgx-wrap sgx-footer-grid">
          <div>
            <h2>Before you book</h2>
            <p>Tell us your London postcode and which areas are affected.</p>
            <div className="sgx-actions">
              <Link to="/contact-us/">Send an enquiry</Link>
              <a href="tel:+447448701144">Call 07448 701144</a>
            </div>
          </div>

          <div className="sgx-faq">
            {page.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const styles = `
  .sgx {
    --ink: #221530;
    --plum: #371B4F;
    --violet: #6055A6;
    color: white;
    background: var(--ink);
  }
  .sgx * { box-sizing: border-box; }
  .sgx a { color: inherit; }
  .sgx :is(a, button, summary):focus-visible {
    outline: 2px solid white;
    outline-offset: 4px;
  }
  .sgx-wrap { width: min(calc(100% - 40px), 1400px); margin-inline: auto; }
  .sgx-opening { padding-block: 26px clamp(40px, 6vw, 74px); }
  .sgx-breadcrumb { display: flex; flex-wrap: wrap; gap: 8px; color: #ffffffba; font-size: .875rem; }
  .sgx-breadcrumb a { text-decoration: underline; text-underline-offset: 3px; }

  .sgx h1, .sgx h2, .sgx p { margin: 0; }
  .sgx h1, .sgx h2 { line-height: 1; letter-spacing: -.055em; font-weight: 760; text-wrap: balance; }
  .sgx h1 { font-size: clamp(2.65rem, 6vw, 6.7rem); }
  .sgx h2 { font-size: clamp(1.85rem, 3vw, 3.4rem); }

  .sgx-intro {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(0, .65fr);
    align-items: end;
    gap: 24px;
    margin: clamp(27px, 5vw, 58px) 0 27px;
  }
  .sgx-intro p, .sgx-zone-description, .sgx-directory p, .sgx-footer p {
    max-width: 48ch;
    color: #ffffffe0;
    line-height: 1.65;
  }

  .sgx-explorer {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(320px, 1fr);
    border: 1px solid #ffffff35;
  }
  .sgx[data-site-type="commercial"] .sgx-explorer {
    grid-template-columns: minmax(320px, 1fr) minmax(0, 1.5fr);
  }
  .sgx[data-site-type="commercial"] .sgx-stage { grid-column: 2; grid-row: 1; }
  .sgx[data-site-type="commercial"] .sgx-panel { grid-column: 1; grid-row: 1; }

  .sgx-stage {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    min-height: 560px;
    background: radial-gradient(ellipse at 50% 45%, var(--violet), var(--plum) 55%, var(--ink) 90%);
  }
  .sgx-stage-head {
    position: absolute;
    z-index: 2;
    inset: 22px 22px auto;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 12px;
    font-size: .875rem;
    font-weight: 700;
  }
  .sgx-stage-head p:last-child { color: #ffffffbb; }
  .sgx-camera { position: absolute; inset: 0; perspective: 850px; perspective-origin: 50% 42%; }
  .sgx-scale {
    position: absolute;
    left: 50%;
    top: 67%;
    width: 0;
    height: 0;
    transform-style: preserve-3d;
  }
  .sgx-world {
    position: absolute;
    width: 0;
    height: 0;
    transform-style: preserve-3d;
    transform: translateY(var(--lift)) rotateX(-14deg) rotateY(var(--angle));
    transition: transform 780ms cubic-bezier(.2,.75,.25,1);
  }
  .sgx-floor {
    position: absolute;
    left: -260px;
    top: -180px;
    width: 520px;
    height: 360px;
    transform: rotateX(90deg);
    border: 1px solid #ffffff70;
    background-color: var(--ink);
    background-image:
      repeating-linear-gradient(0deg, transparent 0 35px, #ffffff24 35px 36px),
      repeating-linear-gradient(90deg, transparent 0 35px, #ffffff24 35px 36px);
    box-shadow: 0 0 48px #221530a0;
  }
  .sgx-part {
    position: absolute;
    left: calc(var(--w) / -2);
    top: calc(-1 * (var(--h) + var(--bottom)));
    width: var(--w);
    height: var(--h);
    transform-style: preserve-3d;
    transform: translate3d(var(--x), 0, var(--z));
    transition: transform 780ms cubic-bezier(.2,.75,.25,1);
  }
  .sgx-part[data-lit="true"] { transform: translate3d(var(--x), -9px, var(--z)); }

  .sgx-face {
    position: absolute;
    border: 1px solid #ffffff77;
    backface-visibility: hidden;
    background-color: var(--plum);
  }
  .sgx-front, .sgx-back { inset: 0; }
  .sgx-front {
    transform: translateZ(calc(var(--d) / 2));
    background-image:
      repeating-linear-gradient(90deg, transparent 0 17px, #ffffff38 18px 19px),
      repeating-linear-gradient(0deg, transparent 0 22px, #ffffff3c 23px 24px),
      linear-gradient(155deg, var(--violet), var(--plum));
  }
  .sgx-back { transform: rotateY(180deg) translateZ(calc(var(--d) / 2)); }
  .sgx-right, .sgx-left {
    width: var(--d);
    height: 100%;
    left: calc((var(--w) - var(--d)) / 2);
    background-image: repeating-linear-gradient(0deg, transparent 0 22px, #ffffff26 23px 24px);
  }
  .sgx-right { transform: rotateY(90deg) translateZ(calc(var(--w) / 2)); }
  .sgx-left { transform: rotateY(-90deg) translateZ(calc(var(--w) / 2)); }
  .sgx-top, .sgx-bottom {
    width: 100%;
    height: var(--d);
    background: linear-gradient(135deg, var(--violet), var(--plum));
  }
  .sgx-top { top: calc(var(--d) / -2); transform: rotateX(90deg); }
  .sgx-bottom { bottom: calc(var(--d) / -2); transform: rotateX(-90deg); }
  .sgx-part[data-lit="true"] .sgx-face {
    border-color: white;
    box-shadow: inset 0 0 28px #ffffff45;
  }

  .sgx-hotspots { position: absolute; inset: 0; pointer-events: none; }
  .sgx-hotspots span {
    position: absolute;
    width: 9px;
    height: 9px;
    border: 1px solid #ffffff8f;
    border-radius: 50%;
    background: var(--plum);
    box-shadow: 0 0 0 4px #22153065;
  }
  .sgx-hotspots span[data-active="true"] {
    background: white;
    box-shadow: 0 0 0 5px #ffffff42, 0 0 22px white;
  }

  .sgx-zones {
    position: absolute;
    inset: auto 18px 18px;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }
  .sgx-zones button, .sgx-actions a {
    min-height: 44px;
    padding: 9px 13px;
    border: 1px solid #ffffff53;
    border-radius: 6px;
    background: var(--ink);
    color: white;
    font: inherit;
    font-size: .9rem;
    font-weight: 700;
  }
  .sgx-zones button { cursor: pointer; }
  .sgx-zones button:hover, .sgx-zones button[aria-pressed="true"], .sgx-actions a:hover {
    background: var(--violet);
    border-color: white;
  }

  .sgx-panel {
    min-width: 0;
    padding: clamp(19px, 3vw, 38px);
    background: linear-gradient(155deg, var(--plum), var(--ink));
  }
  .sgx-panel h2 { font-size: clamp(1.9rem, 3.1vw, 3.4rem); }
  .sgx .sgx-zone-description { margin-top: 12px; }
  .sgx-zone-links { margin: 19px 0 0; padding: 0; list-style: none; border-top: 1px solid #ffffff3a; }
  .sgx-zone-links a {
    display: block;
    padding: 10px 8px;
    border-bottom: 1px solid #ffffff3a;
    text-decoration: none;
    font-weight: 650;
  }
  .sgx-zone-links a:hover, .sgx-zone-links a[data-previewed="true"] { background: #6055A65c; }
  .sgx-photo { overflow: hidden; height: clamp(135px, 13vw, 200px); margin-top: 19px; }
  .sgx-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }

  .sgx-directory {
    display: grid;
    grid-template-columns: minmax(0, .76fr) minmax(0, 1.24fr);
    gap: clamp(25px, 6vw, 78px);
    padding-block: clamp(32px, 6vw, 75px);
    border-top: 1px solid #ffffff40;
  }
  .sgx-directory p, .sgx-footer p { margin-top: 13px; }
  .sgx-directory ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid #ffffff3a; }
  .sgx-directory a {
    display: grid;
    grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
    gap: 15px;
    padding: 13px 8px;
    border-bottom: 1px solid #ffffff3a;
    text-decoration: none;
  }
  .sgx-directory a:hover { background: var(--plum); }
  .sgx-directory a span { color: #ffffffc9; font-size: .9rem; line-height: 1.5; }

  .sgx-footer { border-top: 1px solid #ffffff40; background: var(--plum); }
  .sgx-footer-grid {
    display: grid;
    grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr);
    gap: clamp(25px, 6vw, 75px);
    padding-block: clamp(38px, 6vw, 75px);
  }
  .sgx-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
  .sgx-actions a { display: inline-flex; align-items: center; text-decoration: none; }
  .sgx-faq { border-top: 1px solid #ffffff40; }
  .sgx-faq details { border-bottom: 1px solid #ffffff40; }
  .sgx-faq summary { padding-block: 12px; cursor: pointer; font-weight: 700; }
  .sgx-faq details p { margin: 0 0 15px; }

  @media (max-width: 870px) {
    .sgx-intro, .sgx-directory, .sgx-footer-grid,
    .sgx-explorer, .sgx[data-site-type="commercial"] .sgx-explorer {
      grid-template-columns: 1fr;
    }
    .sgx[data-site-type="commercial"] :is(.sgx-stage, .sgx-panel) {
      grid-column: auto;
      grid-row: auto;
    }
    .sgx-stage { min-height: 440px; }
  }
  @media (max-width: 520px) {
    .sgx-wrap { width: calc(100% - 26px); }
    .sgx-stage { min-height: 365px; }
    .sgx-scale { transform: scale(.68); }
    .sgx-stage-head { inset: 13px 13px auto; }
    .sgx-zones { inset: auto 9px 10px; gap: 5px; }
    .sgx-zones button { padding-inline: 8px; font-size: .8rem; }
    .sgx-directory a { grid-template-columns: 1fr; gap: 4px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sgx-world, .sgx-part { transition: none; }
  }
`;