import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Phone, MapPin, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { findService, getServicePath, serviceSections, servicesBySection } from "../data/services.js";

const serviceDetails = {
  residential: {
    "mice-control": {
      heading: "Where we look for mouse activity",
      checks: [
        "Under sinks and behind kitchen units, especially around pipework.",
        "Along skirting boards and behind appliances where you’ve noticed activity.",
        "Accessible gaps that could connect the affected room to another part of the building.",
      ],
      enquiry: "Tell us where you’ve seen a mouse, heard scratching or found droppings, and whether the issue has happened before.",
    },
    "rat-control": {
      heading: "Tracing rat activity around your property",
      checks: [
        "Where you’ve seen activity indoors, in the garden or around outbuildings.",
        "Accessible gaps, damaged vents and routes near external walls.",
        "Whether the evidence points to a wider issue that needs further investigation.",
      ],
      enquiry: "Tell us if the activity is indoors or outside, which areas are affected and when you first noticed it.",
    },
    "bed-bug-treatment": {
      heading: "What a bed bug inspection focuses on",
      checks: [
        "Mattress seams, bed frames and headboards in affected rooms.",
        "Nearby furniture and other accessible hiding places.",
        "Which rooms or items may need attention based on the findings.",
      ],
      enquiry: "Tell us which rooms are affected and what evidence you’ve found. Ask about preparation before moving furniture or belongings between rooms.",
    },
    "cockroach-control": {
      heading: "Finding where cockroach activity is concentrated",
      checks: [
        "Kitchen units, appliance recesses and other sheltered areas.",
        "Pipe routes and adjoining areas where activity may extend.",
        "Whether sightings are isolated or recurring across more than one room.",
      ],
      enquiry: "Tell us which rooms are affected, when you usually see activity and whether the property shares walls or services with other flats.",
    },
    "ant-control": {
      heading: "Following ant trails and entry points",
      checks: [
        "Visible trails around kitchens, windows, doors and floors.",
        "The points where ants appear to enter or leave the affected area.",
        "Whether activity is around one spot or extends into other rooms.",
      ],
      enquiry: "Tell us where the trail starts and ends, if you can see it. Mention whether the ants keep returning to the same location.",
    },
    "carpet-moth-treatment": {
      heading: "Inspecting wool carpets and affected textiles",
      checks: [
        "Carpet edges and sheltered areas beneath furniture.",
        "Affected rugs, wool items and nearby textiles.",
        "Signs that help distinguish moth activity from other fabric pests.",
      ],
      enquiry: "Tell us where you’ve noticed damage, what material is affected and whether you’ve seen moths or larvae.",
    },
    "carpet-beetle-treatment": {
      heading: "Identifying carpet beetle activity",
      checks: [
        "Carpet edges, stored textiles and affected furnishings.",
        "Accessible sheltered areas where evidence has collected.",
        "Whether the damage is limited to one item or appears in several places.",
      ],
      enquiry: "Tell us what you’ve found and where. If you already have a clear photo of the insect or damage, mention that in your enquiry.",
    },
    "wasp-nest-treatment": {
      heading: "Assessing the nest location and access",
      checks: [
        "The point where wasps are entering or leaving.",
        "The location of the activity relative to doors, paths and occupied areas.",
        "How the suspected nest site can be assessed and accessed.",
      ],
      enquiry: "Describe where you see the wasps going in and out, and roughly how high up the opening is if you can tell from a distance.",
    },
    "bumblebee-nest-assessment": {
      heading: "Identifying suspected bumblebee activity",
      checks: [
        "What the insects look like and where they appear to enter.",
        "Whether the activity is consistent with a bumblebee nest.",
        "The location of the nest and suitable next steps after identification.",
      ],
      enquiry: "Tell us where the insects are gathering and whether the entrance is near a regularly used doorway, path or shared space.",
    },
    "bird-proofing": {
      heading: "Assessing ledges, balconies and rooflines",
      checks: [
        "Where birds regularly perch or gather around the property.",
        "The shape, condition and accessibility of the affected surfaces.",
        "Whether spikes or netting could suit the area.",
      ],
      enquiry: "Tell us which part of the building is affected, approximately how high it is and whether you can provide an overview photo.",
    },
  },

  commercial: {
    "restaurant-pest-control": {
      heading: "Inspection priorities for kitchens and food premises",
      checks: [
        "Prep areas, equipment recesses and dry stock storage.",
        "Deliveries, bin areas and accessible entry routes.",
        "Access arrangements around service hours and food preparation.",
      ],
      enquiry: "Share the premises postcode, affected areas, opening hours and whether you need an initial visit or ongoing monitoring.",
    },
    "hotel-pest-control": {
      heading: "Guest rooms, housekeeping and shared spaces",
      checks: [
        "Affected guest rooms, furnishings and housekeeping routes.",
        "Back-of-house areas or food service spaces where activity has been reported.",
        "Room access and the timing of the visit around occupancy.",
      ],
      enquiry: "Tell us how many areas are affected, whether guests are currently occupying them and who can coordinate access.",
    },
    "pub-bar-cafe-pest-control": {
      heading: "Checking cellars, back bars and stock areas",
      checks: [
        "Cellars, stock cupboards and the space beneath bar counters.",
        "Doors, service routes and areas around waste storage.",
        "Which areas can be accessed around trading hours.",
      ],
      enquiry: "Tell us where you’ve seen signs of activity and when the cellar, stockroom or bar area is available for inspection.",
    },
    "food-manufacturing-pest-control": {
      heading: "Planning an inspection around production",
      checks: [
        "Goods intake, storage, production edges and dispatch areas.",
        "Site access requirements and areas with restricted movement.",
        "The scope of monitoring needed around the facility layout.",
      ],
      enquiry: "Describe your production layout, affected zones and any site-specific access or documentation requirements.",
    },
    "office-pest-control": {
      heading: "Staff kitchens, utility areas and shared spaces",
      checks: [
        "Staff kitchens, break rooms and accessible waste points.",
        "Utility cupboards and routes around pipework or cabling.",
        "Whether activity is confined to one floor or involves shared building areas.",
      ],
      enquiry: "Tell us which floor or department is affected and whether building management needs to coordinate access to shared areas.",
    },
    "warehouse-pest-control": {
      heading: "Loading bays, stock areas and entry routes",
      checks: [
        "Loading doors, dispatch areas and accessible perimeter gaps.",
        "Stock storage, shelving edges and areas where sightings have occurred.",
        "Inspection and monitoring arrangements around goods movement.",
      ],
      enquiry: "Share the approximate site size, where activity was noticed and any access restrictions during loading or dispatch.",
    },
    "retail-pest-control": {
      heading: "Stockrooms, deliveries and customer-facing areas",
      checks: [
        "Stockrooms, goods-in areas and service corridors.",
        "Accessible areas behind fixtures and around waste storage.",
        "Visit timing around opening hours and deliveries.",
      ],
      enquiry: "Tell us which areas are affected, whether the issue has reached the shop floor and when staff can provide access.",
    },
    "property-management-pest-control": {
      heading: "Coordinating access across managed buildings",
      checks: [
        "Communal areas, bin stores and accessible service routes.",
        "Whether reports come from one unit or several parts of the building.",
        "Who can arrange access to affected units and shared spaces.",
      ],
      enquiry: "Include the building postcode, the number of affected units and the contact person for access arrangements.",
    },
    "school-pest-control": {
      heading: "Planning inspections around the school day",
      checks: [
        "Affected service corridors, kitchens, stores or external areas.",
        "The areas staff have reported and how those areas are used.",
        "Access requirements and suitable inspection times.",
      ],
      enquiry: "Tell us which areas are affected, when they are used and who can coordinate access on behalf of the school.",
    },
    "healthcare-pest-control": {
      heading: "Planning access to sensitive premises",
      checks: [
        "The specific rooms or service areas where activity was reported.",
        "Site access procedures and restrictions for affected areas.",
        "How to coordinate the scope and timing with the site contact.",
      ],
      enquiry: "Share the premises type, affected area and any access procedures the visiting technician needs to know about.",
    },
    "pest-management-contracts": {
      heading: "Defining the scope of ongoing monitoring",
      checks: [
        "The premises, operational areas and number of sites to cover.",
        "Inspection priorities based on the activity and layout reported.",
        "Proposed visit frequency and any record-keeping needs.",
      ],
      enquiry: "Tell us how many sites you manage, your current pest concerns and whether you have a preferred visit schedule.",
    },
    "bird-proofing": {
      heading: "Surveying commercial ledges and rooflines",
      checks: [
        "Where birds perch and which elevations or access points are affected.",
        "The condition of the fixing surfaces and access to the work area.",
        "Whether bird spikes or netting could suit the building.",
      ],
      enquiry: "Share the building postcode, affected elevation and any known roof access restrictions. An overview photo can help describe the area.",
    },
  },
};


