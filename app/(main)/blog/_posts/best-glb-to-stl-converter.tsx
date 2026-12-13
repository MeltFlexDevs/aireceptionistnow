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
  slug: "best-glb-to-stl-converter",
  title: "GLB to STL Converter: 6 Tools Tested for Size and Scale (2026)",
  description:
    "We ran a real-size chair and a 115-part engine GLB through 6 converters on 13 Dec 2026. Only one caught a wrong size before the STL reached the slicer.",
  date: "2026-12-13",
  updated: "2026-12-13",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-glb-to-stl-converter-collage.webp",
  ogImage: "/blog/best-glb-to-stl-converter-og.jpg",
  heroAlt:
    "Four panels: TechDraw AI warning that an engine GLB would be 743,384 mm long, plus three 3D printed lamps recolored with MeltFlex AI in amber, teal and terracotta",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Lamp renders: Teixeira Design Studio and Chris Granneberg on Behance",
  heroCreditUrl: "https://www.behance.net/gallery/209134931/Drop-Light",
  keywords: [
    "glb to stl converter",
    "glb to stl",
    "convert glb to stl",
    "glb to stl online",
    "glb to stl free",
    "glb file to stl for 3d printing",
    "best glb to stl converter",
  ],
  sections: [
    { id: "why-it-goes-wrong", title: "Why GLB to STL goes wrong" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "test-chair", title: "Test 1: a real-size chair" },
    { id: "test-engine", title: "Test 2: a 115-part engine" },
    { id: "ranking", title: "The 6 options, one by one" },
    { id: "workflow", title: "A routine for customer GLB files" },
    { id: "show-the-color", title: "Showing the customer the color" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI GLB to STL Converter",
      description:
        "Best for print services: free, no account, runs in the browser, shows the size before you download and was the only tool that caught our engine's wrong units.",
    },
    {
      name: "Convert3D GLB to STL",
      description:
        "Best for true-scale files on your own device. Correct size and upright for our chair, but no warning on the engine, and the free tier has a daily limit.",
      url: "https://convert3d.org/glb-to-stl",
    },
    {
      name: "ImageToStl GLB to STL",
      description:
        "Best for batches: up to 200 files, with units, up axis and repair options. It uploads your file and shows heavy ads.",
      url: "https://imagetostl.com/convert/file/glb/to/stl",
    },
    {
      name: "Online 3D Viewer",
      description:
        "Best free open source viewer that also exports STL. It keeps the file's raw numbers and Y-up, so you fix scale and rotation in the slicer.",
      url: "https://3dviewer.net/",
    },
    {
      name: "Blender",
      description:
        "Best free desktop route with full control over scale, axes and one STL per object. More steps than a web tool.",
      url: "https://www.blender.org/",
    },
    {
      name: "Aspose 3D Conversion",
      description:
        "A simple upload converter that worked, but it copied raw numbers: our real chair came out 0.83 mm wide and lying on its back.",
      url: "https://products.aspose.app/3d/conversion/glb-to-stl",
    },
  ],
  faqs: [
    {
      q: "What is the best GLB to STL converter?",
      a: "For a print service, TechDraw AI's free converter was our pick: it runs in the browser, needs no account, and it was the only tool we tested that flagged a file whose units were wrong before the STL was written. Convert3D is the best runner-up for true-scale output on your own device. ImageToStl is best for big batches if uploading is fine.",
    },
    {
      q: "Why is my STL tiny or huge after converting a GLB?",
      a: "The glTF standard says GLB numbers are meters, but STL has no units and slicers read its numbers as millimeters. A converter that copies the numbers makes a 0.83 m chair 0.83 mm wide. A converter that multiplies by 1,000 is right for that chair but turns an engine modeled in millimeters into a part 743 m long.",
    },
    {
      q: "Why is my converted model lying on its side?",
      a: "glTF defines +Y as up, while slicers stand models on Z. Converters that keep the raw axes leave the model on its back. TechDraw AI, Convert3D and ImageToStl turned our chair upright; Online 3D Viewer and Aspose did not, though Online 3D Viewer has a 90 degree rotation option on export.",
    },
    {
      q: "Does converting GLB to STL keep colors and textures?",
      a: "No. STL stores only triangles, so colors, textures and materials are dropped by every tool we tested. If you need color for a multi-material printer, ask for a 3MF or OBJ instead; TechDraw AI offers both from the same file.",
    },
    {
      q: "Is there a GLB to STL converter that does not upload my file?",
      a: "Yes. TechDraw AI and Online 3D Viewer read the GLB in your browser, and Convert3D lists itself as 100% private, on-device. ImageToStl and Aspose process files on their servers; ImageToStl keeps the STL for 4 hours and Aspose deletes uploads after 24 hours.",
    },
    {
      q: "Will a GLB to STL converter fix holes so the model prints?",
      a: "Not on its own. All six tools kept the same triangles, so our engine stayed exactly as open as the source file. ImageToStl has an optional check and repair mode; otherwise run the STL through a repair tool or your slicer's fix function before you quote.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: GLB to STL Converter and FAQ (tested 13 Dec 2026)",
    url: "/go/td-glb-to-stl",
    nofollow: true,
  },
  {
    title: "Convert3D: GLB to STL converter (tested 13 Dec 2026)",
    url: "https://convert3d.org/glb-to-stl",
  },
  {
    title: "Convert3D: pricing (read 13 Dec 2026)",
    url: "https://convert3d.org/pricing",
  },
  {
    title: "ImageToStl: Convert GLB to STL (tested 13 Dec 2026)",
    url: "https://imagetostl.com/convert/file/glb/to/stl",
  },
  {
    title: "Online 3D Viewer: user manual (read 13 Dec 2026)",
    url: "https://3dviewer.net/info/index.html",
  },
  {
    title: "Online 3D Viewer on GitHub: formats and libraries (read 13 Dec 2026)",
    url: "https://github.com/kovacsv/Online3DViewer",
  },
  {
    title: "Aspose: GLB to STL conversion app (tested 13 Dec 2026)",
    url: "https://products.aspose.app/3d/conversion/glb-to-stl",
  },
  {
    title: "Blender 5.3 Manual: STL import and export (read 13 Dec 2026)",
    url: "https://docs.blender.org/manual/en/latest/files/import_export/stl.html",
  },
  {
    title: "Blender Manual: glTF 2.0 import and export (read 13 Dec 2026)",
    url: "https://docs.blender.org/manual/en/latest/addons/import_export/scene_gltf2.html",
  },
  {
    title: "Khronos Group: glTF 2.0 Specification, coordinate system and units (read 13 Dec 2026)",
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html",
  },
  {
    title: "Khronos Group: glTF Sample Assets, 2CylinderEngine and SheenChair (test files)",
    url: "https://github.com/KhronosGroup/glTF-Sample-Assets",
  },
  {
    title: "What Make Art on YouTube: Convert GLB to STL in Blender",
    url: "https://www.youtube.com/watch?v=fAWQCyGvAg8",
  },
  {
    title: "MeltFlex AI: home page (used 13 Dec 2026 for the color images)",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "Diego Schreibvogel Cases: BAMBOO Lamp (Behance), source renders",
    url: "https://www.behance.net/gallery/233528017/BAMBOO-Lamp",
    nofollow: true,
  },
  {
    title: "Chris Granneberg: Analog Lighting Collection (Behance), source renders",
    url: "https://www.behance.net/gallery/181374325/Analog-Lighting-Collection",
    nofollow: true,
  },
  {
    title: "Teixeira Design Studio: Drop Light (Behance), source renders",
    url: "https://www.behance.net/gallery/209134931/Drop-Light",
    nofollow: true,
  },
  {
    title: "Teixeira Design Studio: Fold, Wall and Table light for Gantri (Behance), source renders",
    url: "https://www.behance.net/gallery/182843285/Fold-Wall-Table-light-%28Gantri%29",
    nofollow: true,
  },
  {
    title: "John Mauriello: Coral Lighting Collection (Behance), source render",
    url: "https://www.behance.net/gallery/101906937/Coral-Lighting-Collection",
    nofollow: true,
  },
  {
    title: "Ana Duje: Coffeelicious Figurine (Behance), source render",
    url: "https://www.behance.net/gallery/172870427/Coffeelicious-Figurine",
    nofollow: true,
  },
];

