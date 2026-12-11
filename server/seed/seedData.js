import bcrypt from 'bcryptjs';
import CompanyProfile from '../models/CompanyProfile.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import Client from '../models/Client.js';
import GalleryItem from '../models/GalleryItem.js';
import AdminUser from '../models/AdminUser.js';

export const companyProfileSeed = {
  singletonKey: 'main',
  companyName: 'Sumrun Infratech Private Limited',
  tagline: 'Engineering reliable infrastructure.',
  sectorsSummary: ['Civil Infrastructure', 'Construction', 'Engineering'],
  heroSubtitle:
    'Executing railway infrastructure, building & structural works, RCC roads, foundations, and retaining structures across India with disciplined engineering and on-time delivery.',
  aboutSummary:
    'Sumrun Infratech Private Limited is an infrastructure and construction company engaged in the execution of civil engineering and infrastructure development projects, based in Varanasi, Uttar Pradesh.',
  aboutExtended:
    'With a focus on railway infrastructure, building and structural works, and civil construction, we deliver reliable, quality-driven and cost-effective solutions. The company is backed by an experienced team, strong project execution capability and a commitment to safety, quality and timely delivery.',
  aboutQuote: 'Engineering reliable infrastructure, built on quality, safety and trust.',
  keyCapabilities: [
    'Railway infrastructure and station works',
    'Building and structural construction',
    'RCC roads and external development',
    'RCC, foundation and earthwork',
    'Retaining walls and ancillary civil works'
  ],
  vision:
    "To establish Sumrun Infratech Private Limited as a trusted infrastructure construction company by contributing to India's railway, industrial and civil infrastructure development.",
  missionIntro:
    'Driven by a commitment to excellence, we focus on delivering infrastructure with quality, transparency and timeliness:',
  missionPoints: [
    'Deliver quality construction within agreed timelines',
    'Maintain transparency and professionalism',
    'Follow applicable engineering and safety standards',
    'Build long-term relationships with clients',
    'Continuously improve execution capabilities and technical expertise'
  ],
  leadership: [
    {
      name: 'Rajat Singh',
      designation: 'Managing Director',
      boardLabel: 'Board of Directors',
      photoUrl: '/images/rajat-singh.png',
      highlights: [
        'Over 6+ years of experience in infrastructure and construction management',
        'Previously served as Projects Head within Isha Power Projects Pvt. Ltd., overseeing multi-site execution',
        'Specialized in project management, operational efficiency, and financial planning',
        'Responsible for site execution, compliance, and risk management across projects'
      ]
    }
  ],
  parentGroup: {
    name: 'Isha Power Projects Pvt. Ltd.',
    description:
      'Sumrun Infratech Private Limited operates under the umbrella of Isha Power Projects Pvt. Ltd., a group with 10 years of experience in railway infrastructure and power projects.',
    yearsExperience: 10,
    verticals: ['Railway Infrastructure Projects', 'Power Projects']
  },
  keyStrengths: [
    {
      number: '01',
      title: 'Experienced and dedicated team',
      detail: 'Site engineers, supervisors, and trade specialists experienced in multi-location civil and railway execution.'
    },
    {
      number: '02',
      title: 'Quality-driven execution',
      detail: 'Strict adherence to structural drawings, reinforcement detailing, concrete grade testing, and workmanship standards.'
    },
    {
      number: '03',
      title: 'Commitment to safety and compliance',
      detail: 'Site-level safety discipline, statutory compliance, and structured risk management across all active work packages.'
    },
    {
      number: '04',
      title: 'Timely project delivery',
      detail: 'Planned resource deployment and milestone monitoring to hand over civil packages within agreed schedules.'
    },
    {
      number: '05',
      title: 'Client-centric, transparent working',
      detail: 'Clear progress reporting, accountable billing practices, and long-term coordination with project stakeholders.'
    }
  ],
  workforce: {
    total: 48,
    quote: 'Skilled professionals. Disciplined execution. Dependable delivery.',
    breakdown: [
      { role: 'Site Engineers', count: 3, code: 'ENG' },
      { role: 'Supervisors', count: 5, code: 'SUP' },
      { role: 'Skilled Labour', count: 15, code: 'SKL' },
      { role: 'Unskilled Labour', count: 25, code: 'GEN' }
    ]
  },
  contact: {
    address: 'Alok Nagar, Varanasi, Uttar Pradesh',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    phone: '+91 9161301111',
    email: 'contact@sumruninfratech.com',
    workingHours: 'Monday – Saturday, 9:00 AM – 6:30 PM IST'
  }
};