const editorial = {
  "mice-control": {
    "title": "Small signs can point to a route through the building.",
    "context": "Note whether activity is behind a unit, near food storage or in more than one room. Where pipework connects adjoining spaces, it helps to know who can open those areas.",
    "scope": "Mouse treatment addresses activity already present. Proofing is a separate discussion about accessible gaps and whether the proposed work covers the routes found.",
    "question": "Can you investigate activity in a single flat?",
    "answer": "Yes. Tell us which rooms are affected and whether the pipes or voids serve neighbouring flats."
  },
  "rat-control": {
    "title": "Start with where the sightings are happening.",
    "context": "A sighting near a garden boundary describes a different situation from repeated noise under an occupied room. Give the closest landmark and explain whether the activity has moved.",
    "scope": "We discuss whether the evidence calls for treatment in the affected area, checking accessible entry routes, or further investigation of areas outside the initial scope.",
    "question": "Can you look at outdoor rat activity?",
    "answer": "Yes. Describe the position relative to the building, bin stores and any indoor signs."
  },
  "bed-bug-treatment": {
    "title": "An inspection starts with the rooms where evidence was found.",
    "context": "Record the affected rooms and any previous visits or work. If you have a photo, let us know whether it shows an insect, a mark on fabric or another finding.",
    "scope": "Ask what preparation applies to your visit, which rooms are included and what follow-up may be needed. Include adjoining rooms in the enquiry if activity has been reported there.",
    "question": "Do you need to know if furniture has already been moved?",
    "answer": "Yes. Tell us what was moved and where it went so we can discuss which areas should be included."
  },
  "cockroach-control": {
    "title": "Map repeated sightings before the visit.",
    "context": "Tell us whether you see activity near appliances, storage or plumbing, and if the same areas keep coming up. In a flat, mention shared risers or reports from adjacent units.",
    "scope": "The proposed scope depends on what is found and which recesses or shared routes are accessible. Where more than one unit is affected, access may need coordination with building management.",
    "question": "Can you inspect a flat with shared utilities?",
    "answer": "Yes. Let us know who manages the building and who can arrange access to shared spaces."
  },
  "ant-control": {
    "title": "The location of the trail is a useful starting point.",
    "context": "When you notice activity, make a note of the room, where the trail runs and whether it appears at the same point each time.",
    "scope": "The visit can focus on recurrent trails and likely entry points. Tell us if the trail reaches food storage or runs through several rooms so we can discuss the scope.",
    "question": "What if the ants disappear before the visit?",
    "answer": "Describe where you last saw them. A photo you already have or a note of the trail can help."
  },
  "carpet-moth-treatment": {
    "title": "Pinpoint where textile damage first appeared.",
    "context": "List the affected rugs, carpets or stored fabrics. Mention the material if you know it and where the items are kept.",
    "scope": "Identification guides the next step. Before the visit, ask which items and nearby areas should be available for inspection and how to handle affected belongings.",
    "question": "Can you look at a single rug?",
    "answer": "Yes. Tell us whether the damage is confined to that rug or has also appeared on nearby textiles."
  },
  "carpet-beetle-treatment": {
    "title": "Compare the affected items and the rooms they are in.",
    "context": "Tell us if you found insects, shed material or patches of damage. A photo can help describe what you found when the insect is no longer visible.",
    "scope": "The inspection considers accessible carpet edges, furnishings and stored items. The findings help determine which areas to include in any proposed work.",
    "question": "What if the damage is beneath furniture?",
    "answer": "Mention the location and any heavy items that limit access when arranging the visit."
  },
  "wasp-nest-treatment": {
    "title": "Describe the suspected nest site from a distance.",
    "context": "Note whether activity is around an eave, ground opening or another part of the property. Identify nearby doors and frequently used routes.",
    "scope": "The position of the opening and access to the site affect the scope of the visit. We discuss those details before arranging work.",
    "question": "Do I need to see the nest to enquire?",
    "answer": "No. Tell us where you see insects coming and going and how high the opening appears from a distance."
  },
  "bumblebee-nest-assessment": {
    "title": "Find out what is using the nest entrance.",
    "context": "Tell us where the insects gather and how the surrounding area is used. If you already have a clear photo, mention it when enquiring.",
    "scope": "This service is an assessment. The next step depends on identification, the nest location and whether it affects a frequently used part of the property.",
    "question": "What should I include in a nest enquiry?",
    "answer": "Give the approximate location, where people pass nearby and what you have observed from a distance."
  },
  "bird-proofing": {
    "title": "Start with the ledges birds actually use.",
    "context": "Describe the affected balcony, roof edge or window ledge and whether activity occurs on more than one elevation.",
    "scope": "Spikes and netting suit different layouts. The condition of the fixing surface, opening size and access inform what can be proposed.",
    "question": "Can I send a photo of the affected elevation?",
    "answer": "Yes. A wide photo taken from a place you can already access can help explain the layout."
  },
  "restaurant-pest-control": {
    "title": "Plan around preparation, service and closing times.",
    "context": "Explain where activity was reported and whether it involves preparation areas, deliveries, stock or bin storage. Share the times when equipment and service areas can be accessed.",
    "scope": "Discuss which areas need a one-off inspection and whether you want scheduled monitoring. Share any site documentation requirements as part of the enquiry.",
    "question": "What if we can only provide access between services?",
    "answer": "Include the available window and a site contact who can arrange access to the affected areas."
  },
  "hotel-pest-control": {
    "title": "Coordinate the visit around rooms and occupancy.",
    "context": "Provide room or floor references, any reports from housekeeping and whether the affected rooms are occupied. Include back-of-house locations if relevant.",
    "scope": "Explain which areas can be released for inspection, who holds access and whether a central contact needs updates across several rooms.",
    "question": "What if reports concern several guest rooms?",
    "answer": "List the rooms and any relevant housekeeping areas so we can discuss how to scope the visit."
  },
  "pub-bar-cafe-pest-control": {
    "title": "Tie the inspection to how your premises operates.",
    "context": "Describe sightings by area, such as the cellar, back bar, stock cupboard or service yard. Distinguish staff reports from customer-facing activity.",
    "scope": "If access changes during trading, explain when the cellar or equipment recesses can be checked and whether waste areas are shared with neighbours.",
    "question": "Can we discuss the visit outside our busiest hours?",
    "answer": "Yes. Include trading hours and the times your team can provide access."
  },
  "food-manufacturing-pest-control": {
    "title": "Scope the visit around goods movement and production access.",
    "context": "Outline goods intake, storage, production and dispatch areas. Identify restricted rooms and which zones have generated reports.",
    "scope": "Discuss the zones to include, access requirements and any reporting needs at the enquiry stage so the proposed scope fits your operation.",
    "question": "What should our site contact prepare?",
    "answer": "Share a zone list, recent observations and your site’s access and documentation requirements."
  },
  "office-pest-control": {
    "title": "Establish whether the issue is within one floor or a shared area.",
    "context": "Tell us what staff have reported, the floor affected and whether plant rooms or communal kitchens are managed separately.",
    "scope": "Agree who will meet the technician and which doors or utilities need access. Building management may need to coordinate shared spaces.",
    "question": "Can an office tenant enquire directly?",
    "answer": "Yes. Say which spaces you control and identify any areas where the building manager must arrange access."
  },
  "warehouse-pest-control": {
    "title": "Follow the routes between stock, loading doors and the perimeter.",
    "context": "Give the approximate floor area, describe the loading pattern and identify where staff have noticed activity. Mention adjoining units if relevant.",
    "scope": "Inspection access depends on goods movement, accessible perimeter edges and which stock zones are in use. Discuss any areas that cannot be entered during loading.",
    "question": "What if our loading bays stay in use all day?",
    "answer": "Share the bay schedule and site access contact so inspection options can be discussed."
  },
  "retail-pest-control": {
    "title": "Identify whether reports start on the shop floor or in the stockroom.",
    "context": "Tell us where sightings occur relative to goods-in, shelving and waste storage. Mention whether staff can access the service areas behind fixtures.",
    "scope": "The layout and opening hours affect what can be inspected on a visit. Include details of shared service yards or storage if management is split.",
    "question": "Can the enquiry include several branches?",
    "answer": "Yes. List the postcodes and describe the issue separately for each branch."
  },
  "property-management-pest-control": {
    "title": "Bring scattered reports into one property brief.",
    "context": "List affected flats and common areas by floor or block. Include who has reported activity and where access can be provided.",
    "scope": "Separate private units from communal spaces when requesting a quote. A named point of contact helps arrange access and communicate the findings.",
    "question": "Should we tell you about reports from neighbouring units?",
    "answer": "Yes. They help establish which areas may need to be considered together."
  },
  "school-pest-control": {
    "title": "Identify the affected areas and when they are in use.",
    "context": "Distinguish classrooms, kitchens, stores and external areas in your enquiry. Include the site contact and any restrictions on contractor access.",
    "scope": "Discuss available inspection windows with the person responsible for the premises. Mention events, meal service or other commitments that affect access.",
    "question": "Can we discuss an inspection around the timetable?",
    "answer": "Yes. Share suitable access windows and the school’s requirements for visitors."
  },
  "healthcare-pest-control": {
    "title": "Make access and site procedures part of the enquiry.",
    "context": "Specify the affected rooms, how they are used and who can authorise entry. Mention any facilities or service spaces managed independently.",
    "scope": "We discuss which areas are available, site restrictions and how to coordinate the visit with the designated contact.",
    "question": "What should we flag before arranging a visit?",
    "answer": "Include controlled access, relevant contractor procedures and any times when the affected area cannot be inspected."
  },
  "pest-management-contracts": {
    "title": "Define the sites and what you want monitored.",
    "context": "List the premises you manage and the pest concerns at each. Mention any previous visits, areas with recurring reports and your reporting needs.",
    "scope": "Discuss visit frequency and what should be included in routine inspections. Confirm what happens if an issue outside the agreed scope is found.",
    "question": "Can I enquire for more than one site?",
    "answer": "Yes. Provide a list of postcodes, premises types and who coordinates access at each location."
  },
  "commercial/bird-proofing": {
    "title": "Assess perching patterns and the practical scope of the work.",
    "context": "Identify the elevation, affected ledges and areas below. Let us know whether you manage the entire building or a particular unit.",
    "scope": "A proposal depends on the surface, suitable fixings, building access and whether spikes or netting fit the area. Discuss access and site restrictions upfront.",
    "question": "What makes an exterior photo useful?",
    "answer": "A wide view of the affected elevation and the ledges can help explain the scope. Use photos you already have or can take from an accessible area."
  }
};

