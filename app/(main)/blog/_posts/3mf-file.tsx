import {
  P, H2, UL, OL, LI, Strong, Ext, Internal, Callout, KeyTakeaways, FAQList, Figure, Table, VideoEmbed, Sources,
  type Source, type FaqItem,
} from "../_components/prose";

export const meta = {
  slug: "3mf-file",
  title: "3MF File: What It Holds, and Should a Print Shop Ask for It?",
  description:
    "A 3MF file is a zip that holds a 3D model, its unit, colors and print settings. We ran four STL files through four converters to see what a 3MF really fixes.",
  date: "2026-12-29",
  updated: "2026-12-29",
  readingTime: "11 min read",
  tag: "Guides",
  hero: "/blog/3mf-file-collage.webp",
  ogImage: "/blog/3mf-file-og.jpg",
  heroAlt:
    "Six product pictures recolored with MeltFlex AI: a forest green desk organizer, three vases with a yellow one in the middle, two lattice stools with one yellow frame, a stack of terracotta lace stools, a teal toy car and a mustard yellow pendant lamp",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Nikolay Gavrilov, Jayson Agustin, Jenish Patel, Maria Cichy, Slava Stetsenko and Liza Il'ina, recolored with MeltFlex AI",
  keywords: ["3mf file", "what is a 3mf file", "3mf file format", "3mf vs stl", "open 3mf file", "stl to 3mf"],
  sections: [
    { id: "inside", title: "What is inside a 3MF file?" },
    { id: "vs-stl", title: "3MF vs STL" },
    { id: "test", title: "Our test: four STLs, four converters" },
    { id: "size-trap", title: "The unit problem" },
    { id: "strict", title: "Closed on screen, open on paper" },
    { id: "worth-it", title: "When is a 3MF worth it?" },
    { id: "export", title: "How to export a 3MF" },
    { id: "open", title: "How to open a 3MF file" },
    { id: "intake", title: "A 5-step check for customer files" },
    { id: "color", title: "Agreeing on color first" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "What is a 3MF file used for?",
      a: "It carries a model to a 3D printer or a print service. One file can hold several parts, the unit of measure, colors, a preview image and the slicer settings, so less has to be explained by email.",
    },
    {
      q: "Is 3MF better than STL?",
      a: "For printing, usually yes. It states its unit and can carry color and settings, which STL cannot. STL is still a safe fallback when a program or a print service does not list 3MF.",
    },
    {
      q: "Does converting STL to 3MF improve quality?",
      a: "Not the shape. All four converters we tested kept every triangle they were given, so curves stay as coarse as they were. One of the four, WaveSpeed, also closed the holes in our broken mesh.",
    },
    {
      q: "Can I open a 3MF file without a slicer?",
      a: "Partly. Change the extension of a copy from .3mf to .zip and you can look at the files inside, as Prusa's help page explains. To see the shape and its size you still need a slicer or a 3D viewer.",
    },
    {
      q: "Is a 3MF file always in millimeters?",
      a: "No. The specification allows micron, millimeter, centimeter, inch, foot and meter, and uses millimeter when no unit is given. All 16 converted files in our test said millimeter, including the four drawn in inches.",
    },
    {
      q: "Does a 3MF file contain G-code?",
      a: "A plain 3MF does not. It holds the model, and a slicer project adds settings, but the slicer still has to make the G-code for your printer. The 3MF Consortium lists a separate Toolpath Extension for machine toolpath data, dated September 2026.",
    },
    {
      q: "Why is a 3MF smaller than the same STL?",
      a: "The model text inside is zip compressed, and points can be listed once and reused. Our 104 KB bracket came out between 19 KB and 47 KB, depending on the converter.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  { title: "3MF Consortium: Core Specification on GitHub (read Dec 29, 2026)", url: "https://github.com/3MFConsortium/spec_core/blob/master/3MF%20Core%20Specification.md", nofollow: true },
  { title: "3MF Consortium: specification and extensions list (read Dec 29, 2026)", url: "https://3mf.io/spec/", nofollow: true },
  { title: "3MF Consortium: FAQ (read Dec 29, 2026)", url: "https://3mf.io/resources/faq/", nofollow: true },
  { title: "3MF Consortium: home page, ISO/IEC 25422:2025 (read Dec 29, 2026)", url: "https://3mf.io/", nofollow: true },
  { title: "3MF Consortium: sample files (downloaded and opened Dec 29, 2026)", url: "https://github.com/3MFConsortium/3mf-samples", nofollow: true },
  { title: "Prusa Knowledge Base: saving projects as 3MF (read Dec 29, 2026)", url: "https://help.prusa3d.com/article/saving-projects-as-3mf_1773", nofollow: true },
  { title: "Prusa Knowledge Base: supported file formats (read Dec 29, 2026)", url: "https://help.prusa3d.com/article/supported-file-formats_1772", nofollow: true },
  { title: "PrusaSlicer on GitHub: wipe_tower.3mf test file (downloaded and opened Dec 29, 2026)", url: "https://github.com/prusa3d/PrusaSlicer", nofollow: true },
  { title: "Bambu Studio on GitHub: flow rate calibration 3MF (downloaded and opened Dec 29, 2026)", url: "https://github.com/bambulab/BambuStudio", nofollow: true },
  { title: "JLC3DP: 3D printing quote, accepted file types (read Dec 29, 2026)", url: "https://jlc3dp.com/3d-printing-quote", nofollow: true },
  { title: "Autodesk Fusion help: 3D print a design (read Dec 29, 2026)", url: "https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-3D-PRINT.htm", nofollow: true },
  { title: "Onshape help: exporting files (read Dec 29, 2026)", url: "https://cad.onshape.com/help/Content/exporting-files.htm", nofollow: true },
  { title: "Onshape: using STL vs 3MF files (read Dec 29, 2026)", url: "https://www.onshape.com/en/resource-center/tech-tips/stl-vs-3mf-files-additive-manufacturing", nofollow: true },
  { title: "WaveSpeed: STL to 3MF converter (tested Dec 29, 2026)", url: "https://wavespeed.ai/free-tools/stl-to-3mf", nofollow: true },
  { title: "Innerscene: STL to 3MF converter (tested Dec 29, 2026)", url: "https://www.innerscene.com/tools/stl-to-3mf", nofollow: true },
  { title: "3D AI Studio: STL to 3MF converter (tested Dec 29, 2026)", url: "https://www.3daistudio.com/convert/stl-to-3mf", nofollow: true },
  { title: "TechDraw AI: STL to 3MF converter (tested Dec 29, 2026)", url: "/go/td-stl-to-3mf", nofollow: true },
];

export default function Post() {
  return (
    <>
      <P>
        <Strong>
          A 3MF file is a zipped 3D printing file that holds the model with its unit of measure, and it can also carry
          colors, several parts and print settings. Converting an old STL only guesses the unit: on December 29, 2026 we ran
          four STL files through TechDraw AI and three other free converters, and all four wrote a bracket drawn 3 inches
          wide as 3 millimeters.
        </Strong>
      </P>
      <P>
        So the short advice for a print shop is this. Ask for a 3MF that the customer exports from the design program.
        Treat a 3MF that somebody converted from an STL exactly like the STL it came from.
      </P>

      <KeyTakeaways
        items={[
          "A 3MF states its unit. An STL has none, so every program has to guess.",
          "All four converters guessed millimeters on our inch file. The part came out 25.4 times too small, with no warning.",
          "Only WaveSpeed closed the holes in a broken mesh, and only WaveSpeed wrote a mesh that passes the specification's rule to the letter. Our own TechDraw AI did neither.",
          "A 3MF can also hold somebody's full print setup: one 33 KB sample we opened carried 357 slicer settings.",
        ]}
      />

      <H2 id="inside">What is inside a 3MF file?</H2>
      <P>
        Change the extension of a copy from .3mf to .zip and you can look.{" "}
        <Ext href="https://help.prusa3d.com/article/saving-projects-as-3mf_1773" nofollow>Prusa&apos;s help page</Ext>{" "}
        suggests the same trick. Inside is a small folder tree, and the model itself is a text file named 3dmodel.model.
      </P>
      <P>
        We downloaded public sample files from three makers on December 29, 2026 and unzipped them, to see how much two
        3MF files can differ.
      </P>
      <Table
        caption="Four public 3MF files, downloaded, unzipped and counted on December 29, 2026. Sources: 3MF Consortium samples, Bambu Studio and PrusaSlicer on GitHub"
        head={["File", "Size", "Objects", "Triangles", "What else it carries"]}
        rows={[
          ["Cube gears, 3MF Consortium", "263 KB", "17", "25,692", "Title, designer, license"],
          ["Dodeca chain in color, 3MF Consortium", "70 KB", "1", "7,680", "Color data, title, designer, license"],
          ["Flow rate test, Bambu Studio", "143 KB", "9", "6,920", "Preview image"],
          ["Wipe tower project, PrusaSlicer", "33 KB", "1", "36", "Preview image and 357 print settings"],
        ]}
      />
      <P>
        The last row is the surprising one. The model is a plain shape with 36 triangles. Most of the unzipped file is a
        preview picture and a settings list.
      </P>
      <P>
        Those settings include a 0.2 mm layer height, 15% infill, PLA and 225 °C. So a 3MF can be just a shape, or it can
        be somebody&apos;s whole print setup. The file name does not tell you which.
      </P>
      <Figure src="/blog/3mf-dock.webp" alt="A matte forest green desk organizer with a phone slot, on a gray studio floor" width={1344} height={756} caption="A desk organizer recolored from speckled brown to forest green. Original: Desk Organizer, Personalized Docking Station. Recolored with MeltFlex AI; the surface texture changed along with the color." credit="Nikolay Gavrilov on Behance" creditUrl="https://www.behance.net/gallery/194836209/Desk-Organizer-Personalized-Docking-Station" />
      <P>
        The basic format covers shape, unit and simple materials. The rest comes from add-ons that the 3MF Consortium
        calls extensions. Its specification page listed nine of them when we read it.
      </P>
      <Table
        caption="Six of the nine extensions on the 3MF Consortium specification page, in the Consortium's own words, read December 29, 2026"
        head={["Extension", "What it adds, as the Consortium describes it", "Last updated"]}
        rows={[
          ["Materials and Properties", "Full color and multi-material definitions", "Feb 27, 2025"],
          ["Production", "Non-object resources and attributes to the build section for uniquely identifying parts", "Feb 27, 2025"],
          ["Beam Lattice", "Beam lattice structures as graph of nodes and beam diameter", "Feb 27, 2025"],
          ["Slice", "2D slice stacks: layer-by-layer polygon data for each object", "Feb 27, 2025"],
          ["Secure Content", "Encryption mechanism to protect the 3MF content files", "Feb 27, 2025"],
          ["Toolpath", "Machine toolpath data for additive processes", "Sep 17, 2026"],
        ]}
      />
      <P>
        A program does not have to support every extension. That is why a 3MF with color can open as a plain gray shape
        in a tool that only reads the basic format.
      </P>

      <H2 id="vs-stl">3MF vs STL: what changes for a print shop?</H2>
      <Table
        caption="From the 3MF core specification, the 3MF Consortium FAQ and home page, and Prusa's help pages, read December 29, 2026"
        head={["", "STL", "3MF", "Why a shop cares"]}
        rows={[
          ["Unit", "None", "Six choices, millimeter if not stated", "A quote depends on the size"],
          ["Color and material", "None", "Yes, optional", "Fewer emails about what goes where"],
          ["Several parts", "One list of triangles", "Separate objects, names optional", "Parts can be moved and priced alone"],
          ["Print settings", "None", "If a slicer saved the project", "Repeat jobs start from the same setup"],
          ["Closed mesh", "Not promised", "Required by the specification", "A leak confuses the slicer"],
          ["Standard", "Informal", "ISO/IEC 25422:2025", "Not tied to one printer brand"],
        ]}
      />
      <P>
        &quot;Required&quot; needs a footnote. The specification says every triangle edge must be shared with exactly one
        other triangle, which is what makes a mesh closed. It is a rule for the program that writes the file. Nothing
        stops a program from breaking it, as our test shows.
      </P>
      <P>
        The 3MF Consortium&apos;s own FAQ puts the difference bluntly. STL &quot;does not contain color or other
        material/property information&quot; and &quot;does not save mesh topology, leading to larger file size&quot;.
        Autodesk&apos;s help page calls STL a &quot;unitless description&quot; of a surface.
      </P>
      <P>
        STL still has a place.{" "}
        <Ext href="https://www.onshape.com/en/resource-center/tech-tips/stl-vs-3mf-files-additive-manufacturing" nofollow>Onshape&apos;s guide</Ext>{" "}
        recommends it for quick prototyping, simple single-material prints and &quot;legacy workflows where compatibility
        is key&quot;. Keep it as the fallback.
      </P>
      <Figure src="/blog/3mf-vases.webp" alt="Three tall vases on a blue background: dark gray, lemon yellow and orange with roses" width={1152} height={864} caption="Three vases, the middle one recolored from light blue to lemon yellow. Original: For 3D Printing (Parametric Vase). Recolored with MeltFlex AI." credit="Jayson Agustin on Behance" creditUrl="https://www.behance.net/gallery/36305113/For-3D-Printing-" />

      <H2 id="test">Our test: what does wrapping an STL in a 3MF do?</H2>
      <P>
        Customers will keep sending STL, so we wanted to know what a converter can rescue. On December 29, 2026 we took
        one L bracket, 3 by 2 by 2 inches with five holes, saved as four STL files. One was clean. Three had a typical
        fault.
      </P>
      <UL>
        <LI><Strong>Millimeters:</Strong> the clean one, 76.2 x 50.8 x 50.8, with 2,088 triangles.</LI>
        <LI><Strong>Inches:</Strong> the same part with the numbers left as 3 x 2 x 2.</LI>
        <LI><Strong>Leaky:</Strong> three triangles deleted, so the mesh is not closed.</LI>
        <LI><Strong>Two parts:</Strong> the bracket and a loose pin saved in one file.</LI>
      </UL>
      <P>
        We ran all four through four free browser converters, without an account and on their default settings: the{" "}
        <Ext href="/go/td-stl-to-3mf" nofollow>TechDraw AI converter</Ext>,{" "}
        <Ext href="https://wavespeed.ai/free-tools/stl-to-3mf" nofollow>WaveSpeed</Ext>,{" "}
        <Ext href="https://www.innerscene.com/tools/stl-to-3mf" nofollow>Innerscene</Ext> and{" "}
        <Ext href="https://www.3daistudio.com/convert/stl-to-3mf" nofollow>3D AI Studio</Ext>. A script drove the pages,
        so we give no times. A second script read the 16 downloads with trimesh, an open source mesh library.
      </P>
      <P>
        Disclosure: TechDraw AI, and MeltFlex AI which recolored the product images here, are made by the publisher of
        this site. This is one run per file, on one day. The pages may change.
      </P>
      <Table
        caption="Four STL files through four converters, default settings, our test of December 29, 2026. Sizes and counts read from the downloaded files"
        head={["What we checked", "TechDraw AI", "WaveSpeed", "Innerscene", "3D AI Studio"]}
        rows={[
          ["Clean bracket, size kept", "Yes", "Yes", "Yes", "Yes"],
          ["Clean bracket, 104 KB STL became", "36 KB", "19 KB", "23 KB", "47 KB"],
          ["Inch bracket, size written in the 3MF", "3 x 2 x 2 mm", "3 x 2 x 2 mm", "3 x 2 x 2 mm", "3 x 2 x 2 mm"],
          ["Leaky bracket after conversion", "Still open", "Closed, and it says so", "Still open", "Still open"],
          ["Bracket and pin, objects in the 3MF", "1", "1", "1", "1"],
          ["Shows the size before download", "Yes", "Yes", "Not on the default screen", "No"],
          ["Lets you correct the size", "No", "Yes", "Not tested", "No"],
        ]}
      />
      <P>
        Every converter kept all the triangles and made a smaller file. We also watched the outgoing POST requests after
        adding each file. Three sites sent analytics calls and TechDraw AI sent none. The largest call carried under 1 KB of
        data, so none of them was the 104 KB model.
      </P>
      <P>
        For a leaky mesh, WaveSpeed was the better tool, ahead of our own. Its report read &quot;Closed 3 holes in your
        file&quot; and &quot;Your original file was not watertight; the download is&quot;. The 3MF we downloaded was
        closed. The other three gave us an open mesh in a new wrapper.
      </P>
      <Figure src="/blog/3mf-shot-wave-bracket-leaky.webp" alt="WaveSpeed STL to 3MF converter with the L bracket and a print check that reads Closed 3 holes in your file, volume 36.3 cubic centimeters" width={1400} height={936} caption="The leaky bracket in WaveSpeed on December 29, 2026. It was the only one of the four to repair the mesh and say so." />
      <P>
        The damage is easy to miss by eye. In Innerscene&apos;s preview it showed up as one thin dark line next to the
        large hole. A slicer has to decide what is inside and what is outside, and a gap like that makes the answer
        unclear.
      </P>
      <Figure src="/blog/3mf-shot-inner-bracket-leaky.webp" alt="Innerscene viewer showing the L bracket with a thin dark line running from the large hole to the inside corner" width={1400} height={972} caption="The same leaky bracket in Innerscene. The thin line from the large hole to the corner is the only sign of three missing triangles." />
      <P>
        The pin was a draw. All four wrote it and the bracket as a single object, so the main benefit of 3MF for several
        parts was lost. TechDraw AI&apos;s page says the number of parts is shown under the preview. On our two-part file
        we saw the name, the triangle count and the size, and no part count.
      </P>
      <Figure src="/blog/3mf-shot-td-bracket-and-pin.webp" alt="TechDraw AI STL to 3MF converter showing an L bracket and a separate pin, with 2,600 triangles and a size of 129.4 by 50.8 by 50.8 mm" width={1400} height={893} caption="Bracket and pin in TechDraw AI. The bar under the preview gives triangles and size, but not that there are two parts. The download holds one object." />

      <H2 id="size-trap">The unit problem: a wrong guess becomes a statement</H2>
      <P>
        An STL that says &quot;3&quot; does not say 3 of what. All four converters assumed millimeters and wrote that
        into the 3MF. Now the file claims a size nobody checked.
      </P>
      <P>
        That is a little worse than before. A careful person doubts the scale of an STL. The same person has good reason
        to trust a 3MF, because stating the unit is one of the format&apos;s selling points.
      </P>
      <Figure src="/blog/3mf-shot-td-bracket-inch.webp" alt="TechDraw AI STL to 3MF converter showing an L bracket with 2,088 triangles and a size of 3.0 by 2.0 by 2.0 mm" width={1400} height={893} caption="The inch bracket in TechDraw AI. The size in the corner is the only clue: 3.0 x 2.0 x 2.0 mm. There is no way to say the file was drawn in inches." />
      <P>
        WaveSpeed is open about the guess. Its page says &quot;File units are read as millimetres&quot;. Yet it still
        marked our 3 millimeter bracket &quot;Ready to print&quot;, with a volume of 0.0 cubic centimeters.
      </P>
      <Figure src="/blog/3mf-shot-wave-bracket-inch.webp" alt="WaveSpeed STL to 3MF converter with a tiny L bracket on a large grid, the size 3.00 by 2.00 by 2.00 mm and the message Ready to print" width={1400} height={936} caption="The same inch bracket in WaveSpeed: closed, ready to print, and 25.4 times too small." />
      <P>
        The volume shows why this matters for a quote. A part that is 25.4 times too small in each direction has about
        16,400 times less volume. Our bracket needs 36.3 cubic centimeters of material if printed solid. The inch file
        asks for 0.002.
      </P>
      <P>
        An error that large is easy to spot on a bracket. It is harder on a small clip or a knob, where 3 millimeters
        could be right. An automatic quote form may simply accept it.
      </P>
      <P>
        WaveSpeed was also the only converter with a fix on the page. We set its Size menu to &quot;Longest side&quot; and
        typed 76.2. The download then measured 76.2 x 50.8 x 50.8 mm with a volume of 36.3 cubic centimeters, the same
        as the clean bracket.
      </P>
      <Figure src="/blog/3mf-shot-wave-inch-fixed.webp" alt="WaveSpeed converter with the Size menu set to Longest side 76.2 mm and the bracket now shown as 76.2 by 50.8 by 50.8 mm" width={1400} height={936} caption="The inch bracket after we set the longest side to 76.2 mm in WaveSpeed. You have to know the right size first: the tool cannot." />
      <P>
        With the other three, the fix belongs earlier. Scale the STL by 25.4 in a slicer or a mesh editor, or ask for a
        new export. These are the usual patterns:
      </P>
      <UL>
        <LI><Strong>Looks 25.4 times too small:</Strong> drawn in inches, read as millimeters.</LI>
        <LI><Strong>Looks 10 times too small:</Strong> drawn in centimeters.</LI>
        <LI><Strong>Looks 1,000 times too small:</Strong> drawn in meters. We hit that one in our <Internal href="/blog/sldprt-to-stl">SLDPRT to STL test</Internal>.</LI>
      </UL>
      <Figure src="/blog/3mf-stools.webp" alt="Two lattice stools with triangular cushions, the left one with a bright yellow frame and the right one orange" width={1239} height={832} caption="Two lattice stools, the left frame recolored from teal to yellow. Original: Web Stool. Recolored with MeltFlex AI." credit="Jenish Patel on Behance" creditUrl="https://www.behance.net/gallery/75042845/Web-Stool" />

      <H2 id="strict">Closed on screen, open on paper</H2>
      <P>
        One result we did not expect came from reading the files as text. A 3MF lists its points once, and each triangle
        refers to three of them by number. The specification defines a shared edge by those numbers: &quot;A vertex
        endpoint of an edge is defined via the index of a vertex.&quot;
      </P>
      <Table
        caption="The clean bracket, 2,088 triangles, as each converter wrote it. Counted from the model text inside each 3MF, December 29, 2026"
        head={["", "TechDraw AI", "WaveSpeed", "Innerscene", "3D AI Studio"]}
        rows={[
          ["Points written", "6,264", "1,036", "2,084", "6,264"],
          ["Edges that fail the rule, counted by point number", "6,264", "0", "2,084", "6,264"],
          ["Model text, unzipped", "330 KB", "122 KB", "167 KB", "356 KB"],
          ["Closed after merging points at the same position", "Yes", "Yes", "Yes", "Yes"],
        ]}
      />
      <P>
        TechDraw AI and 3D AI Studio wrote three new points for every triangle: 2,088 times 3 is 6,264. No two triangles
        share a numbered point, so read to the letter, every edge is open. Only WaveSpeed wrote a mesh that passes as
        written.
      </P>
      <P>
        In practice this may never bite. trimesh merges points that sit at the same position when it loads a file, and
        after that all four brackets were closed. We did not test how each slicer treats such a file, so take this as a
        strictness finding, not as a print failure.
      </P>
      <Callout>
        It does explain the file sizes. The converter that reused its points made the smallest 3MF, 19 KB. The two that
        repeated every point made the largest, 36 KB and 47 KB.
      </Callout>
      <P>
        Two converters also moved the part. WaveSpeed centered the bracket on the origin, and Innerscene turned it a
        quarter turn about the X axis. TechDraw AI and 3D AI Studio left it where the STL had it. The shape is the same
        in all four, so this matters only if several files must line up.
      </P>
      <Figure src="/blog/3mf-lace.webp" alt="A stack of nested lace pattern stools in terracotta on a gray floor" width={1248} height={831} caption="Nested lace stools recolored from white to terracotta. Original: Monarch Stools for Freedom of Creation. Recolored with MeltFlex AI." credit="Maria Cichy on Behance" creditUrl="https://www.behance.net/gallery/2079936/Monarch-Stools-for-Freedom-of-Creation" />

      <H2 id="worth-it">When is a 3MF worth it?</H2>
      <Table
        caption="Our recommendation by job, based on the test and the specification above"
        head={["Situation", "Use", "Reason"]}
        rows={[
          ["Customer can export from their design program", "3MF or STEP from the source", "The program knows the unit, so nobody guesses"],
          ["Print in two or more colors", "3MF", "STL has no place for color"],
          ["Repeat job on your own printers", "3MF project from the slicer", "Settings come back with the model"],
          ["Old STL, size confirmed", "Either one", "3MF is smaller and now states the right unit"],
          ["Old STL, size not confirmed", "Neither yet", "Ask first, convert second"],
          ["Part will be machined or edited", "STEP", "3MF is still only triangles"],
        ]}
      />
      <P>
        If the source is a STEP file, convert that directly and skip the STL. We compared the tools in our{" "}
        <Internal href="/blog/best-step-to-3mf-converter">STEP to 3MF converter test</Internal>.
      </P>
      <P>
        Services differ on what they accept. JLC3DP&apos;s quote page lists STL, STP, STEP, OBJ and 3MF. Check the upload
        form of the service you use before you tell a customer to send 3MF.
      </P>
      <P>
        So is converting worth it at all? For storage and for a tidy job folder, yes: the files in our test shrank by 55%
        to 81%. As a way to make a doubtful STL trustworthy, no.
      </P>
      <Figure src="/blog/3mf-lamp.webp" alt="Two pendant lamps shaped like vases against a purple wall, one glossy mustard yellow and one black" width={1145} height={896} caption="Two pendant lamps, the front one recolored from speckled brown to glossy mustard. Original: Decorative lamp &quot;Vase&quot;. Recolored with MeltFlex AI." credit="Liza Il'ina on Behance" creditUrl="https://www.behance.net/gallery/155445601/Decorative-lamp-Vase" />

      <H2 id="export">How does a customer export a 3MF?</H2>
      <P>
        This is the request that solves most of the problems above, because the design program knows the unit. You can
        paste these lines into an email.
      </P>
      <Table
        caption="From the Autodesk Fusion and Onshape help pages, read December 29, 2026"
        head={["Program", "Where to click", "Worth knowing"]}
        rows={[
          ["Autodesk Fusion", "Design workspace: Utilities, Make, 3D Print. Set Preparation Type to Export and Format to 3MF", "Autodesk says the file describes units, colors and textures"],
          ["Onshape", "Export on a part or a tab, then choose 3MF as the format", "Resolution can be Coarse, Medium, Fine or Custom"],
        ]}
      />
      <P>
        Resolution is the setting customers forget. A 3MF is made of flat triangles, so a coarse export turns a round
        hole into a polygon. Ask for Fine if the part has holes that something must fit into.
      </P>
      <P>Here is a message that covers the rest:</P>
      <UL>
        <LI>Please export a 3MF from your design program, not from an old STL.</LI>
        <LI>Tell us the longest side of the part, with the unit.</LI>
        <LI>Tell us how many separate parts are in the file.</LI>
        <LI>If color matters, say which part gets which color, even if the file already shows it.</LI>
        <LI>If anything must fit a screw, a shaft or another part, give us that size too.</LI>
      </UL>
      <P>
        If the customer only has an STL, the last four lines still work. Get the size in writing, then convert it
        yourself.
      </P>

      <H2 id="open">How do you open a 3MF file?</H2>
      <UL>
        <LI><Strong>To print it:</Strong> a slicer. Prusa&apos;s help page calls 3MF &quot;the preferred file format&quot; for PrusaSlicer, and Bambu Studio keeps its own calibration models as 3MF.</LI>
        <LI><Strong>To look at it:</Strong> a slicer again, since it shows the size as well as the shape.</LI>
        <LI><Strong>To turn it into an STL:</Strong> pick the tool with care. Our <Internal href="/blog/3mf-to-stl">3MF to STL experiment</Internal> got 19 wrong files out of 56.</LI>
        <LI><Strong>To see what it carries:</Strong> rename a copy to .zip. In the PrusaSlicer sample, the settings sat in a Metadata folder next to the preview picture.</LI>
      </UL>
      <VideoEmbed id="BABdR9d8Cp4" title="Why STL is dead and 3MF is the future of 3D printing" caption="Video: Prusa 3D on YouTube. Prusa sells printers and makes PrusaSlicer, so expect a maker's point of view." />
      <Figure src="/blog/3mf-rose.webp" alt="A curved ribbed vase in cobalt blue with one red rose, on a wooden table in a bright living room" width={1344} height={768} caption="A ribbed vase recolored from dark brown to cobalt blue. Original: Vase 001. Recolored with MeltFlex AI." credit="Rob Creet on Behance" creditUrl="https://www.behance.net/gallery/247558217/Vase-001" />

      <H2 id="intake">A 5-step check for customer files</H2>
      <OL>
        <LI><Strong>Ask for one dimension in writing.</Strong> &quot;How wide is it, in inches or millimeters?&quot; catches the unit problem.</LI>
        <LI><Strong>Compare it with the size on screen</Strong> before you quote. Do this for 3MF files too.</LI>
        <LI><Strong>Count the parts.</Strong> If the customer says two and you see one object, split it or ask.</LI>
        <LI><Strong>Check that the mesh is closed.</Strong> Do not count on the converter to tell you. Our <Internal href="/blog/best-stl-repair-software">STL repair software test</Internal> covers the fixes.</LI>
        <LI><Strong>Look at the settings before you reuse them.</Strong> A project made for another printer or filament is a hint, not an instruction.</LI>
      </OL>
      <P>
        Step 2 would have caught every size error in our test. Both converters that show a size showed the wrong one
        plainly: 3.0 x 2.0 x 2.0 mm.
      </P>

      <H2 id="color">Agree on the color before you print</H2>
      <P>
        A 3MF can say which face is yellow. It cannot tell a customer whether yellow was a good idea. A quick picture
        settles that sooner than a test print.
      </P>
      <P>
        For the product images in this guide we gave MeltFlex AI one picture each and asked for one new color. It is a
        picture for approval only: it changes no 3D file and will not match a filament exactly.
      </P>
      <Figure src="/blog/3mf-car.webp" alt="A teal toy car with dark painted windows, yellow headlights and a white bumper, on sand" width={1152} height={864} caption="A toy car repainted from red to teal. Windows, headlights and bumper stayed as they were. Original: 3D Modeling & STL Design for 3D Printing | Retro Car. Recolored with MeltFlex AI." credit="Slava Stetsenko on Behance" creditUrl="https://www.behance.net/gallery/235583473/3D-Modeling-STL-Design-for-3D-Printing-Retro-Car" />
      <Figure src="/blog/3mf-voronoi.webp" alt="A coral orange openwork bowl seen from above on a dark cloth" width={1080} height={928} caption="An openwork bowl recolored from white to coral. Every hole in the rim is still there. Original: Voronoi Vase. Recolored with MeltFlex AI." credit="Abraham Chintianto on Behance" creditUrl="https://www.behance.net/gallery/130169369/Voronoi-Vase" />

      <H2 id="faq">FAQ</H2>
      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