export const servicesSeed = [
  {
    slug: 'railway-infrastructure',
    code: 'SRV-01',
    title: 'Railway Infrastructure',
    shortDescription: 'Execution of railway civil works including platforms, station buildings, staff quarters, minor bridges, and drainage.',
    overview:
      'Comprehensive execution of railway civil engineering packages across active operational zones, adhering strictly to railway specifications, site safety protocols, and durability standards.',
    deliverables: [
      'Platforms and station buildings',
      'Staff quarters and service buildings',
      'Retaining walls, minor bridges and drainage'
    ],
    imageUrl: '/images/kolhapur-staff-quarter.jpg',
    displayOrder: 1
  },
  {
    slug: 'building-and-structural',
    code: 'SRV-02',
    title: 'Building & Structural Construction',
    shortDescription: 'Construction of durable residential, institutional, industrial, and utility RCC structures.',
    overview:
      'End-to-end civil construction of multi-story residential quarters, institutional facilities, PWI and service buildings, and industrial utility structures built on verified structural integrity.',
    deliverables: [
      'Residential / institutional buildings',
      'RCC structures',
      'Industrial buildings and utility structures'
    ],
    imageUrl: '/images/mukerian-building.jpg',
    displayOrder: 2
  },
  {
    slug: 'road-and-external-development',
    code: 'SRV-03',
    title: 'Road & External Development',
    shortDescription: 'RCC roads, approach roads, paving, stormwater drainage systems, culverts, and site development.',
    overview:
      'Durable heavy-duty concrete roads and external site infrastructure engineered for reliable load bearing, proper surface grading, and long-term drainage performance.',
    deliverables: [
      'RCC roads and approach roads',
      'Paving and drainage systems',
      'Culverts and site development'
    ],
    imageUrl: '/images/kolhapur-rcc-road.jpg',
    displayOrder: 3
  },
  {
    slug: 'rcc-and-foundation-works',
    code: 'SRV-04',
    title: 'RCC & Foundation Works',
    shortDescription: 'Strong foundations and structural frames covering PCC, RCC foundations, earthwork, excavation, and backfilling.',
    overview:
      'Precision substructure execution including deep excavation, blinding PCC, dense TMT steel reinforcement tying, and monolithic RCC foundations built for demanding civil loads.',
    deliverables: [
      'PCC, RCC and reinforced foundations',
      'Earthwork and excavation',
      'Backfilling'
    ],
    imageUrl: '/images/mukerian-rcc-work.jpg',
    displayOrder: 4
  },
  {
    slug: 'retaining-and-ancillary-works',
    code: 'SRV-05',
    title: 'Retaining & Ancillary Works',
    shortDescription: 'Supporting civil infrastructure including retaining walls, boundary walls, compound development, and allied works.',
    overview:
      'Engineered earth-retaining structures, steel-shuttered RCC boundary walls, compound enclosures, and ancillary site civil works that protect corridors and infrastructure assets.',
    deliverables: [
      'Retaining walls and boundary walls',
      'Compound development',
      'Other civil infrastructure works'
    ],
    imageUrl: '/images/mukerian-retaining-wall.jpg',
    displayOrder: 5
  }
];

