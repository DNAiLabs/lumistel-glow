import medusa from "@/assets/candle-medusa.jpg";
import puppy from "@/assets/candle-puppy.jpg";
import books from "@/assets/candle-books.jpg";
import pillars from "@/assets/candle-pillars.jpg";
import flowers from "@/assets/candle-flowers.jpg";
import tooth from "@/assets/candle-tooth.jpg";
import athena from "@/assets/candle-athena.jpg";
import anubis from "@/assets/candle-anubis.jpg";
import buddha from "@/assets/candle-buddha.jpg";
import frenchie from "@/assets/candle-frenchie.jpg";
import cat from "@/assets/candle-cat.jpg";
import horse from "@/assets/candle-horse.jpg";
import poodle from "@/assets/candle-poodle.jpg";
import rose from "@/assets/candle-rose.jpg";
import peony from "@/assets/candle-peony.jpg";
import hand from "@/assets/candle-hand.jpg";
import phone from "@/assets/candle-phone.jpg";
import skull from "@/assets/candle-skull.jpg";
import column from "@/assets/candle-column.jpg";
import grapes from "@/assets/candle-grapes.jpg";
import bear from "@/assets/candle-bear.jpg";
import pillarClassic from "@/assets/candle-pillar-classic.jpg";
import medusaSerpent from "@/assets/candle-medusa-serpent.jpg";
import peonyBloom from "@/assets/candle-peony-bloom.jpg";
import roseBloom from "@/assets/candle-rose-bloom.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  collection: "Mythology" | "Animals" | "Botanical" | "The Sculptural Collection";
  subcategory?: string;
  breed?: string;
  price: number;
  image: string;
  gallery?: string[];
  material: ("Soy" | "Beeswax" | "Coconut")[];
  color: ("Onyx" | "Cream" | "Red" | "Burgundy" | "Pink" | "Gold")[];
  height: number;
  width: number;
  length: number;
  burnHours: number;
  scent: string;
  story: string;
  inStock: number;
};

