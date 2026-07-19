export const servicesData = [
  {
    id: "full-truck-load",
    title: "Full Truck Load (FTL) Transport",
    description: "Dedicated transport solutions where a single client utilizes an entire truck for safe, direct point-to-point delivery.",
    detailedDescription: "Our Full Truck Load (FTL) services are designed for large-volume shipments that require dedicated capacity and direct transport without intermediate handling. By utilizing a full truck, you maximize transport security, benefit from direct routing, and enjoy faster transit times. This service is ideal for manufacturing, industrial raw materials, and high-value distribution.",
    icon: "Truck",
    benefits: [
      "Direct transit from origin to destination without stops",
      "Maximum cargo safety with sealed and dedicated vehicles",
      "Faster turnaround and scheduling flexibility",
      "Suitable for bulk goods, industrial parts, and large machinery"
    ],
    targetAudience: ["Manufacturers", "Exporters", "Distributors", "Pharma Companies", "Engineering Companies"]
  },
  {
    id: "part-load",
    title: "Part Load Transport (LTL)",
    description: "Cost-effective shipping solutions for smaller cargo volumes, matching your load with others on shared routes.",
    detailedDescription: "For shipments that do not require a full truck, our Part Load (Less than Truckload) service offers a cost-effective alternative. We consolidate cargo from multiple businesses sharing the same route, allowing you to pay only for the space your goods occupy. Backed by structured scheduling, we ensure your partial shipments arrive reliably and on budget.",
    icon: "Layers",
    benefits: [
      "Significant cost savings for smaller volume goods",
      "Regular scheduled departures across major Gujarat and interstate routes",
      "Systematic consolidation and secure cargo handling",
      "Pay-per-use volume pricing structure"
    ],
    targetAudience: ["Wholesalers", "Retailers", "Textile Companies", "Small Businesses", "Distributors"]
  },
  {
    id: "industrial-goods",
    title: "Industrial Material Transport",
    description: "Specialized transportation of raw materials, heavy machinery, and finished engineering products for heavy industries.",
    detailedDescription: "Moving industrial cargo requires robust equipment and precise coordination. NavGati provides customized transport support for heavy machinery, raw materials, steel coils, metal products, and engineering components. We understand the specific loading, securing, and transport guidelines required to deliver industrial equipment safely to factories and construction sites.",
    icon: "Factory",
    benefits: [
      "Experienced drivers trained in heavy industrial haulage",
      "Appropriate securing, tie-downs, and safety gear",
      "Seamless coordination for factory inputs and outputs",
      "Adherence to industrial safety and compliance standards"
    ],
    targetAudience: ["Engineering Companies", "Manufacturers", "Metal & Steel Producers", "Infrastructure Projects"]
  },
  {
    id: "commercial-goods",
    title: "Commercial Goods Transportation",
    description: "Reliable B2B logistics for FMCG, retail goods, electronics, and packaged consumer products to warehouses and distributors.",
    detailedDescription: "Keep your supply chain moving with our dedicated commercial goods transport. We handle finished consumer goods, packaged items, electronics, apparel, and general merchandise, ensuring they reach retail centers, warehouses, and distribution points in pristine condition.",
    icon: "ShoppingBag",
    benefits: [
      "Timely dispatch to maintain continuous retail supply",
      "Careful handling of packaged and palleted items",
      "Structured documentation and proof of delivery (POD)",
      "Consistent updates on delivery scheduling"
    ],
    targetAudience: ["FMCG Businesses", "E-commerce & Retail Brands", "Distributors", "Wholesalers"]
  },
  {
    id: "express-cargo",
    title: "Express Cargo Transport",
    description: "Time-critical shipping services for urgent shipments, pharmaceutical supplies, and emergency industrial components.",
    detailedDescription: "When time is of the essence, our Express Cargo service provides accelerated road transport. Utilizing optimized double-driver systems and express routes, we expedite shipping for medical supplies, temperature-controlled pharma stock, and critical manufacturing spares to avoid assembly line downtime.",
    icon: "Zap",
    benefits: [
      "Minimized transit times through express routing",
      "Priority loading and quick dispatch coordination",
      "Critical for urgent pharma shipments and factory parts",
      "Dedicated monitoring by the logistics desk"
    ],
    targetAudience: ["Pharma Companies", "Manufacturing Units", "Time-Sensitive Businesses"]
  },
  {
    id: "door-to-door",
    title: "Door-to-Door Delivery",
    description: "End-to-end logistics solutions managing the collection of goods directly from your site and delivering straight to your client.",
    detailedDescription: "Simplify your operations with our door-to-door logistics coordinate. We manage the entire transportation cycle, picking up the consignment directly from your manufacturing unit, warehouse, or depot and delivering it directly to the customer's specified destination, removing any intermediary stress.",
    icon: "Home",
    benefits: [
      "Single-point coordination, eliminating multiple handlers",
      "Direct pick-up from factories or warehousing centers",
      "Secure transit directly to client loading docks",
      "Simplified invoicing and logistics workflow"
    ],
    targetAudience: ["Manufacturers", "Exporters", "Distributors", "Pharma & Textiles"]
  },
  {
    id: "warehouse-support",
    title: "Warehouse & Distribution Support",
    description: "Flexible storage, loading, and distribution coordination services integrated directly with transport routing.",
    detailedDescription: "A well-organized supply chain requires both transport and structured warehouse coordination. We assist businesses with temporary consolidation, loading-dock coordination, and structured distribution support, ensuring your goods are ready for transit when scheduling demands.",
    icon: "Package",
    benefits: [
      "Consolidation hubs in Ahmedabad and major industrial areas",
      "Smooth loading and unloading coordination",
      "Integrated storage and transport booking",
      "Facilitates efficient cross-docking operations"
    ],
    targetAudience: ["Distributors", "Exporters", "E-commerce Brands", "Wholesalers"]
  },
  {
    id: "manufacturers-exporters",
    title: "Transport for Manufacturers & Exporters",
    description: "Dedicated container haulage, customs port transit, and factory-to-port logistics for import-export commerce.",
    detailedDescription: "For exporters and manufacturers, transport reliability is critical to meeting vessel schedules. We provide specialized container transport, port-bound logistics, and multi-hub coordination, ensuring your export consignments arrive at ports (like Mundra, Kandla, or Nhava Sheva) or CFS hubs on time.",
    icon: "Globe",
    benefits: [
      "Reliable coordination matching dry/reefer container timelines",
      "Direct routes to major Gujarat sea ports and dry ports",
      "Detailed tracking and schedule synchronization",
      "Seamless documentation and weight/dimension compliance"
    ],
    targetAudience: ["Exporters", "Textile Manufacturers", "Chemical & Pharma Exporters", "Engineering Goods Sellers"]
  }
];

