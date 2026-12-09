export const BRAND = {
  blue: '#1E8FD0',
  navy: '#0B1F33',
  tagline: 'Code. Create. Conquer.',
};

export const HOME_SERVICES = [
  { icon: 'Globe', name: 'Website Development', text: 'Fast, responsive business websites that look sharp on every screen and turn visitors into enquiries.' },
  { icon: 'LayoutDashboard', name: 'Web Applications', text: 'Portals, dashboards and booking systems built around how your team actually works.' },
  { icon: 'Code2', name: 'Custom Software', text: 'Billing, inventory, HR and workflow software designed for your process, not a generic template.' },
  { icon: 'Smartphone', name: 'Mobile App Development', text: 'Android and iOS apps for customers and field teams, connected to powerful APIs.' },
  { icon: 'Boxes', name: 'ERP & Business Software', text: 'One connected system for stock, sales, purchase, accounts and reporting.' },
  { icon: 'PenTool', name: 'UI/UX Design', text: 'Clean, easy-to-use interfaces and design systems for complex software.' },
  { icon: 'Server', name: 'Web Hosting & Support', text: 'Reliable hosting, security updates and ongoing maintenance after launch.' },
  { icon: 'Megaphone', name: 'Digital Marketing & Branding', text: 'Branding, social media and lead generation to help your business get noticed.' },
] as const;

export const HOME_PRODUCTS = [
  {
    name: 'Jewellery ERP Software',
    tagline: 'Manage Stock. Grow Sales. Build Lasting Relationships.',
    image: '/products/jewellery-erp.png',
    points: ['Inventory & stock management', 'POS sales & billing', 'Purchase & supplier management', 'Customer CRM & loyalty', 'Accounting & GST reports', 'WhatsApp campaigns'],
  },
  {
    name: 'Industrial Employee Attendance & Field Workforce Management',
    tagline: 'Smarter Workforce. Stronger Operations.',
    image: '/products/workforce-management.png',
    points: ['GPS & geofence attendance', 'Selfie + GPS verification', 'Field visits & client sites', 'Machine installation tracking', 'Working hours & overtime', 'Built with Flutter and connected APIs'],
  },
] as const;

export const HOME_INDUSTRIES = [
  'Jewellery & Retail',
  'Manufacturing & Industrial',
  'Education & Training',
  'Healthcare & Clinics',
  'Events & Hospitality',
  'Startups & Local Business',
];

export const HOME_PROCESS = [
  { title: 'Discovery', text: 'We understand your business, your team and your goals.' },
  { title: 'Strategy', text: 'We plan features, screens and a clear roadmap with timelines.' },
  { title: 'Build', text: 'Step-by-step development with regular demos and feedback.' },
  { title: 'Launch & Grow', text: 'Smooth launch, training, support and continuous improvement.' },
];

export const HOME_WHY = [
  { title: 'Local team, global standards', text: 'Based in Shahupuri, Kolhapur, working with clients across Maharashtra, India and overseas.' },
  { title: 'Built for you, not a template', text: 'Every system is shaped around your workflow, vocabulary and reports.' },
  { title: 'Support after launch', text: 'We stay with you for updates, fixes, training and new features.' },
  { title: 'Clear communication', text: 'Simple updates, honest timelines and a team you can actually call.' },
];