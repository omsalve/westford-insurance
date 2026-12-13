// All copy is taken from westford.co.in (Dec 2026), lightly cleaned for grammar.
// Items marked TODO need confirmation from the client.

export const company = {
  name: "Westford",
  legal: "Westford Insurance Brokers and Risk Managers Pvt. Ltd.",
  tagline: "We keep you in business.",
  oneLiner:
    "We are a General & Life Insurance Direct Broker, catering to the insurance needs of individuals and businesses.",
  phone: "079 - 4594 3727",
  phoneHref: "tel:+917945943727",
  email: "po@westford.co.in",
  instagram: "https://www.instagram.com/westford_insurance",
  linkedin: "https://www.linkedin.com/company/westford-insurance-brokers-risk-managers-pvt-ltd/",
  irdaLicense: "IRDA/DB 682/16",
  registrationNo: "608",
  licenseCategory: "Direct Broker (Life & General)",
  // TODO: the old site lists "valid till 16/07/2026". Confirm the renewed date before publishing.
  licenseValidity: "",
  cin: "U66020GJ2016PTC093811",
  gstn: "24AABCW8805D1ZI",
};

export const origin =
  "Westford originated from the dream of a few insurance professionals who wanted to set up an insurance broking company that adds value to clients and does not just talk about price and claims. A broker who brings a whiff of fresh air even to the domains considered “run of the mill”. A broker for whom risk management and value addition are always an integral part of the insurance programme.";

export const heroLines = [
  "All kinds of insurance solutions",
  "Claim management",
  "Risk management services",
  "Fast and easy quotations",
  "Insurance advisory",
  "Gap analysis & risk profiling",
];

// Placeholder photography (Unsplash licence, see public/images/CREDITS.md). Swap for client imagery before launch.
export const spectrum = [
  { name: "Two-wheelers", img: "/images/spec-two-wheeler.jpg", alt: "Rider on a classic motorcycle" },
  { name: "Cars", img: "/images/focus-motor.jpg", alt: "Black sedan at night" },
  { name: "Family health", img: "/images/spec-family.jpg", alt: "Family walking hand in hand at dusk" },
  { name: "Shops & offices", img: "/images/spec-shop.jpg", alt: "A small shop lit up on a dark street" },
  { name: "Fleets", img: "/images/spec-fleet.jpg", alt: "Trucks on an open highway" },
  { name: "Factories", img: "/images/spec-factory.jpg", alt: "Factory lit up at night" },
  { name: "Construction projects", img: "/images/spec-construction.jpg", alt: "Construction crane against the setting sun" },
];

export const claimSceneImages = [
  { img: "/images/claim-hospital.jpg", alt: "Hospital corridor" },
  { img: "/images/claim-factory.jpg", alt: "Industrial plant at dusk" },
];

export const stats = [
  { value: 400, suffix: "+", label: "Industries risk-surveyed by our team" },
  { value: 25, suffix: "", label: "Insurance partners" },
  { value: 6, suffix: "", label: "Offices across India" },
  { value: 35, suffix: " yrs", label: "Leadership experience in insurance" },
];

export const insuranceTypes = [
  {
    title: "Individual Insurance",
    img: "/images/type-individual.jpg",
    alt: "Car on a wet street at night",
    kicker: "Non-health",
    body: "Assets like our vehicles and house are our prized possessions. We have the proper insurance covers for you.",
  },
  {
    title: "Health Insurance",
    img: "/images/type-health.jpg",
    alt: "Doctor holding a stethoscope",
    kicker: "Individual & Group",
    body: "Health is wealth, but a hospitalisation can burn a hole in your pocket and drain your wealth. Come to us for the best health insurance solutions.",
  },
  {
    title: "Business Insurance",
    img: "/images/type-business.jpg",
    alt: "Office tower at dusk",
    kicker: "Insure your business",
    body: "Insurance is generally the last man standing. We are here to keep you in business.",
  },
  {
    title: "Speciality Insurance",
    img: "/images/type-speciality.jpg",
    alt: "Industrial pipes and valves",
    kicker: "Other speciality lines",
    body: "Life is uncertain. Explore our various other insurance products.",
  },
];

export const products = [
  { title: "Car Insurance", code: "4W", href: "/quote?type=car" },
  { title: "Bike Insurance", code: "2W", href: "/quote?type=bike" },
  { title: "Health Insurance", code: "HL", href: "/quote?type=health" },
  { title: "Goods Carrier", code: "GCV", href: "/quote?type=gcv" },
  { title: "Passenger Carrier", code: "PCV", href: "/quote?type=pcv" },
  { title: "Term Life", code: "TL", href: "/quote?type=term" },
];

