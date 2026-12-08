export type ProjectCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Digital Media'
  | 'Social Platform';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  description: string;
  deliverables: string[];
  impact: string;
  image: string;
  imageAlt: string;
  url?: string;
  urlLabel?: string;
  featured?: boolean;
}

export interface SkillDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  medium: string;
  year: string;
  cameraNote: string;
  caption: string;
  image?: string;
  imageAlt: string;
  span: 'wide' | 'tall' | 'standard';
  isVectorPlate?: boolean;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface SocialChannel {
  id: 'snapchat' | 'facebook' | 'tiktok' | 'youtube' | 'x' | 'instagram';
  platform: string;
  handle: string;
  focus: string;
  url: string;
}

export const SITE_DOMAIN = 'obsaadem.vercel.app';
export const SITE_URL = 'https://obsaadem.vercel.app';
export const CONTACT_EMAIL = 'obsaadem65@gmail.com';

export const HERO_PORTRAIT = {
  src: '/assets/aistudio/file_0000000020b081fd85fa60e8c524de28_32d1cf1e.png',
  alt: 'Personal portrait of Obsa Adem',
};

export const FOCUS_HIGHLIGHTS = [
  {
    value: 'AI & Systems',
    label: 'Intelligent workflows and language-focused innovation',
  },
  {
    value: 'Web Engineering',
    label: 'Fast, responsive, accessible digital products',
  },
  {
    value: 'Digital Media',
    label: 'Visual storytelling, video direction, and publishing',
  },
  {
    value: 'Innovation',
    label: 'Turning creative ideas into meaningful experiences',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence',
    summary:
      'Exploring practical AI tools, prompt architectures, and language-focused interfaces that amplify human creativity and accessibility.',
    capabilities: [
      'Applied LLM Workflows',
      'Multilingual AI Concepts',
      'Generative Media Pipelines',
      'Human-in-the-Loop UX',
    ],
  },
  {
    id: 'web',
    index: '02',
    title: 'Website Development',
    summary:
      'Building responsive, resilient web applications from architecture to pixel-level execution with disciplined performance and accessibility.',
    capabilities: [
      'React & TypeScript Systems',
      'Tailwind CSS Architecture',
      'Interactive Motion Design',
      'SEO & Core Web Vitals',
    ],
  },
  {
    id: 'media',
    index: '03',
    title: 'Digital Media & Direction',
    summary:
      'Directing cohesive visual and editorial narratives across articles, video storytelling, and digital publishing platforms.',
    capabilities: [
      'Creative Art Direction',
      'Video & Content Production',
      'Editorial Publishing',
      'Brand Narrative Systems',
    ],
  },
  {
    id: 'innovation',
    index: '04',
    title: 'Digital Innovation',
    summary:
      'Rapidly prototyping community-focused and creative concepts at the frontier of technology and culture.',
    capabilities: [
      '0-to-1 Concept Prototyping',
      'Community Platform Design',
      'Interactive Experience Labs',
      'Emerging Tech Exploration',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ethiogpt',
    index: '01',
    title: 'ETHIOGPT',
    category: 'Artificial Intelligence',
    year: '2026',
    summary:
      'An AI platform concept focused on Ethiopian languages, especially Afaan Oromoo.',
    description:
      'ETHIOGPT is an artificial intelligence platform concept dedicated to empowering speakers of Ethiopian languages—with a special focus on Afaan Oromoo. Built to bridge modern conversational AI with local linguistic heritage, making knowledge, writing assistance, and intelligent tools more accessible.',
    deliverables: ['AI Platform Concept', 'Afaan Oromoo Focus', 'Web Experience'],
    impact: 'Bringing accessible, culturally grounded AI exploration to Ethiopian language speakers.',
    image: '/src/assets/images/project_ai_workspace_1796737558901.jpg',
    imageAlt: 'Minimalist matte black AI workstation representing ETHIOGPT platform concept',
    url: 'https://www.ethio-gpt-1.vercel.app',
    urlLabel: 'Visit Website',
    featured: true,
  },
  {
    id: 'qalbii-media',
    index: '02',
    title: 'QALBII MEDIA',
    category: 'Digital Media',
    year: '2026',
    summary:
      'A digital media platform for articles, storytelling, and social topics.',
    description:
      'QALBII MEDIA serves as a dedicated publishing space for thoughtful articles, cultural storytelling, and meaningful conversations around social topics—designed to inform, inspire reflection, and share knowledge openly online.',
    deliverables: ['Editorial Publishing', 'Storytelling', 'Social Topics'],
    impact: 'Connecting readers through accessible long-form articles and community-centered media.',
    image: '/src/assets/images/gallery_gold_monolith_1796737558978.jpg',
    imageAlt: 'Architectural light study representing QALBII MEDIA digital publishing platform',
    url: 'https://www.qalbiimedia.blogspot.com',
    urlLabel: 'Visit Website',
    featured: true,
  },
  {
    id: 'kaayyoo-media',
    index: '03',
    title: 'KAAYYOO MEDIA',
    category: 'Digital Media',
    year: '2026',
    summary:
      'Motivational videos, creative storytelling, and digital content.',
    description:
      'KAAYYOO MEDIA is a YouTube-driven creative channel delivering motivational videos, purpose-driven storytelling, and engaging digital content designed to uplift viewers and spark forward-looking ideas.',
    deliverables: ['Video Storytelling', 'Motivational Content', 'YouTube Channel'],
    impact: 'Inspiring audiences with consistent creative video narratives and visual direction.',
    image: '/src/assets/images/project_media_studio_1796737559065.jpg',
    imageAlt: 'Digital media and video production studio representing KAAYYOO MEDIA',
    url: 'https://youtube.com/@kaayyoofmedia-i7j87k?si=WFJEJHB0HT-zcMZe',
    urlLabel: 'Watch on YouTube',
  },
  {
    id: 'love-link',
    index: '04',
    title: 'LOVE LINK',
    category: 'Social Platform',
    year: '2026',
    summary:
      'A social platform concept designed to help people connect and build friendships.',
    description:
      'LOVE LINK is a human-centered social platform concept crafted to encourage authentic connection, welcoming conversations, and meaningful friendships in a calm, intuitive digital environment.',
    deliverables: ['Product Concept', 'Social Experience Design', 'Community Architecture'],
    impact: 'Designed around thoughtful interaction and genuine community connection.',
    image: '/src/assets/images/gallery_kinetic_brass_1796737560471.jpg',
    imageAlt: 'Interlocking obsidian and brushed gold kinetic sculpture representing LOVE LINK',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'plate-monolith',
    title: 'Solstice Monolith',
    medium: 'Architectural Light Study',
    year: '2026',
    cameraNote: '35mm · f/2.8 · ISO 100',
    caption: 'Natural golden-hour geometry cutting across cast basalt planes—a study in restraint and directional contrast.',
    image: '/src/assets/images/gallery_gold_monolith_1796737558978.jpg',
    imageAlt: 'Architectural photograph of dark concrete geometry sliced by a beam of golden light',
    span: 'wide',
  },
  {
    id: 'plate-optics',
    title: 'Anodized Precision',
    medium: 'Documentary Macro',
    year: '2026',
    cameraNote: '50mm Macro · f/1.4 · ISO 200',
    caption: 'Tactile brass engravings and matte optics—honoring physical engineering that inspires clean software.',
    image: '/src/assets/images/gallery_optics_craft_1796737560615.jpg',
    imageAlt: 'Macro photograph of black anodized cinema lens rings with fine brass markings on dark slate',
    span: 'tall',
  },
  {
    id: 'plate-kinetic',
    title: 'Harmonic Brass',
    medium: 'Sculptural Still Life',
    year: '2025',
    cameraNote: '85mm · f/4.0 · Studio Key',
    caption: 'Curved brushed brass layered with volcanic stone, exploring rhythm and weight in digital-physical form.',
    image: '/src/assets/images/gallery_kinetic_brass_1796737560471.jpg',
    imageAlt: 'Matte black and brushed gold sculptural wave resting on dark stone under studio lighting',
    span: 'standard',
  },
  {
    id: 'plate-neural',
    title: 'Obsidian Terminal',
    medium: 'Interface Art Direction',
    year: '2026',
    cameraNote: 'Digital Frame · 16:9',
    caption: 'Atmospheric hardware staging for calm, distraction-free intelligence tools.',
    image: '/src/assets/images/project_ai_workspace_1796737558901.jpg',
    imageAlt: 'Matte black workstation display showing warm gold geometric data lines',
    span: 'standard',
  },
  {
    id: 'plate-cinema',
    title: 'Tungsten Grading Suite',
    medium: 'Media Environment',
    year: '2026',
    cameraNote: '28mm · f/2.0 · ISO 400',
    caption: 'Where cinema optics meet computational color workflows in a quiet acoustic room.',
    image: '/src/assets/images/project_media_studio_1796737559065.jpg',
    imageAlt: 'Dark cinema color-grading room with warm tungsten lighting and camera rig',
    span: 'wide',
  },
  {
    id: 'plate-vector',
    title: 'Golden Ratio Grid No. 06',
    medium: 'Generative Monograph Plate',
    year: '2026',
    cameraNote: 'Vector Edition · 1/1',
    caption: 'Algorithmic line study constructed on harmonic obsidian proportions and hairline gold geometry.',
    imageAlt: 'Minimalist golden geometric harmonic lines on deep obsidian background',
    span: 'standard',
    isVectorPlate: true,
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'quiet-interfaces',
    title: 'Designing Quiet Interfaces in an Age of Endless Noise',
    category: 'Design Engineering',
    date: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Why restraint, typographic clarity, and deliberate whitespace create software people trust—and keep returning to.',
    keyTakeaway:
      'Great digital tools feel calm under pressure; clarity is achieved by removing friction, not adding decoration.',
    paragraphs: [
      'Most modern software competes for attention by shouting. Badges blink, panels compete for hierarchy, and every action is surrounded by secondary chrome. Yet the tools we respect most—whether a finely machined camera lens or a thoughtful web application—share an unmistakable stillness.',
      'In my work across web development and AI interfaces, I treat whitespace and contrast as structural materials. When an interface relies on strong typography, measured spacing, and a single intentional accent color, users immediately understand where to focus without reading instructions.',
      'Designing quietly does not mean stripping away capability. It means placing complexity behind progressive disclosure: clean grids on the surface, rich detail one intentional click away. As artificial intelligence makes generating content effortless, human taste and editorial restraint become the true differentiators.',
    ],
  },
  {
    id: 'cinema-meets-computation',
    title: 'Where Cinema Meets Computation: AI as a Creative Lens',
    category: 'AI & Digital Media',
    date: 'October 2026',
    readTime: '7 min read',
    excerpt:
      'Exploring how filmmakers, digital artists, and developers can use intelligent systems as collaborators without losing authorship.',
    keyTakeaway:
      'AI is most compelling when guided by artistic intent—serving the director’s eye rather than automating taste.',
    paragraphs: [
      'Every leap in media technology—from wet-plate photography to non-linear digital editing—initially sparked anxiety before unlocking entirely new visual languages. Artificial intelligence sits at a similar inflection point today.',
      'The mistake many teams make is treating generative models as vending machines: type a vague sentence, accept whatever arrives. Real creative direction works differently. It demands iteration, lighting discipline, framing awareness, and a clear point of view.',
      'When we pair computational speed with classical media sensibility—understanding how warm rim light shapes contrast, or how pacing governs emotion—AI becomes a remarkable darkroom. It accelerates exploration so creators can spend more energy on meaning and craft.',
    ],
  },
  {
    id: 'architecture-of-speed',
    title: 'The Architecture of Speed: Why Minimalism Wins the Web',
    category: 'Web Development',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'Practical principles for building responsive, SEO-ready websites that feel instantaneous on mobile networks and desktop displays alike.',
    keyTakeaway:
      'Performance is not an engineering afterthought; it is the first impression of craftsmanship.',
    paragraphs: [
      'Before a visitor reads a single headline, they feel how fast your site responds. Layout shifts, sluggish scroll animations, and oversized scripts erode confidence within seconds—especially on mobile devices.',
      'Engineering for speed begins with structural simplicity: semantic HTML, balanced CSS tokens, compositor-friendly animations on transform and opacity, and disciplined asset sizing. Every kilobyte and every animation frame should earn its place.',
      'When technical rigor meets visual elegance, the result feels effortless. The browser disappears, leaving only the story, the work, and an invitation to connect.',
    ],
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'snapchat',
    platform: 'Snapchat',
    handle: '@obsa255938',
    focus: 'Daily moments, quick updates, and behind-the-scenes creative life',
    url: 'https://www.snapchat.com/add/obsa255938?share_id=o2WmOzygJZ4&locale=en-GB',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'oborricha1',
    focus: 'Community conversations, shared articles, and digital updates',
    url: 'https://www.facebook.com/oborricha1',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@obsad3',
    focus: 'Short-form creative stories, tech highlights, and visual clips',
    url: 'https://www.tiktok.com/@obsad3?_r=1&_t=ZS-9C3ZrlGckhl',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: '@kaayyoofmedia-i7j87k',
    focus: 'Kaayyoo Media motivational videos, storytelling, and digital content',
    url: 'https://youtube.com/@kaayyoofmedia-i7j87k?si=WFJEJHB0HT-zcMZe',
  },
  {
    id: 'x',
    platform: 'X (Twitter)',
    handle: '@obsa45074',
    focus: 'Thoughts on technology, artificial intelligence, and future innovation',
    url: 'https://x.com/obsa45074',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@gaarii_yaadi',
    focus: 'Visual inspiration, photography, and creative direction',
    url: 'https://www.instagram.com/gaarii_yaadi?hvrq=dWNmdjRqYWE4NzY3',
  },
];
