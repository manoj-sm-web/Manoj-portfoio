export interface MetricItem {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  niche: string;
  tagline: string;
  description: string;
  rationale: string;
  challenge: string;
  solution: string;
  technologies: string[];
  url: string;
  speedScore: number;
  deliveryDays: number;
  accentColor: 'bronze' | 'indigo' | 'sage' | 'charcoal';
  tags: string[];
  features: string[];
  outcomeMetric: string;
  demoConfig: {
    brandMark: string;
    heroHeadline: string;
    heroSub: string;
    primaryCta: string;
    secondaryCta: string;
    location: string;
    phone: string;
    tabs: {
      label: string;
      items: {
        name: string;
        meta: string;
        priceOrInfo: string;
        badge?: string;
      }[];
    }[];
  };
}

export interface ProcessStep {
  days: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  body: string;
}

export interface PricingTier {
  id: string;
  name: string;
  delivery: string;
  price: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FIVERR_URL = 'https://www.fiverr.com/yourusername';

export const CONTACT_INFO = {
  name: 'Manoj S M',
  role: 'Web Designer & Full-Stack Developer',
  whatsapp: '6360550871',
  whatsappUrl: 'https://wa.me/916360550871',
  email: 'manojsmalavalli@gmail.com',
  availability: 'Mon–Sat: After 9:00 PM • Sun: Full-Time',
  githubUrl: 'https://github.com/manoj-sm-web',
};

export const metrics: MetricItem[] = [
  {
    id: 'delivery',
    value: '7 Days',
    label: 'Average Concept-to-Launch Time',
    detail: 'Structured daily milestones from wireframe to live domain.',
  },
  {
    id: 'speed',
    value: '100%',
    label: 'Mobile-First & Speed Optimized',
    detail: '98–100 Lighthouse performance with sub-second first paint.',
  },
  {
    id: 'conversion',
    value: 'Direct',
    label: 'WhatsApp, Maps & Lead Capture Built-In',
    detail: 'Frictionless inquiry flows designed for local buyers.',
  },
  {
    id: 'pricing',
    value: 'Zero',
    label: 'Agency Bloat or Hidden Retainers',
    detail: 'Clean code ownership and transparent Fiverr milestone pricing.',
  },
];

export const philosophyPillars: PhilosophyPillar[] = [
  {
    number: '01',
    title: 'Editorial Clarity Over Visual Noise',
    body: 'Every business deserves a digital presence that commands immediate trust. Instead of cluttered templates, I structure typography, negative space, and visual hierarchy so buyers understand your value in three seconds.',
  },
  {
    number: '02',
    title: 'Engineered for Mobile Speed & Local Intent',
    body: 'Over 75% of showroom, clinic, and retail visitors arrive on mobile from Google Maps or social links. Every layout is built mobile-first with 98–100 Lighthouse speed and one-tap WhatsApp or booking actions.',
  },
  {
    number: '03',
    title: 'Seven-Day Precision, Zero Agency Bloat',
    body: 'You work directly 1-on-1 with the designer and developer—no account managers, no multi-month retainers, and no hidden fees. Just focused daily execution and full code ownership at launch.',
  },
];

export const capabilities: CapabilityItem[] = [
  {
    id: 'strategy',
    number: '01',
    title: 'Positioning & Conversion Architecture',
    summary:
      'Structuring your offer, buyer objections, and page flow before a single line of production code is written.',
    deliverables: ['Brand Positioning', 'Page Wireframes', 'Conversion Copywriting', 'Offer Hierarchy'],
    stack: ['Editorial Grid', 'UX Strategy', 'Mobile-First Flows'],
  },
  {
    id: 'design',
    number: '02',
    title: 'Luxury UI & Interactive Engineering',
    summary:
      'Bespoke responsive interfaces with refined typography, tactile micro-interactions, and clean component architecture.',
    deliverables: ['Custom Responsive UI', 'Product & Service Catalogs', 'Interactive Modals', 'Motion Choreography'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'conversion-ops',
    number: '03',
    title: 'Local Lead Capture & Booking Systems',
    summary:
      'Frictionless inquiry paths tailored for showrooms, clinics, and service brands that convert visitors into booked calls.',
    deliverables: ['WhatsApp Concierge Links', 'Appointment Booking UI', 'Google Maps Integration', 'Click-to-Call Flows'],
    stack: ['WhatsApp API Links', 'Maps Embeds', 'Schema Markup'],
  },
  {
    id: 'launch',
    number: '04',
    title: 'Performance Tuning, SEO & Launch',
    summary:
      'Rigorous cross-device QA, Lighthouse speed optimization, domain SSL connection, and Search Console indexing.',
    deliverables: ['98–100 Speed Tuning', 'On-Page SEO & Sitemap', 'Custom Domain & SSL', 'Full Source Handover'],
    stack: ['Vite', 'GitHub Pages', 'Search Console', 'Lighthouse QA'],
  },
];

export const projects: ProjectCaseStudy[] = [
  {
    id: 'aurum-craft',
    number: '01',
    title: 'Aurum & Craft Jewellers',
    niche: 'Luxury Bridal & Gold Showroom',
    tagline: 'Bespoke jewelry catalog with private appointment booking & WhatsApp concierge.',
    description:
      'Designed for a flagship heritage jeweller needing an editorial digital showroom that converts high-intent bridal families into booked in-store consultations.',
    rationale:
      'Bridal buyers rarely purchase high-ticket 22K gold online—they research collections on mobile and book private showroom visits. The interface pairs warm editorial restraint with instant SKU-aware WhatsApp inquiries.',
    challenge: 'Bridging heritage craftsmanship with effortless mobile catalog browsing.',
    solution: 'Filterable Bridal Polki & Solitaire collections paired with a one-tap private viewing scheduler.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Concierge'],
    url: 'aurumandcraft.com',
    speedScore: 99,
    deliveryDays: 7,
    accentColor: 'bronze',
    tags: ['Luxury Retail', 'Catalog', 'WhatsApp Concierge'],
    features: [
      '22K Gold & Bridal Collection Filter',
      'Private Showroom Appointment Scheduler',
      'One-Tap WhatsApp Concierge with SKU Context',
    ],
    outcomeMetric: '+42% bridal consultation bookings in 30 days',
    demoConfig: {
      brandMark: 'AURUM & CRAFT',
      heroHeadline: 'Heirloom 22K Bridal Gold & Solitaire Atelier',
      heroSub: 'Reserve private viewing suites or request live video appraisals with our master gemologists.',
      primaryCta: 'Book Private Viewing',
      secondaryCta: 'WhatsApp Concierge',
      location: 'Flagship Galleria, Suite 14',
      phone: '+1 (555) 234-8890',
      tabs: [
        {
          label: 'Bridal Polki',
          items: [
            { name: 'Maharani Jadau Choker', meta: '22K Hallmarked Gold • Uncut Polki', priceOrInfo: 'Inquire for Price', badge: 'Signature' },
            { name: 'Zaveri Heritage Haar', meta: '22K Gold • South Sea Pearls', priceOrInfo: 'Inquire for Price' },
            { name: 'Aurelia Kundan Bangles', meta: 'Set of 4 • Hand-enameled Meenakari', priceOrInfo: 'Ready to View' },
          ],
        },
        {
          label: 'Solitaires',
          items: [
            { name: '1.8ct Oval VVS1 Ring', meta: 'GIA Certified • Platinum 950', priceOrInfo: 'Private Viewing', badge: 'GIA' },
            { name: 'Emerald Cut Tennis Bracelet', meta: '4.5ct Total Weight • 18K White Gold', priceOrInfo: 'In Stock' },
            { name: 'Pavé Halo Studs', meta: '1.2ct Pair • Conflict-Free', priceOrInfo: 'Ready to View' },
          ],
        },
      ],
    },
  },
  {
    id: 'veloce-optical',
    number: '02',
    title: 'Veloce Optical & Eye Care',
    niche: 'Modern Eyewear & Optometry',
    tagline: 'Frame collection filter, store locator & instant eye-test booking.',
    description:
      'A crisp, conversion-focused storefront for an independent optical studio, pairing a fast frame discovery filter with 60-second optometrist slot booking.',
    rationale:
      'Optical shoppers compare frame materials before visiting a clinic. Clean material tabs and transparent pricing build trust before the patient books an eye exam.',
    challenge: 'Turning casual eyewear browsers into confirmed in-clinic eye-test appointments.',
    solution: 'Sub-second Titanium vs. Acetate collection filtering with a 60-second booking CTA.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'Maps Locator'],
    url: 'veloceoptical.io',
    speedScore: 100,
    deliveryDays: 6,
    accentColor: 'indigo',
    tags: ['Eyewear Retail', 'Booking Flow', 'Store Locator'],
    features: [
      'Interactive Frame Shape & Material Filter',
      '60-Second Eye-Test Slot Booking',
      'Multi-Branch Google Maps Store Locator',
    ],
    outcomeMetric: '3.1x faster online eye-exam scheduling',
    demoConfig: {
      brandMark: 'VELOCE OPTICAL',
      heroHeadline: 'Precision Japanese Titanium & European Acetate',
      heroSub: 'Browse 180+ curated frames in-stock and book a comprehensive 3D retinal eye exam in under a minute.',
      primaryCta: 'Book Eye Exam',
      secondaryCta: 'Find Nearest Store',
      location: 'Downtown & Westside Clinics',
      phone: '+1 (555) 891-4020',
      tabs: [
        {
          label: 'Titanium',
          items: [
            { name: 'Kyoto Rimless 04', meta: 'Beta-Titanium • 9g Featherweight', priceOrInfo: '$340', badge: 'Bestseller' },
            { name: 'Sora Aviator Matte', meta: 'Brushed Gunmetal • Anti-Reflective', priceOrInfo: '$310' },
            { name: 'Kuro Geometric', meta: 'Japanese Titanium • Blue-Light Ready', priceOrInfo: '$365' },
          ],
        },
        {
          label: 'Acetate',
          items: [
            { name: 'Milano Tortoise', meta: 'Mazzucchelli Acetate • 5-Barrel Hinge', priceOrInfo: '$260', badge: 'New' },
            { name: 'Vesper Crystal Clear', meta: 'Hand-Polished • Rx & Sun Ready', priceOrInfo: '$245' },
            { name: 'Noir Bold Square', meta: 'Deep Obsidian • Zeiss Lenses Included', priceOrInfo: '$280' },
          ],
        },
      ],
    },
  },
  {
    id: 'apex-granite',
    number: '03',
    title: 'Apex Granite & Interiors',
    niche: 'Architectural Stone & Modular Kitchens',
    tagline: 'Architectural stone, tile & modular kitchen showcase built for builders & homeowners.',
    description:
      'Built to position a regional stone & surface supplier as an architectural partner—featuring high-res slab galleries, finish specs, and instant contractor quote requests.',
    rationale:
      'Architects and homeowners need technical slab thickness, finish specs, and yard availability at a glance without digging through PDFs.',
    challenge: 'Serving both B2B builders and residential homeowners in one unified showcase.',
    solution: 'Dual-track Natural Stone & Modular Kitchen specification cards with instant sample requests.',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'SEO Architecture'],
    url: 'apexsurfaces.co',
    speedScore: 98,
    deliveryDays: 7,
    accentColor: 'sage',
    tags: ['Architecture', 'B2B & Homeowners', 'Quote Engine'],
    features: [
      'Filterable Marble, Quartz & Porcelain Slabs',
      'Modular Kitchen Finish Specification Cards',
      'Direct Architect & Builder Sample Request',
    ],
    outcomeMetric: '65+ qualified builder inquiries per month',
    demoConfig: {
      brandMark: 'APEX GRANITE',
      heroHeadline: 'Architectural Slabs & Bespoke Kitchen Surfaces',
      heroSub: 'Italian marble, bookmatched porcelain, and precision-engineered quartz—ready for site delivery.',
      primaryCta: 'Request Sample Kit',
      secondaryCta: 'Visit Slab Yard',
      location: 'Design District Warehouse #8',
      phone: '+1 (555) 603-7741',
      tabs: [
        {
          label: 'Natural Stone',
          items: [
            { name: 'Calacatta Viola Honed', meta: '20mm Slab • Bookmatched Pair', priceOrInfo: 'Trade & Retail', badge: 'In Yard' },
            { name: 'Nero Marquina Satin', meta: '20mm / 30mm • Vanity & Island Grade', priceOrInfo: '42 Slabs Ready' },
            { name: 'Taj Mahal Quartzite', meta: 'Leathered Finish • Heat Resistant', priceOrInfo: 'Trade & Retail' },
          ],
        },
        {
          label: 'Modular Kitchens',
          items: [
            { name: 'Matte Obsidian Acrylic', meta: 'Anti-Fingerprint • Blum Hardware', priceOrInfo: 'Custom Quote', badge: 'Popular' },
            { name: 'Fluted Smoked Oak', meta: 'Veneer Island • Integrated LED', priceOrInfo: 'Custom Quote' },
            { name: 'Sintered Stone Countertop', meta: '12mm Zero-Porosity • Outdoor Safe', priceOrInfo: '15-Yr Warranty' },
          ],
        },
      ],
    },
  },
  {
    id: 'lumina-dental',
    number: '04',
    title: 'Lumina Dental & ENT Clinic',
    niche: 'Multi-Specialty Medical Clinic',
    tagline: 'High-trust medical clinic website with doctor profiles, treatment guides & one-tap directions.',
    description:
      'Engineered to reduce patient anxiety and boost appointment confirmations with clear specialist credentials, transparent treatment timelines, and mobile-first directions.',
    rationale:
      'Patients choose clinics based on specialist credibility and ease of reaching reception. Calm typography and clear doctor credentials establish immediate clinical trust.',
    challenge: 'Lowering patient friction for same-week appointments on mobile devices.',
    solution: 'Structured Treatments & Specialists tabs with one-tap Google Maps directions and reception booking.',
    technologies: ['React', 'Tailwind CSS', 'Google Maps', 'Mobile-First QA'],
    url: 'luminaclinic.org',
    speedScore: 100,
    deliveryDays: 7,
    accentColor: 'charcoal',
    tags: ['Healthcare', 'Doctor Profiles', 'One-Tap Maps'],
    features: [
      'Verified Specialist Profiles & Credentials',
      'Patient-Friendly Treatment & Recovery Guides',
      'One-Tap Google Maps & WhatsApp Reception',
    ],
    outcomeMetric: '99/100 mobile usability & 2x direct bookings',
    demoConfig: {
      brandMark: 'LUMINA CLINIC',
      heroHeadline: 'Gentle, Precision Dental & ENT Care',
      heroSub: 'Board-certified specialists, digital 3D diagnostics, and same-week appointments for the whole family.',
      primaryCta: 'Book Appointment',
      secondaryCta: 'Get Directions',
      location: 'Medical Plaza, 3rd Floor',
      phone: '+1 (555) 419-2200',
      tabs: [
        {
          label: 'Treatments',
          items: [
            { name: 'Digital Smile Design & Veneers', meta: '2 Visits • Painless 3D Scan', priceOrInfo: 'Consult Open', badge: 'Featured' },
            { name: 'Microscopic Root Canal', meta: 'Single-Sitting • Zero-Pain Protocol', priceOrInfo: 'Same-Day Slot' },
            { name: 'Endoscopic Sinus & ENT Care', meta: 'Minimally Invasive • Pediatric & Adult', priceOrInfo: 'Specialist Care' },
          ],
        },
        {
          label: 'Specialists',
          items: [
            { name: 'Dr. Elena Rostova, DDS', meta: 'Prosthodontics • 14 Yrs Experience', priceOrInfo: 'Mon–Sat', badge: 'Lead' },
            { name: 'Dr. Marcus Chen, MD', meta: 'ENT & Head-Neck Surgeon', priceOrInfo: 'Tue–Sat' },
            { name: 'Dr. Priya Nair, MDS', meta: 'Endodontics & Micro-Dentistry', priceOrInfo: 'Mon–Fri' },
          ],
        },
      ],
    },
  },
];

