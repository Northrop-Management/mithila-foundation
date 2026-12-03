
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
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8",
    description:
      "An illustrative photograph representing community participation and collaboration.",
  },
  {
    id: 2,
    title: "Learning Together",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    description:
      "An illustrative photograph representing learning and educational opportunity.",
  },
  {
    id: 3,
    title: "Health and Well-being",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d",
    description:
      "An illustrative photograph representing healthcare awareness and well-being.",
  },
  {
    id: 4,
    title: "A Culture of Togetherness",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
    description:
      "An illustrative photograph representing human connection and community.",
  },
  {
    id: 5,
    title: "Knowledge for Tomorrow",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45",
    description:
      "An illustrative photograph representing education and learning.",
  },
  {
    id: 6,
    title: "Care and Compassion",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063",
    description:
      "An illustrative photograph representing care and health awareness.",
  },
  {
    id: 7,
    title: "Mithila-Inspired Art",
    category: "Mithila Heritage",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
    description:
      "A temporary illustrative art image. Replace with an approved Mithila art photograph.",
  },
  {
    id: 8,
    title: "Traditions and Creativity",
    category: "Mithila Heritage",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342",
    description:
      "A temporary illustrative art image. Replace with authentic Mithila cultural imagery.",
  },
  {
    id: 9,
    title: "People and Possibilities",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac",
    description:
      "An illustrative photograph representing people coming together.",
  },
  {
    id: 10,
    title: "A World of Learning",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    description:
      "An illustrative photograph representing children's learning.",
  },
  {
    id: 11,
    title: "Artistic Expression",
    category: "Mithila Heritage",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
    description:
      "A temporary illustrative art image. Replace with authentic Mithila artwork.",
  },
  {
    id: 12,
    title: "Building Connections",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce",
    description:
      "An illustrative photograph representing community connection.",
  },
];
