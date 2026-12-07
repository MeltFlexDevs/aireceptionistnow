// Outbound redirects to MeltFlex AI. Blog posts link here (/go/<tool>) instead of to meltflexai.com:
// /go/ is disallowed in robots.txt and every response carries X-Robots-Tag, so crawlers never follow the hop.
// Same response for users and bots: this is not cloaking.
import { NextResponse } from "next/server";

const UTM = "utm_source=aireceptionistnow&utm_medium=referral&utm_campaign=blog";
const MF = "https://www.meltflexai.com";
const TOOLS = [
  "ai-fence-design", "ai-windows-design", "ai-doors-design", "ai-stairs-design", "ai-kitchen-design",
  "ai-bathroom-design", "ai-closet-design", "ai-office-design", "ai-lighting-design", "ai-interior-design",
  "ai-furniture-changer", "garden-design", "exterior-design", "floor-restyle", "paint-color-finder",
  "virtual-staging-ai", "restaurant-interior-design", "coffee-shop-interior-design", "ai-floor-plan-creator",
  "floorplan-to-3d", "ai-interior-style-transfer", "add-people-to-photos", "photo-to-render",
  "ai-3d-furniture-generator", "video-walkthrough", "find-furniture-from-photo", "wall-art-visualizer",
];
const TARGETS: Record<string, string> = {
  start: `${MF}/?${UTM}`,
  ...Object.fromEntries(TOOLS.map((t) => [t, `${MF}/${t}?${UTM}`])),
};

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const to = TARGETS[id];
  const headers = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" };
  if (!to) return new NextResponse("Not found", { status: 404, headers });
  return NextResponse.redirect(to, { status: 302, headers });
}