export const processSteps: ProcessStep[] = [
  {
    days: 'Day 1–2',
    phase: '01 / Foundation',
    title: 'Strategy & Wireframe',
    description:
      'We align on your brand positioning, target customer objections, page architecture, and high-contrast visual direction.',
    deliverables: ['Conversion Copywriting', 'Page Wireframe', 'Visual Direction'],
  },
  {
    days: 'Day 3–5',
    phase: '02 / Engineering',
    title: 'Design & Full Build',
    description:
      'Your responsive pages, product or service catalog, WhatsApp/contact flows, and foundational on-page SEO are built in clean code.',
    deliverables: ['Responsive UI Build', 'WhatsApp & Lead Forms', 'On-Page SEO'],
  },
  {
    days: 'Day 6–7',
    phase: '03 / Launch',
    title: 'Speed Test & Launch',
    description:
      'Rigorous mobile QA, Lighthouse speed tuning, custom domain connection, Google Maps/Analytics setup, and full handover.',
    deliverables: ['98+ Speed Optimization', 'Domain & SSL Setup', 'Full Ownership'],
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Landing Page',
    delivery: '4-Day Delivery',
    price: '$390',
    description: 'Ideal for local clinics, solo practitioners, or single-offer campaigns needing immediate credibility.',
    features: [
      'Single high-converting landing page',
      'Mobile-first responsive layout',
      'WhatsApp, Call & Lead Capture CTA',
      'Google Maps embed & basic SEO',
      '98+ Lighthouse speed optimization',
    ],
    ctaText: 'Order Starter on Fiverr',
  },
  {
    id: 'business',
    name: '7-Day Business Website',
    delivery: '7-Day Delivery',
    price: '$790',
    popular: true,
    description: 'Built for showrooms, clinics, and growing service brands ready to look like the market leader.',
    features: [
      'Up to 5 custom-designed pages',
      'Interactive service or product catalog',
      'WhatsApp concierge & booking integration',
      'Google Maps, Analytics & on-page SEO',
      'Custom motion & mobile QA testing',
      'Full source code & domain handover',
    ],
    ctaText: 'Book 7-Day Build on Fiverr',
  },
  {
    id: 'complete',
    name: 'Complete Brand & Catalog Site',
    delivery: '7–10 Day Delivery',
    price: '$1,290',
    description: 'For established showrooms and multi-location brands needing advanced filtering and bespoke interactions.',
    features: [
      'Up to 10 custom pages & case studies',
      'Advanced collection filtering & booking',
      'Custom Framer Motion micro-interactions',
      'Multi-branch store locator & schema SEO',
      'Priority 1-on-1 support & launch training',
    ],
    ctaText: 'Order Complete on Fiverr',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'How can you design and launch a complete website in just 7 days?',
    answer:
      'I eliminate agency layers—no account managers, no 3-week discovery decks, and no bloated templates. You work directly with the designer and developer using a proven 3-phase sprint (Strategy Days 1–2, Full Build Days 3–5, Speed QA & Launch Days 6–7).',
  },
  {
    question: 'What do you need from me on Day 1 to get started?',
    answer:
      'Just your logo (if you have one), basic business details (services, address, WhatsApp/phone number), and any existing photos or product lists. If you need copywriting polished or structured, I handle that during Days 1–2.',
  },
  {
    question: 'How does ordering and payment work via Fiverr?',
    answer:
      'All projects are booked securely through my Fiverr profile using protected milestones. Your payment is held safely by Fiverr until your website is delivered, tested, and approved by you.',
  },
  {
    question: 'Will my website work smoothly on mobile phones and load fast?',
    answer:
      'Yes. Over 75% of local business traffic comes from mobile search and Instagram/Google Maps. Every site is engineered mobile-first and benchmarked for 95–100 Lighthouse performance scores before handover.',
  },
  {
    question: 'Are there any monthly retainers or hidden fees?',
    answer:
      'Zero retainers. Once launched, you own 100% of your website, domain, and code. I can deploy it on free/low-cost modern hosting (like Vercel or Cloudflare Pages) or your existing host.',
  },
];
