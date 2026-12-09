export interface NavItem {
  label: string;
  to: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  category: string;
  accent: string;
  shortDescription: string;
  detailedSummary: string;
  capabilities: string[];
  deliverables: string[];
  workflowSteps: { title: string; detail: string }[];
  layoutVariant: 'split-electric' | 'editorial-navy' | 'bento-lavender' | 'split-coral' | 'minimal-white' | 'wide-cyan';
}

export interface ProductBlueprint {
  slug: string;
  number: string;
  name: string;
  category: string;
  accent: string;
  surfaceTint: string;
  tagline: string;
  description: string;
  architectureNote: string;
  keyModules: string[];
  targetWorkflows: { title: string; detail: string }[];
  previewTabs: {
    id: string;
    label: string;
    panelHeading: string;
    panelNote: string;
    columns: string[];
    rows: { primary: string; secondary: string; state: string; meta: string }[];
  }[];
  mobileHighlights: { label: string; value: string }[];
}

export interface WhyPillar {
  number: string;
  title: string;
  focusLabel: string;
  description: string;
  accent: string;
}

export interface InternshipTrack {
  id: string;
  number: string;
  title: string;
  mode: string;
  durations: string;
  accent: string;
  summary: string;
  topics: string[];
}

export const COMPANY = {
  brandName: 'Code Crafters',
  legalName: 'Code Crafters Services',
  tagline: 'Code.Create.Conquer',
  website: 'https://code-crafter.in/',
  websiteDisplay: 'code-crafter.in',
  logoLight: '/official/logo.jpg',
  logoDark: '/official/logo-footer.png',
  contact: {
    email: 'info@code-crafter.in',
    phones: ['9518396964', '9175376964'],
    addressLine1: 'Second Floor, Office No-209, Mark-1034',
    addressLine2: 'Rajaram Rd, near Sterling Towers, E Ward, Shahupuri',
    cityStatePin: 'Kolhapur, Maharashtra 416001, India',
    fullAddress:
      'Second floor, office no-209, Mark-1034, Rajaram Rd, near Sterling Towers, E Ward, Shahupuri, Kolhapur, Maharashtra 416001, India',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=74.2345%2C16.6935%2C74.2485%2C16.7020&layer=mapnik&marker=16.6977%2C74.2414',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Mark-1034+Rajaram+Rd+near+Sterling+Towers+Shahupuri+Kolhapur+Maharashtra+416001',
  },
  studioAssets: {
    heroPrism: '/src/assets/images/studio_hero_prism_1796272760870.jpg',
    aboutStudio: '/src/assets/images/about_studio_architecture_1796272763147.jpg',
    servicesDesk: '/src/assets/images/services_craft_workspace_1796272763586.jpg',
    internshipLab: '/src/assets/images/internship_learning_lab_1796272764576.jpg',
    careersLounge: '/src/assets/images/careers_team_culture_1796272764915.jpg',
  },
  verifiedPhotos: {
    workshop: {
      src: '/official/bharati-vidyapeeth.jpeg',
      title: 'Workshop Moments',
      location: 'Bharati Vidyapeeth Institute of Management, Kolhapur',
      caption:
        'Hands-on learning session and student workshop moments at Bharati Vidyapeeth Institute of Management, Kolhapur.',
      alt: 'Students and facilitators holding certificates outside Bharati Vidyapeeth Institute of Management, Kolhapur after a hands-on workshop',
    },
    collegeVisit: {
      src: '/official/dyp-visit.jpeg',
      title: 'D.Y. Patil College Visit',
      location: 'Kolhapur, Maharashtra',
      caption:
        'Industrial visits for college students are a valuable educational experience that provides hands-on learning and real-world exposure.',
      alt: 'Code Crafters representatives during an academic interaction with D.Y. Patil College faculty and staff',
    },
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Internship', to: '/internship' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    number: '01',
    name: 'Custom Software Development',
    category: 'Core Engineering',
    accent: '#1E8FD0',
    layoutVariant: 'split-electric',
    shortDescription:
      'High-quality software systems built to streamline operational processes, support team productivity, and grow cleanly alongside your business.',
    detailedSummary:
      'Every business operates with distinct rules, approvals, and reporting rhythms. We architect bespoke desktop, browser, and backend software around your exact workflow instead of forcing your team into rigid templates.',
    capabilities: [
      'Process automation and workflow digitization',
      'Modular backend architecture with Java, Spring Boot, Python, or Node',
      'Database design, reporting, and clean API integrations',
      'Long-term maintainability and post-launch technical support',
    ],
    deliverables: [
      'System architecture blueprint',
      'Production-ready custom application',
      'Role-based operational views',
      'Technical documentation & team onboarding',
    ],
    workflowSteps: [
      { title: 'Requirement Mapping', detail: 'Documenting real operational steps, edge cases, and team roles before code starts.' },
      { title: 'Iterative Engineering', detail: 'Building working milestones with regular review checkpoints and clear communication.' },
      { title: 'Rollout & Support', detail: 'Guided deployment, team walkthroughs, and dependable ongoing support.' },
    ],
  },
  {
    id: 'web-app-building',
    number: '02',
    name: 'Web Application & Website Development',
    category: 'Web Engineering',
    accent: '#53C7D5',
    layoutVariant: 'editorial-navy',
    shortDescription:
      'Custom web applications and responsive business websites crafted around your business requirements for a fast, intuitive, user-friendly experience.',
    detailedSummary:
      'From interactive customer portals and internal web tools to distinctive company websites, we build modern frontend and full-stack web experiences using React, Angular, and structured backend APIs.',
    capabilities: [
      'Custom web application engineering in React & Angular',
      'Responsive multi-page business websites built for clarity and speed',
      'Interactive dashboards, booking portals, and client workflows',
      'Accessible semantic markup and clean SEO foundations',
    ],
    deliverables: [
      'Responsive multi-device web platform',
      'Interactive client-facing UI components',
      'Validated forms and backend API wiring',
      'Cross-browser & mobile quality verification',
    ],
    workflowSteps: [
      { title: 'Information Architecture', detail: 'Structuring pages, routes, and user journeys so visitors act without friction.' },
      { title: 'Frontend & API Build', detail: 'Pairing crisp component engineering with dependable server communication.' },
      { title: 'Performance Tuning', detail: 'Testing across desktop, tablet, and mobile viewports for smooth responsiveness.' },
    ],
  },
  {
    id: 'erp-solutions',
    number: '03',
    name: 'ERP & Business Management Solutions',
    category: 'Enterprise Systems',
    accent: '#0B6BA8',
    layoutVariant: 'bento-lavender',
    shortDescription:
      'Comprehensive ERP solutions tailored to unify departments, streamline daily business operations, and integrate cleanly with your existing systems.',
    detailedSummary:
      'Disconnected spreadsheets slow down growing organizations. Our ERP engineering brings billing, inventory, staff coordination, and operational oversight into one structured platform shaped around how your company operates.',
    capabilities: [
      'Tailored ERP workflows aligned with existing internal processes',
      'Seamless integration with existing business tools and databases',
      'Unified visibility across operations, stock, schedules, and approvals',
      'Multi-department role access and structured operational reporting',
    ],
    deliverables: [
      'Unified ERP control modules',
      'Department-specific operational interfaces',
      'Structured exportable summaries',
      'Dedicated staff training & support handoff',
    ],
    workflowSteps: [
      { title: 'Operational Audit', detail: 'Mapping bottlenecks between departments and identifying integration touchpoints.' },
      { title: 'Modular Configuration', detail: 'Assembling tailored modules in manageable phases so teams adopt smoothly.' },
      { title: 'Integration & Handoff', detail: 'Connecting existing records and supporting daily operational rollout.' },
    ],
  },
  {
    id: 'ui-ux-design',
    number: '04',
    name: 'UI/UX & Interface Systems',
    category: 'Product Design',
    accent: '#53C7D5',
    layoutVariant: 'split-coral',
    shortDescription:
      'Thoughtful interface design and reusable visual systems that make complex software clear, welcoming, and effortless to navigate.',
    detailedSummary:
      'Great engineering deserves equally disciplined visual clarity. We craft structured wireframes, interactive prototypes, and component libraries that keep both public websites and operational software intuitive on every screen.',
    capabilities: [
      'User flow mapping and interactive interface prototyping',
      'Design systems with consistent typography, spacing, and colour hierarchy',
      'Dashboard ergonomics for high-density operational screens',
      'Responsive layouts crafted deliberately for mobile, tablet, and desktop',
    ],
    deliverables: [
      'Interactive screen prototypes',
      'Reusable UI component architecture',
      'Accessible typography & contrast tokens',
      'Developer-ready interface implementation',
    ],
    workflowSteps: [
      { title: 'Journey Discovery', detail: 'Understanding who uses each screen and which actions matter first.' },
      { title: 'Visual Direction', detail: 'Establishing distinctive layout rhythm, hierarchy, and clean interactive feedback.' },
      { title: 'Design-to-Code Fidelity', detail: 'Translating every detail directly into responsive, maintainable frontend code.' },
    ],
  },
  {
    id: 'mobile-responsive-apps',
    number: '05',
    name: 'Mobile-First & Cross-Device Apps',
    category: 'Connected Platforms',
    accent: '#1E8FD0',
    layoutVariant: 'minimal-white',
    shortDescription:
      'Touch-friendly mobile experiences and companion web applications built so teams and customers stay connected away from the desk.',
    detailedSummary:
      'Whether field teams need quick daily check-ins or customers want to place requests from their phone, we design mobile-first interfaces and connected backend APIs that perform reliably on everyday devices.',
    capabilities: [
      'Mobile-first web applications and companion client portals',
      'Touch-friendly navigation and streamlined form journeys',
      'REST API architectures powering desktop and handheld views together',
      'Reliable offline-resilient form and state handling',
    ],
    deliverables: [
      'Touch-optimized mobile interface',
      'Synchronized backend API layer',
      'Consistent cross-device design language',
      'Real-device responsive verification',
    ],
    workflowSteps: [
      { title: 'Mobile Task Prioritization', detail: 'Focusing handheld screens on the fastest high-value tasks first.' },
      { title: 'API & UI Engineering', detail: 'Connecting lightweight mobile screens to your central business database.' },
      { title: 'Field Readiness', detail: 'Testing touch targets, readability, and responsiveness across screen widths.' },
    ],
  },
  {
    id: 'web-hosting',
    number: '06',
    name: 'Reliable Web Hosting',
    category: 'Web Operations',
    accent: '#38CFFF',
    layoutVariant: 'wide-cyan',
    shortDescription:
      'Dependable web hosting setups built to keep your business website accessible, responsive, and running smoothly with minimal downtime.',
    detailedSummary:
      'Your website only delivers value when visitors can reach it smoothly every day. We configure practical, performance-minded web hosting environments paired with responsive technical assistance whenever updates are needed.',
    capabilities: [
      'Consistent website uptime and smooth everyday page delivery',
      'Domain setup, deployment configuration, and routine site upkeep',
      'Performance-oriented static and application web hosting',
      'Direct support from the engineering team that understands your site',
    ],
    deliverables: [
      'Configured production web hosting',
      'Domain & SSL setup guidance',
      'Deployment workflow for clean updates',
      'Responsive ongoing technical support',
    ],
    workflowSteps: [
      { title: 'Environment Sizing', detail: 'Selecting an appropriate web hosting configuration matched to your site traffic.' },
      { title: 'Clean Launch', detail: 'Deploying assets, verifying routes, and confirming fast load times.' },
      { title: 'Ongoing Care', detail: 'Providing direct, reachable technical assistance when your site grows.' },
    ],
  },
];

