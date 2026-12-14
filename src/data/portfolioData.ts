export interface NavLinkItem {
  id: string;
  label: string;
}

export interface ExplorerProfile {
  id: 'professional' | 'research' | 'academic' | 'achievements';
  name: string;
  tagline: string;
  targetSection: string;
  badge: string;
  gradient: string;
}

export interface UniverseTile {
  id: string;
  title: string;
  subtitle: string;
  count: string;
  targetSection: string;
  highlight: string;
}

export interface TopMomentCard {
  id: string;
  rank: string;
  title: string;
  metric: string;
  detail: string;
  category: string;
}

export interface StoryMilestone {
  phase: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  kind: 'education' | 'research' | 'teaching' | 'industrial';
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score?: string;
  tag: string;
  highlight: string;
}

export interface ResearchProject {
  id: string;
  category: string;
  title: string;
  domain: string;
  description: string;
  highlights: string[];
  visualType: 'condenser' | 'refrigerant' | 'composite' | 'agribot';
}

export interface PublicationItem {
  index: string;
  title: string;
  authors: string;
  journal: string;
  year: string;
  summary: string;
}

export interface TopPickItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  targetSection: string;
}

export interface DevelopmentItem {
  title: string;
  category: string;
  organization: string;
  detail: string;
}

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'universe', label: 'Universe' },
  { id: 'top-moments', label: 'Top Moments' },
  { id: 'story', label: 'Full Story' },
  { id: 'publications', label: 'Library' },
  { id: 'projects', label: 'Projects' },
  { id: 'top-picks', label: 'Top Picks' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  brand: 'ALEXFLIX',
  seriesTag: 'THE PROFESSIONAL EXPERIENCE',
  fullName: 'ALEX ARPUTHANATHAN R',
  degreeTitle: 'Master of Engineering (Thermal Engineering)',
  subtitle: 'THERMAL ENGINEERING | RESEARCHER | EDUCATOR',
  shortIntro:
    'An engineering professional passionate about thermal systems, research, innovation and developing practical engineering solutions.',
  careerObjective:
    'Seeking for an opportunity where I can explore myself with challenging environment, providing brain thrust, resource stimulation, and enhancement of creativity, originality and professionalism.',
  email: 'arputhanathan17@gmail.com',
  mobile: '+91-6382221345',
  telHref: 'tel:+916382221345',
  mailtoHref: 'mailto:arputhanathan17@gmail.com',
  location: 'Valappady, Salem - 636115, Tamil Nadu, India.',
  cityState: 'Salem, Tamil Nadu, India',
  fatherName: 'S/O B. Rajamanickam',
  addressLine1: '262, MP Building, Valappady',
  addressLine2: 'Salem - 636115, TN, India',
  dob: '17/06/1991',
  gender: 'Male',
  nationality: 'Indian',
  languages: ['English', 'Tamil'],
};

export const EXPLORER_PROFILES: ExplorerProfile[] = [
  {
    id: 'professional',
    name: 'Professional Profile',
    tagline: 'Teaching & Research Bio',
    targetSection: 'home',
    badge: 'MAIN BIO',
    gradient: 'from-[#00A8FF] to-[#00345B]',
  },
  {
    id: 'research',
    name: 'Research & Publications',
    tagline: 'Thermal Projects & 4 Papers',
    targetSection: 'publications',
    badge: 'LIBRARY',
    gradient: 'from-[#061521] via-[#00DFFF]/60 to-[#020609]',
  },
  {
    id: 'academic',
    name: 'Academic Journey',
    tagline: 'Ph.D., M.E. (79.6%), B.E. (82.25%)',
    targetSection: 'story',
    badge: 'TIMELINE',
    gradient: 'from-[#00345B] via-[#00A8FF]/70 to-[#020609]',
  },
  {
    id: 'achievements',
    name: 'Achievements',
    tagline: 'GATE 443 · Published Patent',
    targetSection: 'top-moments',
    badge: 'HONORS',
    gradient: 'from-[#9CFF00]/45 via-[#00A8FF]/55 to-[#061521]',
  },
];

