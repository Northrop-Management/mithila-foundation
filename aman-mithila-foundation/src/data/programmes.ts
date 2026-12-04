
export type ProgrammeSlug =
  | "healthcare"
  | "education"
  | "child-welfare"
  | "women-welfare"
  | "social-services";

export type ProgrammeSlide = {
  src: string;
  alt: string;
  label: string;
};

export type ProgrammePageContent = {
  accent: string;
  deep: string;
  surface: string;
  heroSurface: string;
  imageShape: string;
  copyOrder: string;
  imageOrder: string;
  galleryLayout: ProgrammeSlug;
  heroCaption: string;
  heroFootnote: string;
  introTitle: string;
  galleryTitle: string;
  galleryDescription: string;
  galleryCallout?: string;
  activitiesTitle: string;
  beneficiaryTitle: string;
  commitmentTitle: string;
  supportingSlides: [ProgrammeSlide, ProgrammeSlide];
  gallerySlides: [ProgrammeSlide, ProgrammeSlide, ProgrammeSlide];
};

export type Programme = {
  slug: ProgrammeSlug;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  heroDescription: string;
  image: string;
  icon: string;
  objectives: string[];
  proposedActivities: string[];
  intendedBeneficiaries: string[];
  approach: string;
};

export const programmes: Programme[] = [
  {
    slug: "healthcare",
    title: "Healthcare & Well-being",
    shortTitle: "Healthcare",
    category: "Health",
    description:
      "Promoting awareness, access to essential health information and community well-being through proposed healthcare initiatives.",
    heroDescription:
      "A healthier community begins with awareness, access to information and support for people who need it.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
    icon: "HeartPulse",
    objectives: [
      "Encourage awareness of preventive healthcare and healthy living.",
      "Promote access to reliable health information.",
      "Support community awareness around hygiene and sanitation.",
      "Explore initiatives that can help underserved communities connect with healthcare resources.",
      "Explore equitable access to preventive, diagnostic and affordable healthcare resources, including mobile services.",
    ],
    proposedActivities: [
      "Health awareness and education sessions.",
      "Community discussions on hygiene, nutrition, sanitation, maternal and child health, and preventive care.",
      "Information-sharing initiatives about available healthcare resources.",
      "Explore community health camps that may include eye and dental checks or vaccination, with qualified providers and required approvals.",
      "Explore partnerships that could connect communities with clinics, hospitals, diagnostic facilities, mobile health services and affordable or subsidised care, subject to professional oversight and required permissions.",
      "Explore appropriate blood-donation activities with authorised blood banks and required approvals.",
    ],
    intendedBeneficiaries: [
      "Individuals from underserved communities.",
      "Families requiring health awareness and information.",
      "Children, women and older people who may benefit from community health education.",
    ],
    approach:
      "The foundation intends to work with qualified healthcare professionals, institutions and community partners. Any clinical, diagnostic, vaccination, blood-donation or health-camp activity would require appropriately authorised providers, professional oversight and applicable permissions.",
  },
  {
    slug: "education",
    title: "Education & Learning",
    shortTitle: "Education",
    category: "Education",
    description:
      "Encouraging learning opportunities, educational awareness and access to knowledge for children and young people.",
    heroDescription:
      "Education can open doors to opportunity. We aim to encourage learning, curiosity and access to knowledge.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    icon: "BookOpen",
    objectives: [
      "Encourage access to educational opportunities.",
      "Promote foundational learning and curiosity.",
      "Support awareness of digital literacy and practical skills.",
      "Explore ways to reduce barriers that prevent children from learning.",
      "Explore literacy, remedial education, scholarships and learning materials, while encouraging digital and vocational skills and Mithila language, art and culture.",
    ],
    proposedActivities: [
      "Proposed educational awareness sessions.",
      "Learning-support and mentoring initiatives.",
      "Digital literacy and basic computer awareness activities.",
      "Exploration of learning material and educational resource support.",
      "Explore literacy, remedial and adult-learning initiatives with schools, libraries and community learning centres.",
      "Explore scholarships and support for books, uniforms, study materials and other learning resources, subject to eligibility and available resources.",
      "Explore vocational skills and initiatives that introduce or preserve Mithila language, art and culture through educational partnerships.",
    ],
    intendedBeneficiaries: [
      "Children from underserved communities.",
      "Students who need additional learning support.",
      "Young people interested in digital and practical skills.",
    ],
    approach:
      "The foundation aims to explore partnerships with educators, schools, volunteers and community institutions to develop responsible and accessible learning initiatives.",
  },
  {
    slug: "child-welfare",
    title: "Child Welfare & Development",
    shortTitle: "Child Welfare",
    category: "Child Welfare",
    description:
      "Focusing on children's safety, development, awareness and access to supportive environments.",
    heroDescription:
      "Every child deserves dignity, safety, care and an opportunity to grow in a supportive environment.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
    icon: "Baby",
    objectives: [
      "Promote awareness of child rights, safety and well-being.",
      "Encourage access to education and healthy development.",
      "Support awareness among families and communities.",
      "Explore child-focused community support initiatives.",
      "Explore early-childhood learning and nutrition support, including preschool or balwadi settings, alongside support for children out of school.",
    ],
    proposedActivities: [
      "Child rights and safety awareness sessions.",
      "Educational and developmental awareness activities.",
      "Parent and caregiver awareness initiatives.",
      "Exploration of partnerships with qualified child welfare organisations.",
      "Explore early-childhood learning and nutrition initiatives, including preschool or balwadi settings and meal support, with qualified partners and required approvals.",
      "Community awareness to prevent child labour and child marriage and connect out-of-school children with appropriate education and support.",
    ],
    intendedBeneficiaries: [
      "Children from underserved communities.",
      "Families and caregivers.",
      "Communities seeking greater awareness of child welfare and safety.",
    ],
    approach:
      "All future child-focused activities will need to follow applicable child protection requirements, safeguarding practices and relevant laws. The foundation intends to work with appropriate experts and organisations.",
  },
  {
    slug: "women-welfare",
    title: "Women's Welfare & Empowerment",
    shortTitle: "Women's Welfare",
    category: "Women's Welfare",
    description:
      "Encouraging awareness, learning, dignity and opportunities that can support women's participation and well-being.",
    heroDescription:
      "Stronger communities grow when women have access to knowledge, opportunity and support.",
    image:
      "https://images.unsplash.com/photo-1594708767771-a7502209ff51",
    icon: "Users",
    objectives: [
      "Encourage awareness of women's rights and available support resources.",
      "Promote learning and skill-development opportunities.",
      "Support awareness around health, dignity and well-being.",
      "Explore initiatives that encourage women's participation and economic confidence.",
      "Encourage women's participation in self-help groups and livelihood initiatives that support economic opportunity.",
      "Promote awareness of equal opportunity and of ways to prevent gender discrimination and domestic violence, with links to appropriate support.",
    ],
    proposedActivities: [
      "Awareness sessions on rights and available support services.",
      "Proposed skill-development and learning workshops.",
      "Health and well-being awareness activities.",
      "Exploration of community-based livelihood and self-reliance initiatives.",
      "Explore support for women's self-help groups, community livelihoods and self-reliance with suitable partners.",
      "Develop proposed awareness sessions on equality, gender discrimination, domestic violence and available legal, health and support services, with qualified partners.",
    ],
    intendedBeneficiaries: [
      "Women from underserved communities.",
      "Women interested in learning and skill development.",
      "Women seeking information about support resources and opportunities.",
    ],
    approach:
      "The foundation intends to explore partnerships with trainers, community groups and relevant organisations to develop inclusive and respectful initiatives.",
  },
  {
    slug: "social-services",
    title: "Community Development & Social Services",
    shortTitle: "Social Services",
    category: "Social Services",
    description:
      "Exploring community-focused support initiatives that promote dignity, inclusion and social well-being.",
    heroDescription:
      "Positive social change starts with understanding community needs and working together responsibly.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b",
    icon: "HandHeart",
    objectives: [
      "Encourage community participation and social responsibility.",
      "Promote awareness of social welfare resources.",
      "Explore support initiatives for vulnerable communities.",
      "Encourage collaboration with organisations working towards public welfare.",
      "Explore disaster-relief and inclusive community support for older people, people with disabilities and people in need, excluding housing from this social-services focus.",
    ],
    proposedActivities: [
      "Community awareness and participation initiatives.",
      "Information-sharing about available social welfare resources.",
      "Proposed community development activities.",
      "Exploration of partnerships for responsible relief and support initiatives.",
      "Explore disaster preparedness and relief initiatives with credible partners and relevant authorities, subject to available resources and applicable permissions.",
      "Explore community support for older people, people with disabilities and people in need; housing-related activities are outside this focus area.",
    ],
    intendedBeneficiaries: [
      "Underserved and vulnerable communities.",
      "Families seeking information about social welfare resources.",
      "Community groups interested in collaborative development.",
    ],
    approach:
      "The foundation aims to understand local needs, identify credible partners and develop initiatives based on available resources, legal requirements and community priorities.",
  },
];

