/**
 * All page copy, taken verbatim from the
 * "IPZOID – Complete Website Content & Development Brief".
 */
import type { ImgKey } from "../lib/images";

export interface Item { icon: string; title: string; text: string }
export interface ServiceBlock {
  id: string; label: string; icon: string; heading: string; paras: string[];
  items: string[]; img: ImgKey; alt: string; note?: string;
}

/* ------------------------------------------------------------------ HOME */
export const home = {
  seo: {
    title: "IPZOID – Legal Consultancy, IPR & Trademark Services",
    description:
      "IPZOID provides intellectual property, trademark, patent, corporate legal, data protection, privacy and ISO compliance consultancy services to businesses in India and international markets.",
  },
  hero: {
    eyebrow: "IPR and Legal Consultancy",
    lines: ["Protecting Ideas.", "Empowering Businesses."],
    accent: "Redefining Legal Care.",
    /** Both brief paragraphs merged into one, sized to run three lines on desktop. */
    para: "Your business deserves the right protection, strategic guidance and confidence to grow. IPZOID provides IP, corporate legal, data protection and compliance solutions in India and international markets.",
  },
  intro: {
    eyebrow: "Who We Are",
    heading: "Legal Expertise. Business Understanding. Strategic Protection.",
    paras: [
      "IPZOID is an IPR and legal consultancy focused on helping businesses protect their intellectual assets, manage legal requirements and strengthen their compliance practices.",
      "We support organisations through practical legal documentation, intellectual property services, data protection advisory and regulatory compliance assistance.",
      "Our approach combines legal understanding with business-oriented solutions to address the evolving needs of modern businesses.",
    ],
  },
  services: {
    eyebrow: "Our Core Services",
    heading: "Comprehensive Legal and Intellectual Property Solutions",
    items: [
      { icon: "verified", title: "Intellectual Property Rights (IPR)", text: "Protect and manage your valuable intellectual assets through trademark, patent, copyright, industrial design and IP portfolio services.", href: "/intellectual-property", img: "signing" as ImgKey, alt: "Signing intellectual property documents" },
      { icon: "contract", title: "Corporate and Commercial Legal Services", text: "Build stronger business relationships with professionally structured contracts, agreements, legal documentation and commercial legal support.", href: "/corporate-legal", img: "handshake" as ImgKey, alt: "Business partners shaking hands" },
      { icon: "shield_lock", title: "Data Protection and Privacy", text: "Navigate data protection requirements through privacy documentation, regulatory assessments, data processing agreements and privacy compliance support.", href: "/data-protection", img: "datacenter" as ImgKey, alt: "Professionals in a secure data centre" },
      { icon: "fact_check", title: "ISO and Regulatory Compliance", text: "Strengthen organisational processes through ISO management system documentation, audit preparation and compliance support.", href: "/iso-compliance", img: "tabletCharts" as ImgKey, alt: "Compliance metrics on a tablet" },
      { icon: "public", title: "International IP Support", text: "Manage intellectual property requirements across jurisdictions through international filing coordination and portfolio management support.", href: "/intellectual-property#international", img: "earth" as ImgKey, alt: "Earth at night showing global connectivity" },
      { icon: "rocket_launch", title: "Startup and Business Legal Support", text: "Build a strong legal foundation through business documentation, intellectual property protection and ongoing legal support.", href: "/corporate-legal#startup", img: "brainstorm" as ImgKey, alt: "Startup team planning at a whiteboard" },
    ],
  },
  why: {
    eyebrow: "Why Choose IPZOID?",
    heading: "A Practical Approach to Legal and Business Protection",
    items: [
      { icon: "hub", title: "Integrated Legal and IPR Support", text: "Multiple business legal requirements under one consultancy." },
      { icon: "trending_up", title: "Business-Oriented Solutions", text: "Practical support aligned with business objectives." },
      { icon: "lightbulb", title: "Intellectual Property Focus", text: "Assistance in protecting and managing valuable intellectual assets." },
      { icon: "policy", title: "Privacy and Compliance Awareness", text: "Support for evolving legal and regulatory requirements." },
      { icon: "travel_explore", title: "International Perspective", text: "Assistance with cross-border IP and privacy matters." },
      { icon: "handshake", title: "Long-Term Support", text: "Solutions designed around ongoing business requirements." },
    ] as Item[],
  },
  industries: {
    eyebrow: "IPZOID",
    heading: "Industries We Support",
    intro: "We work with businesses across diverse sectors, including:",
    items: [
      { icon: "terminal", title: "Information Technology and Software", img: "code" as ImgKey },
      { icon: "cloud", title: "SaaS and Technology Startups", img: "designScreen" as ImgKey },
      { icon: "precision_manufacturing", title: "Manufacturing and Engineering", img: "engineering" as ImgKey },
      { icon: "medical_services", title: "Healthcare and Pharmaceuticals", img: "doctor" as ImgKey },
      { icon: "shopping_cart", title: "E-commerce and Retail", img: "cardPay" as ImgKey },
      { icon: "school", title: "Education and EdTech", img: "library" as ImgKey },
      { icon: "restaurant", title: "Food and Consumer Products", img: "food" as ImgKey },
      { icon: "science", title: "Research and Development", img: "pipette" as ImgKey },
      { icon: "groups", title: "Consulting and Professional Services", img: "collab" as ImgKey },
      { icon: "sailing", title: "International Trade and Business Services", img: "port" as ImgKey },
    ],
  },
  approach: {
    eyebrow: "Our Approach",
    heading: "Understanding Your Business. Addressing Your Legal Needs.",
    steps: [
      { title: "Understand", text: "We understand your business, requirements and objectives." },
      { title: "Assess", text: "We identify relevant legal, IP and compliance requirements." },
      { title: "Plan", text: "We develop an appropriate service approach." },
      { title: "Support", text: "We assist with documentation, filings, reviews and implementation." },
      { title: "Continue", text: "We provide ongoing support based on the agreed engagement." },
    ],
  },
  cta: {
    heading: "Let's Protect What You Build.",
    text: "Whether you are launching a startup, expanding your business or managing an established organisation, IPZOID can help you address your legal and intellectual property requirements.",
    primary: { label: "Get in Touch", href: "/contact" },
    secondary: { label: "Discuss Your Requirements", href: "/contact#enquiry" },
  },
};

