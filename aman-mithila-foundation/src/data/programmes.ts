
export type Programme = {
  slug: string;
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