export const process = [
  {
    title: "Fill in your details",
    body: "Share your details and get premium quotes from top-rated insurers instantly.",
  },
  {
    title: "Choose a policy",
    body: "From numerous available quotes, choose the one that best suits your requirements and budget.",
  },
  {
    title: "Pay & sit back",
    body: "Pay online and get your policy right away in your inbox.",
  },
];

export const pillars = [
  { title: "Mission", body: "Financial security & protection, commitment & fairness for our clients." },
  {
    title: "Vision",
    body: "To build sustainably the finest and largest locally owned, diversified insurance broking firm in India.",
  },
  {
    title: "Domain",
    body: "Technical competence, expertise in claim handling, and a focus on risk management.",
  },
];

export const focusAreas = [
  {
    title: "Property Insurance",
    img: "/images/focus-property.jpg",
    alt: "Shopfront on a quiet street at night",
    body: "Protection against most risks to property from perils such as fire, theft and some weather-related damage. Includes specialised forms such as fire, flood, earthquake, home, shop and office package insurance.",
  },
  {
    title: "Project Insurance",
    img: "/images/focus-project.jpg",
    alt: "Cranes over a city skyline at sunset",
    body: "A non-standard policy covering property damage and third-party injury or damage claims on construction projects, broadly divided into civil construction and mechanical / electrical risks.",
  },
  {
    title: "Employee Benefits",
    img: "/images/focus-employee.jpg",
    alt: "Young family walking in evening light",
    body: "Benefits provided to employees in addition to their wages or salary, including Group Health, Group Personal Accident and Workmen Compensation policies.",
  },
  {
    title: "Liability Policies",
    img: "/images/focus-liability.jpg",
    alt: "Signing a document",
    body: "Protection for businesses and individuals against being held legally liable or sued for negligence, malpractice or injury: Public, Product, Directors & Officers, Errors & Omissions, Cyber Risks and more.",
  },
  {
    title: "Motor Insurance",
    img: "/images/focus-motor.jpg",
    alt: "Black sedan at night",
    body: "Insurance for a motor vehicle, providing protection against loss in the event of an accident, theft and more.",
  },
];

export const services = [
  {
    id: "gap-analysis",
    img: "/images/svc-gap.jpg",
    alt: "Fountain pen resting on a handwritten page",
    title: "Gap Analysis & Policy Audit",
    lead: "Most factories, godowns and other risks are not properly covered, and it is usually discovered only after a loss has happened.",
    body: "Our team of experts analyses your risk and recommends what can be done better, from all angles.",
    points: [
      "The best and proper insurance covers for you.",
      "An audit of all your present policies, with what can be done better from every angle.",
    ],
  },
  {
    id: "claim-consultancy",
    img: "/images/svc-claim.jpg",
    alt: "Industrial plant by the water at night",
    title: "Claim Consultancy",
    lead: "In most cases it is not your fault. Policy wordings are still legal and archaic, and there is always the omnipresent asterisk.",
    body: "We are a technical broker with professionals of all hues on our rolls, from engineers to CAs to lawyers to doctors. We will handle your claim, be it a fire claim or a hospitalisation, and ensure you get what is due to you.",
    points: [],
  },
  {
    id: "risk-management",
    img: "/images/svc-risk.jpg",
    alt: "Engineer inspecting industrial pipework",
    title: "Risk Management",
    lead: "Insurance is a subset of risk management. A proper risk management regime makes a plant safe, reduces cost and avoids claims.",
    body: "After the gap analysis and policy audit, we plan industry-specific studies. Thermography is common to all industries; energy audits, fire safety audits, LOPA and HAZOP may also be suggested.",
    points: ["Thermography", "Energy audit", "Fire safety audit", "LOPA", "HAZOP"],
  },
];

export const extraServices = [
  {
    title: "Claim Support System",
    body: "“The insurance industry's main focus has to be claim settlement, all else is incidental.”",
  },
  {
    title: "Insurance Briefing Sessions",
    body: "If desired by corporates, we run briefing sessions on insurance and related matters for clients and their staff.",
  },
  {
    title: "Insurance for Corporate Staff",
    body: "On-site support for the personal insurance needs of our corporate clients' staff.",
  },
];

export const claimScenes = [
  "Your loved one has just come back from hospital after a debilitating illness. Everybody is happy. Then the claim is rejected, or reduced, because of a clause in the policy or a document that was not the way it should have been.",
  "A fire in your factory, the factory you built with your sweat and blood. A loss of say ₹70 lakh. The survey happens, documents are submitted. And the claim is rejected or cut by a big amount, because the proper documents could not be submitted.",
];

