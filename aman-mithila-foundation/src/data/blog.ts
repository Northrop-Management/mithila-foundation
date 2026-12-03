
export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
  sections: BlogSection[];
};

export const blogCategories = [
  "All",
  "Foundation",
  "Education",
  "Healthcare",
  "Women Welfare",
  "Mithila Heritage",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "building-stronger-communities-through-social-service",
    title: "Building Stronger Communities Through Social Service",
    excerpt:
      "Why community participation, compassion and long-term commitment matter when working towards a more inclusive society.",
    category: "Foundation",
    author: "Aman Mithila Seva Foundation",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8",
    featured: true,
    sections: [
      {
        heading: "The importance of community participation",
        paragraphs: [
          "Strong communities are built when people participate, support one another and work together towards shared goals. Social service is not only about providing assistance. It is also about understanding local needs and creating opportunities for people to contribute.",
          "Community participation helps ensure that initiatives are relevant to the people they are intended to support. Listening to local voices can help identify challenges, priorities and practical solutions.",
        ],
      },
      {
        heading: "A people-centred approach",
        paragraphs: [
          "A people-centred approach begins with dignity, inclusion and respect. Every individual should have the opportunity to access essential services and participate in community life.",
          "Organisations working in social welfare can support this approach by developing responsible programmes, building partnerships and maintaining transparency in their work.",
        ],
      },
      {
        heading: "Working towards inclusive development",
        paragraphs: [
          "Education, healthcare, child welfare and women's welfare are interconnected areas of social development. Progress in one area can support positive change in others.",
          "Aman Mithila Seva Foundation aims to work towards these areas through planned social welfare initiatives across India.",
        ],
      },
    ],
  },
  {
    slug: "why-access-to-education-matters",
    title: "Why Access to Education Matters for Every Child",
    excerpt:
      "Understanding how accessible, inclusive and supportive learning environments can help children build a stronger future.",
    category: "Education",
    author: "Aman Mithila Seva Foundation",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    sections: [
      {
        heading: "Education creates opportunities",
        paragraphs: [
          "Education gives children the knowledge and skills to understand the world around them. It can help them develop confidence, communicate effectively and make informed decisions.",
          "Access to education should not depend on a child's background, location or economic circumstances.",
        ],
      },
      {
        heading: "Learning beyond the classroom",
        paragraphs: [
          "A supportive learning environment includes more than textbooks and classrooms. Encouragement, safety, curiosity and access to learning resources all contribute to a child's development.",
          "Families, educators and communities can work together to encourage regular learning and help children overcome barriers to education.",
        ],
      },
      {
        heading: "A commitment to educational welfare",
        paragraphs: [
          "Educational welfare is one of the focus areas of Aman Mithila Seva Foundation. The foundation intends to explore initiatives that support learning opportunities and educational inclusion.",
        ],
      },
    ],
  },
  {
    slug: "community-health-and-wellbeing",
    title: "Community Health: The Foundation of Wellbeing",
    excerpt:
      "A look at awareness, prevention and the importance of making healthcare information easier to understand.",
    category: "Healthcare",
    author: "Aman Mithila Seva Foundation",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
    sections: [
      {
        heading: "Health is part of everyday life",
        paragraphs: [
          "Health and wellbeing influence how individuals learn, work and participate in their communities. Access to reliable health information can help people make informed choices.",
          "Awareness, timely medical guidance and appropriate healthcare services all have an important role in community wellbeing.",
        ],
      },
      {
        heading: "The role of awareness",
        paragraphs: [
          "Clear and accessible information can help communities better understand preventive healthcare, hygiene and the importance of seeking qualified medical advice when needed.",
          "Health awareness activities should be responsible, evidence-informed and respectful of individual circumstances.",
        ],
      },
      {
        heading: "Our focus",
        paragraphs: [
          "Healthcare is a proposed focus area of Aman Mithila Seva Foundation. The foundation aims to explore responsible initiatives that contribute to awareness and access to healthcare support.",
        ],
      },
    ],
  },
  {
    slug: "celebrating-the-cultural-heritage-of-mithila",
    title: "Celebrating the Cultural Heritage of Mithila",
    excerpt:
      "Discover the importance of preserving Mithila's artistic traditions, cultural expressions and community knowledge.",
    category: "Mithila Heritage",
    author: "Aman Mithila Seva Foundation",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342",
    sections: [
      {
        heading: "A rich cultural identity",
        paragraphs: [
          "Mithila is associated with a distinctive cultural identity expressed through art, traditions, language, stories and community practices.",
          "Cultural heritage connects generations. It helps communities understand their roots while sharing their traditions with a wider audience.",
        ],
      },
      {
        heading: "The significance of Mithila art",
        paragraphs: [
          "Madhubani painting is one of the best-known artistic traditions associated with the Mithila region. Its visual language includes expressive patterns, natural motifs and themes drawn from cultural life.",
          "Supporting cultural awareness and respecting traditional knowledge can contribute to the continued appreciation of these artistic practices.",
        ],
      },
      {
        heading: "Preserving heritage for future generations",
        paragraphs: [
          "Cultural preservation can involve documentation, learning opportunities, intergenerational exchange and platforms that help traditional artists and knowledge holders share their work.",
          "Aman Mithila Seva Foundation recognises its cultural roots in the Mithila region and aims to support awareness of this heritage.",
        ],
      },
    ],
  },
  {
    slug: "supporting-women-and-inclusive-communities",
    title: "Supporting Women and Building Inclusive Communities",
    excerpt:
      "Why dignity, equal opportunity, participation and access to resources are important for women's welfare.",
    category: "Women Welfare",
    author: "Aman Mithila Seva Foundation",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2",
    sections: [
      {
        heading: "Inclusion begins with opportunity",
        paragraphs: [
          "Inclusive communities recognise the abilities, experiences and contributions of women. Equal access to opportunities can strengthen families, workplaces and society.",
          "Women's welfare includes access to education, health information, safety, participation and opportunities for personal and economic development.",
        ],
      },
      {
        heading: "The importance of support systems",
        paragraphs: [
          "Supportive networks, accessible information and community participation can help women navigate barriers and make informed decisions.",
          "Programmes should be designed with respect for individual needs and should encourage meaningful participation rather than making assumptions about communities.",
        ],
      },
      {
        heading: "Our proposed focus",
        paragraphs: [
          "Women's welfare is one of the foundation's proposed focus areas. Future initiatives will be developed with attention to community needs, responsible partnerships and practical implementation.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: string) {
  return blogPosts
    .filter(
      (post) =>
        post.slug !== currentSlug && post.category === category
    )
    .slice(0, 3);
}
