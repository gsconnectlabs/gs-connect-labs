import {
  Code2,
  CloudCog,
  Layers,
  Smartphone,
  Globe,
  Headphones,
  AppWindow,
  Sparkles,
  MessageSquareCode,
  Wrench,
  Briefcase,
  Cpu,
  TrendingUp,
  Rocket,
  Building2,
  Network,
  Globe2,
  Mail,
  FolderKanban,
  Handshake,
  LifeBuoy,
} from 'lucide-react'

export const EMAILS = {
  // Primary Spacemail mailbox (administrative only — not promoted publicly)
  primary: 'guru@gsconnectlabs.com',
  // Official public aliases under the primary Spacemail mailbox
  contact: 'contact@gsconnectlabs.com',
  projects: 'projects@gsconnectlabs.com',
  sales: 'sales@gsconnectlabs.com',
  support: 'support@gsconnectlabs.com',
  info: 'info@gsconnectlabs.com',
  careers: 'careers@gsconnectlabs.com',
  billing: 'billing@gsconnectlabs.com',
}

export function buildMailto(address, subject) {
  if (!subject) return `mailto:${address}`
  return `mailto:${address}?subject=${encodeURIComponent(subject)}`
}

export const COMPANY = {
  name: 'GS CONNECT LABS',
  shortName: 'GS Connect Labs',
  tagline: "Your Ideas. Our Engineering. Built for What's Next.",
  positioning: 'Software Engineering & Digital Solutions',
  email: EMAILS.contact,
  adminEmail: EMAILS.primary,
  copyright: '© 2026 GS Connect Labs. All rights reserved.',
}

