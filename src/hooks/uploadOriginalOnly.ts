import type { CollectionBeforeChangeHook } from "payload";

/**
 * Sends only the original photo to Cloudinary, which makes its own smaller sizes.
 *
 * The storage plugin uploads Payload's resized copies alongside the original and lets
 * whichever finishes last overwrite the photo's link, so originals were being replaced
 * by a 480px crop. Dropping the copies here, before the plugin sees them, prevents that.
 */
export const uploadOriginalOnly: CollectionBeforeChangeHook = ({ data, req }) => {
  if (!req.file || !process.env.CLOUDINARY_CLOUD_NAME) return data;
  req.payloadUploadSizes = {};
  const none = { url: null, width: null, height: null, mimeType: null, filesize: null, filename: null };
  return { ...data, sizes: { thumbnail: none, card: none, hero: none } };
};
