/**
 * The best photo shape for each place on the website, shown beside the upload
 * boxes in the admin. If a section's frame changes shape, update it here too.
 */
export interface PhotoGuide {
  /** Where the photo appears, in the visitor's terms. */
  place: string;
  shape: "Tall" | "Wide" | "Square";
  /** Width and height of the frame, e.g. [4, 5]. */
  ratio: [number, number];
  /** A good upload size in pixels. */
  size: [number, number];
  /** True where the frame follows the photo, so nothing is cut off. */
  anyShape?: boolean;
  note?: string;
}

const BLACK_AND_WHITE = "Upload it in colour. The website shows it in black and white.";

export const PHOTO_GUIDES = {
  homepagePhoto: {
    place: "Homepage gallery",
    shape: "Tall",
    ratio: [3, 4],
    size: [1200, 1600],
    anyShape: true,
    note: "The gallery shows any shape in full. The first 14 photos also move across the About section, where wide ones lose their sides.",
  },
  albumCover: {
    place: "Album cover",
    shape: "Wide",
    ratio: [4, 3],
    size: [2400, 1800],
    note: "Also fills the top of the album page, so keep people near the centre.",
  },
  albumGallery: { place: "Photos inside an album", shape: "Tall", ratio: [3, 4], size: [1500, 2000] },
  service: { place: "Services", shape: "Tall", ratio: [4, 5], size: [1200, 1500] },
  review: { place: "Review photo", shape: "Square", ratio: [1, 1], size: [600, 600] },
  aboutCover: {
    place: "About: opening photo",
    shape: "Wide",
    ratio: [16, 9],
    size: [2400, 1350],
    note: `Phones show only the middle, so keep people near the centre. ${BLACK_AND_WHITE}`,
  },
  aboutPortrait: {
    place: "About: owner's portrait",
    shape: "Tall",
    ratio: [4, 5],
    size: [1200, 1500],
    note: BLACK_AND_WHITE,
  },
  aboutDetail: {
    place: "About: small photo beside the owner",
    shape: "Square",
    ratio: [1, 1],
    size: [1000, 1000],
    note: "Best with a photo of the owner at work. Leave it empty to show the black IR logo card.",
  },
  portfolioBand: {
    place: "Portfolio: title band",
    shape: "Wide",
    ratio: [16, 9],
    size: [2400, 1350],
    note: BLACK_AND_WHITE,
  },
  bookingBackdrop: {
    place: "Booking: background",
    shape: "Wide",
    ratio: [16, 9],
    size: [2400, 1350],
    note: BLACK_AND_WHITE,
  },
  whyFeature: {
    place: "Why IPhotographz: side photo",
    shape: "Tall",
    ratio: [3, 4],
    size: [1200, 1600],
    note: `Shown on computers only. ${BLACK_AND_WHITE}`,
  },
} satisfies Record<string, PhotoGuide>;

export type PhotoPlace = keyof typeof PHOTO_GUIDES;

/** Admin component config: the size note for one place on the website. */
export function photoSizeNote(place: PhotoPlace, intro?: string) {
  return {
    path: "/components/admin/PhotoSize#PhotoSizeNote",
    clientProps: { place, intro },
  };
}
