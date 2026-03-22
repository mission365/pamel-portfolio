import type { PortfolioRecord } from './supabase';

/** Professional portrait in `public/hero-portrait.png` */
const HERO_PORTRAIT_PATH = '/hero-portrait.png';

/** Old template stock URLs in seed / fallback — map to local portrait */
const LEGACY_HERO_IMAGE_SNIPPETS = [
  'images.unsplash.com/photo-1494790108377',
  'images.unsplash.com/photo-1523240795612',
];

function resolveHeroImageUrl(fromMeta: string): string {
  if (!fromMeta) return HERO_PORTRAIT_PATH;
  if (LEGACY_HERO_IMAGE_SNIPPETS.some((s) => fromMeta.includes(s))) {
    return HERO_PORTRAIT_PATH;
  }
  return fromMeta;
}

export type SectionCardData = {
  title: string;
  subtitle?: string;
  meta?: string;
  description?: string;
};

export type PublicPortfolioView = {
  name: string;
  role: string;
  tagline: string;
  about: string;
  email: string;
  phone: string;
  location: string;
  image: string;
  education: SectionCardData[];
  experience: SectionCardData[];
  projects: SectionCardData[];
  researchInterests: string[];
  skills: string[];
  languages: string[];
  achievements: string[];
};

const FALLBACK: PublicPortfolioView = {
  name: 'Pamel Das',
  role: 'EEE Student | Scholarship-Focused Academic Portfolio',
  tagline:
    'Aspiring higher studies candidate building a research-oriented, leadership-backed academic profile for international scholarship opportunities.',
  about:
    'I am an Electrical and Electronic Engineering student with strong interest in academic growth, leadership, and impact-driven initiatives. My target is to pursue higher studies abroad with a fully funded scholarship and build a profile that reflects curiosity, discipline, and long-term research potential.',
  email: 'your-email@example.com',
  phone: '+8801XXXXXXXXX',
  location: 'Bangladesh',
  image: HERO_PORTRAIT_PATH,
  education: [
    {
      title: 'BSc in Electrical and Electronic Engineering',
      subtitle: 'Your University Name',
      meta: 'Expected Graduation: Add here',
      description:
        'Add your CGPA, major focus areas, thesis/research interests, and relevant coursework here.',
    },
    {
      title: 'Higher Secondary Certificate',
      subtitle: 'Your College Name',
      meta: 'Year: Add here',
      description:
        'Add group, GPA, and notable academic achievements if relevant.',
    },
    {
      title: 'Secondary School Certificate',
      subtitle: 'Your School Name',
      meta: 'Year: Add here',
      description: 'Add GPA and any early academic distinctions here.',
    },
  ],
  experience: [
    {
      title: 'Executive Member / Volunteer Role',
      subtitle: 'Eflyers',
      meta: 'Add duration',
      description:
        'Supported student or organizational activities, contributed to team coordination, and helped execute programs with consistency and accountability.',
    },
    {
      title: 'Contributor / Volunteer',
      subtitle: 'Save Bangladesh Football',
      meta: 'Add duration',
      description:
        'Participated in initiative-driven activities, contributed to engagement efforts, and supported mission-focused teamwork.',
    },
    {
      title: 'Leadership / Organizing Role',
      subtitle: 'CUET-related Activities',
      meta: 'Add duration',
      description:
        'Worked in collaborative leadership environments, supported event execution, and developed communication and coordination skills.',
    },
  ],
  projects: [
    {
      title: 'Project Title 1',
      subtitle: 'Academic / Technical Project',
      meta: 'Tech / Tools: Add here',
      description:
        'Describe the problem, your role, methodology, and measurable outcome. This section is very important for professors.',
    },
    {
      title: 'Project Title 2',
      subtitle: 'Research / Design Project',
      meta: 'Tech / Tools: Add here',
      description:
        'Add simulation work, hardware implementation, or research-based exploration here.',
    },
  ],
  researchInterests: [
    'Power Systems',
    'Renewable Energy',
    'Embedded Systems',
    'Signal Processing',
    'Control Systems',
    'AI Applications in Engineering',
  ],
  skills: [
    'C',
    'C++',
    'Python',
    'MATLAB',
    'HTML',
    'CSS',
    'JavaScript',
    'Problem Solving',
    'Presentation',
    'Team Collaboration',
  ],
  languages: ['Bangla', 'English'],
  achievements: [
    "Add scholarships, awards, competition results, dean's list, or recognitions here.",
    'Add conference participation, workshop completion, or certification highlights here.',
    'Add quantified academic or leadership outcomes here only if true.',
  ],
};

