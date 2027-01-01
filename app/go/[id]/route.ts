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
  "ai-3d-furniture-generator", "video-walkthrough", "find-furniture-from-photo", "wall-art-visualizer", "subscription",
];
const TD = "https://techdrawai.com";
// TechDraw AI tool pages: link as /go/td-<slug>
const TD_TOOLS = [
  "text-to-cad", "text-to-stl", "text-to-technical-drawing", "image-to-dxf", "drawing-to-cad-model", "ai-cad-model-generator",
  "ai-technical-drawing-generator", "ai-technical-drawing-3d-printing", "ai-technical-drawing-clothes", "ai-technical-drawing-furniture",
  "ai-technical-drawing-machine-parts", "ai-technical-drawing-sheet-metal", "ai-technical-drawing-woodworking", "orthographic-drawing",
  "dxf-to-stl", "stl-to-dxf", "svg-to-dxf", "dwg-to-dxf", "dxf-viewer", "dwg-viewer", "stl-repair", "laser-cutting-cost-calculator",
  "gcode-viewer", "gcode-to-stl", "step-to-3mf", "step-viewer", "glb-to-stl", "sldprt-to-stl",
  "solidworks-viewer", "stl-to-3mf", "3mf-to-stl", "exploded-view",
];
const TARGETS: Record<string, string> = {
  "td-start": `${TD}/?${UTM}`,
  ...Object.fromEntries(TD_TOOLS.map((t) => [`td-${t}`, `${TD}/${t}?${UTM}`])),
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