/** Keywords for the marquee strip — every term appears in the brief. */
export const marquee = [
  "Trademark", "Patent", "Copyright", "Industrial Design", "IP Portfolio Management",
  "DPDP Act, 2023", "GDPR", "CCPA / CPRA", "PIPEDA", "ISO 9001", "ISO/IEC 27001",
  "ISO/IEC 27701", "Contract Drafting and Review", "WIPO and Madrid System",
];

/* ------------------------------------------------------------------ ABOUT */
export const about = {
  seo: {
    title: "About IPZOID – Intellectual Property & Legal Consultancy",
    description: "IPZOID is an intellectual property and legal consultancy providing professional support to businesses, entrepreneurs, startups and organisations.",
  },
  hero: { crumb: "About Us", title: "About IPZOID", tagline: "Redefining Legal Care Through Practical, Business-Focused Solutions." },
  who: {
    heading: "Who We Are",
    paras: [
      "IPZOID is an intellectual property and legal consultancy providing professional support to businesses, entrepreneurs, startups and organisations.",
      "We focus on helping businesses understand, protect and manage their intellectual property and legal requirements.",
      "Our service areas extend across intellectual property rights, corporate legal documentation, data protection, privacy and management system compliance.",
      "We believe that legal protection should be practical, accessible and aligned with the needs of businesses.",
    ],
  },
  mission: "To provide practical and reliable intellectual property and legal consultancy solutions that help businesses protect their interests, manage legal responsibilities and pursue sustainable growth.",
  vision: "To become a trusted legal and intellectual property consultancy supporting businesses in India and international markets through professional expertise, innovation and a client-focused approach.",
  values: [
    { icon: "verified_user", title: "Integrity", text: "Maintaining professional standards, transparency and ethical practices." },
    { icon: "person_check", title: "Client Focus", text: "Understanding individual business requirements and delivering relevant support." },
    { icon: "lock", title: "Confidentiality", text: "Respecting the confidentiality of client information and business interests." },
    { icon: "workspace_premium", title: "Professional Excellence", text: "Maintaining quality and diligence in legal and compliance-related work." },
    { icon: "emoji_objects", title: "Innovation", text: "Adapting to evolving business, technology and regulatory environments." },
  ] as Item[],
  expertise: {
    intro: "IPZOID focuses on the following professional service areas:",
    items: [
      "Intellectual Property Rights and Portfolio Management",
      "Trademark and Patent Services",
      "Corporate and Commercial Legal Documentation",
      "Data Protection and Privacy Compliance",
      "ISO Management System Compliance Support",
      "International IP and Regulatory Coordination",
    ],
  },
  cta: {
    heading: "Your Business. Your Ideas. Your Legal Protection.",
    text: "At IPZOID, we aim to make legal and intellectual property support more understandable, structured and accessible for businesses.",
    primary: { label: "Contact IPZOID", href: "/contact" },
  },
};