// Roles marked TODO were missing on the old site.
export const team = [
  {
    name: "Surajit Gupta",
    role: "Managing Director & Principal Officer",
    bio: "A graduate from IIT Kanpur and an insurance professional with 35 years of experience, including senior management positions in public and private insurance companies and in broking.",
  },
  {
    name: "Atin Jain",
    role: "Director",
    bio: "A management graduate with certifications from IIM Bangalore and more than 20 years in managerial roles across insurance companies and broking. Adjudged the best young officer of the Murugappa Group.",
  },
  {
    name: "Himanshu Maniar",
    role: "Director",
    bio: "An insurance professional with 23 years of experience across three insurance companies and broking, with wide-ranging exposure in multiple fields.",
  },
  {
    name: "Jayalakshmi Iyer",
    role: "Director (Technical)",
    bio: "35 years in insurance, 17.5 in the PSU sector and 17.5 in the private sector. Fellow of the Insurance Institute of India, with an advanced diploma from the Chartered Insurance Institute and a PG programme in Data Science.",
  },
  {
    name: "Hardik Shah",
    role: "Associate Director",
    bio: "An engineer and MBA, risk manager and insurance professional with more than 18 years in insurance companies. An expert in commercial insurance.",
  },
  {
    name: "Nishank Sanghvi",
    role: "Associate Director, Mumbai Operations",
    bio: "Third generation in insurance, with three actuarial science papers cleared. Leads Westford's foray into the financial capital of India.",
  },
  {
    name: "Satyajeet Singh",
    role: "Vice President",
    bio: "Over 22 years in insurance with wide-ranging exposure in claims and investigation.",
  },
  {
    name: "Abhishek Srivastava",
    role: "Vice President",
    bio: "Mechanical engineer, PGDM, Certified Risk and Insurance Manager (ICFAI). Former risk management team member who has conducted risk surveys of more than 400 industries over 20+ years.",
  },
  {
    name: "Mehul Thaker",
    role: "Senior Team", // TODO confirm role
    bio: "An experienced hand in various disciplines of insurance, with expertise in regulatory matters and finance, and more than 15 years in insurance companies and broking.",
  },
  {
    name: "Neetu Jain",
    role: "Chartered Accountant", // TODO confirm role
    bio: "A Chartered Accountant with around 15 years across banking, taxation, audits and accounting, including Shriram General Insurance's head office. Handles stock and asset evaluation for claims.",
  },
  {
    name: "Dr. Ishita Gupta",
    role: "Health Claims", // TODO confirm role
    bio: "A dental surgeon from SRMC Chennai with strong exposure in handling health insurance claims of various kinds.",
  },
  {
    name: "Marshita Srivastava",
    role: "Commercial Underwriter", // TODO confirm title
    bio: "Commercial underwriting. Has worked in two insurance companies with around 15 years of experience.",
  },
];

// Only the partners identifiable from the old site's logo file names. TODO: get the full list of 25.
export const partners = [
  "Bajaj Life",
  "Aditya Birla",
  "Niva Bupa",
  "Royal Sundaram",
  "Tata AIG",
  "Digit",
  "Future Generali",
  "HDFC ERGO",
];

export const offices = [
  {
    city: "Ahmedabad",
    label: "Head Office",
    lines: ["A-607, Mondeal Heights", "B/s Novotel Hotel, Iscon Circle", "S G Highway, Ahmedabad 380015"],
  },
  {
    city: "Ahmedabad",
    label: "Registered Office",
    lines: ["501, H4, Urmikunj Society", "Bank of Baroda Lane, H L Commerce College Road", "Navrangpura, Ahmedabad 380009"],
  },
  {
    city: "Mumbai",
    label: "Branch",
    lines: ["D-204, Neelkanth Business Park", "Near Bus Depot, Vidyavihar West", "Mumbai 400086"],
  },
  {
    city: "Jaipur",
    label: "Branch",
    lines: ["601, 6th Floor, Hari Alokik Heights", "Subhash Marg, C-Scheme", "Jaipur, Rajasthan 302005"],
  },
  {
    city: "Bhopal",
    label: "Branch",
    lines: ["M-2/2, Archana Complex", "Tulsi Nagar", "Bhopal 462003"],
  },
  {
    city: "Ranchi",
    label: "Branch",
    lines: ["101, 1st Floor, Shri Shyam Arcade", "Boreya Road, Post Boreya", "Ranchi 834006"],
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "IRDAI Licence", href: "/irda-license" },
  { label: "Contact", href: "/contact" },
];
