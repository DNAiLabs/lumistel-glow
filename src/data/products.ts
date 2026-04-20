import medusa from "@/assets/candle-medusa.jpg";
import puppy from "@/assets/candle-puppy.jpg";
import books from "@/assets/candle-books.jpg";
import pillars from "@/assets/candle-pillars.jpg";
import flowers from "@/assets/candle-flowers.jpg";
import tooth from "@/assets/candle-tooth.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: "Mythology" | "Animals" | "Botanical" | "Everyday Items";
  subcategory?: string;
  breed?: string;
  price: number;
  image: string;
  material: ("Soy" | "Beeswax" | "Coconut")[];
  color: ("Onyx" | "Cream" | "Red" | "Burgundy" | "Pink" | "Gold")[];
  height: number; // cm
  width: number;
  length: number;
  burnHours: number;
  scent: string;
  story: string;
};

export const products: Product[] = [
  {
    id: "medusa",
    slug: "medusa",
    name: "Medusa — Onyx Bust with Gold Leaf",
    collection: "Mythology",
    subcategory: "Greek",
    price: 124,
    image: medusa,
    material: ["Soy", "Beeswax"],
    color: ["Onyx", "Gold"],
    height: 18, width: 14, length: 12,
    burnHours: 42,
    scent: "Smoked oud, black fig, papyrus",
    story: "Hand-sculpted in our atelier, the Medusa bust is cast in matte onyx soy wax and finished with imperfect flecks of 24k gold leaf. A single, slow-burning wick crowns the serpents.",
  },
  {
    id: "puppy",
    slug: "a-cute-puppy",
    name: "A Cute Puppy — Cream Beeswax Companion",
    collection: "Animals",
    subcategory: "Dog",
    breed: "Golden Retriever",
    price: 64,
    image: puppy,
    material: ["Beeswax"],
    color: ["Cream"],
    height: 12, width: 9, length: 11,
    burnHours: 28,
    scent: "Warm vanilla, oat milk, honey",
    story: "An unapologetically sweet study in beeswax — sculpted with realistic fur strokes by hand. Sits patiently on shelves, mantels and reading nooks.",
  },
  {
    id: "books",
    slug: "vintage-book-set",
    name: "Vintage Book Set — Three-Volume Library",
    collection: "Everyday Items",
    subcategory: "Library",
    price: 148,
    image: books,
    material: ["Soy"],
    color: ["Burgundy", "Cream"],
    height: 22, width: 14, length: 18,
    burnHours: 64,
    scent: "Aged leather, cedar, vetiver",
    story: "A trompe-l'œil stack of three antique volumes with hand-painted gold leaf spines. Each book is its own candle — burn separately, or together for a library afternoon in a single afternoon.",
  },
  {
    id: "pillars",
    slug: "pillars",
    name: "Pillars — The Triptych",
    collection: "Everyday Items",
    subcategory: "Pillar",
    price: 96,
    image: pillars,
    material: ["Beeswax"],
    color: ["Cream"],
    height: 25, width: 7, length: 7,
    burnHours: 80,
    scent: "Pure beeswax, unscented",
    story: "Three columns in graduated heights, poured in unfiltered beeswax. The honest, architectural foundation of every Lumistel collection.",
  },
  {
    id: "flowers",
    slug: "botanical-flowers",
    name: "Botanical Flowers — The Bouquet",
    collection: "Botanical",
    subcategory: "Bouquet",
    price: 88,
    image: flowers,
    material: ["Soy"],
    color: ["Pink", "Cream"],
    height: 14, width: 13, length: 13,
    burnHours: 36,
    scent: "Damask rose, peony, green stems",
    story: "Each petal is sculpted and hand-tinted. A bouquet that never wilts, until you light it.",
  },
  {
    id: "tooth",
    slug: "the-tooth",
    name: "The Tooth — Anatomical Study",
    collection: "Everyday Items",
    subcategory: "Curio",
    price: 58,
    image: tooth,
    material: ["Soy"],
    color: ["Cream", "Gold"],
    height: 10, width: 7, length: 7,
    burnHours: 22,
    scent: "Clove, mint, smoked birch",
    story: "An anatomically faithful molar, cast in pearl wax with a brushed gold root. A small, surreal object for shelves that already have everything.",
  },
];

export const collections = ["Mythology", "Animals", "Botanical", "Everyday Items"] as const;
