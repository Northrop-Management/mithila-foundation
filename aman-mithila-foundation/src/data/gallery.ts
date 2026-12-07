
export type GalleryCategory =
  | "All"
  | "Community"
  | "Education"
  | "Healthcare"
  | "Mithila Heritage";

export type GalleryImage = {
  id: number;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  description: string;
};

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Community",
  "Education",
  "Healthcare",
  "Mithila Heritage",
];

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Community Connections",
    category: "Community",
    image: "/images/s2.webp",
    description:
      "Community members gathered for an outdoor discussion.",
  },
  {
    id: 2,
    title: "Learning Together",
    category: "Education",
    image: "/images/a1.webp",
    description:
      "A teacher supporting children as they learn together.",
  },
  {
    id: 3,
    title: "Health and Well-being",
    category: "Healthcare",
    image: "/images/h1.webp",
    description:
      "A community healthcare setting.",
  },
  {
    id: 4,
    title: "A Culture of Togetherness",
    category: "Community",
    image: "/images/c1.webp",
    description:
      "Children gathered together outdoors.",
  },
  {
    id: 5,
    title: "Knowledge for Tomorrow",
    category: "Education",
    image: "/images/e1.webp",
    description:
      "Children working together on a learning activity.",
  },
  {
    id: 6,
    title: "Care and Compassion",
    category: "Healthcare",
    image: "/images/h2.webp",
    description:
      "A busy hospital ward providing patient care.",
  },
  {
    id: 7,
    title: "Mithila-Inspired Art",
    category: "Mithila Heritage",
    image: "/images/homepage/mithilla/1.jpg",
    description:
      "Traditional Mithila artwork featuring figures and birds.",
  },
  {
    id: 8,
    title: "Traditions and Creativity",
    category: "Mithila Heritage",
    image: "/images/homepage/mithilla/2.1.jpg",
    description:
      "Colorful traditional Mithila artwork.",
  },
  {
    id: 9,
    title: "People and Possibilities",
    category: "Community",
    image: "/images/s1.webp",
    description:
      "Community members meeting together outdoors.",
  },
  {
    id: 10,
    title: "A World of Learning",
    category: "Education",
    image: "/images/e2.webp",
    description:
      "A teacher leading an outdoor class for children.",
  },
  {
    id: 11,
    title: "Artistic Expression",
    category: "Mithila Heritage",
    image: "/images/homepage/mithilla/3.jpg",
    description:
      "Traditional Mithila artwork depicting scenes from everyday life.",
  },
  {
    id: 12,
    title: "Building Connections",
    category: "Community",
    image: "/images/v1.webp",
    description:
      "A community outreach visit taking place outdoors.",
  },
];