export const industriesData = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "Cpu",
    description: "Moving raw materials to assembly lines and distributing finished goods to retail and B2B markets."
  },
  {
    id: "pharma",
    name: "Pharma & Chemicals",
    icon: "ShieldAlert",
    description: "Secure, time-sensitive transport of temperature-controlled pharmaceutical stocks and industrial chemicals."
  },
  {
    id: "food-processing",
    name: "Food Processing",
    icon: "Coffee",
    description: "Hygiene-conscious transport of processed food items, agricultural yield, and packaged food products."
  },
  {
    id: "textiles",
    name: "Textiles & Apparel",
    icon: "Scissors",
    description: "High-volume fabric roll, raw yarn, and finished apparel shipping from Gujarat's textile hubs."
  },
  {
    id: "engineering",
    name: "Engineering & Metals",
    icon: "Wrench",
    description: "Heavy-duty transit for steel structures, engineering tools, metal machinery parts, and industrial equipment."
  },
  {
    id: "export-distribution",
    name: "Export & Distribution",
    icon: "Ship",
    description: "Factory-to-port container movement and warehouse distribution network support across major commercial routes."
  }
];

export const processSteps = [
  {
    step: 1,
    title: "Share Shipment Details",
    description: "Input your pickup/drop locations, cargo weight, material category, and preferred timeline via our quote form or WhatsApp."
  },
  {
    step: 2,
    title: "Receive Transport Quote",
    description: "Our commercial coordination team calculates the optimized route, vehicle type (FTL/Part Load), and sends a clear pricing quote."
  },
  {
    step: 3,
    title: "Confirm Pickup",
    description: "Once approved, we assign the suitable commercial vehicle and coordinate directly with your team for timely loading and dispatch."
  },
  {
    step: 4,
    title: "Track Delivery Progress",
    description: "Get active transit status updates from our coordination desk until the cargo is safely unloaded at the delivery site."
  }
];