/* ------------------------------------------------------------------ IPR */
export const ipr = {
  seo: {
    title: "Trademark, Patent & Intellectual Property Services – IPZOID",
    description: "IPZOID provides intellectual property consultancy and filing support to help businesses identify, protect and manage their IP assets.",
  },
  hero: {
    crumb: "Intellectual Property Rights",
    title: "Intellectual Property Rights Services",
    tagline: "Protect Your Ideas. Secure Your Brand. Manage Your Intellectual Assets.",
    paras: [
      "Your intellectual property represents the creativity, identity, innovation and commercial value of your business. Protecting these assets is essential to maintaining your competitive advantage.",
      "IPZOID provides intellectual property consultancy and filing support to help businesses identify, protect and manage their IP assets.",
    ],
  },
  blocks: [
    { id: "trademark", label: "Trademark Services", icon: "sell", heading: "Protect Your Brand Identity",
      paras: ["A trademark distinguishes your products and services from those of other businesses. Appropriate trademark protection helps establish brand identity and safeguard commercial goodwill."],
      items: ["Trademark availability searches", "Trademark clearance and preliminary assessments", "Trademark application filing support", "Trademark classification and specification assistance", "Examination report analysis and response assistance", "Opposition and rectification support", "Trademark renewal and recordal assistance", "Trademark assignment and licensing documentation", "Trademark portfolio management", "International trademark filing coordination"],
      img: "retail", alt: "Branded products at a retail counter" },
    { id: "patent", label: "Patent Services", icon: "lightbulb", heading: "Protect Your Innovation",
      paras: ["Patent protection can help businesses secure rights over eligible inventions and technological developments."],
      items: ["Preliminary patentability assessment", "Patent search coordination", "Patent application preparation and filing coordination", "Patent prosecution support", "Patent portfolio management", "International patent filing coordination", "Patent-related documentation and advisory support"],
      img: "chip", alt: "Close-up of a circuit board representing technological invention",
      note: "Patentability opinions, prosecution and representation will be undertaken within the applicable professional and jurisdictional scope." },
    { id: "copyright", label: "Copyright Services", icon: "copyright", heading: "Protect Your Creative Works",
      paras: ["Copyright protects eligible original creative works and supports the legal protection of content, software and other intellectual creations."],
      items: ["Copyright registration assistance", "Copyright ownership documentation", "Copyright assignment agreements", "Copyright licensing agreements", "Software copyright documentation", "Copyright infringement advisory support"],
      img: "code", alt: "Original software source code on screen" },
    { id: "design", label: "Industrial Design Services", icon: "design_services", heading: "Protect the Appearance of Your Products",
      paras: ["Industrial design protection concerns the visual features of products, subject to applicable legal requirements."],
      items: ["Preliminary design protection assessment", "Design search coordination", "Industrial design application support", "Design filing coordination", "Design portfolio management", "International design protection coordination"],
      img: "engineering", alt: "Engineer developing a product" },
    { id: "portfolio", label: "IP Portfolio Management", icon: "folder_managed", heading: "Manage Your Intellectual Property Strategically",
      paras: ["Effective IP management helps businesses maintain visibility and control over their intellectual assets."],
      items: ["IP portfolio review", "Trademark and patent portfolio tracking", "Renewal and deadline monitoring", "IP ownership documentation", "Assignment and licensing support", "IP record maintenance", "International portfolio coordination"],
      img: "dashboard", alt: "Portfolio tracking dashboard" },
    { id: "international", label: "International IP Services", icon: "public", heading: "Intellectual Property Support Across Borders",
      paras: ["For businesses operating internationally, IP protection requires an understanding of different jurisdictions and filing systems."],
      items: ["WIPO and Madrid System filing coordination", "International trademark portfolio management", "EUIPO filing coordination", "Foreign trademark filing coordination", "International IP documentation", "Coordination with local associates and professionals where required"],
      img: "earth", alt: "Global network of city lights seen from space" },
  ] as ServiceBlock[],
  cta: {
    heading: "Is Your Intellectual Property Protected?",
    text: "Let us help you understand your IP requirements and identify suitable protection strategies.",
    primary: { label: "Request an IP Consultation", href: "/contact?service=Trademark%20Services#enquiry" },
    secondary: { label: "Contact Us", href: "/contact" },
  },
};

