export type Venture = {
  slug: string;
  number: string;
  eyebrow: string;
  sector: string;
  title: string;
  shortTitle: string;
  headline: string;
  intro: string;
  summary: string;
  challenge: string;
  approach: string;
  value: string;
  visualLabel: string;
  visualType: 'ndis' | 'auslan';
  bullets: string[];
  externalDemo?: string;
};

const external = (s: string | undefined) => {
  if (!s) return undefined;
  try {
    const u = new URL(s);
    return ['http:', 'https:'].includes(u.protocol) ? u.toString() : undefined;
  } catch { return undefined; }
};

export const ventures: Venture[] = [
  {
    slug: 'ndis-ai', number: '01', eyebrow: 'Care & Support Services', sector: 'AI for Healthcare',
    title: 'Care Operations AI', shortTitle: 'Care Operations AI',
    headline: 'Less paperwork. More time for care.',
    intro: 'An AI-powered solution that streamlines documentation, compliance and administrative workflows across care and support services.',
    summary: 'Designed for aged care, home care, disability support and other care service providers, our AI solution helps teams manage extensive documentation, organise information and prepare records more efficiently.',
    challenge: 'Care providers face substantial administrative workloads involving service notes, care plans, compliance records and reporting. These repetitive processes consume valuable staff time that could otherwise be dedicated to direct care and support.',
    approach: 'Our solution combines AI-assisted document processing, information extraction, structured drafting and human review to streamline administrative workflows while maintaining appropriate oversight and accountability.',
    value: 'Reduce repetitive paperwork, improve operational efficiency and enable care professionals to focus more time on delivering quality care and support.',
    visualLabel: 'AI-powered care operations and documentation',
    visualType: 'ndis',
    bullets: [ 'Intelligent document processing', 'AI-assisted information extraction and drafting', 'Human review and verification' ],
    externalDemo: external(process.env.NEXT_PUBLIC_NDIS_DEMO_URL),
  },
  {
    slug: 'auslan-ai', number: '02', eyebrow: 'Inclusive Communication', sector: 'AI for Accessibility',
    title: 'Auslan AI', shortTitle: 'Auslan AI',
    headline: 'Technology for More Accessible Communication.',
    intro: 'A ready-to-use AI-powered solution supporting Auslan communication and more inclusive everyday interactions.',
    summary: 'This initiative explores how visual AI technologies may support new experiences for people who use Australian Sign Language (Auslan). The specific product scope and capabilities remain subject to project development.',
    challenge: 'Accessible communication requires careful consideration of users, languages, context, accuracy and the practical environments in which technology is used.',
    approach: 'Investigating appropriate visual interfaces, model capabilities and human-centred design in collaboration with relevant users and stakeholders as the project develops.',
    value: 'Working towards inclusive tools shaped by real communication needs, accessibility principles and responsible testing.',
    visualLabel: 'Auslan experience — video / image placeholder',
    visualType: 'auslan',
    bullets: ['Accessible communication', 'Human-centred design', 'AI research and prototyping'],
    externalDemo: external(process.env.NEXT_PUBLIC_AUSLAN_DEMO_URL),
  },
];

export const getVenture = (slug: string) => ventures.find((v) => v.slug === slug);

export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@nuwa-lab.example';
export const contactIsPlaceholder = contactEmail.endsWith('.example');