export const CONTACT_CHANNELS = [
  {
    id: 'general',
    label: 'General Enquiries',
    email: EMAILS.contact,
    subject: 'General Enquiry - GS Connect Labs',
    icon: Mail,
    description: 'General business questions and website contact.',
  },
  {
    id: 'projects',
    label: 'Project Enquiries',
    email: EMAILS.projects,
    subject: 'New Project Enquiry - GS Connect Labs',
    icon: FolderKanban,
    description: 'Custom software development and new project discussions.',
  },
  {
    id: 'sales',
    label: 'Business Enquiries',
    email: EMAILS.sales,
    subject: 'Business Enquiry - GS Connect Labs',
    icon: Handshake,
    description: 'Partnerships, commercial discussions, and service proposals.',
  },
  {
    id: 'support',
    label: 'Technical Support',
    email: EMAILS.support,
    subject: 'Technical Support Request - GS Connect Labs',
    icon: LifeBuoy,
    description: 'Assistance for existing customers and supported products.',
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Industries', href: '#industries' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_COPY = {
  eyebrow: 'Software Engineering & Digital Solutions',
  headline: 'Engineering Digital Experiences That Move Businesses Forward.',
  supporting:
    'We help businesses turn ambitious ideas into practical digital solutions through custom software engineering, enterprise technology and intelligent automation.',
  highlight: 'Engineering Excellence | Business Focus | Digital Innovation',
  additional:
    'From mobile applications and modern web platforms to enterprise contact center solutions and intelligent automation, GS Connect Labs builds technology that helps businesses move forward.',
  primaryCta: 'Discuss Your Project',
  secondaryCta: 'Explore Our Capabilities',
}

export const BUSINESS_PILLARS = [
  {
    id: '01',
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Purpose-built applications and digital experiences designed around your business requirements.',
    scope: 'Web & Mobile Apps · APIs · Internal Tools',
  },
  {
    id: '02',
    icon: CloudCog,
    title: 'Enterprise Technology Services',
    description:
      'Specialised contact center, cloud, IVR and automation engineering for modern business operations.',
    scope: 'Amazon Connect · Cloud · IVR · Integrations',
  },
  {
    id: '03',
    icon: Layers,
    title: 'Digital Products & Micro-SaaS',
    description:
      'Practical digital products designed to simplify everyday workflows and solve meaningful problems.',
    scope: 'Utilities · Micro-SaaS · Offline-First Tools',
  },
]

export const SERVICES = [
  {
    id: 'mobile-app',
    num: '01',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Reliable mobile experiences engineered for performance, usability, and real-world offline scenarios.',
    highlights: [
      'Android applications',
      'Flutter development',
      'Offline-first applications',
      'Business productivity apps',
    ],
  },
  {
    id: 'website-dev',
    num: '02',
    icon: Globe,
    title: 'Website Development',
    description:
      'Clean, fast, and responsive web platforms tailored to represent your brand and serve your users.',
    highlights: [
      'Business websites',
      'Responsive web applications',
      'Landing pages',
      'Progressive Web Apps',
    ],
  },
  {
    id: 'contact-center',
    num: '03',
    icon: Headphones,
    title: 'Contact Center Engineering',
    description:
      'Cloud-native voice and customer engagement workflows built for dependable enterprise operations.',
    highlights: [
      'Amazon Connect',
      'IVR development',
      'Contact flows',
      'Lambda and Lex integrations',
    ],
  },
  {
    id: 'micro-saas',
    num: '04',
    icon: AppWindow,
    title: 'Micro-SaaS Development',
    description:
      'Focused software products built to streamline repetitive workflows and turn ideas into usable tools.',
    highlights: [
      'Business automation',
      'SaaS applications',
      'Workflow management',
      'Subscription-based products',
    ],
  },
  {
    id: 'ai-agents',
    num: '05',
    icon: Sparkles,
    title: 'AI Agent Development',
    description:
      'Practical AI-assisted agents and workflow integrations designed to support teams and save time.',
    highlights: [
      'AI-powered business agents',
      'Workflow automation',
      'AI integrations',
      'Intelligent business solutions',
    ],
  },
  {
    id: 'voice-chatbots',
    num: '06',
    icon: MessageSquareCode,
    title: 'Voice & Chatbot Development',
    description:
      'Conversational self-service experiences connecting customers with clear, helpful automated flows.',
    highlights: [
      'Amazon Lex',
      'Dialogflow',
      'Voice bots',
      'Customer support chatbots',
    ],
  },
]

export const FEATURED_PRODUCTS = [
  {
    id: 'quickvault',
    name: 'QuickVault',
    category: 'Android Productivity',
    status: 'Released',
    statusTone: 'released',
    description:
      'An Android productivity application for saving and accessing frequently used information with ease.',
    mockupType: 'quickvault',
    plateClass: 'bg-[#111B45]',
  },
  {
    id: 'illam-naalkaati',
    name: 'Illam Naalkaati',
    category: 'Offline-First Utility',
    status: 'Development / MVP',
    statusTone: 'mvp',
    description:
      'An offline-first Tamil calendar experience designed for everyday household and cultural reference.',
    mockupType: 'calendar',
    plateClass: 'bg-[#F3EFEA]',
  },
  {
    id: 'upi-qr-pay',
    name: 'UPI QR Pay',
    category: 'Digital Payment Tool',
    status: 'Testing',
    statusTone: 'testing',
    description:
      'A simple UPI QR generation application designed to make digital payment sharing easier.',
    mockupType: 'upi',
    plateClass: 'bg-[#EAF2F4]',
  },
  {
    id: 'careguru',
    name: 'CareGuru',
    category: 'Windows Utility',
    status: 'Development',
    statusTone: 'development',
    description:
      'A Windows utility and device-care assistant project focused on helping users monitor their systems.',
    mockupType: 'careguru',
    plateClass: 'bg-[#ECEFF5]',
  },
]

export const INDUSTRIES_AUDIENCE = [
  {
    code: '01',
    icon: Rocket,
    title: 'Startups & Product Founders',
    description:
      'Turning early concepts into practical MVPs, mobile apps, and focused micro-SaaS products ready for real users.',
  },
  {
    code: '02',
    icon: Building2,
    title: 'Small & Medium Businesses',
    description:
      'Replacing repetitive manual work with dependable websites, custom internal tools, and workflow automation.',
  },
  {
    code: '03',
    icon: Network,
    title: 'Enterprise Technology Teams',
    description:
      'Supporting cloud contact center modernisation, Amazon Connect engineering, IVR flows, and API integrations.',
  },
  {
    code: '04',
    icon: Globe2,
    title: 'International Clients',
    description:
      'Delivering clear English communication, structured engineering execution, and collaborative remote delivery.',
  },
]

export const VALUE_PROPOSITIONS = [
  {
    id: '01',
    icon: Wrench,
    title: 'Practical Engineering',
    description:
      'We focus on maintainable architecture, clean execution, and software built to run reliably day after day — not unnecessary complexity.',
  },
  {
    id: '02',
    icon: Briefcase,
    title: 'Business-Focused Solutions',
    description:
      'Every technical decision starts with the operational goal: reducing manual friction, improving customer clarity, and supporting growth.',
  },
  {
    id: '03',
    icon: Cpu,
    title: 'Modern Technology Stack',
    description:
      'From cross-platform mobile and web frameworks to cloud contact centers and AI tooling, we choose proven tools matched to the job.',
  },
  {
    id: '04',
    icon: TrendingUp,
    title: 'Continuous Innovation',
    description:
      'By building our own digital products alongside client systems, we stay hands-on with emerging patterns in automation and UX.',
  },
]

export const FOOTER_COMPANY_LINKS = [
  { label: 'About Us', href: '#about', type: 'anchor' },
  { label: 'Contact', href: '#contact', type: 'anchor' },
  {
    label: 'General Information',
    email: EMAILS.info,
    href: buildMailto(EMAILS.info, 'General Information Request - GS Connect Labs'),
    type: 'mailto',
  },
  {
    label: 'Careers',
    email: EMAILS.careers,
    href: buildMailto(EMAILS.careers, 'Careers Enquiry - GS Connect Labs'),
    type: 'mailto',
  },
]

export const FOOTER_SERVICES = [
  { label: 'Software Development', href: '#services' },
  { label: 'Enterprise Technology', href: '#services' },
  { label: 'AI & Automation', href: '#services' },
]

export const FOOTER_CONTACT_LINKS = [
  {
    label: 'General',
    email: EMAILS.contact,
    href: buildMailto(EMAILS.contact, 'General Enquiry - GS Connect Labs'),
  },
  {
    label: 'Projects',
    email: EMAILS.projects,
    href: buildMailto(EMAILS.projects, 'New Project Enquiry - GS Connect Labs'),
  },
  {
    label: 'Sales',
    email: EMAILS.sales,
    href: buildMailto(EMAILS.sales, 'Business Enquiry - GS Connect Labs'),
  },
  {
    label: 'Support',
    email: EMAILS.support,
    href: buildMailto(EMAILS.support, 'Technical Support Request - GS Connect Labs'),
  },
  {
    label: 'Billing',
    email: EMAILS.billing,
    href: buildMailto(EMAILS.billing, 'Billing Enquiry - GS Connect Labs'),
  },
]
