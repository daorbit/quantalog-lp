import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Google Analytics 4 and Search Console in one dashboard";

export default function Image() {
  return ogImage({ eyebrow: "Google Analytics & Search Console", title: "GA4 and Search Console, in one place" });
}