const fieldGuides = {
  "mice-control": {
    "heading": "How mouse activity shows up indoors",
    "signs": [
      [
        "Droppings or damaged packaging",
        "Note which cupboards or shelves are affected and whether signs have appeared elsewhere."
      ],
      [
        "Scratching behind units",
        "Record which room you were in and what time you heard it."
      ],
      [
        "Repeated sightings",
        "Give the room and the direction the mouse moved, especially near pipework or shared walls."
      ]
    ],
    "implications": "A single visible gap may be only one of several routes between rooms or flats. A visit can distinguish activity that needs addressing indoors from access work that requires permission or a separate quote.",
    "aftercare": "Record fresh sightings by room and date, then share them with the technician if activity continues after the visit.",
    "faq": [
      "Can proofing be discussed separately?",
      "Yes. Ask which openings are accessible, who needs to authorise work and what the proposed proofing covers."
    ]
  },
  "rat-control": {
    "heading": "What to record when you suspect rats",
    "signs": [
      [
        "Activity outdoors",
        "Mark sightings by the bins, garden boundary, shed or external wall."
      ],
      [
        "Indoor noises",
        "Note where you heard them and whether they occur near the same wall or floor."
      ],
      [
        "Damage or disturbed ground",
        "Describe the location and whether it appeared alongside sightings or other signs."
      ]
    ],
    "implications": "Indoor and outdoor evidence can point to different parts of the property. A survey can flag areas that need access or a separate drainage or building investigation before the scope can be confirmed.",
    "aftercare": "Keep a dated record of where each sign appears so a return visit can compare the same locations.",
    "faq": [
      "Can you confirm whether the drains are involved?",
      "Share any history of drainage issues. If the evidence points to an inaccessible route, a separate drainage investigation may be needed."
    ]
  },
  "bed-bug-treatment": {
    "heading": "Clues to document around beds and seating",
    "signs": [
      [
        "Marks near seams",
        "Note the mattress, headboard or furniture where you found them."
      ],
      [
        "A suspected insect",
        "A clear photo with its location helps the initial enquiry."
      ],
      [
        "Activity in several rooms",
        "List each sleeping area or upholstered item involved and whether any items have been moved."
      ]
    ],
    "implications": "The rooms and furnishings involved help define the inspection. Mention previous work and ask how preparation, re-entry and follow-up will be handled for the chosen service.",
    "aftercare": "Ask for preparation instructions before moving furniture or distributing items between rooms. Note any later findings by room and date.",
    "faq": [
      "Are bites enough to identify bed bugs?",
      "Describe the timing, but include physical evidence or photos where available. The inspection scope should account for other possible explanations."
    ]
  },
  "cockroach-control": {
    "heading": "Where to note sightings in a home",
    "signs": [
      [
        "Around appliances",
        "Report whether activity is near a fridge, cooker or dishwasher."
      ],
      [
        "Near water",
        "Note activity under sinks or around recurring leaks."
      ],
      [
        "Across adjoining spaces",
        "Mention signs in bathrooms, hallways or neighbouring units where known."
      ]
    ],
    "implications": "Shared pipework and restricted access can affect the inspection. Record where residents have seen activity and ask which adjoining areas can be checked.",
    "aftercare": "Keep observations by room and share relevant access or maintenance updates before a follow-up.",
    "faq": [
      "Do you need access behind appliances?",
      "Describe the appliance and whether it is built in. Confirm who can arrange safe access before the visit."
    ]
  },
  "ant-control": {
    "heading": "How to describe an indoor ant trail",
    "signs": [
      [
        "A visible route",
        "Note where the trail starts and ends as far as you can see."
      ],
      [
        "Recurring entry",
        "Record whether it returns by the same window, threshold or wall joint."
      ],
      [
        "Separated sightings",
        "Tell us if different rooms show activity at different times."
      ]
    ],
    "implications": "An indoor trail and a suspected outdoor route may require different access. Mention recurring activity around communal gardens or shared walls when discussing the visit.",
    "aftercare": "Record when the trail reappears and whether the route changes after the inspection.",
    "faq": [
      "Can you assess ants coming in from outside?",
      "Yes. Describe the indoor trail and any visible outdoor activity, including whether the external area is shared."
    ]
  },
  "carpet-moth-treatment": {
    "heading": "Where textile damage appears",
    "signs": [
      [
        "Uneven carpet wear",
        "Note where thinning or bare patches occur, especially beside furniture."
      ],
      [
        "Activity in stored textiles",
        "List rugs, wool items or furnishings in the affected room."
      ],
      [
        "Repeat findings",
        "Record whether activity is confined to one room or appears in adjacent rooms."
      ]
    ],
    "implications": "The inspection can help establish which items and carpet edges should be considered before agreeing scope. Mention heavy furniture and areas you cannot reach.",
    "aftercare": "Make a list of affected textiles and ask what to do with each category before moving items between rooms.",
    "faq": [
      "Can you inspect a single rug?",
      "Yes. Tell us its material, where it sits and whether nearby carpet or furnishings have also shown damage."
    ]
  },
  "carpet-beetle-treatment": {
    "heading": "What to look for around textiles",
    "signs": [
      [
        "Shed skins or larvae",
        "Note the exact carpet edge, cupboard or furnishing where they turned up."
      ],
      [
        "Patchy textile damage",
        "Record which items and rooms show changes."
      ],
      [
        "Adult beetles by windows",
        "Photograph the finding and mention any separate activity elsewhere."
      ]
    ],
    "implications": "Visible sightings and textile damage can occur in different parts of the room. A description of stored materials and under-furniture access helps plan the inspection.",
    "aftercare": "Keep a room-by-room inventory of affected fabrics and report new findings separately from earlier ones.",
    "faq": [
      "Do you need to see areas under furniture?",
      "Tell us what furniture covers the affected carpet and whether the area can be safely accessed."
    ]
  },
  "wasp-nest-treatment": {
    "heading": "What to report from a distance",
    "signs": [
      [
        "Repeated flights",
        "describe the opening from a safe position, such as a roof edge or wall vent."
      ],
      [
        "Where people pass",
        "Mention doors, paths or windows used near the suspected activity."
      ],
      [
        "Access limitations",
        "Note approximate height and whether the location is shared."
      ]
    ],
    "implications": "Visible traffic may identify an entrance while the nest itself is concealed. Access and identification affect what can be offered at the visit.",
    "aftercare": "Keep away from the activity and discuss any change in the flight path or location before booking.",
    "faq": [
      "Can you assess activity high on a roofline?",
      "Give the approximate height and access conditions. The service scope depends on whether the location can be accessed suitably."
    ]
  },
  "bumblebee-nest-assessment": {
    "heading": "What to describe for identification",
    "signs": [
      [
        "The insects you see",
        "A photo taken from a distance can help if one is already available."
      ],
      [
        "The entrance",
        "Describe whether activity is near a wall cavity, box or ground opening."
      ],
      [
        "Nearby use",
        "Mention footpaths, entrances or work planned close to the activity."
      ]
    ],
    "implications": "The assessment starts with what is present, where it is and how that area is used. Any next step depends on identification, access and the situation at the property.",
    "aftercare": "Leave the suspected nesting area undisturbed and share any planned works or changes in access when contacting us.",
    "faq": [
      "Does booking an assessment include nest removal?",
      "The enquiry is for assessment. Any further options depend on what is identified and the circumstances at the site."
    ]
  },
  "bird-proofing": {
    "heading": "Where birds land or return",
    "signs": [
      [
        "Regular perching",
        "List the exact ledges, balcony rails or rooflines used and when you see activity."
      ],
      [
        "Droppings below",
        "Note the surface affected, such as a walkway, patio or entrance canopy."
      ],
      [
        "Possible nesting",
        "Report visible activity from a distance and identify the part of the building involved."
      ]
    ],
    "implications": "A balcony rail, deep ledge and roof edge have different fixing and access requirements. Tell us who manages the exterior and whether permission is needed before discussing a system.",
    "aftercare": "Record the surfaces included in any agreed work and ask how to report activity returning to adjacent areas.",
    "faq": [
      "Can you recommend spikes or netting from a photo?",
      "Photos can help define the enquiry. The final scope depends on the building surface, dimensions, access and conditions found."
    ]
  },
  "restaurant-pest-control": {
    "heading": "Activity around food preparation and deliveries",
    "signs": [
      [
        "Prep and wash-down areas",
        "Record sightings by equipment, sinks or floor edges."
      ],
      [
        "Deliveries and stock",
        "Note whether activity clusters beside incoming cartons or shelving."
      ],
      [
        "Waste and neighbouring units",
        "Identify bin stores, shared yards and potential access restrictions."
      ]
    ],
    "implications": "Plan the visit around service hours, cleaning schedules and food areas. Identify who can provide access to service voids or landlord-managed waste areas.",
    "aftercare": "Keep dated reports from staff and agree who is responsible for premises repairs or access actions.",
    "faq": [
      "Can the visit be planned around kitchen operations?",
      "Share service times, cleaning windows and any areas that can only be accessed while closed."
    ]
  },
  "hotel-pest-control": {
    "heading": "How to report guest-room and service-area activity",
    "signs": [
      [
        "Guest rooms",
        "Provide room numbers, dates and the exact area where evidence was reported."
      ],
      [
        "Housekeeping routes",
        "Note whether the issue involves linen storage, trolleys or adjacent rooms."
      ],
      [
        "Back of house",
        "Report separately any activity in stores, kitchens or refuse areas."
      ]
    ],
    "implications": "Guest-room access, occupancy and linen handling can affect the timetable. A duty contact should be able to explain which rooms and service areas are available.",
    "aftercare": "Keep observations by room number and agree who coordinates any subsequent room access or operational changes.",
    "faq": [
      "Can you investigate one room first?",
      "Share the room number and any linked reports. Access and findings inform whether other rooms or service areas should be included."
    ]
  },
  "pub-bar-cafe-pest-control": {
    "heading": "What to report from the bar to the cellar",
    "signs": [
      [
        "Behind the counter",
        "Note activity around bar equipment, sinks or drinks storage."
      ],
      [
        "Cellar and deliveries",
        "Identify the routes between cellar doors, stock and outside areas."
      ],
      [
        "Waste at close",
        "Tell us which bin areas are used and whether they are shared."
      ]
    ],
    "implications": "Late trading and restricted cellar space can influence access. Share the most practical time to reach under-counter, cellar and waste areas.",
    "aftercare": "Ask staff to log the time, location and area in use when they notice further activity.",
    "faq": [
      "Can you look at a cellar with separate street access?",
      "Yes. Explain where the entrance is and who can provide access at the proposed time."
    ]
  },
  "food-manufacturing-pest-control": {
    "heading": "What to document by production zone",
    "signs": [
      [
        "Raw materials intake",
        "Record the loading point, item or bay involved."
      ],
      [
        "Production and storage",
        "Identify the line, aisle or segregated area affected."
      ],
      [
        "External routes",
        "Report activity near doors, waste points or service penetrations."
      ]
    ],
    "implications": "Provide site entry requirements and a contact responsible for production and hygiene procedures. Agree which areas can be accessed and when before arranging the visit.",
    "aftercare": "Track findings by site zone and agree who receives reports and owns premises actions.",
    "faq": [
      "Can we discuss our reporting requirements?",
      "Yes. Share any site-specific documentation and access requirements before agreeing the scope."
    ]
  },
  "office-pest-control": {
    "heading": "How to report findings across an office",
    "signs": [
      [
        "Staff kitchens",
        "Note which floor and cupboard, appliance or bin area is involved."
      ],
      [
        "Service areas",
        "Record repeated signs by utility rooms or shared corridors."
      ],
      [
        "Multiple tenants",
        "Describe whether reports are limited to one suite or come from several spaces."
      ]
    ],
    "implications": "The inspection may depend on access from both office staff and building management. Identify who can open shared risers, plant rooms and other restricted areas.",
    "aftercare": "Log future sightings by floor and route them to the named facilities contact.",
    "faq": [
      "Can an office visit include communal areas?",
      "Discuss which communal areas are involved and who can authorise access before the visit."
    ]
  },
  "warehouse-pest-control": {
    "heading": "What to flag across a warehouse",
    "signs": [
      [
        "Loading bays",
        "Record which shutter, bay or delivery route is involved."
      ],
      [
        "Stored stock",
        "Identify affected aisles, pallets or racking zones."
      ],
      [
        "External perimeter",
        "Describe signs near doors, waste points or yards and who manages them."
      ]
    ],
    "implications": "Site traffic and restricted racking can affect inspection access. Share site induction, escort and loading schedules when discussing the visit.",
    "aftercare": "Use bay and aisle references in later reports so staff and technicians can locate the same areas.",
    "faq": [
      "Do we need to move stock before the inspection?",
      "Explain which areas are obstructed. Agree any stock moves and equipment access with your site team before the visit."
    ]
  },
  "retail-pest-control": {
    "heading": "What to record on the shop floor and in stockrooms",
    "signs": [
      [
        "Shop-floor reports",
        "Give the aisle, fixture and approximate time."
      ],
      [
        "Deliveries and stock",
        "Identify incoming stock or packaging involved and where it was stored."
      ],
      [
        "Waste routes",
        "Note rear doors, service yards and which facilities are shared."
      ]
    ],
    "implications": "Trading hours and customer-facing spaces influence when and how areas can be inspected. Name a contact who can coordinate stockroom access and liaison with centre management.",
    "aftercare": "Record follow-up observations by department or stockroom zone and share relevant maintenance actions.",
    "faq": [
      "Can you assess a store inside a shopping centre?",
      "Share the unit number and tell us who controls access to shared loading, service or waste areas."
    ]
  },
  "property-management-pest-control": {
    "heading": "How to map reports across a managed building",
    "signs": [
      [
        "Unit reports",
        "Capture addresses or flat numbers, dates and affected rooms."
      ],
      [
        "Communal areas",
        "Note signs in bin rooms, corridors or shared cupboards."
      ],
      [
        "Building access",
        "Identify vacant units, shared risers or areas needing a keyholder."
      ]
    ],
    "implications": "A building-wide picture depends on which units are available and what residents have reported. Agree access, communications and sign-off responsibilities before a visit.",
    "aftercare": "Keep a log by unit and communal area so repeat activity can be compared across visits.",
    "faq": [
      "Can we start with communal areas?",
      "Yes. Share the areas you manage and whether reports from individual units could affect the scope."
    ]
  },
  "school-pest-control": {
    "heading": "How to report activity by room or building",
    "signs": [
      [
        "Teaching areas",
        "Record the room, time and where signs were found."
      ],
      [
        "Catering and waste",
        "Include kitchens, dining rooms or external bins where relevant."
      ],
      [
        "Grounds and entrances",
        "Identify footpaths or outdoor areas used by pupils and staff."
      ]
    ],
    "implications": "Share sign-in, supervision and safeguarding arrangements before the appointment. Identify the site manager who can coordinate room access and unrestricted time windows.",
    "aftercare": "Use room references in reports and confirm who will communicate agreed actions to cleaning, facilities or catering teams.",
    "faq": [
      "Can access be discussed around the school day?",
      "Yes. Share term-time constraints, opening hours and who can grant access at your preferred time."
    ]
  },
  "healthcare-pest-control": {
    "heading": "What to capture in a healthcare enquiry",
    "signs": [
      [
        "Exact location",
        "Identify the department, room or service area and when activity was seen."
      ],
      [
        "Access limits",
        "Name areas where entry requires authorisation or an escort."
      ],
      [
        "Associated spaces",
        "List any linked stores, catering or waste areas where reports have also been made."
      ]
    ],
    "implications": "A named site contact should explain local procedures and confirm access. Agree which areas can be visited and who will coordinate any work around site operations.",
    "aftercare": "Keep site reports with the responsible facilities contact and record subsequent findings by location.",
    "faq": [
      "Can a visit include restricted clinical areas?",
      "Discuss access with your site lead. What can be included depends on authorisation and the requirements of the individual location."
    ]
  },
  "pest-management-contracts": {
    "heading": "What to bring to a contract enquiry",
    "signs": [
      [
        "Site list",
        "Provide addresses, activities and operating hours for the premises involved."
      ],
      [
        "Previous findings",
        "Share recurring problem areas, open repairs and relevant records."
      ],
      [
        "Reporting preferences",
        "Explain who receives findings and whether sites have different access requirements."
      ]
    ],
    "implications": "An ongoing plan can be scoped around the buildings, reported issues and visit requirements. Discuss which tasks, documentation and locations are included before agreeing terms.",
    "aftercare": "Agree who receives visit reports, tracks premises actions and reviews whether visit arrangements still suit each site.",
    "faq": [
      "Can several sites be included in one enquiry?",
      "Yes. Provide postcodes and contacts for each location and explain any differences in operations or access."
    ]
  },
  "commercial/bird-proofing": {
    "heading": "How to scope activity around business premises",
    "signs": [
      [
        "Building elevations",
        "Identify ledges, signs, canopy structures and roof edges used consistently."
      ],
      [
        "Operational impact",
        "Note affected entrances, loading points or public walkways."
      ],
      [
        "Site constraints",
        "Record ownership, height, access routes and who can approve work."
      ]
    ],
    "implications": "The survey can inform a discussion of spikes or netting alongside access, fixing surfaces and how work would fit around normal site use.",
    "aftercare": "Agree which elevations are in scope and who should report activity or damage around the installation after work.",
    "faq": [
      "Can you look at an occupied site with public entrances?",
      "Yes. Share opening hours, restricted access and the affected elevations so survey arrangements can be discussed."
    ]
  }
};