export const PRODUCT_BLUEPRINTS: ProductBlueprint[] = [
  {
    slug: 'custom-erp-suite',
    number: '01',
    name: 'Unified Business & ERP Suite',
    category: 'Enterprise Operations Blueprint',
    accent: '#1E8FD0',
    surfaceTint: '#E6F3FB',
    tagline: 'One connected command surface for daily operations, inventory movement, and approvals.',
    description:
      'A modular ERP architecture concept built around Code Crafters’ core ERP engineering practice. Designed to replace scattered spreadsheets by connecting operational workflows, stock tracking, and department reporting inside a single clear workspace.',
    architectureNote:
      'Interactive architecture concept demonstrating Code Crafters UI craftsmanship — tailored to each client’s exact operational workflow.',
    keyModules: [
      'Central operational overview with department filtering',
      'Purchase, dispatch, and stock movement registers',
      'Role-based approval queues for managers and staff',
      'Structured daily and monthly summary exports',
    ],
    targetWorkflows: [
      { title: 'Operations Consolidation', detail: 'Bring orders, stock ledgers, and internal handoffs into one source of truth.' },
      { title: 'Existing System Alignment', detail: 'Structured APIs make it straightforward to connect with accounting or legacy records.' },
      { title: 'Custom Field Schemas', detail: 'Every form, status label, and report reflects your industry vocabulary.' },
    ],
    previewTabs: [
      {
        id: 'operations',
        label: 'Operations Queue',
        panelHeading: 'Active Work Orders (Concept Preview)',
        panelNote: 'Sample layout illustrating structured operational workflow views',
        columns: ['Work Ref', 'Department', 'Stage', 'Schedule'],
        rows: [
          { primary: 'WO-1042 · Dispatch Batch', secondary: 'Operations', state: 'In Review', meta: 'Today' },
          { primary: 'WO-1043 · Vendor Restock', secondary: 'Procurement', state: 'Approved', meta: 'Scheduled' },
          { primary: 'WO-1044 · Ledger Sync', secondary: 'Accounts', state: 'Ready', meta: 'Pending Run' },
        ],
      },
      {
        id: 'inventory',
        label: 'Stock Ledger',
        panelHeading: 'Inventory Register (Concept Preview)',
        panelNote: 'Structured tabular view with clear threshold visibility',
        columns: ['Item Code', 'Category', 'Status', 'Unit'],
        rows: [
          { primary: 'SKU-204 · Packaging Units', secondary: 'Consumables', state: 'Healthy', meta: 'Batch A' },
          { primary: 'SKU-318 · Raw Assemblies', secondary: 'Production', state: 'Reorder Soon', meta: 'Store 02' },
          { primary: 'SKU-410 · Spare Kits', secondary: 'Maintenance', state: 'In Stock', meta: 'Store 01' },
        ],
      },
      {
        id: 'approvals',
        label: 'Approvals',
        panelHeading: 'Manager Sign-Offs (Concept Preview)',
        panelNote: 'Transparent step-by-step approval trail for internal teams',
        columns: ['Request', 'Origin', 'Action', 'Priority'],
        rows: [
          { primary: 'REQ-88 · Supplier Onboarding', secondary: 'Procurement', state: 'Awaiting Check', meta: 'Standard' },
          { primary: 'REQ-89 · Shift Schedule Update', secondary: 'Operations', state: 'Verified', meta: 'Routine' },
          { primary: 'REQ-90 · Monthly Summary Lock', secondary: 'Finance', state: 'Ready', meta: 'End of Cycle' },
        ],
      },
    ],
    mobileHighlights: [
      { label: 'Approval Queue', value: 'Tap to review' },
      { label: 'Stock Lookup', value: 'Instant filter' },
      { label: 'Role Access', value: 'Team scoped' },
    ],
  },
  {
    slug: 'operations-inventory-platform',
    number: '02',
    name: 'Inventory & Billing Operations System',
    category: 'Business Management Blueprint',
    accent: '#0B6BA8',
    surfaceTint: '#F4F8FB',
    tagline: 'Clean billing registers, supplier tracking, and daily stock reconciliation in one fast interface.',
    description:
      'Engineered for wholesale, retail, and multi-branch businesses needing crisp daily control over billing entries, vendor statements, and warehouse stock without cluttered legacy menus.',
    architectureNote:
      'Interactive architecture concept illustrating custom inventory and billing screens built on client requirements.',
    keyModules: [
      'Fast keyboard-friendly billing & invoice ledger',
      'Multi-location stock balance tracking',
      'Vendor purchase orders and payment reminders',
      'Printable GST-ready invoice & dispatch layouts',
    ],
    targetWorkflows: [
      { title: 'Zero-Friction Counter Entry', detail: 'Clean keyboard navigation minimizes billing delays during busy hours.' },
      { title: 'Clear Stock Visibility', detail: 'Track inward receipts and outward dispatches with consistent item codes.' },
      { title: 'Branch-Ready Structure', detail: 'Scale from a single store counter to multiple warehouses cleanly.' },
    ],
    previewTabs: [
      {
        id: 'billing',
        label: 'Billing Desk',
        panelHeading: 'Daily Invoice Register (Concept Preview)',
        panelNote: 'Sample workspace demonstrating clean tabular billing design',
        columns: ['Entry Ref', 'Counter', 'Status', 'Mode'],
        rows: [
          { primary: 'INV-512 · Counter Dispatch', secondary: 'Desk 01', state: 'Issued', meta: 'Standard' },
          { primary: 'INV-513 · Wholesale Lot', secondary: 'Desk 02', state: 'Draft', meta: 'Credit Note' },
          { primary: 'INV-514 · Direct Pickup', secondary: 'Desk 01', state: 'Cleared', meta: 'Counter' },
        ],
      },
      {
        id: 'suppliers',
        label: 'Suppliers',
        panelHeading: 'Supplier Purchase Log (Concept Preview)',
        panelNote: 'Unified inward shipment tracking and order matching',
        columns: ['Order Ref', 'Category', 'Delivery', 'Check'],
        rows: [
          { primary: 'PO-901 · Primary Stock', secondary: 'Warehouse', state: 'Received', meta: 'Verified' },
          { primary: 'PO-902 · Seasonal Refill', secondary: 'Branch Desk', state: 'In Transit', meta: 'Scheduled' },
          { primary: 'PO-903 · Packaging Lot', secondary: 'Dispatch', state: 'Queued', meta: 'Pending' },
        ],
      },
    ],
    mobileHighlights: [
      { label: 'Quick Stock Check', value: 'Mobile ready' },
      { label: 'Invoice Preview', value: 'Clean PDF view' },
      { label: 'Daily Summary', value: 'At a glance' },
    ],
  },
  {
    slug: 'workforce-hr-portal',
    number: '03',
    name: 'Workforce & Attendance Workspace',
    category: 'HR & Team Management Blueprint',
    accent: '#38CFFF',
    surfaceTint: '#FFFFFF',
    tagline: 'Structured staff directories, shift rosters, leave approvals, and payroll preparation.',
    description:
      'Designed for growing companies that want clear visibility into attendance logs, leave requests, and team onboarding without heavyweight third-party subscriptions.',
    architectureNote:
      'Interactive architecture concept showing how Code Crafters designs clean workforce portals to client specifications.',
    keyModules: [
      'Central employee directory with department mapping',
      'Daily attendance & shift roster calendar views',
      'Structured leave application & manager approval flow',
      'Monthly payroll input summary exports',
    ],
    targetWorkflows: [
      { title: 'Transparent Leave Workflows', detail: 'Employees request time off cleanly while managers review team coverage.' },
      { title: 'Structured Onboarding', detail: 'Track documents, role access, and orientation milestones in one checklist.' },
      { title: 'Payroll Readiness', detail: 'Consolidate attendance days and adjustments before monthly payroll runs.' },
    ],
    previewTabs: [
      {
        id: 'rosters',
        label: 'Shift Roster',
        panelHeading: 'Department Roster View (Concept Preview)',
        panelNote: 'Sample view illustrating clear shift and role coordination',
        columns: ['Team Unit', 'Shift Block', 'Coverage', 'Coordinator'],
        rows: [
          { primary: 'Engineering Desk', secondary: 'Day Shift', state: 'Scheduled', meta: 'Office A' },
          { primary: 'Client Support', secondary: 'Core Hours', state: 'Assigned', meta: 'Desk B' },
          { primary: 'Operations Team', secondary: 'Split Shift', state: 'Confirmed', meta: 'Floor 02' },
        ],
      },
      {
        id: 'leaves',
        label: 'Leave Queue',
        panelHeading: 'Leave Requests (Concept Preview)',
        panelNote: 'Streamlined review workflow for department leads',
        columns: ['Request ID', 'Type', 'Review', 'Window'],
        rows: [
          { primary: 'LV-201 · Casual Leave', secondary: 'Planned', state: 'Approved', meta: '2 Days' },
          { primary: 'LV-202 · Half Day Request', secondary: 'Personal', state: 'In Review', meta: 'Afternoon' },
          { primary: 'LV-203 · Comp Off', secondary: 'Earned', state: 'Scheduled', meta: '1 Day' },
        ],
      },
    ],
    mobileHighlights: [
      { label: 'Leave Requests', value: 'One-tap review' },
      { label: 'Team Directory', value: 'Fast search' },
      { label: 'Shift Notice', value: 'Clear timeline' },
    ],
  },
  {
    slug: 'service-booking-scheduler',
    number: '04',
    name: 'Appointments, Events & Service Operations',
    category: 'Client Operations Blueprint',
    accent: '#4FB8E8',
    surfaceTint: '#E6F3FB',
    tagline: 'Coordinated calendars, client bookings, staff assignments, and billing for service businesses.',
    description:
      'Adaptable software architecture for event & catering coordinators, salons, training institutes, and service operators who rely on punctual scheduling, resource allocation, and repeat customer records.',
    architectureNote:
      'Interactive architecture concept demonstrating multi-vertical booking and service coordination software built to order.',
    keyModules: [
      'Visual booking calendar with resource conflict checks',
      'Client profile history and custom service packages',
      'Staff assignment lists and preparation checklists',
      'Integrated advance receipt and final settlement tracking',
    ],
    targetWorkflows: [
      { title: 'Zero Double-Bookings', detail: 'Clear slot allocation across rooms, teams, or equipment.' },
      { title: 'Event & Service Checklists', detail: 'Track preparation steps from initial enquiry to final delivery.' },
      { title: 'Tailored Per Vertical', detail: 'Configured cleanly for catering, salons, institutes, or fleet dispatch.' },
    ],
    previewTabs: [
      {
        id: 'schedule',
        label: 'Bookings',
        panelHeading: 'Upcoming Service Slots (Concept Preview)',
        panelNote: 'Sample calendar register for bookings and event preparation',
        columns: ['Booking Ref', 'Service Scope', 'Preparation', 'Slot'],
        rows: [
          { primary: 'BK-411 · Full Service Package', secondary: 'Team Alpha', state: 'Confirmed', meta: 'Morning' },
          { primary: 'BK-412 · Consultation & Plan', secondary: 'Desk 02', state: 'Checked In', meta: 'Midday' },
          { primary: 'BK-413 · Event Coordination', secondary: 'Operations', state: 'Checklist Ready', meta: 'Evening' },
        ],
      },
      {
        id: 'packages',
        label: 'Packages',
        panelHeading: 'Configurable Service Catalog (Concept Preview)',
        panelNote: 'Structured catalog ready for custom pricing and add-ons',
        columns: ['Package', 'Category', 'Duration', 'Availability'],
        rows: [
          { primary: 'Standard Service Tier', secondary: 'Core Offering', state: 'Active', meta: 'Customizable' },
          { primary: 'Full-Day Coordination', secondary: 'Events', state: 'Active', meta: 'Team Assigned' },
          { primary: 'Recurring Member Plan', secondary: 'Retainer', state: 'Active', meta: 'Flexible' },
        ],
      },
    ],
    mobileHighlights: [
      { label: 'Today’s Slots', value: 'Live order' },
      { label: 'Client Notes', value: 'Quick view' },
      { label: 'Staff Tasks', value: 'Checklist sync' },
    ],
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    number: '01',
    title: 'Experience',
    focusLabel: 'Industry Understanding',
    description:
      'We bring practical industry understanding and thoughtful problem-solving to every software engagement, shaping solutions around real business needs.',
    accent: '#1E8FD0',
  },
  {
    number: '02',
    title: 'Products',
    focusLabel: 'Digital-First Solutions',
    description:
      'Our software architecture is crafted to deliver dependable, digital-first systems that help businesses operate cleanly in a connected market.',
    accent: '#38CFFF',
  },
  {
    number: '03',
    title: 'Approach',
    focusLabel: 'Client-Centered Execution',
    description:
      'Effective communication, mutual understanding, and a shared commitment to outcomes ensure every build matches your exact operational requirements.',
    accent: '#0B6BA8',
  },
  {
    number: '04',
    title: 'Pricing',
    focusLabel: 'Cost-Effective Value',
    description:
      'Transparent, competitive pricing structures deliver lasting software craftsmanship without sacrificing code quality or reliability.',
    accent: '#4FB8E8',
  },
  {
    number: '05',
    title: 'Delivery',
    focusLabel: 'Timely Execution',
    description:
      'Structured milestones and disciplined engineering keep every project moving smoothly toward dependable, on-schedule delivery.',
    accent: '#1E8FD0',
  },
  {
    number: '06',
    title: 'Support',
    focusLabel: 'Dedicated Assistance',
    description:
      'Our responsive engineering team stays accessible beyond launch to assist with refinements, updates, and everyday operational questions.',
    accent: '#0B6BA8',
  },
];

