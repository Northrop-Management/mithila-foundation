
export const navigation = [
    {
        label: "Home",
        href: "/",
    },
    {
        label: "Who We Are",
        href: "/about",
        children: [
            { label: "Our Story", href: "/about" },
            { label: "Vision & Mission", href: "/about#vision" },
            { label: "Our Leadership", href: "/about#leadership" },
        ],
    },
    {
        label: "What We Do",
        href: "/programmes",
        children: [
            { label: "Healthcare", href: "/our-work/healthcare" },
            { label: "Education", href: "/our-work/education" },
            { label: "Child Welfare", href: "/our-work/child-welfare" },
            { label: "Women's Welfare", href: "/our-work/women-welfare" },
            { label: "Social Services", href: "/our-work/social-services" },
        ],
    },
    {
        label: "Programmes",
        href: "/programmes",
    },
    {
        label: "Resources",
        href: "/mithila-heritage",
        children: [
            { label: "Mithila Heritage", href: "/mithila-heritage" },
            { label: "Blog & News", href: "/blog" },
            { label: "Gallery", href: "/gallery" },
        ],
    },
    {
        label: "Get Involved",
        href: "/get-involved",
        children: [
            { label: "Volunteer", href: "/get-involved/volunteer" },
            { label: "Partnerships", href: "/get-involved/partnerships" },
            { label: "Donation Information", href: "/get-involved/donate" },
        ],
    },
    {
        label: "Contact",
        href: "/contact",
    },
];
