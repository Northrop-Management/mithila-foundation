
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
    image: "/images/gallery/community-outdoor-discussion.webp",
    description:
      "Community members gathered for an outdoor discussion.",
  },
  {
    id: 2,
    title: "Learning Together",
    category: "Education",
    image: "/images/gallery/children-learning-together.webp",
    description:
      "A teacher supporting children as they learn together.",
  },
  {
    id: 3,
    title: "Health and Well-being",
    category: "Healthcare",
    image: "/images/gallery/community-healthcare-service.webp",
    description:
      "A community healthcare setting.",
  },
  {
    id: 4,
    title: "A Culture of Togetherness",
    category: "Community",
    image: "/images/gallery/children-community-gathering.webp",
    description:
      "Children gathered together outdoors.",
  },
  {
    id: 5,
    title: "Knowledge for Tomorrow",
    category: "Education",
    image: "/images/gallery/children-classroom-learning.webp",
    description:
      "Children working together on a learning activity.",
  },
  {
    id: 6,
    title: "Care and Compassion",
    category: "Healthcare",
    image: "/images/gallery/hospital-patient-care.webp",
    description:
      "A busy hospital ward providing patient care.",
  },
  {
    id: 7,
    title: "Mithila-Inspired Art",
    category: "Mithila Heritage",
    image: "/images/heritage/mithila-art-community-01.jpg",
    description:
      "Traditional Mithila artwork featuring figures and birds.",
  },
  {
    id: 8,
    title: "Traditions and Creativity",
    category: "Mithila Heritage",
    image: "/images/heritage/mithila-art-tradition-02.jpg",
    description:
      "Colorful traditional Mithila artwork.",
  },
  {
    id: 9,
    title: "People and Possibilities",
    category: "Community",
    image: "/images/gallery/community-outdoor-meeting.webp",
    description:
      "Community members meeting together outdoors.",
  },
  {
    id: 10,
    title: "A World of Learning",
    category: "Education",
    image: "/images/gallery/outdoor-education-session.webp",
    description:
      "A teacher leading an outdoor class for children.",
  },
  {
    id: 11,
    title: "Artistic Expression",
    category: "Mithila Heritage",
    image: "/images/heritage/mithila-art-tradition-03.jpg",
    description:
      "Traditional Mithila artwork depicting scenes from everyday life.",
  },
  {
    id: 12,
    title: "Building Connections",
    category: "Community",
    image: "/images/gallery/community-outreach-visit.webp",
    description:
      "A community outreach visit taking place outdoors.",
  },
];
