export type Category = "All" | "White-Background (E-Commerce)" | "Hero Concept" | "Cinematic Video";

export interface GalleryItem {
  id: string;
  category: Category;
  imageUrl: string;
  title: string;
  span?: "tall" | "wide" | "large" | "normal";
}

export const galleryData: GalleryItem[] = [
  {
    id: "1",
    category: "White-Background (E-Commerce)",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000",
    title: "Minimalist Headphones",
    span: "normal",
  },
  {
    id: "2",
    category: "Hero Concept",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000",
    title: "Watch Editorial",
    span: "tall",
  },
  {
    id: "3",
    category: "Cinematic Video",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000",
    title: "Steakhouse Flame",
    span: "wide",
  },
  {
    id: "4",
    category: "Hero Concept",
    imageUrl: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1000",
    title: "Watch Low-Key",
    span: "normal",
  },
  {
    id: "5",
    category: "All", // Represents generalized F&B
    imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1000",
    title: "Artisan Pizza F&B",
    span: "large",
  },
  {
    id: "6",
    category: "White-Background (E-Commerce)",
    imageUrl: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&q=80&w=1000",
    title: "Premium Skincare Cosmetics",
    span: "tall",
  },
];

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  coverImage: string;
  problem: string;
  solution: string;
  beforeImage: string;
  afterImage: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "premium-skincare-rebrand",
    title: "Elevating L'Aura Cosmetics",
    summary: "How we transformed a standard skincare line into a premium luxury brand through elegant hero photography.",
    coverImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000",
    problem: "L'Aura Cosmetics approached us with a challenge: their product line was high-quality, but their E-Commerce visuals felt flat, generic, and lacked the 'premium' aesthetic required to justify their luxury price point.",
    solution: "We deployed a 'Hero Concept' visual strategy. By introducing dramatic, low-key lighting, incorporating raw organic elements like stone and water ripples, and shifting the color palette to moody jewel tones with amber specular highlights, we created an atmosphere of absolute luxury.",
    beforeImage: "https://images.unsplash.com/photo-1556228578-8d89f6aca8d5?auto=format&fit=crop&q=80&w=1000",
    afterImage: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&q=80&w=1000",
    date: "May 12, 2026",
  },
  {
    id: "rustic-steakhouse-cinematic",
    title: "Iron & Fire: Cinematic F&B",
    summary: "Capturing the raw energy, heat, and texture of a high-end rustic steakhouse.",
    coverImage: "https://images.unsplash.com/photo-1544025162-811114b0bfff?auto=format&fit=crop&q=80&w=1000",
    problem: "The client's previous photos were shot in a brightly lit environment, making their signature smoked meats look dry and unappetizing. They needed visuals that evoked the smell of woodsmoke and the sizzle of the grill.",
    solution: "We moved to a pure cinematic lighting setup, isolating the subject with sharp directional grids and backlighting the natural smoke and steam. We used a warm color grading profile to enhance the char and juiciness of the dishes.",
    beforeImage: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=1000", // Basic steak
    afterImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1000", // Cinematic steak
    date: "April 28, 2026",
  }
];