/* ------------------------------------------------------------------ DATA PROTECTION */
export const dp = {
  seo: {
    title: "DPDP, GDPR & Data Protection Consultancy – IPZOID",
    description: "IPZOID supports businesses in understanding data protection requirements and developing practical privacy compliance frameworks across DPDP, GDPR, CCPA/CPRA and PIPEDA.",
  },
  hero: {
    crumb: "Data Protection & Privacy",
    title: "Data Protection and Privacy Compliance",
    tagline: "Building Trust Through Responsible Data Protection.",
    paras: [
      "In an increasingly digital business environment, protecting personal data is an important legal, operational and reputational responsibility.",
      "IPZOID supports businesses in understanding data protection requirements and developing practical privacy compliance frameworks.",
    ],
  },
  services: {
    eyebrow: "Our Data Protection Services",
    heading: "Digital Privacy. Regulatory Awareness. Business Confidence.",
    laws: [
      { region: "India", name: "DPDP Act, 2023", icon: "account_balance",
        text: "Support for organisations seeking to understand and implement applicable requirements under India's Digital Personal Data Protection Act, 2023 and associated rules.",
        items: ["DPDP compliance gap assessments", "Personal data mapping support", "Data processing activity reviews", "Privacy notices and consent documentation", "Data retention and deletion policy support", "Data principal rights process documentation", "Data breach response procedures", "Vendor and processor compliance documentation", "Employee privacy awareness support", "DPO and privacy programme advisory support"] },
      { region: "European Union", name: "GDPR", icon: "euro",
        text: "Support for organisations dealing with European personal data protection requirements.",
        items: ["GDPR compliance assessments", "Privacy policy development", "Data Processing Agreements", "Data Protection Impact Assessment support", "Records of Processing Activities documentation", "Data subject rights procedures", "Data breach management documentation", "Vendor and processor privacy reviews", "Privacy governance support"] },
      { region: "United States", name: "CCPA / CPRA", icon: "flag",
        text: "Support for businesses assessing their obligations under applicable California privacy laws.",
        items: ["Privacy compliance assessments", "Consumer privacy notice support", "Data collection and disclosure reviews", "Consumer rights request procedures", "Vendor privacy documentation", "Contractual privacy clause reviews"] },
      { region: "Canada", name: "PIPEDA", icon: "travel_explore",
        text: "Support for organisations reviewing applicable Canadian personal information protection requirements.",
        items: ["Privacy policy review", "Personal information handling assessments", "Consent documentation", "Data protection procedures", "Privacy governance support"] },
    ],
  },
  docs: {
    heading: "Privacy Documentation Services",
    intro: "We assist businesses with developing and reviewing relevant privacy documentation, including:",
    items: [
      { icon: "policy", title: "Privacy Policies" }, { icon: "cookie", title: "Cookie Policies" },
      { icon: "contract", title: "Data Processing Agreements" }, { icon: "share", title: "Data Sharing Agreements" },
      { icon: "assessment", title: "Data Protection Impact Assessment documentation" }, { icon: "history", title: "Data Retention Policies" },
      { icon: "crisis_alert", title: "Data Breach Response Procedures" }, { icon: "badge", title: "Employee Privacy Policies" },
      { icon: "storefront", title: "Vendor Privacy Clauses" }, { icon: "security", title: "Information Security and Privacy Procedures" },
    ],
  },
  dpo: {
    eyebrow: "DPO and Privacy Advisory Support",
    heading: "Privacy Support for Growing Businesses",
    paras: [
      "Businesses may require ongoing privacy oversight as their data processing activities expand.",
      "IPZOID can provide agreed privacy advisory and documentation support, including:",
    ],
    items: ["Privacy programme development", "Compliance tracking", "Privacy risk assessments", "Internal privacy procedures", "Vendor privacy assessments", "Employee awareness documentation", "Ongoing privacy advisory support"],
    note: "Formal statutory DPO appointments will be subject to applicable eligibility, independence and conflict-of-interest requirements.",
  },
  approach: {
    heading: "Our Approach to Privacy Compliance",
    steps: [
      "Understand business operations and personal data processing.",
      "Identify applicable privacy requirements.",
      "Assess documentation and compliance gaps.",
      "Develop appropriate policies and procedures.",
      "Support implementation and ongoing review.",
    ],
  },
  cta: {
    heading: "Make Data Protection Part of Your Business Strategy.",
    text: "Build a more structured approach to privacy and regulatory compliance with IPZOID.",
    primary: { label: "Discuss Privacy Compliance", href: "/contact?service=Data%20Protection%20and%20Privacy#enquiry" },
    secondary: { label: "Contact Us", href: "/contact" },
  },
};