export const UNIVERSE_TILES: UniverseTile[] = [
  {
    id: 'education',
    title: 'Education',
    subtitle: 'Ph.D. Anna University · M.E. GCE Salem · B.E. SSMCE',
    count: '5 Milestones',
    targetSection: 'story',
    highlight: '79.6% M.E. · 82.25% B.E.',
  },
  {
    id: 'research',
    title: 'Research',
    subtitle: 'Evaporative Condenser, Refrigerants & Hybrid Composites',
    count: '4 Projects',
    targetSection: 'projects',
    highlight: 'Ph.D. · M.E. · B.E.',
  },
  {
    id: 'teaching',
    title: 'Teaching Experience',
    subtitle: '2 Years and 11 Months at KSR College of Engineering',
    count: '2 Yrs 11 Mos',
    targetSection: 'story',
    highlight: 'KSRCE Faculty',
  },
  {
    id: 'publications',
    title: 'Publications',
    subtitle: '4 Journal Publications from Resume (PDF Pages 2–3)',
    count: '4 Papers',
    targetSection: 'publications',
    highlight: 'Research Library',
  },
  {
    id: 'patents',
    title: 'Patents',
    subtitle: 'Smart Agri Bot for Multi-Crop Harvesting',
    count: '1 Published',
    targetSection: 'projects',
    highlight: 'No. 202441011222 A',
  },
  {
    id: 'achievements',
    title: 'Achievements',
    subtitle: 'GATE Score 443 (2015) & Technical Conferences',
    count: '5 Honors',
    targetSection: 'top-moments',
    highlight: 'GATE 443',
  },
  {
    id: 'certifications',
    title: 'Certifications',
    subtitle: 'ISTE Fluid Mechanics TA, FDPs & Steel Complex Training',
    count: '4 Programmes',
    targetSection: 'top-picks',
    highlight: 'FDPs & ISTE',
  },
];

export const TOP_MOMENTS: TopMomentCard[] = [
  {
    id: 'tm-gate',
    rank: '01',
    title: 'GATE Score 443',
    metric: '2015 Qualification',
    detail: 'Qualified Graduate Aptitude Test in Engineering with an official score of 443 in 2015.',
    category: 'NATIONAL EXAM',
  },
  {
    id: 'tm-patent',
    rank: '02',
    title: 'Published Patent',
    metric: '202441011222 A',
    detail: 'Smart Agri Bot for Multi-Crop Harvesting published as an official Indian patent application.',
    category: 'INNOVATION',
  },
  {
    id: 'tm-research',
    rank: '03',
    title: 'Research Experience',
    metric: '3 Years · GCE Salem',
    detail: 'Three years of thermal engineering research and Ph.D. experimentation at Anna University.',
    category: 'THERMAL LAB',
  },
  {
    id: 'tm-teaching',
    rank: '04',
    title: 'Teaching Experience',
    metric: '2 Yrs 11 Mos · KSRCE',
    detail: 'Delivered mechanical & thermal engineering coursework and student mentorship at KSR College of Engineering.',
    category: 'ACADEMIA',
  },
  {
    id: 'tm-academic',
    rank: '05',
    title: 'Academic Distinction',
    metric: '82.25% B.E. · 79.6% M.E.',
    detail: 'Strong academic record paired with ISTE Fluid Mechanics Teaching Assistantship and FDPs.',
    category: 'SCHOLARSHIP',
  },
];

