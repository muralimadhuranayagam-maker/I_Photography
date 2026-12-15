import { PHOTO_GUIDES, type PhotoGuide, type PhotoPlace } from "@/lib/photo-guide";

/** A small outline drawn in the recommended shape. */
function ShapeIcon({ ratio: [w, h] }: { ratio: [number, number] }) {
  const scale = 26 / Math.max(w, h);
  return (
    <span aria-hidden className="ip-shape">
      <span style={{ width: w * scale, height: h * scale }} />
    </span>
  );
}

const pixels = ({ size }: PhotoGuide) => size.join(" × ");
const shape = ({ shape, ratio }: PhotoGuide) => `${shape} (${ratio.join(":")})`;

/** "Best for this section" line beside a photo field. */
export function PhotoSizeNote({ place, intro }: { place: PhotoPlace; intro?: string }) {
  const guide: PhotoGuide = PHOTO_GUIDES[place];
  return (
    <>
      {intro && <p className="field-description ip-size-intro">{intro}</p>}
      <div className="ip-size-note">
        <ShapeIcon ratio={guide.ratio} />
        <div>
          <p>
            Recommended for this section: <strong>{shape(guide)}</strong>, <strong>{pixels(guide)} pixels</strong>
          </p>
          <p>
            {!guide.anyShape && "Other shapes also work, but the edges get cut off to fit. "}
            {guide.note}
          </p>
        </div>
      </div>
    </>
  );
}

/** Every recommended size in one list, for the photo library. */
export function PhotoSizeGuide() {
  return (
    <details className="ip-size-guide">
      <summary>Which photo size should I use?</summary>
      <table>
        <thead>
          <tr>
            <th>Where it appears</th>
            <th>Best shape</th>
            <th>Pixels</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries<PhotoGuide>(PHOTO_GUIDES).map(([key, guide]) => (
            <tr key={key}>
              <td>{guide.place}</td>
              <td>
                <span className="ip-size-shape">
                  <ShapeIcon ratio={guide.ratio} />
                  {shape(guide)}
                </span>
              </td>
              <td>{pixels(guide)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Keep each photo under 10 MB, with faces near the centre.</p>
    </details>
  );
}