/* ------------------------------------------------------------------ CORPORATE LEGAL & ISO */
export const legal = {
  /** Corporate Legal Services page */
  seo: {
    title: "Corporate Legal Services – IPZOID",
    description: "IPZOID provides corporate legal documentation, commercial agreement support and startup and business legal support.",
  },
  hero: {
    crumb: "Corporate Legal Services",
    title: "Corporate Legal and Compliance Services",
    tagline: "Supporting Business Relationships. Strengthening Legal and Compliance Foundations.",
    paras: [
      "Businesses need clear legal documentation and structured compliance processes to manage commercial relationships and operational responsibilities.",
      "IPZOID provides corporate legal documentation, commercial agreement support and ISO management system compliance assistance.",
    ],
  },
  /** ISO Compliance page */
  isoSeo: {
    title: "ISO Compliance Services – IPZOID",
    description: "IPZOID supports organisations with ISO management system documentation, internal audit preparation and compliance improvement activities, including ISO 9001, ISO/IEC 27001, 27701, 27017, 27018 and 20000-1.",
  },
  isoHero: {
    crumb: "ISO Compliance",
    title: "ISO Management System Compliance Support",
    tagline: "Strengthening Processes. Supporting Compliance.",
    paras: [
      "ISO management system standards provide structured frameworks for organisational processes, quality management, information security and privacy.",
      "IPZOID supports organisations with documentation, internal audit preparation and compliance improvement activities.",
    ],
  },
  corporate: {
    eyebrow: "Corporate and Commercial Legal Services",
    heading: "Clear Documentation. Stronger Business Relationships.",
    groups: [
      { icon: "edit_document", title: "Contract Drafting and Review", items: ["Service Agreements", "Consultancy Agreements", "Vendor Agreements", "Software Development Agreements", "Technology Agreements", "Maintenance and Support Agreements", "Licensing Agreements", "Commercial Agreements"] },
      { icon: "lock", title: "Confidentiality and Business Agreements", items: ["Non-Disclosure Agreements (NDA)", "Memorandum of Understanding (MOU)", "Non-Compete and Non-Solicitation clause reviews, where legally appropriate", "Confidentiality and IP protection clauses", "Data confidentiality provisions"] },
      { icon: "verified", title: "Intellectual Property Agreements", items: ["IP Assignment Agreements", "IP Licensing Agreements", "Software Licensing Agreements", "Technology Transfer Documentation", "Copyright Assignment Agreements", "Trademark Licensing Documentation"] },
      { icon: "description", title: "Other Legal Documentation", items: ["Legal notices and responses", "Contractual risk reviews", "Liability and indemnity clause reviews", "Breach notification provisions", "Dispute resolution clauses", "Legal documentation support for business operations"] },
    ],
  },
  startup: {
    eyebrow: "Startup and Business Legal Support",
    heading: "Build Your Business on a Strong Legal Foundation.",
    intro: "We support startups and growing businesses with:",
    items: ["Founder and business documentation", "Business agreement preparation", "IP ownership documentation", "Confidentiality arrangements", "Vendor and customer contracts", "Legal risk identification", "Ongoing documentation support"],
  },
  iso: {
    eyebrow: "ISO Management System Compliance Support",
    heading: "Strengthening Processes. Supporting Compliance.",
    paras: [
      "ISO management system standards provide structured frameworks for organisational processes, quality management, information security and privacy.",
      "IPZOID supports organisations with documentation, internal audit preparation and compliance improvement activities.",
    ],
    standards: [
      { code: "ISO 9001", name: "Quality Management System", icon: "workspace_premium", items: ["Quality policies and objectives", "Process documentation", "Risk and opportunity records", "Internal audit support", "Corrective action documentation"] },
      { code: "ISO/IEC 27001", name: "Information Security Management System", icon: "security", items: ["ISMS documentation support", "Information security policies", "Risk assessment documentation", "Statement of Applicability support", "Internal audit preparation", "Corrective action support"] },
      { code: "ISO/IEC 27701", name: "Privacy Information Management System", icon: "privacy_tip", items: ["Privacy management documentation", "Privacy roles and responsibilities", "Personal data processing procedures", "Privacy risk documentation", "Internal audit support"] },
      { code: "ISO/IEC 27017", name: "Cloud Security", icon: "cloud_lock", items: ["Cloud security control documentation", "Cloud service security procedures", "Shared responsibility documentation"] },
      { code: "ISO/IEC 27018", name: "Protection of Personal Data in Public Clouds", icon: "cloud_done", items: ["Personal data protection documentation", "Cloud privacy procedures", "Data handling control support"] },
      { code: "ISO/IEC 20000-1", name: "IT Service Management", icon: "settings_suggest", items: ["IT service management documentation", "Service management procedures", "Internal audit preparation", "Continual improvement documentation"] },
    ],
  },
  process: {
    heading: "ISO Compliance Support Process",
    steps: ["Initial assessment", "Gap identification", "Documentation development", "Implementation guidance", "Internal audit preparation", "Corrective action support", "Continual improvement assistance"],
    note: "IPZOID provides consultancy and documentation support. Certification decisions and certificates are issued by appropriately accredited certification bodies, not by IPZOID.",
  },
  cta: {
    heading: "Strengthen Your Business with Better Legal and Compliance Practices.",
    text: "Contact IPZOID to discuss your corporate legal documentation and ISO compliance requirements.",
    primary: { label: "Explore Legal Support", href: "/contact?service=Corporate%20Legal%20Documentation#enquiry" },
    secondary: { label: "Request Compliance Support", href: "/contact?service=ISO%20Compliance#enquiry" },
  },
};