export const FULL_STORY_TIMELINE: StoryMilestone[] = [
  {
    phase: 'DOCTORAL RESEARCH',
    year: 'Ph.D.',
    title: 'Experimental Analysis on Temperature Distribution in Evaporative Condenser',
    organization: 'Anna University, Chennai',
    description:
      'Doctoral research investigating spatial temperature distribution and heat-mass transfer performance in evaporative condensers.',
    kind: 'research',
  },
  {
    phase: 'RESEARCH TENURE',
    year: '3 Years',
    title: 'Thermal Engineering Researcher',
    organization: 'Government College of Engineering, Salem',
    description:
      'Conducted 3 years of experimental and analytical research in refrigeration, evaporative cooling, and thermal equipment performance.',
    kind: 'research',
  },
  {
    phase: 'TEACHING CAREER',
    year: '2 Yrs 11 Mos',
    title: 'Teaching Faculty',
    organization: 'KSR College of Engineering',
    description:
      'Taught core Mechanical & Thermal Engineering courses, guided laboratories, and participated in Faculty Development Programmes.',
    kind: 'teaching',
  },
  {
    phase: 'MASTER’S DEGREE',
    year: '2015 · 79.6%',
    title: 'M.E. Thermal Engineering',
    organization: 'Government College of Engineering, Salem',
    description:
      'PG Project: Analysis of Mixture of Refrigerant Using CYCLE_D & IMST-ART Software. Qualified GATE 2015 with Score 443.',
    kind: 'education',
  },
  {
    phase: 'BACHELOR’S DEGREE',
    year: '2012 · 82.25%',
    title: 'B.E. Mechanical Engineering',
    organization: 'SSM College of Engineering, Komarapalayam',
    description:
      'UG Project: Analysis of Mechanical Behavior of Hybrid Composite Materials; completed industrial implant training at Steel Complex Limited, Calicut.',
    kind: 'education',
  },
  {
    phase: 'FOUNDATION',
    year: '2006 – 2008',
    title: 'SSLC (79.6%) & HSC (75.75%)',
    organization: 'A.E.T. Hr. Sec. School, Attur',
    description:
      'Built strong analytical fundamentals in mathematics and physical sciences prior to engineering.',
    kind: 'industrial',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    degree: 'Ph.D.',
    institution: 'Anna University, Chennai',
    year: 'Doctoral Research',
    tag: 'DOCTORATE',
    highlight: 'Ph.D. Title: Experimental Analysis on Temperature Distribution in Evaporative Condenser.',
  },
  {
    degree: 'M.E. Thermal Engineering',
    institution: 'Government College of Engineering, Salem',
    year: '2015',
    score: '79.6%',
    tag: 'POSTGRADUATE',
    highlight: 'PG Project: Analysis of Mixture of Refrigerant Using CYCLE_D & IMST-ART Software.',
  },
  {
    degree: 'B.E. Mechanical Engineering',
    institution: 'SSM College of Engineering, Komarapalayam',
    year: '2012',
    score: '82.25%',
    tag: 'UNDERGRADUATE',
    highlight: 'UG Project: Analysis of Mechanical Behavior of Hybrid Composite Materials.',
  },
  {
    degree: 'HSC',
    institution: 'A.E.T. Hr. Sec. School, Attur',
    year: '2008',
    score: '75.75%',
    tag: 'HIGHER SECONDARY',
    highlight: 'Higher Secondary Certificate.',
  },
  {
    degree: 'SSLC',
    institution: 'A.E.T. Hr. Sec. School, Attur',
    year: '2006',
    score: '79.6%',
    tag: 'SECONDARY',
    highlight: 'Secondary School Leaving Certificate.',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'phd-research',
    category: 'PH.D. RESEARCH',
    title: 'Evaporative Condenser Research',
    domain: 'Experimental Analysis on Temperature Distribution in Evaporative Condenser · Anna University',
    description:
      'Experimental doctoral investigation analyzing spatial temperature distribution and heat-and-mass transfer performance across evaporative condenser systems.',
    highlights: ['Anna University, Chennai', 'Thermal Systems', 'Evaporative Condenser'],
    visualType: 'condenser',
  },
  {
    id: 'pg-project',
    category: 'PG PROJECT · M.E. (2015)',
    title: 'Refrigerant Mixture Analysis',
    domain: 'Analysis of Mixture of Refrigerants Using CYCLE_D & IMST-ART · GCE Salem',
    description:
      'Computational thermodynamic cycle modeling and comparative performance evaluation of refrigerant mixtures using CYCLE_D and IMST-ART simulation software.',
    highlights: ['CYCLE_D Software', 'IMST-ART Software', 'GCE Salem'],
    visualType: 'refrigerant',
  },
  {
    id: 'ug-project',
    category: 'UG PROJECT · B.E. (2012)',
    title: 'Hybrid Composite Materials',
    domain: 'Analysis of Mechanical Behavior of Hybrid Composite Materials · SSMCE',
    description:
      'Experimental evaluation of the mechanical characteristics and structural behavior of hybrid composite material configurations.',
    highlights: ['Hybrid Composites', 'Mechanical Testing', 'SSMCE'],
    visualType: 'composite',
  },
  {
    id: 'published-patent',
    category: 'PUBLISHED PATENT · 202441011222 A',
    title: 'Smart Agri Bot Patent',
    domain: 'Smart Agri Bot for Multi-Crop Harvesting · Published Indian Patent',
    description:
      'Published patent invention focused on automated multi-crop harvesting mechanics for practical, field-ready agricultural engineering.',
    highlights: ['Application No. 202441011222 A', 'Published Patent', 'Multi-Crop Harvesting'],
    visualType: 'agribot',
  },
];