function bySortOrder(a: PortfolioRecord, b: PortfolioRecord) {
  return (a.sort_order ?? 0) - (b.sort_order ?? 0);
}

function toCard(r: PortfolioRecord): SectionCardData {
  const dates = [r.start_date, r.end_date].filter(
    (d): d is string => typeof d === 'string' && d.trim() !== ''
  );
  const meta = dates.length ? dates.join(' – ') : undefined;
  return {
    title: r.title,
    subtitle: r.subtitle?.trim() ? r.subtitle : undefined,
    meta,
    description: r.description?.trim() ? r.description : undefined,
  };
}

function metaString(m: Record<string, unknown> | undefined, key: string) {
  const v = m?.[key];
  return typeof v === 'string' && v.trim() ? v.trim() : '';
}

function metaStringArray(m: Record<string, unknown> | undefined, key: string): string[] {
  const v = m?.[key];
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === 'string' && x.trim() !== '');
}

export function buildPublicPortfolio(records: PortfolioRecord[]): PublicPortfolioView {
  if (!Array.isArray(records) || records.length === 0) {
    return FALLBACK;
  }

  const hero = [...records].filter((r) => r.section === 'hero').sort(bySortOrder)[0];
  const aboutRows = [...records].filter((r) => r.section === 'about').sort(bySortOrder);
  const contactRow = [...records].filter((r) => r.section === 'contact').sort(bySortOrder)[0];
  const contactMeta =
    contactRow?.metadata && typeof contactRow.metadata === 'object' && !Array.isArray(contactRow.metadata)
      ? (contactRow.metadata as Record<string, unknown>)
      : undefined;

  const imageFromMeta = metaString(hero?.metadata as Record<string, unknown> | undefined, 'imageUrl');

  const aboutText = aboutRows
    .map((r) => r.description?.trim())
    .filter(Boolean)
    .join('\n\n');

  const education = [...records].filter((r) => r.section === 'education').sort(bySortOrder).map(toCard);
  const experience = [...records].filter((r) => r.section === 'experience').sort(bySortOrder).map(toCard);
  const leadership = [...records].filter((r) => r.section === 'leadership').sort(bySortOrder).map(toCard);
  const experienceCombined = [...experience, ...leadership];

  const certifications = [...records]
    .filter((r) => r.section === 'certifications')
    .sort(bySortOrder)
    .map(toCard);

  const skills = [...records]
    .filter((r) => r.section === 'skills')
    .sort(bySortOrder)
    .map((r) => r.title.trim())
    .filter(Boolean);

  const languages = [...records]
    .filter((r) => r.section === 'languages')
    .sort(bySortOrder)
    .map((r) => {
      const sub = r.subtitle?.trim();
      return sub ? `${r.title.trim()} (${sub})` : r.title.trim();
    })
    .filter(Boolean);

  const aboutMeta =
    aboutRows[0]?.metadata && typeof aboutRows[0].metadata === 'object' && !Array.isArray(aboutRows[0].metadata)
      ? (aboutRows[0].metadata as Record<string, unknown>)
      : undefined;

  const researchFromMeta = metaStringArray(aboutMeta, 'researchInterests');
  const achievementsFromMeta = metaStringArray(aboutMeta, 'achievements');

  return {
    name: hero?.title?.trim() || FALLBACK.name,
    role: hero?.subtitle?.trim() || FALLBACK.role,
    tagline: hero?.description?.trim() || FALLBACK.tagline,
    about: aboutText || FALLBACK.about,
    email: metaString(contactMeta, 'email') || FALLBACK.email,
    phone: metaString(contactMeta, 'phone') || FALLBACK.phone,
    location: metaString(contactMeta, 'address') || metaString(contactMeta, 'location') || FALLBACK.location,
    image: resolveHeroImageUrl(imageFromMeta),
    education: education.length ? education : FALLBACK.education,
    experience: experienceCombined.length ? experienceCombined : FALLBACK.experience,
    projects: certifications.length ? certifications : FALLBACK.projects,
    researchInterests: researchFromMeta.length ? researchFromMeta : FALLBACK.researchInterests,
    skills: skills.length ? skills : FALLBACK.skills,
    languages: languages.length ? languages : FALLBACK.languages,
    achievements: achievementsFromMeta.length ? achievementsFromMeta : FALLBACK.achievements,
  };
}