export const routesData = [
  {
    title: "Intra-State Gujarat Transport",
    description: "Comprehensive daily loops connecting Gujarat's primary industrial, manufacturing, and commercial corridors.",
    routes: [
      "Ahmedabad ⇄ Vadodara ⇄ Surat ⇄ Vapi",
      "Ahmedabad ⇄ Rajkot ⇄ Morbi ⇄ Jamnagar",
      "Ahmedabad ⇄ Gandhinagar ⇄ Mehsana ⇄ Palanpur",
      "Ahmedabad ⇄ Bharuch ⇄ Ankleshwar ⇄ Dahej",
      "Morbi ⇄ Mundra / Kandla Ports"
    ]
  },
  {
    title: "Ahmedabad to Mumbai & Maharashtra Corridor",
    description: "Daily commercial truck schedules connecting Ahmedabad to the financial and warehousing hubs of Maharashtra.",
    routes: [
      "Ahmedabad ⇄ Vapi ⇄ Mumbai (JNPT / Nhava Sheva)",
      "Ahmedabad ⇄ Surat ⇄ Pune (Chakan / Bhosari)",
      "Ahmedabad ⇄ Nashik ⇄ Aurangabad"
    ]
  },
  {
    title: "Ahmedabad to Delhi NCR & North Route",
    description: "Long-haul express routes matching supply demands in northern commercial hubs.",
    routes: [
      "Ahmedabad ⇄ Udaipur ⇄ Jaipur ⇄ Delhi NCR",
      "Ahmedabad ⇄ Palanpur ⇄ Jodhpur ⇄ Haryana (Gurugram / Faridabad)",
      "Ahmedabad ⇄ Ludhiana ⇄ Amritsar"
    ]
  },
  {
    title: "Gujarat to Rajasthan & Central India",
    description: "Industrial raw material and general cargo transit connecting neighboring states.",
    routes: [
      "Ahmedabad ⇄ Udaipur ⇄ Ajmer ⇄ Jaipur",
      "Ahmedabad ⇄ Indore ⇄ Bhopal ⇄ Jabalpur",
      "Surat ⇄ Dhule ⇄ Nagpur"
    ]
  }
];

export const trustPoints = [
  {
    title: "Reliable Scheduling",
    description: "We focus on committed dispatch times, structured route planning, and minimizing transit delays.",
    icon: "Calendar"
  },
  {
    title: "Transparent Communication",
    description: "Direct status reports, honest pricing packages, and no hidden terminal fees or transit charges.",
    icon: "MessageSquare"
  },
  {
    title: "Flexible Transport Options",
    description: "From partial load container slots (LTL) to dedicated heavy-duty truck beds (FTL) matching your scale.",
    icon: "Sliders"
  },
  {
    title: "Dedicated Business Support",
    description: "Direct access to our logistics desk to coordinate documentation, billing, and fleet assignments.",
    icon: "Headphones"
  }
];

export const faqsData = [
  {
    question: "What types of goods do you transport?",
    answer: "We primarily transport dry commercial and industrial cargo. This includes manufactured goods, textile rolls and apparel, pharmaceutical items (standard and temperature-monitored), engineering equipment, metals, auto parts, food processing raw materials, and general warehouse merchandise. We do not transport illegal items, household household-shifting luggage, or hazardous materials requiring chemical tankers."
  },
  {
    question: "Do you provide full truck load and part load services?",
    answer: "Yes. We offer both Full Truck Load (FTL) services where you book the entire truck capacity (e.g., open body, container, or platform trucks) for direct shipping, and Part Load (LTL) transport, where your goods are consolidated with other commercial consignments to save on costs."
  },
  {
    question: "Which cities do you serve?",
    answer: "Our operations base is in Ahmedabad, Gujarat. We serve all major industrial routes across Gujarat (Surat, Vadodara, Rajkot, Vapi, Ankleshwar, Morbi) and run daily schedules to Mumbai, Pune, Jaipur, Delhi NCR, and Indore. For contract logistics, we coordinate deliveries on key national highways."
  },
  {
    question: "How can I request a transport quotation?",
    answer: "You can easily request a quotation by filling out our online quotation form with your shipment details (pickup/drop city, weight, material type, load type), or by clicking the WhatsApp button to connect directly with our coordination desk."
  },
  {
    question: "Do you provide transport support for manufacturers and exporters?",
    answer: "Yes, this is one of our core specialties. We coordinate container haulage, port-bound logistics to Mundra, Kandla, and JNPT Mumbai ports, and regular factory dispatches matching your customs clearance and vessel booking deadlines."
  },
  {
    question: "Can the quotation form be connected to a CRM?",
    answer: "Yes, since this is a frontend portfolio demonstration, the quote form currently validates inputs and displays a local success confirmation. In production, this form can be integrated with CRMs (like HubSpot, Zoho, Salesforce), WhatsApp APIs, automated email systems (SendGrid, Mailgun), or logistics software to automatically queue transport requests."
  }
];