export const PUBLICATIONS_PLACEHOLDER: PublicationItem[] = [
  {
    index: 'EPISODE 01',
    title: 'Journal Publication #1 — Awaiting ALEX RESUME.pdf (Pages 2–3)',
    authors: 'Alex Arputhanathan R. (exact author list from PDF Pages 2–3)',
    journal: 'Exact Journal Name from ALEX RESUME.pdf',
    year: 'PDF Page 2–3',
    summary:
      'Slot reserved for verbatim journal publication #1 from Pages 2–3 of ALEX RESUME.pdf without inventing citations.',
  },
  {
    index: 'EPISODE 02',
    title: 'Journal Publication #2 — Awaiting ALEX RESUME.pdf (Pages 2–3)',
    authors: 'Alex Arputhanathan R. (exact author list from PDF Pages 2–3)',
    journal: 'Exact Journal Name from ALEX RESUME.pdf',
    year: 'PDF Page 2–3',
    summary:
      'Slot reserved for verbatim journal publication #2 from Pages 2–3 of ALEX RESUME.pdf without inventing citations.',
  },
  {
    index: 'EPISODE 03',
    title: 'Journal Publication #3 — Awaiting ALEX RESUME.pdf (Pages 2–3)',
    authors: 'Alex Arputhanathan R. (exact author list from PDF Pages 2–3)',
    journal: 'Exact Journal Name from ALEX RESUME.pdf',
    year: 'PDF Page 2–3',
    summary:
      'Slot reserved for verbatim journal publication #3 from Pages 2–3 of ALEX RESUME.pdf without inventing citations.',
  },
  {
    index: 'EPISODE 04',
    title: 'Journal Publication #4 — Awaiting ALEX RESUME.pdf (Pages 2–3)',
    authors: 'Alex Arputhanathan R. (exact author list from PDF Pages 2–3)',
    journal: 'Exact Journal Name from ALEX RESUME.pdf',
    year: 'PDF Page 2–3',
    summary:
      'Slot reserved for verbatim journal publication #4 from Pages 2–3 of ALEX RESUME.pdf without inventing citations.',
  },
];

export const TOP_PICKS: TopPickItem[] = [
  {
    id: 'pick-patent',
    badge: 'FEATURED PATENT',
    title: 'Smart Agri Bot for Multi-Crop Harvesting',
    subtitle: 'Published Patent · Application No. 202441011222 A',
    description:
      'Flagship mechanical innovation automating multi-crop harvesting with field-ready robotics.',
    targetSection: 'projects',
  },
  {
    id: 'pick-phd',
    badge: 'DOCTORAL RESEARCH',
    title: 'Evaporative Condenser Temperature Analysis',
    subtitle: 'Ph.D. Research · Anna University, Chennai',
    description:
      '3 years of thermal laboratory investigation at GCE Salem combined with Anna University doctoral research.',
    targetSection: 'story',
  },
  {
    id: 'pick-gate',
    badge: 'TOP CREDENTIAL',
    title: 'GATE Score 443 & Academic Excellence',
    subtitle: 'M.E. 79.6% · B.E. 82.25% · 2 Yrs 11 Mos KSRCE Teaching',
    description:
      'Blend of national GATE qualification, postgraduate software cycle modeling (CYCLE_D & IMST-ART), and university teaching.',
    targetSection: 'top-moments',
  },
];

export const AREAS_OF_INTEREST = [
  'Thermodynamics',
  'Heat and Mass Transfer',
  'Refrigeration and Air Conditioning',
  'Thermal Engineering',
  'MATLAB / Simulink',
  'CYCLE_D',
  'IMST-ART',
];

export const PROFESSIONAL_DEVELOPMENT: DevelopmentItem[] = [
  {
    title: 'ISTE Fluid Mechanics Workshop',
    category: 'Teaching Assistant',
    organization: 'Indian Society for Technical Education (ISTE)',
    detail: 'Served as Teaching Assistant supporting hands-on Fluid Mechanics workshop sessions.',
  },
  {
    title: 'Faculty Development Programmes (FDPs)',
    category: 'Faculty Development',
    organization: 'Academic & Technical Institutions',
    detail: 'Completed Faculty Development Programmes focused on engineering pedagogy and thermal systems.',
  },
  {
    title: 'National & International Conference Presentations',
    category: 'Conference Papers',
    organization: 'National & International Forums',
    detail: 'Presented original technical research papers across national and international conferences.',
  },
  {
    title: 'Implant Training — Industrial Exposure',
    category: 'Industrial Training',
    organization: 'Steel Complex Limited, Calicut',
    detail: 'Completed industrial implant training observing steel manufacturing and plant operations.',
  },
];