export const products: Product[] = [
  {
    id: "medusa", slug: "medusa",
    name: "Medusa — Onyx Bust with Gold Leaf",
    collection: "Mythology", subcategory: "Greek",
    price: 124, image: medusa,
    material: ["Soy", "Beeswax"], color: ["Onyx", "Gold"],
    height: 18, width: 14, length: 12, burnHours: 42,
    scent: "Smoked oud, black fig, papyrus",
    story: "Hand-sculpted in our atelier, the Medusa bust is cast in matte onyx soy-beeswax blend and finished with imperfect flecks of 24k gold leaf. A single, slow-burning wood wick crowns the serpents.",
    inStock: 8,
  },
  {
    id: "medusa-serpent", slug: "medusa-serpent",
    name: "Medusa — The Serpent Variant",
    collection: "Mythology", subcategory: "Greek",
    price: 156, image: medusaSerpent,
    material: ["Soy", "Beeswax"], color: ["Onyx", "Gold"],
    height: 22, width: 15, length: 13, burnHours: 56,
    scent: "Black fig, smoked oud, papyrus, leather",
    story: "Our intricate serpent variant: every snake is hand-sculpted scale-by-scale, writhing from her crown. Cast in deepest matte onyx with pewter-finish serpents and gold leaf eyes — the most coveted piece in our atelier.",
    inStock: 4,
  },
  {
    id: "athena", slug: "athena",
    name: "Athena — Warrior Goddess in Black & Gold",
    collection: "Mythology", subcategory: "Greek",
    price: 138, image: athena,
    material: ["Soy", "Beeswax"], color: ["Onyx", "Gold"],
    height: 22, width: 14, length: 14, burnHours: 52,
    scent: "Olive leaf, black tea, vetiver",
    story: "Athena rises in matte onyx with hand-applied gold leaf detailing the owl helmet. Cast from a single hand-carved master mold in our atelier.",
    inStock: 6,
  },
  {
    id: "anubis", slug: "anubis",
    name: "Anubis — Egyptian Guardian",
    collection: "Mythology", subcategory: "Egyptian",
    price: 116, image: anubis,
    material: ["Soy"], color: ["Onyx", "Gold"],
    height: 24, width: 12, length: 12, burnHours: 48,
    scent: "Frankincense, myrrh, sandalwood",
    story: "The jackal-headed guardian, sculpted in matte onyx soy wax with golden eyes. A meditative object for desks and altars.",
    inStock: 5,
  },
  {
    id: "buddha", slug: "buddha-head",
    name: "Buddha — Serene Beeswax Meditation",
    collection: "Mythology", subcategory: "Eastern",
    price: 98, image: buddha,
    material: ["Beeswax"], color: ["Cream"],
    height: 20, width: 12, length: 12, burnHours: 46,
    scent: "Sandalwood, white lotus, green tea",
    story: "Cast in pure unfiltered beeswax, the Buddha sits in eternal repose. The natural honey scent of the wax is a meditation in itself.",
    inStock: 9,
  },
  {
    id: "puppy", slug: "a-cute-puppy",
    name: "A Cute Puppy — Cream Beeswax Companion",
    collection: "Animals", subcategory: "Dog", breed: "Golden Retriever",
    price: 64, image: puppy,
    material: ["Beeswax"], color: ["Cream"],
    height: 12, width: 9, length: 11, burnHours: 28,
    scent: "Warm vanilla, oat milk, honey",
    story: "An unapologetically sweet study in beeswax — sculpted with realistic fur strokes by hand. Sits patiently on shelves, mantels and reading nooks.",
    inStock: 14,
  },
  {
    id: "frenchie", slug: "french-bulldog",
    name: "French Bulldog — Cream Beeswax Frenchie",
    collection: "Animals", subcategory: "Dog", breed: "French Bulldog",
    price: 72, image: frenchie,
    material: ["Beeswax"], color: ["Cream"],
    height: 14, width: 10, length: 12, burnHours: 32,
    scent: "Cashmere musk, white amber, fig leaf",
    story: "Every wrinkle and fold sculpted by hand in unfiltered beeswax. The patient companion that never sheds.",
    inStock: 11,
  },
  {
    id: "bear-geometric", slug: "geometric-bear",
    name: "Geometric Bear — Faceted Onyx Sculpture",
    collection: "Animals", subcategory: "Bear",
    price: 92, image: bear,
    material: ["Soy"], color: ["Onyx", "Gold"],
    height: 17, width: 13, length: 14, burnHours: 40,
    scent: "Smoked cedar, black pepper, vetiver",
    story: "A modern, low-poly bear cast in matte onyx soy wax, every facet hand-finished. The contemporary art object for desks, shelves and reading nooks.",
    inStock: 8,
  },
  {
    id: "poodle", slug: "poodle",
    name: "Standard Poodle — Curl by Curl",
    collection: "Animals", subcategory: "Dog", breed: "Poodle",
    price: 78, image: poodle,
    material: ["Beeswax"], color: ["Cream"],
    height: 16, width: 10, length: 14, burnHours: 36,
    scent: "Neroli, lavender absolute, white musk",
    story: "Sculpted curl by curl in cream beeswax. A study in patience — over 600 individual curls finished by a single artisan.",
    inStock: 7,
  },
  {
    id: "cat", slug: "midnight-cat",
    name: "Midnight Cat — Onyx Soy Familiar",
    collection: "Animals", subcategory: "Cat",
    price: 68, image: cat,
    material: ["Soy"], color: ["Onyx", "Gold"],
    height: 13, width: 9, length: 14, burnHours: 30,
    scent: "Black pepper, leather, smoked vanilla",
    story: "A glossy black cat curled around a vessel of cream soy wax. The familiar that watches over your evenings.",
    inStock: 10,
  },
  {
    id: "horse", slug: "crimson-horse",
    name: "Crimson Horse — Equine in Burgundy",
    collection: "Animals", subcategory: "Horse",
    price: 94, image: horse,
    material: ["Soy"], color: ["Red", "Burgundy", "Gold"],
    height: 21, width: 8, length: 14, burnHours: 44,
    scent: "Tobacco leaf, saddle leather, hay",
    story: "Sculpted in deep burgundy soy wax with a hand-painted gold leaf mane. A trophy piece for stables and studies.",
    inStock: 4,
  },
  {
    id: "flowers", slug: "botanical-flowers",
    name: "Botanical Flowers — The Bouquet",
    collection: "Botanical", subcategory: "Bouquet",
    price: 88, image: flowers,
    material: ["Soy"], color: ["Pink", "Cream"],
    height: 14, width: 13, length: 13, burnHours: 36,
    scent: "Damask rose, peony, green stems",
    story: "Each petal is sculpted and hand-tinted. A bouquet that never wilts, until you light it.",
    inStock: 12,
  },
  {
    id: "rose", slug: "single-rose",
    name: "Single Rose — Crimson Stem",
    collection: "Botanical", subcategory: "Rose",
    price: 54, image: rose,
    material: ["Soy", "Beeswax"], color: ["Red", "Burgundy", "Gold"],
    height: 24, width: 6, length: 6, burnHours: 26,
    scent: "Bulgarian rose, blackcurrant, oud",
    story: "A single long-stem rose cast in deep crimson with gold leaf petal tips. The romantic gesture, made eternal.",
    inStock: 18,
  },
  {
    id: "peony", slug: "peony-bloom",
    name: "Peony Bloom — Multi-Layered Blossom",
    collection: "Botanical", subcategory: "Peony",
    price: 86, image: peonyBloom,
    material: ["Soy"], color: ["Pink", "Cream"],
    height: 12, width: 14, length: 14, burnHours: 38,
    scent: "Pink peony, lychee, fresh sorbet",
    story: "Dozens of hand-tinted blush petals layered around a glowing coral heart. A peony in eternal full bloom — spring captured in wax.",
    inStock: 9,
  },
  {
    id: "rose-bloom", slug: "rose-bloom",
    name: "English Rose — Crimson Bloom",
    collection: "Botanical", subcategory: "Rose",
    price: 78, image: roseBloom,
    material: ["Soy", "Beeswax"], color: ["Red", "Burgundy", "Gold"],
    height: 13, width: 15, length: 15, burnHours: 42,
    scent: "Bulgarian rose, blackcurrant, oud, smoked plum",
    story: "An English garden rose in full bloom, every velvet petal hand-sculpted in deep crimson with gold leaf flecks. Burns from the heart outward.",
    inStock: 7,
  },
  {
    id: "books", slug: "vintage-book-set",
    name: "Vintage Book Set — Three-Volume Library",
    collection: "The Sculptural Collection", subcategory: "Library",
    price: 148, image: books,
    material: ["Soy"], color: ["Burgundy", "Cream", "Gold"],
    height: 22, width: 14, length: 18, burnHours: 64,
    scent: "Aged leather, cedar, vetiver",
    story: "A trompe-l'œil stack of three antique volumes with hand-painted gold leaf spines. Each book is its own candle — burn separately or together.",
    inStock: 6,
  },
  {
    id: "pillars", slug: "pillars",
    name: "Pillars — The Triptych",
    collection: "The Sculptural Collection", subcategory: "Pillar",
    price: 96, image: pillars,
    material: ["Beeswax"], color: ["Cream"],
    height: 25, width: 7, length: 7, burnHours: 80,
    scent: "Pure beeswax, unscented",
    story: "Three columns in graduated heights, poured in unfiltered beeswax. The honest, architectural foundation of every Lumistel collection.",
    inStock: 15,
  },
  {
    id: "column", slug: "marble-column",
    name: "Marble Column — Architectural Pillar",
    collection: "The Sculptural Collection", subcategory: "Pillar",
    price: 72, image: column,
    material: ["Soy"], color: ["Cream"],
    height: 28, width: 8, length: 8, burnHours: 70,
    scent: "Carrara marble, white tea, iris",
    story: "A fluted Doric column in marble-effect soy wax. An object of quiet authority for any surface.",
    inStock: 13,
  },
  {
    id: "pillar-classic", slug: "classic-pillar",
    name: "The Classic Pillar — Fluted Beeswax Column",
    collection: "The Sculptural Collection", subcategory: "Pillar",
    price: 68, image: pillarClassic,
    material: ["Beeswax"], color: ["Cream"],
    height: 26, width: 7, length: 7, burnHours: 72,
    scent: "Pure beeswax, unscented",
    story: "A timeless fluted column in unfiltered beeswax — the architectural foundation of any room. Burns slow, clean and golden.",
    inStock: 14,
  },
  {
    id: "tooth", slug: "the-tooth",
    name: "The Tooth — Anatomical Study",
    collection: "The Sculptural Collection", subcategory: "Curio",
    price: 58, image: tooth,
    material: ["Soy"], color: ["Cream", "Gold"],
    height: 10, width: 7, length: 7, burnHours: 22,
    scent: "Clove, mint, smoked birch",
    story: "An anatomically faithful molar, cast in pearl wax with a brushed gold root. A small, surreal object for shelves that already have everything.",
    inStock: 16,
  },
  {
    id: "skull", slug: "gilded-skull",
    name: "Gilded Skull — Memento Mori",
    collection: "The Sculptural Collection", subcategory: "Curio",
    price: 112, image: skull,
    material: ["Soy", "Beeswax"], color: ["Cream", "Gold"],
    height: 16, width: 13, length: 18, burnHours: 50,
    scent: "Smoked palo santo, amber, black tea",
    story: "Anatomically sculpted human skull with gold leaf cracks in the kintsugi tradition. A daily reminder to live well.",
    inStock: 7,
  },
  {
    id: "hand", slug: "the-hand",
    name: "The Hand — Cream Beeswax Anatomy",
    collection: "The Sculptural Collection", subcategory: "Curio",
    price: 84, image: hand,
    material: ["Beeswax"], color: ["Cream"],
    height: 22, width: 8, length: 10, burnHours: 40,
    scent: "Honeyed beeswax, vanilla orchid",
    story: "An anatomically sculpted hand reaching skyward, cast in pure beeswax. The flame burns at the fingertip.",
    inStock: 8,
  },
  {
    id: "phone", slug: "rotary-phone",
    name: "Rotary Phone — Burgundy Lacquer",
    collection: "The Sculptural Collection", subcategory: "Object",
    price: 132, image: phone,
    material: ["Soy"], color: ["Burgundy", "Red", "Gold"],
    height: 18, width: 16, length: 22, burnHours: 56,
    scent: "Bakelite, smoked leather, pipe tobacco",
    story: "A 1940s desk telephone reborn in glossy burgundy soy wax with brass dial. Weighs 1.4kg — built like an object, burns like a candle.",
    inStock: 4,
  },
  {
    id: "grapes", slug: "wine-grapes",
    name: "Wine Grapes — Burgundy Vine",
    collection: "Botanical", subcategory: "Vine",
    price: 76, image: grapes,
    material: ["Soy"], color: ["Burgundy", "Gold"],
    height: 18, width: 10, length: 10, burnHours: 38,
    scent: "Black currant, red wine, fig leaf",
    story: "A cluster of wine-dark grapes wrapped in gilded vine leaves. Sculpted grape-by-grape in deep burgundy soy.",
    inStock: 9,
  },
];

export const collections = ["Mythology", "Animals", "Botanical", "The Sculptural Collection"] as const;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, count = 3) =>
  products.filter((x) => x.id !== p.id && x.collection === p.collection).slice(0, count);