/* ------------------------------------------------------------------ INDUSTRIES */
export const industries = {
  seo: {
    title: "Industries We Serve – IPZOID Legal Consultancy",
    description: "IPZOID provides business-oriented legal and compliance support across diverse sectors, from IT and SaaS to manufacturing, healthcare, e-commerce, education and international business.",
  },
  hero: {
    crumb: "Industries",
    title: "Industry-Focused Legal and IP Solutions",
    tagline: "Understanding Your Industry. Supporting Your Business. Protecting Your Interests.",
    paras: [
      "Every industry faces different intellectual property, contractual, privacy and regulatory requirements.",
      "IPZOID provides business-oriented legal and compliance support across diverse sectors.",
    ],
  },
  items: [
    { icon: "terminal", title: "Information Technology and Software", text: "Support for software development businesses, technology providers and IT organisations.", items: ["Software development agreements", "IP ownership and licensing", "Trademark protection", "Data Processing Agreements", "Privacy documentation", "ISO 27001 and 27701 support"], img: "code" as ImgKey },
    { icon: "cloud", title: "SaaS and Technology Startups", text: "Legal and IP support for businesses building and commercialising digital products.", items: ["SaaS agreements", "Subscription and service terms", "Software licensing", "Trademark protection", "GDPR and DPDP privacy support", "Vendor and customer contracts"], img: "designScreen" as ImgKey },
    { icon: "precision_manufacturing", title: "Manufacturing and Engineering", text: "Support for organisations developing products, processes and industrial technologies.", items: ["Trademark and patent support", "Industrial design protection", "Technology agreements", "IP assignment and licensing", "Vendor agreements", "ISO documentation support"], img: "engineering" as ImgKey },
    { icon: "medical_services", title: "Healthcare and Pharmaceuticals", text: "Support for organisations handling innovation, commercial relationships and personal data.", items: ["Trademark and IP portfolio support", "Confidentiality agreements", "Data privacy documentation", "Vendor agreements", "Compliance documentation"], img: "lab" as ImgKey },
    { icon: "shopping_cart", title: "E-commerce and Retail", text: "Support for businesses building brands and conducting digital commerce.", items: ["Trademark registration support", "Brand protection", "E-commerce terms and conditions", "Privacy and cookie policies", "Vendor and service agreements"], img: "cardPay" as ImgKey },
    { icon: "school", title: "Education and EdTech", text: "Support for educational institutions, online learning platforms and content providers.", items: ["Copyright protection", "Trademark services", "Software licensing", "Content ownership documentation", "Privacy policies", "Data protection support"], img: "library" as ImgKey },
    { icon: "restaurant", title: "Food and Consumer Products", text: "Support for businesses developing and marketing consumer brands.", items: ["Trademark searches and filing", "Brand protection", "Packaging and design protection support", "Distribution agreements", "Licensing documentation"], img: "food" as ImgKey },
    { icon: "groups", title: "Consulting and Professional Services", text: "Support for businesses providing professional, advisory and outsourced services.", items: ["Consultancy agreements", "NDAs", "Service agreements", "IP ownership documentation", "Privacy and data processing documentation"], img: "collab" as ImgKey },
    { icon: "science", title: "Research and Development", text: "Support for organisations creating new products, inventions and technologies.", items: ["Patent-related support", "IP ownership documentation", "Technology transfer agreements", "Research collaboration agreements", "Confidentiality arrangements"], img: "pipette" as ImgKey },
    { icon: "language", title: "International Businesses", text: "Support for businesses managing cross-border intellectual property and legal documentation.", items: ["International trademark coordination", "IP portfolio support", "Cross-border contractual documentation", "GDPR and PIPEDA privacy support", "International legal coordination"], img: "port" as ImgKey },
  ],
  cta: {
    heading: "Let's Understand Your Business Requirements.",
    text: "Whether you are a startup, growing company or established organisation, IPZOID can help you identify relevant legal and intellectual property support.",
    primary: { label: "Contact Our Team", href: "/contact" },
  },
};