export const projectsSeed = [
  {
    slug: 'kolhapur-site-works',
    projectCode: 'SIPL-MH-01',
    title: 'Kolhapur Site Works',
    location: 'Kolhapur',
    state: 'Maharashtra',
    country: 'India',
    status: 'Ongoing',
    sector: 'Railway Infrastructure & Civil Works',
    workPackagesCount: 6,
    workPackages: [
      'Kolhapur Staff Quarter',
      'BVNR Staff Quarter',
      'TWS Works',
      'RCC Road',
      'Retaining Wall',
      'Fabrication Work'
    ],
    summary:
      'Multi-package railway civil infrastructure execution in Kolhapur, Maharashtra encompassing staff quarters at Kolhapur and BVNR, TWS works, rigid RCC roads, retaining walls, and structural fabrication.',
    executionNotes:
      'Executed with dedicated site engineers and resident supervision, maintaining quality control across masonry, reinforced concrete pavements, structural steel fabrication, and finishing packages.',
    coverImage: '/images/kolhapur-staff-quarter.jpg',
    galleryImages: [
      {
        url: '/images/kolhapur-staff-quarter.jpg',
        caption: 'Kolhapur | Staff Quarter'
      },
      {
        url: '/images/kolhapur-rcc-road.jpg',
        caption: 'Kolhapur | RCC Road Work'
      }
    ],
    featured: true,
    displayOrder: 1
  },
  {
    slug: 'mukerian-site-works',
    projectCode: 'SIPL-PB-02',
    title: 'Mukerian Site Works',
    location: 'Mukerian',
    state: 'Punjab',
    country: 'India',
    status: 'Ongoing',
    sector: 'Railway Infrastructure & Structural Works',
    workPackagesCount: 6,
    workPackages: [
      'Station Buildings',
      'Patial Staff Quarter',
      'PWI Building',
      'Retaining Wall',
      'Minor Bridge',
      'RCC Road'
    ],
    summary:
      'Comprehensive railway corridor civil construction in Mukerian, Punjab covering station buildings, Patial staff quarters, PWI service building, heavy RCC retaining walls, minor bridge construction, and RCC approach roads.',
    executionNotes:
      'Simultaneous multi-front site deployment covering heavy TMT reinforcement mats, precision steel shuttering for retaining walls, RCC superstructure frames, and bridge substructure works.',
    coverImage: '/images/mukerian-building.jpg',
    galleryImages: [
      {
        url: '/images/mukerian-rcc-work.jpg',
        caption: 'Mukerian | Reinforcement / RCC Work'
      },
      {
        url: '/images/mukerian-retaining-wall.jpg',
        caption: 'Mukerian | Retaining Wall'
      },
      {
        url: '/images/mukerian-building.jpg',
        caption: 'Mukerian | Building Work'
      }
    ],
    featured: true,
    displayOrder: 2
  }
];

export const clientsSeed = [
  {
    name: 'Isha Power Projects Pvt. Ltd.',
    category: 'Parent Group',
    region: 'Pan-India (Railway & Power Verticals)',
    relationshipType: 'Parent Group & Strategic Umbrella',
    scopeDelivered: ['Railway Infrastructure Projects', 'Power Projects', 'Multi-Site Civil Execution'],
    description:
      'Sumrun Infratech Private Limited operates under the umbrella of Isha Power Projects Pvt. Ltd., drawing on 10 years of established group experience in railway infrastructure and power project execution.',
    displayOrder: 1
  },
  {
    name: 'Railway Civil Infrastructure — Maharashtra Corridor',
    category: 'Railway Sector',
    region: 'Kolhapur, Maharashtra',
    relationshipType: 'Active Multi-Package Execution',
    scopeDelivered: [
      'Kolhapur & BVNR Staff Quarters',
      'TWS Works',
      'RCC Road & Retaining Wall',
      'Fabrication Work'
    ],
    description:
      'Ongoing execution of 06 integrated civil and railway support work packages across the Kolhapur site with dedicated site engineering and quality supervision.',
    displayOrder: 2
  },
  {
    name: 'Railway Station & Corridor Works — Punjab Section',
    category: 'Railway Sector',
    region: 'Mukerian, Punjab',
    relationshipType: 'Active Multi-Package Execution',
    scopeDelivered: [
      'Station Buildings & PWI Building',
      'Patial Staff Quarter',
      'Minor Bridge & Retaining Wall',
      'RCC Road'
    ],
    description:
      'Ongoing delivery of 06 structural, building, bridge, and earth-retaining civil engineering packages across the Mukerian section in Punjab.',
    displayOrder: 3
  },
  {
    name: 'Institutional & Industrial Civil Clients',
    category: 'Civil & Structural',
    region: 'Uttar Pradesh & Regional Corridors',
    relationshipType: 'Civil & Structural Contracting',
    scopeDelivered: [
      'Residential & Institutional Buildings',
      'Industrial & Utility Structures',
      'RCC Foundations & External Development'
    ],
    description:
      'Headquartered in Varanasi, Uttar Pradesh, Sumrun Infratech partners with institutional and industrial project owners for cost-effective, safety-compliant civil construction.',
    displayOrder: 4
  },
  {
    name: 'Power & Ancillary Infrastructure Partners',
    category: 'Industrial & Power',
    region: 'North & West India',
    relationshipType: 'Group Vertical Synergy',
    scopeDelivered: [
      'Substation & Utility Civil Foundations',
      'Boundary & Retaining Walls',
      'Compound Development & Approach Roads'
    ],
    description:
      'Supporting power and industrial infrastructure requirements with earthwork, heavy PCC/RCC foundations, compound development, and access roads.',
    displayOrder: 5
  }
];