export function getProgramme(slug: string) {
  return programmes.find((programme) => programme.slug === slug);
}

export const programmePageContent: Record<ProgrammeSlug, ProgrammePageContent> = {
  healthcare: {
    accent: "#735A53",
    deep: "#772523",
    surface: "#F4EDE1",
    heroSurface: "#FAEEE8",
    imageShape: "rounded-[34px_110px_34px_34px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "healthcare",
    heroCaption: "Care begins with awareness.",
    heroFootnote: "Reliable information. Qualified care. Healthier communities.",
    introTitle: "Health information can help people make informed choices.",
    galleryTitle: "Small steps towards healthier communities.",
    galleryDescription:
      "A look at the people, knowledge and partnerships that can support community well-being.",
    activitiesTitle: "Awareness, information and trusted support.",
    beneficiaryTitle: "Who this work hopes to support",
    commitmentTitle: "Health initiatives need qualified partners.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1400&q=85",
        alt: "Healthcare professional speaking with a patient",
        label: "COMMUNITY HEALTH",
      },
      {
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1400&q=85",
        alt: "Medical professional preparing healthcare resources",
        label: "HEALTH AWARENESS",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
        alt: "Doctor speaking with a patient in a clinic",
        label: "PATIENT CARE",
      },
      {
        src: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
        alt: "Healthcare worker supporting community health",
        label: "HEALTH EDUCATION",
      },
      {
        src: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
        alt: "Healthcare professional preparing for a consultation",
        label: "PROFESSIONAL SUPPORT",
      },
    ],
  },
  education: {
    accent: "#772523",
    deep: "#321613",
    surface: "#FCF6E9",
    heroSurface: "#FBF1D9",
    imageShape: "rounded-[14px_100px_14px_14px]",
    copyOrder: "lg:order-2",
    imageOrder: "lg:order-1",
    galleryLayout: "education",
    heroCaption: "Learning grows through opportunity.",
    heroFootnote: "Curiosity, learning and practical skills for every learner.",
    introTitle: "Learning opens paths to opportunity and confidence.",
    galleryTitle: "Curiosity is where learning begins.",
    galleryDescription:
      "Learning spaces can encourage curiosity, confidence and new possibilities.",
    activitiesTitle: "Building confidence through learning.",
    beneficiaryTitle: "Who learning initiatives hope to reach",
    commitmentTitle: "Every learner deserves room to grow.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
        alt: "Students learning together in a classroom",
        label: "LEARNING TOGETHER",
      },
      {
        src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1400&q=85",
        alt: "Books and learning materials arranged on a table",
        label: "KNOWLEDGE & SKILLS",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=85",
        alt: "Students learning together at a table",
        label: "SHARED LEARNING",
      },
      {
        src: "https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&w=900&q=85",
        alt: "Students learning together in a classroom",
        label: "NEW POSSIBILITIES",
      },
      {
        src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=900&q=85",
        alt: "A welcoming library for study and discovery",
        label: "ROOM TO DISCOVER",
      },
    ],
  },
  "child-welfare": {
    accent: "#E09175",
    deep: "#772523",
    surface: "#F4EDE1",
    heroSurface: "#FAEEE8",
    imageShape: "rounded-[48%_48%_18px_18px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "child-welfare",
    heroCaption: "Every child deserves the chance to thrive.",
    heroFootnote: "Safety, dignity and care at the heart of every decision.",
    introTitle: "Children thrive when safety, care and opportunity grow together.",
    galleryTitle: "Every child deserves room to grow.",
    galleryDescription:
      "Safe, supportive environments help children learn, develop and feel valued.",
    galleryCallout: "A safe, supportive environment helps children grow.",
    activitiesTitle: "Care, safety and positive development.",
    beneficiaryTitle: "Children and the people who care for them",
    commitmentTitle: "Child safety comes first.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1400&q=85",
        alt: "Children sharing a positive moment together",
        label: "CHILD DEVELOPMENT",
      },
      {
        src: "https://images.unsplash.com/photo-1476703993599-0035a21b17a9?auto=format&fit=crop&w=1400&q=85",
        alt: "Children taking part in a group activity",
        label: "SAFE SPACES",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=85",
        alt: "Child enjoying a playful outdoor moment",
        label: "ROOM TO GROW",
      },
      {
        src: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=900&q=85",
        alt: "Children taking part in a group activity",
        label: "SAFE SPACES",
      },
      {
        src: "https://images.unsplash.com/photo-1537655780520-1e392ead81f2?auto=format&fit=crop&w=900&q=85",
        alt: "Children sharing a positive moment",
        label: "CARE & CONNECTION",
      },
    ],
  },
  "women-welfare": {
    accent: "#E09175",
    deep: "#772523",
    surface: "#FCF6E9",
    heroSurface: "#F8ECE8",
    imageShape: "rounded-[110px_110px_18px_18px]",
    copyOrder: "lg:order-2",
    imageOrder: "lg:order-1",
    galleryLayout: "women-welfare",
    heroCaption: "Opportunity grows when women are supported.",
    heroFootnote: "Skills and support can help unlock new opportunities.",
    introTitle: "Opportunity grows when women have knowledge, skills and support.",
    galleryTitle: "When women thrive, communities grow.",
    galleryDescription:
      "Knowledge, skills and supportive networks can open new possibilities.",
    galleryCallout:
      "Knowledge, skills and supportive networks can open new possibilities.",
    activitiesTitle: "Creating space for learning and participation.",
    beneficiaryTitle: "Women and communities at the heart of this work",
    commitmentTitle: "Respect, dignity and opportunity belong together.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1400&q=85",
        alt: "Women collaborating in a community group",
        label: "COMMUNITY & CONNECTION",
      },
      {
        src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1400&q=85",
        alt: "Woman looking confidently towards the camera",
        label: "DIGNITY & OPPORTUNITY",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
        alt: "Woman sharing her ideas in a professional setting",
        label: "VOICE & LEADERSHIP",
      },
      {
        src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
        alt: "Confident woman looking towards the camera",
        label: "DIGNITY",
      },
      {
        src: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85",
        alt: "Portrait of a woman",
        label: "OPPORTUNITY",
      },
    ],
  },
  "social-services": {
    accent: "#4D884F",
    deep: "#244D26",
    surface: "#F4EDE1",
    heroSurface: "#EDF3E9",
    imageShape: "rounded-[18px_86px_18px_86px]",
    copyOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    galleryLayout: "social-services",
    heroCaption: "Strong communities grow together.",
    heroFootnote: "Listen first. Build partnerships. Strengthen communities.",
    introTitle: "Strong communities grow when people are heard and included.",
    galleryTitle: "Change grows from community.",
    galleryDescription:
      "Listening, inclusion and collaboration can help communities shape meaningful support.",
    galleryCallout: "Listen first. Build support together.",
    activitiesTitle: "Listening, connecting and working together.",
    beneficiaryTitle: "Communities and people seeking support",
    commitmentTitle: "Community work starts by listening.",
    supportingSlides: [
      {
        src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=85",
        alt: "Community volunteers working together",
        label: "COMMUNITY ACTION",
      },
      {
        src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
        alt: "People discussing a community project",
        label: "SHARED PURPOSE",
      },
    ],
    gallerySlides: [
      {
        src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",
        alt: "Community members gathering outdoors",
        label: "COMMUNITY FIRST",
      },
      {
        src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85",
        alt: "People connecting and supporting each other",
        label: "CONNECTION",
      },
      {
        src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=85",
        alt: "Volunteers helping with a community activity",
        label: "SHARED ACTION",
      },
    ],
  },
};