const wrap = "mx-auto w-full max-w-[1480px] px-5 sm:px-10 xl:px-16";
const title = "text-[clamp(2.25rem,5vw,4.65rem)] leading-[.99] font-semibold tracking-[-.055em] text-balance";
const kicker = "mb-4 text-xs font-bold uppercase tracking-[.17em]";
const body = "text-base leading-[1.8] sm:text-lg";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6055A6]";
const button = `inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-5 py-3 text-sm font-bold transition-colors motion-reduce:transition-none ${focus}`;
const phone = "tel:+447448701144";
const chapters = [
  ["Overview", "overview"], ["What to notice", "signs"], ["Inspection", "inspection"],
  ["Visit process", "planning"], ["Follow-up", "follow-up"], ["FAQs", "questions"],
];

function Reveal({ children, className }) {
  return (
    <motion.div className={className} initial={{ y: 16 }} whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function ServicePhoto({ service }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative isolate min-h-64 overflow-hidden bg-[#371B4F] sm:min-h-96 lg:min-h-full">
      {failed ? (
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_70%_30%,#6055A6,#371B4F_55%,#221530)]">
          <div className="grid aspect-square w-1/2 max-w-72 place-items-center rounded-full border border-white/35 shadow-[0_0_0_30px_#ffffff12,0_0_0_60px_#ffffff0b,0_0_0_90px_#ffffff08]">
            <MapPin size={48} strokeWidth={1} />
          </div>
        </div>
      ) : (
        <img src={service.image} alt={service.imageAlt} fetchPriority="high" decoding="async"
          onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />
      )}
    </div>
  );
}

export default function ServiceDetail({ section }) {
  const { slug } = useParams();
  const service = findService(section, slug);
  const hub = serviceSections[section];

  if (!service || !hub) {
    return (
      <main className="bg-white px-6 py-24 text-center text-[#221530]">
        <h1 className={title}>Service page unavailable</h1>
        <Link className={`${button} mt-8 bg-[#371B4F] text-white`} to={hub?.path ?? "/services/"}>Browse pest control services</Link>
      </main>
    );
  }

  const commercial = section === "commercial";
  const key = commercial && slug === "bird-proofing" ? "commercial/bird-proofing" : slug;
  const detail = serviceDetails[section]?.[slug];
  const copy = editorial[key];
  const guide = fieldGuides[key];
  const related = servicesBySection[section].filter((item) => item.slug !== slug);
  const enquiry = detail?.enquiry ?? "Share the property postcode, the affected area and when you first noticed activity.";
  const steps = [
    ["Explain what you’re seeing", enquiry],
    ["Inspect accessible areas", detail
      ? `The visit focuses on the areas listed in the inspection section. Explain any recent changes and identify spaces that need a keyholder or separate permission.`
      : "Tell us what can be accessed and which locations need separate permission."],
    ["Agree the scope", copy?.scope ?? service.summary],
    ["Confirm what happens next", commercial
      ? "Agree who receives the findings, who owns outstanding site actions and whether any further visit should be discussed."
      : "Ask what to monitor after the visit, how to report new findings and whether further work or another visit is recommended."],
  ];
  const questions = [
    ...(copy ? [[copy.question, copy.answer]] : []),
    ...(guide ? [guide.faq] : []),
    ["What affects the quote?", commercial
      ? "The affected areas, site size, access and agreed scope can affect the quote. For ongoing work, include the number of sites and your reporting requirements."
      : "The areas involved, access and agreed work can affect the quote. Mention previous work and ask which items are included."],
    ["Do you cover my London postcode?", "Superguard Pest Control UK covers London. Share your full postcode and the property type so we can discuss the visit and access arrangements."],
    ["What should I include in my enquiry?", enquiry],
    ["Can I send photographs before booking?", "Yes. Include existing photos of the affected area and describe where and when you took them. Speak to us about restricted or hard-to-reach locations."],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-white text-[#221530]">
        <header className="bg-[#221530] text-white">
          <div className={wrap}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-white/20 py-4 text-sm text-white/85">
              <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to={hub.path} className={`hover:underline ${focus}`}>{hub.label}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{service.name}</span>
            </nav>
            <div className="grid gap-8 py-9 sm:py-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-14 xl:py-16">
              <div className="min-w-0 self-center lg:py-8">
                <p className={`${kicker} flex items-center gap-2 text-white/85`}><MapPin size={16} aria-hidden="true" /> {hub.label} across London</p>
                <h1 className="text-[clamp(2.7rem,6.1vw,6.4rem)] leading-[.93] font-semibold tracking-[-.065em] wrap-break-word">
                  {service.name} <span className="block pt-2 text-[.62em] text-white/70">in London</span>
                </h1>
                <p className={`${body} mt-6 max-w-[49ch] text-white/85`}>{service.summary}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/contact-us/" className={`${button} bg-white text-[#221530] hover:bg-white/85`}>Request a visit <ArrowUpRight size={17} aria-hidden="true" /></Link>
                  <a href={phone} className={`${button} border border-white/40 hover:bg-[#371B4F]`}><Phone size={16} aria-hidden="true" />07448 701144</a>
                </div>
              </div>
              <div className="min-w-0 overflow-hidden rounded-tl-[3rem] rounded-br-[3rem] border border-white/25 lg:min-h-[29rem] xl:rounded-tl-[5rem] xl:rounded-br-[5rem]">
                <ServicePhoto key={service.image} service={service} />
              </div>
            </div>
          </div>
        </header>

        <div className={`${wrap} grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-20`}>
          <aside className="min-w-0 border-b border-[#371B4F]/15 lg:border-b-0 lg:border-r lg:pr-6">
            <nav aria-label="On this page" className="py-5 lg:sticky lg:top-36 lg:py-12">
              <p className={`${kicker} hidden text-[#6055A6] lg:block`}>On this page</p>
              <ul className="flex flex-wrap gap-1 lg:block">
                {chapters.filter(([, id]) => guide || !["signs", "follow-up"].includes(id)).map(([label, id]) => (
                  <li key={id}>
                    <a href={`#${id}`} className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-[#6055A6]/10 hover:text-[#6055A6] ${focus}`}>
                      {label} <ArrowDown size={13} className="hidden lg:block" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0">
            <section id="overview" className="scroll-mt-36 py-14 sm:py-20">
              <Reveal>
                <p className={`${kicker} text-[#6055A6]`}>Service overview</p>
                <h2 className={title}>{copy?.title ?? service.name}</h2>
                <p className={`${body} mt-6 max-w-[68ch] text-[#371B4F]`}>{copy?.context ?? service.summary}</p>
                {guide && <p className={`${body} mt-4 max-w-[68ch] text-[#371B4F]`}>{guide.implications}</p>}
              </Reveal>
            </section>

            {guide && (
              <section id="signs" className="scroll-mt-36 border-t border-[#371B4F]/20 py-14 sm:py-20">
                <Reveal>
                  <p className={`${kicker} text-[#6055A6]`}>{commercial ? "On your premises" : "At your property"}</p>
                  <h2 className={title}>{guide.heading}</h2>
                  <dl className="mt-8 divide-y divide-[#371B4F]/20 border-y border-[#371B4F]/20">
                    {guide.signs.map(([label, description]) => (
                      <div key={label} className="grid gap-2 py-5 sm:grid-cols-[.75fr_1.25fr] sm:gap-8 sm:py-6">
                        <dt className="text-xl font-semibold tracking-tight">{label}</dt>
                        <dd className="leading-relaxed text-[#371B4F]">{description}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </section>
            )}

            <section id="inspection" className="scroll-mt-36 pb-14 sm:pb-20">
              <Reveal className="rounded-[1.7rem] bg-[#6055A6]/10 p-6 sm:p-10">
                <p className={`${kicker} text-[#6055A6]`}>Inspection checklist</p>
                <h2 className="text-3xl leading-tight font-semibold tracking-[-.04em] sm:text-4xl">{detail?.heading ?? "Where the visit starts"}</h2>
                {detail ? (
                  <ul className="mt-5 divide-y divide-[#371B4F]/15">
                    {detail.checks.map((item) => (
                      <li key={item} className="flex items-start gap-3 py-4 leading-relaxed text-[#371B4F]">
                        <Check size={19} className="mt-0.5 shrink-0 text-[#6055A6]" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                ) : <p className={`${body} mt-4`}>{enquiry}</p>}
              </Reveal>
            </section>
          </div>
        </div>

        <section id="planning" className="scroll-mt-36 bg-[#371B4F] text-white">
          <Reveal className={`${wrap} grid gap-10 py-14 sm:py-20 lg:grid-cols-[.85fr_1.15fr] xl:gap-24`}>
            <div>
              <p className={`${kicker} text-white/80`}>From first contact to follow-up</p>
              <h2 className={title}>How the visit works</h2>
              <p className={`${body} mt-6 max-w-[40ch] text-white/85`}>
                {commercial
                  ? "Have a site contact, access window and list of restricted areas ready. For several sites, include each postcode."
                  : "Have your postcode and the affected rooms or outside areas ready. If the property is rented or shared, tell us who can arrange access."}
              </p>
            </div>
            <ol className="border-t border-white/25">
              {steps.map(([label, description], index) => (
                <li key={label} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/25 py-5 sm:py-6">
                  <span className="grid size-10 place-items-center rounded-full border border-white/35 text-sm font-semibold tabular-nums" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{label}</h3>
                    <p className="mt-2 max-w-[62ch] leading-relaxed text-white/85">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {guide && (
          <section id="follow-up" className={`${wrap} scroll-mt-36 py-14 sm:py-20`}>
            <Reveal className="grid items-start gap-6 border-b border-[#371B4F]/20 pb-12 sm:pb-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
              <h2 className={title}>{commercial ? "Monitoring and handover" : "What to do after the visit"}</h2>
              <div>
                <p className={`${body} max-w-[56ch] text-[#371B4F]`}>{guide.aftercare}</p>
                <p className={`${body} mt-4 max-w-[56ch] text-[#371B4F]`}>
                  {commercial
                    ? "Ask which site changes could reduce a recurrence and which actions need landlord, facilities or contractor approval. Keep dates and locations with any repeat reports."
                    : "Ask which access, storage or maintenance changes are relevant to the findings. If you notice a new sign, record exactly where it appeared and share it when discussing a follow-up."}
                </p>
              </div>
            </Reveal>
          </section>
        )}

        <section id="questions" className={`${wrap} grid scroll-mt-36 gap-8 pt-10 pb-16 sm:pb-24 lg:grid-cols-[.85fr_1.15fr] lg:gap-20`}>
          <div>
            <p className={`${kicker} text-[#6055A6]`}>{service.name}</p>
            <h2 className={title}>Questions before you book</h2>
          </div>
          <div className="divide-y divide-[#371B4F]/20 border-y border-[#371B4F]/20">
            {questions.map(([question, answer]) => (
              <details key={question} className="group open:bg-[#6055A6]/8">
                <summary className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden ${focus}`}>
                  {question}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#6055A6]/35 text-[#6055A6] group-open:bg-[#6055A6] group-open:text-white">
                    <Plus size={17} className="transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden="true" />
                  </span>
                </summary>
                <p className="max-w-[66ch] px-4 pb-5 leading-relaxed text-[#371B4F]">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-[#6055A6]/8">
          <div className={`${wrap} grid gap-8 py-12 sm:py-16 lg:grid-cols-[.72fr_1.28fr]`}>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">More {section} services</h2>
              <Link to={hub.path} className={`mt-3 inline-flex items-center gap-2 font-bold text-[#371B4F] underline underline-offset-4 ${focus}`}>View all {section} services <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
            <ul className="grid gap-x-7 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug} className="border-t border-[#371B4F]/20">
                  <Link to={getServicePath(section, item.slug)} className={`flex h-full min-h-12 items-center justify-between gap-3 py-3 text-sm font-semibold hover:text-[#6055A6] ${focus}`}>
                    {item.name} <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="enquire" className="scroll-mt-36 bg-[#221530] text-white">
          <Reveal className={`${wrap} grid items-end gap-8 py-14 sm:py-20 lg:grid-cols-[1.25fr_.75fr]`}>
            <div>
              <h2 className={title}>Arrange a London visit</h2>
              <p className={`${body} mt-5 max-w-[54ch] text-white/85`}>Tell Superguard Pest Control UK your postcode, where you noticed the problem and when it started.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/contact-us/" className={`${button} bg-white text-[#221530] hover:bg-white/85`}>Contact us <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <a href={phone} className={`${button} border border-white/50 hover:bg-[#371B4F]`}><Phone size={16} aria-hidden="true" />07448 701144</a>
            </div>
          </Reveal>
        </section>
      </main>
    </MotionConfig>
  );
}
