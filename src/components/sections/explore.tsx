import { TileSection } from "../explore/tile-section";
import { measureItems } from "../explore/explore-items";

export function Explore() {
  return (
    <TileSection
      id="features"
      eyebrow="Platform"
      title="Watch a visit turn into a lead."
      body="See who is on your site right now, the form field where people give up, and the campaign behind every enquiry. Reports go to your team or your client on a schedule."
      items={measureItems}
    />
  );
}