const DS = "Original render: BAMBOO Lamp by Diego Schreibvogel Cases";
const DS_URL = "https://www.behance.net/gallery/233528017/BAMBOO-Lamp";
const CG = "Original render: Analog Lighting Collection by Chris Granneberg";
const CG_URL = "https://www.behance.net/gallery/181374325/Analog-Lighting-Collection";
const TX = "Original render: Drop Light by Teixeira Design Studio";
const TX_URL = "https://www.behance.net/gallery/209134931/Drop-Light";
const TF = "Original render: Fold (Gantri) by Teixeira Design Studio";
const TF_URL =
  "https://www.behance.net/gallery/182843285/Fold-Wall-Table-light-%28Gantri%29";
const JM = "Original render: Coral Lighting Collection by John Mauriello";
const JM_URL = "https://www.behance.net/gallery/101906937/Coral-Lighting-Collection";
const AD = "Original render: Coffeelicious Figurine by Ana Duje";
const AD_URL = "https://www.behance.net/gallery/172870427/Coffeelicious-Figurine";

export default function Body() {
  return (
    <>
      <Lead>
        GLB to STL converter tools turn a 3D web model into the triangle file a
        slicer prints, and the hard part is size and orientation, not the
        triangles. In our 13 December 2026 test the best pick for print services
        was{" "}
        <Ext href="/go/td-glb-to-stl" nofollow>
          TechDraw AI
        </Ext>
        : free, in the browser, and the only tool in our test that caught a file
        with wrong units, though it drops color like every STL tool.
      </Lead>
      <P>
        Convert3D is the runner-up for true-scale files on your own device.
        ImageToStl is best for batches if uploading is fine. Online 3D Viewer,
        Blender and Aspose all work, but expect to fix scale or rotation
        yourself.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is our pick for customer files.</Strong> Free,
            no account, nothing uploaded, and it shows the size in millimeters
            before you download.
          </>,
          <>
            <Strong>Only TechDraw AI caught the bad engine file.</Strong>{" "}
            Convert3D and ImageToStl wrote it as 743 m long, with no warning.
          </>,
          <>
            <Strong>Convert3D and ImageToStl got the real chair right.</Strong>{" "}
            826.6 mm wide and upright, which is what the glTF standard asks for.
          </>,
          <>
            <Strong>Online 3D Viewer and Aspose copy raw numbers.</Strong> Our
            real chair became 0.83 mm wide and lay on its back.
          </>,
          <>
            <Strong>No tool repairs the mesh.</Strong> All six kept the exact
            same triangles, holes included.
          </>,
        ]}
      />

      <H2 id="why-it-goes-wrong">Why does GLB to STL go wrong so often?</H2>
      <P>
        Customers send GLB files because that is what AI 3D generators, web
        configurators and model stores hand out. The glTF 2.0 specification is
        clear about two things that matter for printing.
      </P>
      <P>
        It says &quot;The units for all linear distances are meters&quot; and
        &quot;glTF defines +Y as up&quot;. STL has no units at all; ImageToStl
        puts it well: STL files &quot;do not contain any scale information, and
        the units are arbitrary&quot;. Slicers read STL numbers as millimeters
        and stand models on Z.
      </P>
      <Table
        caption="What changes between GLB and STL, from the glTF 2.0 specification and the tool pages, read 13 December 2026"
        head={["", "GLB (binary glTF 2.0)", "STL", "What it means for a print shop"]}
        rows={[
          ["Units", "Meters, by the standard", "None; slicers assume mm", "A straight copy is 1,000 times too small"],
          ["Up axis", "+Y is up", "Slicers use Z up", "A straight copy lies on its back"],
          ["Colors and textures", "Yes", "No", "Lost in every tool; use 3MF or OBJ for color"],
          ["Several meshes", "Scene tree with node transforms", "One triangle list", "Each part must be moved to its place first"],
          ["Compression", "Draco or meshopt allowed", "None", "The reader must decode both"],
        ]}
      />
      <P>
        The catch is that many files break the meters rule. Our engine test file
        was clearly modeled in millimeters. A converter that trusts the standard
        blindly makes it 743 m long.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        On 13 December 2026 we ran two official Khronos sample files through each
        web tool with default settings and no account. We read every STL back
        with trimesh, an open source mesh library, and checked size, up axis,
        triangles and open edges.
      </P>
      <UL>
        <LI>
          <Strong>Test 1, a real-size chair:</Strong> SheenChair.glb, a velvet
          chair modeled at true size (0.83 m wide), 4 meshes, 39,936 triangles.
          This is what a furniture store or configurator sends.
        </LI>
        <LI>
          <Strong>Test 2, a mechanical assembly:</Strong> 2CylinderEngine.glb,
          115 placed meshes and 121,496 triangles, whose numbers are really
          millimeters. This is the classic mislabeled file.
        </LI>
      </UL>
      <P>
        <Strong>Tested hands-on:</Strong> TechDraw AI, Convert3D, ImageToStl,
        Online 3D Viewer and Aspose. <Strong>Reviewed from its manual:</Strong>{" "}
        Blender. We do not create accounts or start trials.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. We report below where other tools did as
        well or better. Prices are the ones each vendor showed on 13 December
        2026.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices and limits from each vendor's own page, checked 13 December 2026"
        head={["#", "Tool", "Best for", "Price checked 13 Dec 2026", "File leaves your computer?", "Fixes units and up axis?", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI", "Print services, customer files", "Free, no account", "No", "Yes, and warns on odd sizes", "Yes"],
          ["2", "Convert3D", "True scale on your device", "Free daily limit; Pro USD 29/mo", "No, per its page", "Yes, no warning", "Yes"],
          ["3", "ImageToStl", "Batches up to 200 files", "Free, with ads", "Yes, STL kept 4 hours", "Yes (Auto), no warning", "Yes"],
          ["4", "Online 3D Viewer", "Free viewer plus export", "Free, open source", "No", "No; rotation option only", "Yes"],
          ["5", "Blender", "Full control on desktop", "Free, open source", "No, desktop", "Manual settings", "No"],
          ["6", "Aspose 3D Conversion", "Quick one-off upload", "Free web app", "Yes, deleted after 24 hours", "No", "Yes"],
        ]}
      />

      <H2 id="test-chair">Test 1: which converter got the real chair right?</H2>
      <P>
        Every tool kept all 39,936 triangles. The results split on size and
        orientation, which is exactly what decides whether the file prints.
      </P>
      <Table
        caption="Our test, 13 December 2026: SheenChair.glb (a 0.83 m chair) converted to STL and read with trimesh"
        head={["Tool", "Width as the slicer reads it", "Height", "Standing upright", "Where it ran", "Notes"]}
        rows={[
          ["TechDraw AI", "100 mm", "83 mm", "Yes", "Browser", "Set to 100 mm and said why; Metres keeps true size"],
          ["Convert3D", "826.6 mm", "686 mm", "Yes", "Device", "True size, as the standard says"],
          ["ImageToStl", "826.6 mm", "686 mm", "Yes", "Server, about 3 s", "Same result; full-screen ad on the way"],
          ["Online 3D Viewer", "0.83 mm", "0.57 mm", "No, on its back", "Browser", "Raw numbers copied"],
          ["Aspose", "0.83 mm", "0.57 mm", "No, on its back", "Server, about 7 s", "Raw numbers copied"],
        ]}
      />
      <Figure
        src="/blog/g2s-bed-test.webp"
        alt="Three front views of the same chair on a dashed 256 by 256 mm build plate: TechDraw AI's chair fits at 100 mm, ImageToStl's is 826.6 mm and far larger than the plate, and the Online 3D Viewer and Aspose chair is a dot under 1 mm"
        width={1600}
        height={620}
        caption="Our plot of the three kinds of result on a 256 mm build plate. Convert3D matched ImageToStl."
      />
      <P>
        Convert3D and ImageToStl did what the standard says: meters became
        millimeters, so a real chair is 826.6 mm wide. That is correct, and it
        will not fit a desktop printer, so you scale it in the slicer anyway.
      </P>
      <P>
        TechDraw AI made a different call. Its page said the chair would be 827
        mm, &quot;which is not a size anyone prints&quot;, and set it to 100 mm.
        You can type any size or pick Metres to keep the true one. Online 3D
        Viewer and Aspose copied the numbers, so a slicer sees a chair under 1 mm
        wide, lying on its back.
      </P>

      <H2 id="test-engine">Test 2: what happens to a file with the wrong units?</H2>
      <P>
        The engine file breaks the meters rule. Its numbers are millimeters, so
        the honest real size is about 743 mm long. Here the tools that follow
        the standard went badly wrong.
      </P>
      <Table
        caption="Our test, 13 December 2026: 2CylinderEngine.glb (115 meshes, 121,496 triangles) converted to STL and read with trimesh"
        head={["Tool", "Length as the slicer reads it", "Warning shown?", "Triangles", "Open edges (same as source)"]}
        rows={[
          ["TechDraw AI", "100 mm, or 743.4 mm with Millimetres picked", "Yes: would be 743,384 mm", "121,496", "19,349"],
          ["Convert3D", "743,384 mm (743 m)", "No", "121,496", "19,349"],
          ["ImageToStl", "743,384 mm (743 m)", "No", "121,496", "19,349"],
          ["Online 3D Viewer", "743.4 mm, axes not turned", "No", "121,496", "19,349"],
        ]}
      />
      <Figure
        src="/blog/g2s-techdraw-engine.webp"
        alt="TechDraw AI GLB to STL converter with the engine loaded: 121,496 triangles and 115 parts, a note that read as meters the model would be 743,384 mm long and has been set to 100 mm, unit choices of meters, centimeters, millimeters and inches, a size box and an upright checkbox"
        width={1400}
        height={826}
        caption="TechDraw AI with our engine file: it flags the 743,384 mm reading and lets you pick the real unit."
      />
      <P>
        TechDraw AI was the only tool that noticed. Picking Millimetres showed
        743.4 by 268.0 by 273.0 mm, the true size. Online 3D Viewer was
        accidentally close, because it copies raw numbers, but it left the
        glTF axes unturned.
      </P>
      <P>
        One more honest point: the engine stayed exactly as open as the source.
        Every tool kept 19,349 open edges. A converter moves triangles; it does
        not make a model printable.
      </P>

      <H2 id="ranking">The 6 options, one by one</H2>

      <H3>1. TechDraw AI GLB to STL: best for print services</H3>
      <P>
        Best for: a print farm or service bureau that gets GLB files from
        customers and wants the size checked before anything reaches the slicer.
        Both test files downloaded in seconds with no account.
      </P>
      <UL>
        <LI>
          <Strong>Local:</Strong> the page says &quot;Drop a file here. It
          never leaves your browser.&quot; It reads files with three.js and
          decodes Draco and meshopt compression.
        </LI>
        <LI>
          <Strong>Free:</Strong> &quot;No sign-up · no upload · no watermark ·
          no file size limit&quot;. We downloaded without signing in.
        </LI>
        <LI>
          <Strong>Size first:</Strong> unit choices, a longest-side box and an
          upright checkbox, with the size in millimeters shown before download.
        </LI>
        <LI>
          <Strong>Also:</Strong> 3MF and OBJ from the same file.
        </LI>
      </UL>
      <P>
        The limits: it does not repair holes, and it drops color like every STL
        tool. Its 100 mm default is a guess you should overwrite with the size
        the customer ordered. For broken meshes the same site has an{" "}
        <Ext href="/go/td-stl-repair" nofollow>
          STL repair tool
        </Ext>
        , which we tested in our{" "}
        <Internal href="/blog/best-stl-repair-software">STL repair software</Internal>{" "}
        review.
      </P>

      <H3>2. Convert3D: true scale on your own device</H3>
      <P>
        Best for: makers who trust their files and want the standard-correct
        result without uploading. The page promises &quot;No sign up or credit
        card required&quot;, and its pricing table lists &quot;100% private,
        on-device&quot; conversion.
      </P>
      <P>
        It got the chair exactly right. On the engine it wrote a 743 m part with
        no warning. The free tier has a daily limit; Pro showed USD 29 a month.
      </P>

      <H3>3. ImageToStl: best for batches</H3>
      <Figure
        src="/blog/g2s-imagetostl-options.webp"
        alt="ImageToStl GLB options dialog with settings for point cloud faces, empty points, texture adjustments, up axis transform, units and make printable, all on Auto or Off, and STL options for binary format and a voxelizer"
        width={1400}
        height={666}
        caption="ImageToStl's options: Units and Up Axis Transform default to Auto, and there is a repair mode."
      />
      <P>
        Best for: converting many files at once. The page allows files up to 500
        MB and &quot;up to 200 files at a time&quot;. It offers Units, Up Axis
        and a &quot;Check and repair&quot; mode that no other web tool here has.
      </P>
      <P>
        The trade-offs: the file is uploaded, and the STL &quot;is stored for 4
        hours after upload&quot;. Clicking Options opened a full-screen ad for us.
        On the engine it matched Convert3D: 743 m, no warning.
      </P>

      <H3>4. Online 3D Viewer: free viewer that also exports</H3>
      <Figure
        src="/blog/g2s-o3d-export.webp"
        alt="Online 3D Viewer with the velvet chair loaded, an export dialog set to Stereolithography Binary with scope and rotation options, and a details panel listing 39,936 triangles and a size of 0.83 by 0.69 by 0.57"
        width={1400}
        height={696}
        caption="Online 3D Viewer exports STL, but with no scale setting: the chair keeps its 0.83 size."
      />
      <P>
        Best for: checking a GLB before you quote. Its manual says local files
        are not uploaded and &quot;the entire process happens in your
        browser&quot;. It is open source and shows triangle counts and sizes.
      </P>
      <P>
        As a converter it is basic. There is no scale option, so meters stay
        meters. A rotation option of 90 degrees can fix the up axis if you
        remember to set it.
      </P>

      <H3>5. Blender: free desktop route with full control</H3>
      <P>
        Best for: awkward files you need to clean, split or scale by hand.
        Blender imports glTF, and its STL export has a Scale field, Forward and
        Up axis settings and Batch, which writes &quot;each object as a separate
        STL file&quot;.
      </P>
      <VideoEmbed
        id="fAWQCyGvAg8"
        title="Convert GLB to STL in Blender: Fast 3D Printing Export Guide"
        caption="What Make Art walks through the import and STL export steps in Blender."
      />
      <P>
        The cost is time. For a 0.83 m chair you set a scale of 1,000 to get
        millimeters, then check the axes. That is fine for one tricky job, slow
        for a queue of quotes.
      </P>

      <H3>6. Aspose 3D Conversion: quick upload, raw numbers</H3>
      <P>
        Best for: a one-off conversion when you will fix scale in the slicer
        anyway. It converted our chair in about 7 seconds. Aspose says it will
        &quot;delete uploaded files after 24 hours&quot;.
      </P>
      <P>
        The result copied the raw numbers and kept Y up: 0.83 mm wide, on its
        back. For a print shop that is the worst outcome of the six, because it
        looks like a failed file.
      </P>

      <H2 id="workflow">How should a print shop handle a customer&apos;s GLB?</H2>
      <OL>
        <LI>
          <Strong>Ask what size they want.</Strong> A GLB rarely says, and the
          meters rule is often broken.
        </LI>
        <LI>
          <Strong>Convert with the size visible.</Strong> Check the millimeter
          size before you download, not after the slicer opens it.
        </LI>
        <LI>
          <Strong>Stand it upright.</Strong> Y-up to Z-up is one setting; make
          sure it is on.
        </LI>
        <LI>
          <Strong>Check for open edges.</Strong> AI and web models are often not
          closed. Repair before you quote.
        </LI>
        <LI>
          <Strong>Need color?</Strong> Ask for 3MF or OBJ instead of STL.
        </LI>
      </OL>
      <P>
        Quote requests often arrive by phone while the printers run. If they go
        to voicemail, our{" "}
        <Internal href="/blog/missed-call-text-back">missed call text back</Internal>{" "}
        guide covers a cheap fix. Shops that also get CAD files should see our{" "}
        <Internal href="/blog/best-step-to-3mf-converter">STEP to 3MF converter</Internal>{" "}
        test.
      </P>

      <H2 id="show-the-color">From the STL to the customer: showing the color</H2>
      <P>
        The STL answers the printer&apos;s question: what shape, what size? The
        customer often asks a different one: what will it look like in navy, or
        in terracotta?
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on renders of 3D printed products by
        designers on Behance. Each run asked for one change of filament color.
        All ten came back usable on the first try.
      </P>
      <Figure
        src="/blog/g2s-bamboo-coral.webp"
        alt="A slim table lamp with a white glowing shade and a coral pink base on a round bamboo stand between bamboo leaves"
        width={896}
        height={1114}
        caption="Asked: the lime green base in coral PLA. Got it; the shade, stand and leaves stayed."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/g2s-bamboo-navy.webp"
        alt="Close-up of a lamp base in matte navy blue with a dimmer slot and a navy cable on a bamboo stand"
        width={896}
        height={1100}
        caption="Asked: base and cable in navy PETG. Got both, including the cable."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/g2s-cube-teal.webp"
        alt="A lamp made of stacked teal blocks with a white glowing head block and a white cable on a white background"
        width={1200}
        height={799}
        caption="Asked: orange blocks in teal and the yellow head in white. Got both."
        credit={CG}
        creditUrl={CG_URL}
      />
      <Figure
        src="/blog/g2s-cube-graphite.webp"
        alt="A block lamp column in graphite grey with an orange head glowing onto a white cup of pencils in a warm room"
        width={1200}
        height={799}
        caption="Asked: the white column in graphite grey. Got it; the orange head and the glow stayed."
        credit={CG}
        creditUrl={CG_URL}
      />
      <Figure
        src="/blog/g2s-lantern-sage.webp"
        alt="A ribbed glowing lantern lamp with a sage green textured base and sage green top tray on a grey background"
        width={896}
        height={1120}
        caption="Asked: the beige base and tray in sage green PLA. Got it; the glowing shade stayed."
        credit={TX}
        creditUrl={TX_URL}
      />
      <Figure
        src="/blog/g2s-lantern-amber.webp"
        alt="Close-up of a ribbed lamp shade in translucent amber orange with visible print layer lines, holding an earbuds case on top"
        width={896}
        height={1120}
        caption="Asked: the shade in translucent amber PETG. Got it, glowing, with print layer lines still visible."
        credit={TX}
        creditUrl={TX_URL}
      />
      <Figure
        src="/blog/g2s-mushroom-terracotta.webp"
        alt="A mushroom-shaped table lamp in matte terracotta orange with a warm glow under the shade on a white background"
        width={1024}
        height={1024}
        caption="Asked: the whole cream lamp in terracotta PLA. Got it, inner glow included."
        credit={TF}
        creditUrl={TF_URL}
      />
      <Figure
        src="/blog/g2s-mushroom-desk-black.webp"
        alt="A desk with papers, a pen holder and a mug, and a mushroom-shaped lamp in matte black with only a faint light under its shade"
        width={1200}
        height={799}
        caption="Asked: the desk lamp in matte black, still glowing. Got the black; most of the glow was lost, a flaw."
        credit={TF}
        creditUrl={TF_URL}
      />
      <Figure
        src="/blog/g2s-coral-blue.webp"
        alt="An organic coral-shaped lamp form in glossy cobalt blue silk plastic on a black background"
        width={1200}
        height={675}
        caption="Asked: the white coral form in cobalt blue silk PLA. Got it, with a silk sheen."
        credit={JM}
        creditUrl={JM_URL}
      />
      <Figure
        src="/blog/g2s-figurine-mint.webp"
        alt="A designer figurine with a mint green top covered in white clouds, black beads on a stick and a pink and green base on a table"
        width={1200}
        height={802}
        caption="Asked: the lilac top in mint, clouds kept white. Got it; the base and beads stayed."
        credit={AD}
        creditUrl={AD_URL}
      />
      <P>
        The limits matter. MeltFlex AI edits a picture. It cannot read a GLB or
        an STL, keeps nothing to scale and does not know which filaments you
        stock. Agree the color with it; print from the STL.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