/* ------------------------------------------------------------------ CONTACT */
export const contact = {
  seo: {
    title: "Contact IPZOID – Legal & IPR Consultancy",
    description: "Connect with IPZOID to discuss your legal, intellectual property or compliance requirements and explore suitable professional support.",
  },
  hero: {
    crumb: "Contact Us",
    title: "Let's Start a Conversation.",
    tagline: "Have a Legal, Intellectual Property or Compliance Requirement?",
    paras: ["Connect with IPZOID to discuss your business requirements and explore suitable professional support."],
  },
  serviceOptions: ["Trademark Services", "Patent Services", "Copyright and Industrial Design", "IP Portfolio Management", "Corporate Legal Documentation", "Contract Drafting and Review", "Data Protection and Privacy", "DPDP Compliance", "GDPR Compliance", "ISO Compliance", "International IP Support", "Other Enquiry"],
  industryOptions: ["Information Technology and Software", "SaaS and Technology Startups", "Manufacturing and Engineering", "Healthcare and Pharmaceuticals", "E-commerce and Retail", "Education and EdTech", "Food and Consumer Products", "Research and Development", "Consulting and Professional Services", "International Trade and Business Services", "Other"],
  confirmation: "Thank you for contacting IPZOID. Your enquiry has been received. Our team will review your requirements and get in touch through the contact details provided.",
};