export const gallerySeed = [
  {
    title: 'Reinforcement / RCC Work',
    siteName: 'Mukerian',
    state: 'Punjab',
    workType: 'RCC & Foundation',
    caption: 'Mukerian | Reinforcement / RCC Work',
    imageUrl: '/images/mukerian-rcc-work.jpg',
    featuredLarge: true,
    displayOrder: 1
  },
  {
    title: 'Retaining Wall',
    siteName: 'Mukerian',
    state: 'Punjab',
    workType: 'Retaining & Ancillary',
    caption: 'Mukerian | Retaining Wall',
    imageUrl: '/images/mukerian-retaining-wall.jpg',
    featuredLarge: false,
    displayOrder: 2
  },
  {
    title: 'RCC Road Work',
    siteName: 'Kolhapur',
    state: 'Maharashtra',
    workType: 'Road & External Dev.',
    caption: 'Kolhapur | RCC Road Work',
    imageUrl: '/images/kolhapur-rcc-road.jpg',
    featuredLarge: false,
    displayOrder: 3
  },
  {
    title: 'Building Work',
    siteName: 'Mukerian',
    state: 'Punjab',
    workType: 'Building & Structural',
    caption: 'Mukerian | Building Work',
    imageUrl: '/images/mukerian-building.jpg',
    featuredLarge: false,
    displayOrder: 4
  },
  {
    title: 'Staff Quarter',
    siteName: 'Kolhapur',
    state: 'Maharashtra',
    workType: 'Railway Infrastructure',
    caption: 'Kolhapur | Staff Quarter',
    imageUrl: '/images/kolhapur-staff-quarter.jpg',
    featuredLarge: false,
    displayOrder: 5
  }
];

export async function ensureSeedData({ force = false } = {}) {
  if (force) {
    await Promise.all([
      CompanyProfile.deleteMany({}),
      Service.deleteMany({}),
      Project.deleteMany({}),
      Client.deleteMany({}),
      GalleryItem.deleteMany({})
    ]);
  }

  const profileCount = await CompanyProfile.countDocuments();
  if (profileCount === 0) {
    await CompanyProfile.create(companyProfileSeed);
  }

  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany(servicesSeed);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(projectsSeed);
  }

  const clientCount = await Client.countDocuments();
  if (clientCount === 0) {
    await Client.insertMany(clientsSeed);
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    await GalleryItem.insertMany(gallerySeed);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@sumruninfra.com').toLowerCase();
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Sumrun@2026', 10);
    await AdminUser.create({
      name: 'Sumrun Administrator',
      email: adminEmail,
      passwordHash,
      role: 'admin'
    });
  }
}

