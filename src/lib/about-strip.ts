import type { PhotoItem } from "@/lib/types";

/**
 * The client's own photos on the curved strip at the top of About.
 * Files live in public/about/strip (1000 px wide). Kept apart from the Portfolio on purpose.
 */
/**
 * Ordered so two photos from the same shoot never sit side by side,
 * including where the strip loops back to the start.
 */
const SHOTS: Array<[file: string, title: string, alt: string, category: string, size?: [number, number]]> = [
  ["01-couple-glance", "Engagement", "A bride smiling up at her groom on the beach", "engagement"],
  ["02-portrait-in-silk", "Ceremony portrait", "A girl in a purple and blue silk saree looking over her shoulder", "ceremony", [1000, 1248]],
  ["03-holding-hands", "Engagement", "A couple holding hands on the beach", "engagement"],
  ["04-first-birthday-family", "First birthday", "Parents lifting their smiling baby girl", "birthday"],
  ["05-bride-portrait", "Bridal portrait", "A bride in a red lehenga on the beach at dusk", "wedding"],
  ["06-couple-walk", "Couple shoot", "A woman resting her head on her partner's shoulder", "couple", [944, 1180]],
  ["07-harmony", "Harmony", "A couple walking hand in hand through a green field", "engagement"],
  ["08-maternity-kitchen", "Maternity", "An expecting couple sharing a quiet moment at home", "maternity"],
  ["09-baby-shower-couple", "Baby shower", "A couple smiling at each other at their baby shower", "maternity"],
  ["10-earrings", "Bridal details", "A bride putting on her diamond earrings", "wedding"],
  ["11-first-birthday-gifts", "First birthday", "A baby girl reading a card among her birthday gifts", "birthday"],
  ["12-blossom", "Blossom", "A husband helping his pregnant wife down the stairs", "maternity"],
  ["13-bride-on-the-beach", "Bridal portrait", "A bride in a red lehenga standing on the beach", "wedding", [1000, 1500]],
  ["14-ceremony-garland", "Ceremony", "A smiling girl in a jasmine and peacock-feather garland", "ceremony", [1000, 1248]],
  ["15-baby-shower-portrait", "Baby shower", "A mother-to-be in a green silk saree", "maternity"],
  ["16-necklace", "Bridal details", "Close-up of a bride's diamond necklace on a red lehenga", "wedding"],
  ["17-couple-close", "Couple shoot", "A couple standing close in front of a white arch", "couple"],
  ["18-maternity-laugh", "Maternity", "An expecting couple laughing together", "maternity"],
  ["19-first-birthday-card", "First birthday", "A first-birthday card with a baby in a pink dress", "birthday"],
];

export const ABOUT_STRIP_PHOTOS: PhotoItem[] = SHOTS.map(([file, title, alt, category, size = [1000, 1250]], i) => ({
  id: `about-strip-${i + 1}`,
  title,
  location: "",
  categorySlug: category,
  image: { url: `/about/strip/${file}.jpg`, alt, width: size[0], height: size[1] },
  order: i,
  showOnHomeGrid: false,
}));