export const VERIFIED_TECH_GROUPS = [
  {
    number: '01',
    group: 'Frontend & Web Engineering',
    items: ['React', 'Angular', 'TypeScript', 'HTML5 & CSS3', 'Responsive Web Design'],
  },
  {
    number: '02',
    group: 'Backend & Enterprise Systems',
    items: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'Microservices', 'Python'],
  },
  {
    number: '03',
    group: 'Foundations & Developer Workflow',
    items: ['C', 'C++', 'REST APIs', 'Databases', 'GitHub', 'VS Code', 'DevOps'],
  },
  {
    number: '04',
    group: 'Applied AI & Conversational Bots',
    items: ['Artificial Intelligence', 'Machine Learning', 'NLP', 'ML Algorithms', 'Google Dialogflow Console', 'Microsoft Copilot Studio', 'Bot Making'],
  },
];

export const INTERNSHIP = {
  headline: 'A Structured Internship Program Built for Future Tech Leaders.',
  subheadline: 'Transform Your Dreams into Reality with Practical IT Training.',
  intro:
    'At Code Crafters, we turn your passion for technology into a professional skill set. Our goal is to provide hands-on, practical IT training in Kolhapur that helps you master in-demand tools and ship real projects.',
  quote: 'Your trusted partner in skill development and career growth.',
  highlights: [
    'Experienced Trainers',
    '100% Practical Learning',
    'Live Project Assignments',
    'Job Assessment',
  ],
  pillars: [
    {
      number: '01',
      title: 'Placement Assistance',
      description:
        'Receive resume polishing, mock interviews, and job referral support to strengthen your career readiness.',
      accent: '#1E8FD0',
    },
    {
      number: '02',
      title: 'Live Coding Sessions',
      description:
        'Practice coding daily with tasks, challenges, and guided live sessions to strengthen real problem-solving abilities.',
      accent: '#38CFFF',
    },
    {
      number: '03',
      title: 'Industry Tools Exposure',
      description:
        'Work with GitHub, VS Code, APIs, databases, and more — matching the everyday tools used in software teams.',
      accent: '#0B6BA8',
    },
    {
      number: '04',
      title: 'Mini + Major Projects',
      description:
        'Build multiple mini applications and a final capstone project to demonstrate practical engineering ability in your portfolio.',
      accent: '#4FB8E8',
    },
  ],
  durations: [
    {
      value: '1 Month',
      label: '1 Month',
      summary: 'Focused short-term track for foundational exposure and guided coding practice.',
    },
    {
      value: '3 Months',
      label: '3 Months',
      summary: 'Structured offline track combining core technologies, industry tools, and mini projects.',
    },
    {
      value: '6 Months',
      label: '6 Months',
      summary: 'Extended practical track covering electives, live coding sessions, and major project work.',
    },
    {
      value: '11 Months',
      label: '11 Months',
      summary: 'Comprehensive long-duration track across supporting technologies, electives, and upgraded services.',
    },
  ],
  tracks: [
    {
      id: 'common-supporting',
      number: '01',
      title: 'Common Supporting Technologies',
      mode: 'Offline · Kolhapur Studio',
      durations: '3 / 6 / 11 Months',
      accent: '#1E8FD0',
      summary: 'Core programming fundamentals and modern web interface engineering every developer relies on.',
      topics: ['C', 'C++', 'Web Development', 'Angular', 'React'],
    },
    {
      id: 'elective',
      number: '02',
      title: 'Elective Track (Choose Any One)',
      mode: 'Offline · Kolhapur Studio',
      durations: '3 / 6 / 11 Months',
      accent: '#0B6BA8',
      summary: 'Deep specialization tailored to your target software engineering career path.',
      topics: [
        'AI',
        'Python',
        'DevOps',
        'Angular',
        'Java (JDBC, Hibernate, Spring Boot, Microservices)',
        'Google Dialogflow Console',
      ],
    },
    {
      id: 'upgraded-services',
      number: '03',
      title: 'Upgraded Services Track',
      mode: 'Offline · Kolhapur Studio',
      durations: '3 / 6 / 11 Months',
      accent: '#4FB8E8',
      summary: 'Applied machine learning, language processing, and conversational bot building.',
      topics: [
        'Machine Learning',
        'NLP',
        'ML Algorithms',
        'Microsoft Copilot Studio',
        'Bot Making',
      ],
    },
  ] as InternshipTrack[],
  processSteps: [
    {
      step: '01',
      title: 'Submit Your Enquiry',
      detail: 'Select your preferred duration and track online or visit our Shahupuri, Kolhapur office.',
    },
    {
      step: '02',
      title: 'Orientation & Track Alignment',
      detail: 'Meet our trainers to match your academic background with the right batch schedule and modules.',
    },
    {
      step: '03',
      title: 'Daily Live Coding & Mini Builds',
      detail: 'Hands-on exercises with GitHub, VS Code, APIs, and databases alongside structured guidance.',
    },
    {
      step: '04',
      title: 'Capstone Project & Career Prep',
      detail: 'Deliver a major project, polish your resume, and practice through mock interviews and assessments.',
    },
  ],
  faqs: [
    {
      question: 'What internship durations are available at Code Crafters?',
      answer:
        'Code Crafters offers flexible internship durations of 1 month, 3 months, 6 months, and 11 months depending on your learning goals. Structured offline course tracks are organized around 3, 6, and 11-month schedules.',
    },
    {
      question: 'What practical components are included in the internship program?',
      answer:
        'The program includes live coding sessions, exposure to industry tools such as GitHub, VS Code, APIs, and databases, mini and major capstone projects, and placement assistance including resume polishing, mock interviews, and job referral support.',
    },
    {
      question: 'Which technologies can interns learn across the tracks?',
      answer:
        'Training spans Common Supporting Technologies (C, C++, Web Development, Angular, React), Elective specializations (AI, Python, DevOps, Angular, Java with JDBC, Hibernate, Spring Boot & Microservices, Google Dialogflow Console), and Upgraded Services (Machine Learning, NLP, ML Algorithms, Microsoft Copilot Studio, Bot Making).',
    },
    {
      question: 'Where are offline sessions conducted?',
      answer:
        'Code Crafters is located at Second floor, office no-209, Mark-1034, Rajaram Rd, near Sterling Towers, E Ward, Shahupuri, Kolhapur, Maharashtra 416001. Reach our team at info@code-crafter.in or call 9518396964 / 9175376964 for upcoming batch details.',
    },
  ],
};

export const CAREERS_CULTURE = {
  values: [
    {
      number: '01',
      title: 'Clarity in Communication',
      detail:
        'We believe strong engineering starts with listening carefully—both to the businesses we build for and to every teammate at the table.',
    },
    {
      number: '02',
      title: 'Craft Over Shortcuts',
      detail:
        'Clean structure, thoughtful UX, and maintainable code matter more than quick fixes that create friction later.',
    },
    {
      number: '03',
      title: 'Mentorship & Shared Growth',
      detail:
        'From guiding students through their first live repositories to shipping complex ERP workflows, learning is built into our everyday culture.',
    },
    {
      number: '04',
      title: 'Ownership & Dependability',
      detail:
        'We take pride in meeting commitments, standing behind what we build, and supporting clients reliably after launch.',
    },
  ],
  roleAreas: [
    'Full-Stack / Web Application Development',
    'Java & Enterprise ERP Engineering',
    'Frontend Engineering (React / Angular)',
    'UI/UX & Product Design',
    'Python, AI & Automation Engineering',
    'Technical Training & Mentorship',
  ],
};

export function getProductBySlug(slug: string | undefined): ProductBlueprint | undefined {
  return PRODUCT_BLUEPRINTS.find((item) => item.slug === slug);
}