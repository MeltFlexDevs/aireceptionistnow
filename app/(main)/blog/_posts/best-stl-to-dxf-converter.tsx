import {
  Lead,
  P,
  H2,
  H3,
  UL,
  OL,
  LI,
  Strong,
  Ext,
  Internal,
  Callout,
  KeyTakeaways,
  FAQList,
  Figure,
  Table,
  VideoEmbed,
  Sources,
  type Source,
  type FaqItem,
} from "../_components/prose";

export const meta = {
  slug: "best-stl-to-dxf-converter",
  title: "STL to DXF Converter: 6 Tested for Laser and CNC Shops (2026)",
  description:
    "Six STL to DXF converters tested on one 3D part and one broken file on 11 Dec 2026: which DXF a laser or CNC shop can cut, and which upload your file.",
  date: "2026-12-11",
  updated: "2026-12-11",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-stl-to-dxf-converter-collage.webp",
  ogImage: "/blog/best-stl-to-dxf-converter-og.jpg",
  heroAlt:
    "Four pictures from our test: TechDraw AI cutting a 3D bracket plate into a flat outline, TechDraw AI and Innerscene outputs for a broken STL side by side, and two metal furniture renders restyled with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit: "Chair and stool renders: ZIAD MOHSEN and Aditya Patankar on Behance",
  heroCreditUrl: "https://www.behance.net/gallery/258089767/Beam-Chair",
  keywords: [
    "stl to dxf converter",
    "best stl to dxf converter",
    "convert stl to dxf",
    "stl to dxf for laser cutting",
    "stl to dxf free",
    "stl to dxf online",
    "3d model to dxf for cnc",
    "stl to 2d dxf",
  ],
  sections: [
    { id: "why-convert", title: "Why a shop needs a DXF, not an STL" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "test-results", title: "Test 1: a clean bracket plate" },
    { id: "broken-file", title: "Test 2: a broken STL" },
    { id: "ranking", title: "The 6 converters, one by one" },
    { id: "workflow", title: "A routine for customer STL files" },
    { id: "show-the-finish", title: "Showing the customer the finish" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI STL to DXF Converter",
      description:
        "Best for shops that handle confidential customer parts: free, no account, the file stays in the browser, and DXF, DWG, SVG and PDF come from the same cut. Writes polylines, not true arcs.",
    },
    {
      name: "ImageToStl STL to DXF",
      description:
        "Best geometry in our test: real circles and arcs, a cut length report and an exact size. The file is uploaded to its servers and the DXF is kept for 4 hours.",
      url: "https://imagetostl.com/convert/file/stl/to/dxf",
    },
    {
      name: "Innerscene STL to DXF",
      description:
        "Best local alternative: runs in the browser, spotted our plate as a flat part and wrote a clean cutting outline. Gave no warning on a broken file.",
      url: "https://www.innerscene.com/tools/stl-to-dxf",
    },
    {
      name: "FreeCAD",
      description:
        "Best free desktop route for awkward parts: mesh to shape, cross sections or 2D projections, then DXF export. More steps, and it can write duplicate lines.",
      url: "https://www.freecad.org/",
    },
    {
      name: "Autodesk Fusion",
      description:
        "Best for reverse engineering a mesh into an editable sketch with fitted curves. $680 a year on Autodesk's US page.",
      url: "https://www.autodesk.com/products/fusion-360/overview",
    },
    {
      name: "Convert3D",
      description:
        "Free and quick, but it exports a 3D model by default. Its 2D mode gave us three views as loose lines with no units in the file.",
      url: "https://convert3d.org/stl-to-dxf",
    },
  ],
  faqs: [
    {
      q: "What is the best STL to DXF converter for a laser or CNC shop?",
      a: "For customer files under NDA, TechDraw AI's free converter is our pick: no account, the file never leaves the browser, and it gave a closed, true-size outline in millimeters. If uploading is fine, ImageToStl wrote the cleanest geometry in our test, with real circles and arcs. Innerscene is a good second local option.",
    },
    {
      q: "Can a laser cutter use an STL file directly?",
      a: "Usually not. SendCutSend's laser guidelines say it cannot accept STL mesh files, and Ponoko's help answers STL with a plain no. Laser and waterjet shops want a 2D outline, most often a DXF, with closed paths at 1:1 scale.",
    },
    {
      q: "Why does my converted DXF not cut?",
      a: "Most often the DXF holds 3D faces or loose line segments instead of closed outlines, or it has no units. Xometry asks for a 2D, not 3D, DXF with all curves closed. Open the file in a viewer before you quote and check that every cut path is a closed loop.",
    },
    {
      q: "Is there a free STL to DXF converter that does not upload my file?",
      a: "Yes. TechDraw AI and Innerscene both read the STL inside your browser tab, and Convert3D says it does not upload to a server either. ImageToStl processes files on its own servers and says the DXF is stored for 4 hours.",
    },
    {
      q: "Section or outline: which DXF do I need?",
      a: "For a flat plate, both give the same profile. A section is one cut through the part at a chosen height. An outline is the silhouette seen from one side. For a stepped or flanged part, pick the section at the feature you want to cut, or rebuild the part in CAD.",
    },
    {
      q: "Can these converters unfold a bent sheet metal part?",
      a: "No. None of the six flattens a bent part into a flat pattern. That needs the original CAD model with sheet metal features, or a redraw. A section through a bent STL only gives the shape of that one slice.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: STL to DXF Converter and FAQ (tested 11 Dec 2026)",
    url: "/go/td-stl-to-dxf",
    nofollow: true,
  },
  {
    title: "ImageToStl: Convert STL to DXF (tested 11 Dec 2026)",
    url: "https://imagetostl.com/convert/file/stl/to/dxf",
  },
  {
    title: "Innerscene: STL to DXF converter (tested 11 Dec 2026)",
    url: "https://www.innerscene.com/tools/stl-to-dxf",
  },
  {
    title: "Convert3D: STL to DXF converter (tested 11 Dec 2026)",
    url: "https://convert3d.org/stl-to-dxf",
  },
  {
    title: "FreeCAD: home page (read 11 Dec 2026)",
    url: "https://www.freecad.org/",
  },
  {
    title: "FreeCAD documentation: Part ShapeFromMesh (read 11 Dec 2026)",
    url: "https://wiki.freecad.org/Part_ShapeFromMesh",
  },
  {
    title: "FreeCAD documentation: Mesh CrossSections (read 11 Dec 2026)",
    url: "https://wiki.freecad.org/Mesh_CrossSections",
  },
  {
    title: "FreeCAD documentation: Draft Shape2DView (read 11 Dec 2026)",
    url: "https://wiki.freecad.org/Draft_Shape2DView",
  },
  {
    title: "FreeCAD documentation: DXF import and export (read 11 Dec 2026)",
    url: "https://wiki.freecad.org/Draft_DXF",
  },
  {
    title: "Autodesk Help: Create Mesh Section Sketch in Fusion (read 11 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/ENU/Fusion-Mesh/files/MESH-CREATE-MESH-SECTION-SKETCH.htm",
  },
  {
    title: "Autodesk Help: Fit Curves to Mesh Section in Fusion (read 11 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/ENU/Fusion-Sketch/files/SKT-SKETCH-CREATE-FIT-CURVE-MESH-SECTION.htm",
  },
  {
    title: "Autodesk: Fusion overview and US prices (read 11 Dec 2026)",
    url: "https://www.autodesk.com/products/fusion-360/overview",
  },
  {
    title: "SendCutSend: laser cutting guidelines (read 11 Dec 2026)",
    url: "https://sendcutsend.com/laser-cutting-guidelines",
  },
  {
    title: "Xometry: preparing DXF files for sheet cutting (read 11 Dec 2026)",
    url: "https://www.xometry.com/resources/sheet/preparing-dxf-files",
  },
  {
    title: "OSH Cut: DXF for laser cutting (read 11 Dec 2026)",
    url: "https://www.oshcut.com/design-guide/dxf-for-laser-cutting",
  },
  {
    title: "Ponoko Help: can I use an STL or STEP file? (read 11 Dec 2026)",
    url: "https://help.ponoko.com/en/articles/4324874-can-i-use-a-stl-or-step-file",
  },
  {
    title: "Library of Congress: STL binary format description (read 11 Dec 2026)",
    url: "https://www.loc.gov/preservation/digital/formats/fdd/fdd000505.shtml",
  },
  {
    title: "Autodesk DXF reference: HEADER group codes, $INSUNITS (read 11 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2024/ENU/AutoCAD-DXF/files/GUID-A85E8E67-27CD-4C59-BE61-4DC9FADBE74A.htm",
  },
  {
    title: "Autodesk DXF reference: 3DFACE entity (read 11 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2020/ENU/AutoCAD-DXF/files/GUID-747865D5-51F0-45F2-BEFE-9572DBC5B151.htm",
  },
  {
    title: "MeshLab source: DXF exporter writes 3DFACE entities (read 11 Dec 2026)",
    url: "https://github.com/cnr-isti-vclab/vcglib/blob/main/wrap/io_trimesh/export_dxf.h",
  },
  {
    title: "Blender Extensions: Export AutoCAD DXF Format (read 11 Dec 2026)",
    url: "https://extensions.blender.org/add-ons/export-autocad-dxf-format-dxf/",
  },
  {
    title: "Aspose: STL to DXF converter (read 11 Dec 2026)",
    url: "https://products.aspose.app/cad/conversion/stl-to-dxf",
  },
  {
    title: "Kristian Laholm on YouTube: Fusion 360 Mesh Section Sketch",
    url: "https://www.youtube.com/watch?v=h0ZXrUgUMMY",
  },
  {
    title: "MeltFlex AI: home page (used 11 Dec 2026 for the finish images)",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "ZIAD MOHSEN: Beam Chair (Behance), source renders",
    url: "https://www.behance.net/gallery/258089767/Beam-Chair",
    nofollow: true,
  },
  {
    title: "Aditya Patankar: Workshop Stool Design (Behance), source render",
    url: "https://www.behance.net/gallery/225475959/Workshop-Stool-Design",
    nofollow: true,
  },
  {
    title: "Polina Partcevskaya: Workshop 3D (Behance), source renders",
    url: "https://www.behance.net/gallery/203637915/Workshop-3D",
    nofollow: true,
  },
  {
    title: "Maxim Gustarev: Galvanisation factory (Behance), source photo",
    url: "https://www.behance.net/gallery/71717823/Galvanisation-factory",
    nofollow: true,
  },
];

const ZM = "Original render: Beam Chair by ZIAD MOHSEN";
const ZM_URL = "https://www.behance.net/gallery/258089767/Beam-Chair";
const AP = "Original render: Workshop Stool Design by Aditya Patankar";
const AP_URL = "https://www.behance.net/gallery/225475959/Workshop-Stool-Design";
const PP = "Original render: Workshop 3D by Polina Partcevskaya";
const PP_URL = "https://www.behance.net/gallery/203637915/Workshop-3D";
const MG = "Original photo: Galvanisation factory by Maxim Gustarev";
const MG_URL = "https://www.behance.net/gallery/71717823/Galvanisation-factory";

export default function Body() {
  return (
    <>
      <Lead>
        STL to DXF converter software turns a customer&apos;s 3D mesh into the flat,
        closed outline a laser, plasma, waterjet or CNC router can cut. In our
        11 December 2026 test the best pick for a shop was{" "}
        <Ext href="/go/td-stl-to-dxf" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free converter: a true-size outline in millimeters, holes
        included, without uploading the part, though it writes curves as
        short straight segments, not true arcs.
      </Lead>
      <P>
        If uploading is fine, ImageToStl gave the cleanest geometry, with real
        circles and arcs. Innerscene is a second local option. FreeCAD and
        Autodesk Fusion are for parts that need real CAD work, and Convert3D
        is not cut-ready without cleanup.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is our pick for customer files.</Strong> Free,
            no account, nothing uploaded, and DXF, DWG, SVG and PDF from the
            same cut. It flagged our broken file in red.
          </>,
          <>
            <Strong>ImageToStl wrote the best DXF.</Strong> 3 circles, 4 arcs
            and 4 lines for our plate, holes at exactly 5.000 mm radius. The
            file goes to its servers.
          </>,
          <>
            <Strong>Innerscene is the other local tool.</Strong> It detected
            our 6 mm plate and wrote a clean cutting outline, but said nothing
            about the broken file.
          </>,
          <>
            <Strong>&quot;Converted&quot; is not &quot;cut-ready&quot;.</Strong>{" "}
            Convert3D&apos;s 2D mode gave 3,096 loose lines in three views,
            with no units in the file.
          </>,
          <>
            <Strong>No tool here unfolds sheet metal.</Strong> A bent part
            needs its CAD model or a redraw.
          </>,
        ]}
      />

      <H2 id="why-convert">Why does a laser or CNC shop need a DXF, not an STL?</H2>
      <P>
        An STL is a surface made of triangles. The Library of Congress format
        page describes the binary version as an 80 character header, a
        triangle count and 50 bytes for each triangle. There are no curves, no
        layers and no units.
      </P>
      <P>
        A cutter needs something else: closed 2D paths at 1:1 scale. That is
        why job shops turn STL files away or ask for a DXF. Here is what four
        of them say on their own pages.
      </P>
      <Table
        caption="What job shops ask for, quoted from their own guideline pages, read 11 December 2026"
        head={["Shop", "What it says about STL", "What it wants for flat cutting", "Rule worth knowing"]}
        rows={[
          ["SendCutSend", "\"We can't accept STL (mesh) or raster files\"", ".DXF (preferred), .DWG, .EPS, .AI", "\"Every cut path must form a closed shape\"; no cm or meter units"],
          ["Xometry", "Not mentioned; asks for a 2D file", "\"a 2D (not 3D) DXF file\"", "Over 48.5 units long is read as millimeters; under 1 unit as inches"],
          ["OSH Cut", "Not mentioned for 2D parts", "DXF, SVG or AI", "The file should \"only contain part outlines\""],
          ["Ponoko", "\"STL - Nope\", resave it", "STEP, DXF, SVG, EPS or Ai", "Use a 2D vector file"],
        ]}
      />
      <P>
        The trap is that many converters do produce a DXF, but a 3D one. The
        DXF format has a 3DFACE entity, a flat face with three or four
        corners, so a whole mesh can be dumped into DXF triangle by triangle.
        That file opens in CAD, but a laser cannot cut it.
      </P>
      <Figure
        src="/blog/s2d-forklift-blue.webp"
        alt="A blue forklift carrying stacks of square steel box sections through a large steel workshop with skylights"
        width={1200}
        height={675}
        caption="Steel stock in a fabrication hall. The forklift was yellow in the original; we asked MeltFlex AI to repaint it deep blue and the stacks stayed as they were."
        credit={MG}
        creditUrl={MG_URL}
      />

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We modeled a typical laser-cut part: a 120 by 80 mm bracket plate, 6
        mm thick, with 8 mm corner radii, two 10 mm holes and one 25 mm hole.
        The STL has 2,072 triangles. Its true cut area is 8,896.9 mm².
      </P>
      <UL>
        <LI>
          <Strong>Test 1, a clean file:</Strong> the plate as modeled,
          watertight.
        </LI>
        <LI>
          <Strong>Test 2, a broken file:</Strong> we deleted the 128 wall
          triangles on one half of a 10 mm hole, so the mesh is open there.
        </LI>
      </UL>
      <P>
        <Strong>Tested hands-on, no account:</Strong> TechDraw AI, ImageToStl,
        Innerscene and Convert3D. We downloaded every DXF and read it with
        ezdxf, an open source DXF library: entity types, the units header,
        closed loops, size and area.
      </P>
      <P>
        <Strong>Reviewed from official pages:</Strong> FreeCAD and Autodesk
        Fusion. Both are desktop CAD routes with more steps, and Fusion needs
        an account. We do not create accounts or start trials for reviews.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. We report below where TechDraw AI lost.
        Prices are the ones each vendor showed on 11 December 2026.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices and limits from each vendor's own page, checked 11 December 2026"
        head={["#", "Tool", "Best for", "Price checked 11 Dec 2026", "File leaves your computer?", "Output for cutting", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI", "Confidential customer parts", "Free, no account", "No", "Section as closed polylines; also DWG, SVG, PDF", "Yes"],
          ["2", "ImageToStl", "Cleanest geometry", "Free", "Yes, DXF kept 4 hours", "Outline, section or slices as lines, arcs and circles", "Yes"],
          ["3", "Innerscene", "Local outline with no setup", "Free, no paid tier", "No", "Cutting outline as closed polylines", "Yes"],
          ["4", "FreeCAD", "Awkward parts, free", "Free, open source", "No, desktop", "Cross sections or 2D projection, R12 or R14 DXF", "No"],
          ["5", "Autodesk Fusion", "Rebuilding the part in CAD", "$680/yr or $85/mo", "Cloud account", "Mesh section sketch with fitted curves", "No"],
          ["6", "Convert3D", "Quick 3D handoff", "Free; Pro plan sold", "No, per its page", "3D by default; 2D views as loose lines", "Yes"],
        ]}
      />

      <H2 id="test-results">Test 1: which converter gave a DXF you can cut?</H2>
      <P>
        Three of the four tools we ran gave a file a shop could send straight
        to the cutter. The difference was in how they drew the curves.
      </P>
      <Table
        caption="Our test, 11 December 2026: the downloaded DXF files read with ezdxf. Model: 120 x 80 mm plate, cut area 8,896.9 mm²"
        head={["Tool", "Mode", "What the DXF contains", "Units header", "Closed loops", "Size", "Net area"]}
        rows={[
          ["TechDraw AI", "Section at Z = 3 mm", "4 LWPOLYLINE, 1,032 vertices", "4 (mm)", "4 of 4", "120 x 80 mm", "8,896.9 mm²"],
          ["ImageToStl", "2D flattened, outline, top", "3 CIRCLE, 4 ARC, 4 LINE", "4 (mm)", "3 circles + 1 chained outline", "120 x 80 mm", "Not computed (lines and arcs)"],
          ["Innerscene", "Cutting outline", "4 POLYLINE, R12 file", "4 (mm)", "4 of 4", "120 x 80 mm", "8,896.9 mm²"],
          ["Convert3D", "2D multiview drawing", "3,096 LINE in 3 views", "None", "0", "144 x 98 mm sheet", "Not applicable"],
        ]}
      />
      <Figure
        src="/blog/s2d-dxf-grid.webp"
        alt="Four DXF files drawn side by side: TechDraw AI, ImageToStl and Innerscene each show the plate with three holes; Convert3D shows the plate plus a front and a side view as separate lines"
        width={1400}
        height={1034}
        caption="The four downloaded DXF files, drawn by our own script. Same shape three times; Convert3D adds two side views as loose lines."
      />
      <P>
        ImageToStl did the best drawing. It found the holes as circles of
        exactly 5.000 and 12.500 mm radius and the corners as arcs, and its
        report showed a cut length of 527.64 mm. We checked that number by
        hand: it matches the plate.
      </P>
      <Figure
        src="/blog/s2d-imagetostl-report.webp"
        alt="ImageToStl STL to DXF preview of the plate with its report: size 120 x 80 mm, 11 entities, 3 circles found, 4 arcs found, 0 open profiles, tolerance 0.05 mm"
        width={1400}
        height={603}
        caption="ImageToStl's report on our plate: 11 entities, 3 circles, 4 arcs, 0 open profiles."
      />
      <P>
        TechDraw AI and Innerscene wrote each loop as a polyline that follows
        the mesh. On TechDraw AI&apos;s file the 10 mm holes have 256 points
        each, with a radius between 4.998 and 5.000 mm. Most CAM software takes
        that fine; shops that want true arcs will prefer ImageToStl.
      </P>
      <P>
        Convert3D&apos;s page says it &quot;Exports a 3D model by
        default&quot;. Its 2D multiview mode gave a front, top and side view
        as 3,096 separate line segments, with no units header. You would have
        to delete two views and join the lines before cutting.
      </P>

      <H2 id="broken-file">Test 2: what happens with a broken STL?</H2>
      <P>
        Customer files are often not watertight. We opened one wall of a 10 mm
        hole and ran the file again. The tools split into two camps.
      </P>
      <Figure
        src="/blog/s2d-dxf-open.webp"
        alt="Two DXF files of the broken plate: TechDraw AI shows one small hole as a red half circle, Innerscene shows all three holes closed"
        width={1400}
        height={512}
        caption="Same broken STL. TechDraw AI writes the open chain in red on its own layer; Innerscene's outline closes it without a word."
      />
      <UL>
        <LI>
          <Strong>TechDraw AI</Strong> reported &quot;3 closed · 1 open&quot;
          and drew the broken hole as a red half circle, on a separate layer
          called OPEN. Its area readout rose to 8,975 mm², because the open
          hole no longer subtracts.
        </LI>
        <LI>
          <Strong>ImageToStl and Innerscene</Strong> both returned a clean
          plate with 0 open profiles and no warning. Their outline reads the
          shape from above, and the top face still showed the hole.
        </LI>
      </UL>
      <P>
        Be fair about what this means. For this plate, the outline tools gave
        the file you could cut at once. TechDraw AI gave a warning that the
        mesh is broken, which matters if the same STL also goes to a 3D
        printer or a quote based on volume. Its FAQ suggests running the file
        through its STL repair tool first.
      </P>
      <Figure
        src="/blog/s2d-techdraw-open.webp"
        alt="TechDraw AI STL to DXF converter with the broken plate loaded: the 3D model on the left, the plan cut on the right with one hole drawn as a red arc, and a status bar reading 3 closed, 1 open, 8975 mm²"
        width={1400}
        height={691}
        caption="TechDraw AI on the broken file: the red arc marks where the mesh is open."
      />

      <H2 id="ranking">The 6 converters, one by one</H2>

      <H3>1. TechDraw AI STL to DXF: best for confidential customer parts</H3>
      <Figure
        src="/blog/s2d-techdraw-test.webp"
        alt="TechDraw AI STL to DXF converter: the bracket plate in 3D on the left and its plan section on the right, with 2,072 triangles, 4 closed and 8897 mm² in the status bar"
        width={1400}
        height={691}
        caption="TechDraw AI on our clean plate: 4 closed loops and 8,897 mm², the true cut area."
      />
      <P>
        Best for: a laser, waterjet or router shop that gets parts under NDA
        and needs a cut file in a minute. Its FAQ says the STL &quot;is opened
        by code running in your browser tab and never sent to a server&quot;.
      </P>
      <UL>
        <LI>
          <Strong>Free:</Strong> the FAQ says &quot;Free, no watermark, no
          file size limit, and no account needed to convert or to
          download.&quot; We downloaded the DXF and the DWG without signing in.
        </LI>
        <LI>
          <Strong>Section, not shadow:</Strong> a slider picks the cut plane on
          Z, Y or X, and the outline redraws live with the enclosed area.
        </LI>
        <LI>
          <Strong>Units:</Strong> our DXF had $INSUNITS set to 4, which the
          DXF reference defines as millimeters.
        </LI>
        <LI>
          <Strong>Formats:</Strong> DXF, DWG, SVG and PDF from the same cut.
        </LI>
      </UL>
      <P>
        The limits: curves come out as polylines, not arcs. One cut gives one
        profile, so a part that changes with height needs the right slider
        position. It does not unfold bent sheet metal.
      </P>
      <P>
        Related tools on the same site that a shop may use next: an{" "}
        <Ext href="/go/td-dxf-viewer" nofollow>
          online DXF viewer
        </Ext>{" "}
        to check a customer&apos;s file, and{" "}
        <Ext href="/go/td-stl-repair" nofollow>
          STL repair
        </Ext>{" "}
        for broken meshes. We tested the repair tool in our{" "}
        <Internal href="/blog/best-stl-repair-software">STL repair software</Internal>{" "}
        review.
      </P>

      <H3>2. ImageToStl: best geometry, if uploading is fine</H3>
      <P>
        Best for: shops that want real arcs and circles, which make smaller
        files and smoother toolpaths. It offers an outline from any side, a
        section at any height or a stack of slices, and a polyline option that
        writes each closed shape as one entity.
      </P>
      <P>
        The trade-off is privacy. The page says files are processed &quot;on
        our dedicated conversion servers&quot;, and that the DXF &quot;is
        stored for 4 hours after upload&quot;. The size limit is 500 MB.
        Expect ads on the page.
      </P>

      <H3>3. Innerscene: best local alternative</H3>
      <Figure
        src="/blog/s2d-innerscene.webp"
        alt="Innerscene universal viewer with the bracket plate loaded in 3D and an Export menu bar, before the DXF download"
        width={1400}
        height={583}
        caption="Innerscene with our plate loaded. Its export menu offers a cutting outline, 3D faces, a view drawing and a three-view sheet."
      />
      <P>
        Best for: a second local tool. The page says it &quot;Runs in your
        browser. No upload, no signup, nothing to install.&quot; and opens
        files up to 200 MB. It also says there is &quot;no paid tier&quot;.
      </P>
      <P>
        It spotted our part as a flat 6 mm plate and put a cutting outline at
        the top of its export menu. The file was correct. It is an old R12 DXF
        with plain polylines, which every CAM package reads. On the broken
        file it gave no warning.
      </P>

      <H3>4. FreeCAD: best free desktop route for awkward parts</H3>
      <P>
        Best for: parts the one-click tools get wrong, such as a stepped part
        where you need one specific profile. FreeCAD is free and open source.
        The documented route is to turn the mesh into a shape, with an
        optional sewing tolerance, then make it a solid.
      </P>
      <P>
        From there, Mesh CrossSections or Part CrossSections give cuts at set
        heights, and Draft Shape2DView makes a 2D projection. The DXF exporter
        writes R12 or R14. The docs warn: &quot;a DXF created from 3D objects
        will contain duplicate lines&quot;, so clean up before you cut.
      </P>

      <H3>5. Autodesk Fusion: best for rebuilding the part in CAD</H3>
      <P>
        Best for: a shop that will edit the part, not just cut it. Fusion&apos;s
        Create Mesh Section Sketch draws the line &quot;where a plane intersects
        a mesh body&quot;. Fit Curves to Mesh Section then turns it into real
        sketch lines and arcs you can dimension and save as DXF.
      </P>
      <P>
        Autodesk&apos;s US page showed $680 a year, shown as $57 a month billed
        annually, or $85 month to month. The free personal-use license is for
        qualifying non-commercial users only, so a paying shop needs the
        commercial plan.
      </P>
      <VideoEmbed
        id="h0ZXrUgUMMY"
        title="Fusion 360 - Mesh to Sketch to Solid (Mesh Section Sketch)"
        caption="Kristian Laholm shows Fusion's Mesh Section Sketch: from an STL mesh to a sketch you can fit, edit and export."
      />

      <H3>6. Convert3D: quick, but not cut-ready</H3>
      <Figure
        src="/blog/s2d-convert3d.webp"
        alt="Convert3D result screen with top, front and right side views of the plate and a choice between 3D mesh and 2D multiview drawing"
        width={1400}
        height={773}
        caption="Convert3D's 2D multiview mode: three views of the plate, written as loose lines."
      />
      <P>
        Best for: handing a 3D model to someone with CAD. The page says it is
        free with &quot;No sign up&quot; and &quot;Not uploading to a
        server&quot;. It worked in a second.
      </P>
      <P>
        For cutting it is the weakest of the four we ran. The default is a 3D
        model, and the 2D mode gave three views as 3,096 unjoined segments
        with no units. A shop would spend longer cleaning that file than
        converting it again elsewhere.
      </P>

      <H2 id="workflow">How should a shop handle a customer&apos;s STL?</H2>
      <P>
        A short routine catches most bad files before they reach the bed.
      </P>
      <OL>
        <LI>
          <Strong>Ask for the CAD file first.</Strong> A STEP or a native DXF
          from the customer beats any conversion.
        </LI>
        <LI>
          <Strong>Convert locally if the part is confidential.</Strong>{" "}
          TechDraw AI or Innerscene keep the file in the browser.
        </LI>
        <LI>
          <Strong>Check the loops.</Strong> Every cut path must be closed.
          TechDraw AI shows open chains in red; a DXF viewer shows the rest.
        </LI>
        <LI>
          <Strong>Check the size.</Strong> Measure one known feature, such as
          a hole, before you quote. STL files carry no units.
        </LI>
        <LI>
          <Strong>Send the DXF back for sign-off</Strong> when the part
          matters. A PDF of the outline is enough for most customers.
        </LI>
      </OL>
      <Figure
        src="/blog/s2d-stools-plate.webp"
        alt="Three welded wire stools in yellow, red and blue with flat black perforated steel seats, standing among hand tools on a workshop floor"
        width={1200}
        height={424}
        caption="Asked: replace the wooden seats with laser-cut perforated black steel. Got it on all three stools; the frames and tools stayed."
        credit={AP}
        creditUrl={AP_URL}
      />
      <P>
        Quote requests often come in by phone while the machines run. If they
        go to voicemail, our{" "}
        <Internal href="/blog/missed-call-text-back">missed call text back</Internal>{" "}
        guide covers a cheap fix. Shops that also make drawings should read
        our{" "}
        <Internal href="/blog/best-orthographic-drawing-software">orthographic drawing software</Internal>{" "}
        test, and anyone receiving drawings our{" "}
        <Internal href="/blog/best-dwg-viewer">DWG viewer</Internal> test.
      </P>

      <H2 id="show-the-finish">From the cut file to the customer: showing the finish</H2>
      <P>
        A DXF answers the shop&apos;s question: what shape, what size? The
        customer often asks a different one: what will it look like in black
        powder coat, or in brass?
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on renders by designers on Behance.
        Each run asked for one change. Eight of nine came back usable; a
        perforated steel seat plate on a chair came back as a bare frame, so
        we dropped it.
      </P>
      <Figure
        src="/blog/s2d-chair-pair.webp"
        alt="Left: a bent tube chair with a chrome frame on a dark background. Right: the same chair with a glossy red frame"
        width={1292}
        height={382}
        caption="Before and after: the chrome frame asked in signal red powder coat. The seat, light and floor stayed."
        credit={ZM}
        creditUrl={ZM_URL}
      />
      <Figure
        src="/blog/s2d-chair-black.webp"
        alt="Close-up of a bent tube chair back and seat with the frame in matte black instead of chrome"
        width={1200}
        height={716}
        caption="Asked: the chrome frame in matte black powder coat. Got it; the grey seat fabric is unchanged."
        credit={ZM}
        creditUrl={ZM_URL}
      />
      <Figure
        src="/blog/s2d-chair-brass.webp"
        alt="A bent tube chair in brushed brass seen from the side against a pale wall with soft shadows"
        width={825}
        height={1200}
        caption="Asked: the chrome frame in brushed brass. Got it, with the wall shadows kept."
        credit={ZM}
        creditUrl={ZM_URL}
      />
      <Figure
        src="/blog/s2d-chair-orange.webp"
        alt="A CAD-style render of a tube chair with a bright orange frame and black seat on a white background"
        width={1200}
        height={976}
        caption="Asked: the grey CAD model in safety orange. Got it; the black seat stayed."
        credit={ZM}
        creditUrl={ZM_URL}
      />
      <Figure
        src="/blog/s2d-basin-steel.webp"
        alt="A curved sheet metal basin surround in brushed stainless steel with two faucets over a dark stone counter"
        width={960}
        height={1200}
        caption="Asked: the copper basin surround in brushed stainless steel. Got it; the warm light still tints one edge."
        credit={PP}
        creditUrl={PP_URL}
      />
      <Figure
        src="/blog/s2d-counter-perf.webp"
        alt="A shop counter in stainless steel beside a green curtain, with the wall panels behind it changed to black perforated steel sheet"
        width={960}
        height={1200}
        caption="Asked: the walnut wall panels as black perforated steel. Got it; the counter and terrazzo floor stayed."
        credit={PP}
        creditUrl={PP_URL}
      />
      <P>
        The limits matter. MeltFlex AI edits a picture. It cannot read an STL
        or a DXF, keeps nothing to scale and does not check that a finish
        suits the part. Agree the look with it; cut the part from the DXF.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>MeshLab.</Strong> It can save DXF, but its exporter source
          writes every triangle as a 3DFACE. That is a 3D mesh, not a cut
          path.
        </LI>
        <LI>
          <Strong>Blender.</Strong> DXF export is now an extension that writes
          R12 and, in its own words, is offered &quot;with limited
          supported&quot;. It was bundled up to Blender 4.1.
        </LI>
        <LI>
          <Strong>Aspose CAD.</Strong> It converts STL to DXF on its servers,
          deletes files after 24 hours, and stops after a number of free
          conversions unless you log in.
        </LI>
        <LI>
          <Strong>AnyConv.</Strong> Its STL to DXF page returned a 404 on 11
          December 2026.
        </LI>
      </UL>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
