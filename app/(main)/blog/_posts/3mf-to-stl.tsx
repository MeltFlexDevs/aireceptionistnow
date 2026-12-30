import {
  P, H2, UL, OL, LI, Strong, Ext, Internal, Callout, KeyTakeaways, FAQList, Figure, Table, VideoEmbed, Sources,
  type Source, type FaqItem,
} from "../_components/prose";

const faqs: FaqItem[] = [
  {
    q: "What is the best free 3MF to STL converter?",
    a: "In our December 30, 2026 test, ImageToStl was the only one of seven free converters that got all eight files right. Compressly got seven, keeps the file in your browser and told us what it left out of the eighth. For a plain part in millimeters, all seven worked.",
  },
  {
    q: "How do I convert a Bambu Studio 3MF to STL?",
    a: "Open the project in Bambu Studio and choose File, Export, Export all objects as one STL, according to Compressly's guide. Without the slicer, use a converter that reads slicer projects and leaves modifiers out. ImageToStl and Compressly both did that with our OrcaSlicer files, which use the same project layout.",
  },
  {
    q: "Why is my STL tiny after converting from 3MF?",
    a: "The 3MF was probably drawn in inches and the converter copied the numbers without scaling them. Slicers read STL numbers as millimeters, so the part opens 25.4 times too small. Scale it to 2,540% or use a converter that reads the unit.",
  },
  {
    q: "Why does my STL have an extra block in it?",
    a: "It is most likely a modifier, a helper shape that only changes print settings in one area. Three of our seven converters wrote the modifier into the STL as solid plastic for both slicer files, and a fourth did it with the PrusaSlicer file.",
  },
  {
    q: "Do I lose quality when I convert 3MF to STL?",
    a: "Not in the shape. All seven converters kept the 556 triangles of our plain bracket. You lose everything around the shape: the unit, colors, object names, plates and print settings.",
  },
  {
    q: "Is it safe to upload a customer's 3MF to a converter?",
    a: "Check where the conversion runs. Compressly, Innerscene, 3D AI Studio and Online 3D Viewer say the file stays in your browser. AnyConv, ImageToStl and MeshConvert work on a server and say they delete files after 1 hour, 4 hours and 20 minutes.",
  },
];

const sources: Source[] = [
  { title: "ImageToStl: 3MF to STL (tested and read Dec 30, 2026)", url: "https://imagetostl.com/convert/file/3mf/to/stl", nofollow: true },
  { title: "Compressly: 3MF to STL converter (tested and read Dec 30, 2026)", url: "https://www.compressly.in/3mf-to-stl/", nofollow: true },
  { title: "Innerscene: 3D viewer with STL export (tested and read Dec 30, 2026)", url: "https://www.innerscene.com/tools/3d-viewer", nofollow: true },
  { title: "AnyConv: 3MF to STL converter (tested and read Dec 30, 2026)", url: "https://anyconv.com/3mf-to-stl-converter/", nofollow: true },
  { title: "3D AI Studio: 3MF to STL converter (tested and read Dec 30, 2026)", url: "https://www.3daistudio.com/convert/3mf-to-stl", nofollow: true },
  { title: "Online 3D Viewer: documentation (tested and read Dec 30, 2026)", url: "https://3dviewer.net/info/index.html", nofollow: true },
  { title: "MeshConvert: converter and privacy page (tested and read Dec 30, 2026)", url: "https://www.meshconvert.com/privacy", nofollow: true },
  { title: "TechDraw AI: 3MF to STL page (preview tested Dec 30, 2026)", url: "/go/td-3mf-to-stl", nofollow: true },
  { title: "3MF Consortium: Core Specification, units and transforms (read Dec 30, 2026)", url: "https://github.com/3MFConsortium/spec_core/blob/master/3MF%20Core%20Specification.md", nofollow: true },
  { title: "3MF Consortium: Production Extension, models in separate files (read Dec 30, 2026)", url: "https://github.com/3MFConsortium/spec_production", nofollow: true },
  { title: "Bambu Lab Wiki: modifier operation guide (read Dec 30, 2026)", url: "https://wiki.bambulab.com/en/software/bambu-studio/modifier", nofollow: true },
  { title: "Prusa Knowledge Base: modifiers (read Dec 30, 2026)", url: "https://help.prusa3d.com/article/modifiers_1767", nofollow: true },
  { title: "OrcaSlicer 2.5.5 (run Dec 30, 2026)", url: "https://github.com/OrcaSlicer/OrcaSlicer/releases/tag/v2.5.5", nofollow: true },
  { title: "PrusaSlicer 2.9.8 (run Dec 30, 2026)", url: "https://github.com/prusa3d/PrusaSlicer/releases/tag/version_2.9.8", nofollow: true },
];

export const meta = {
  slug: "3mf-to-stl",
  title: "3MF to STL: 56 Conversions, 19 Wrong Files, 1 Warning",
  description:
    "We sent eight 3MF files through seven free 3MF to STL converters and measured every result. 19 STLs came out wrong, and only one came with a warning.",
  date: "2026-12-30",
  updated: "2026-12-30",
  readingTime: "9 min read",
  tag: "Guides",
  hero: "/blog/3mf-to-stl-collage.webp",
  ogImage: "/blog/3mf-to-stl-og.jpg",
  heroAlt:
    "Six 3D printed products recolored with MeltFlex AI: an orange wall hook, three finned vases with an orange one in the middle, two coral planters with white feet, a yellow smiling planter, a cobalt blue cat figurine and a sage green twisted vase",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Sai Sowmith Madadi, Andrea Martelli, Javier Paz, Pablo Garcia and Sara Correia, recolored with MeltFlex AI",
  keywords: ["3mf to stl", "3mf to stl converter", "convert 3mf to stl", "bambu 3mf to stl", ".3mf to stl"],
  sections: [
    { id: "results", title: "The results" },
    { id: "setup", title: "What we sent" },
    { id: "inch", title: "Failure 1: the inch file" },
    { id: "modifier", title: "Failure 2: the extra block" },
    { id: "cut-out", title: "Failure 3: the missing slot" },
    { id: "mirror", title: "Failure 4: inside out" },
    { id: "our-mistake", title: "What we got wrong first" },
    { id: "which", title: "Which converter for which job" },
    { id: "techdraw", title: "Looking inside with TechDraw AI" },
    { id: "slicer", title: "Exporting from a slicer" },
    { id: "check", title: "A 4-step check before you quote" },
    { id: "faq", title: "FAQ" },
  ],
  faqs,
};

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          3MF to STL conversion came out right on all eight of our test files with one of seven free converters,
          ImageToStl. Compressly got seven, and it was the only one of the seven that warned us about a wrong file. If your
          file is one plain part in millimeters, any of the seven will do.
        </Strong>
      </P>
      <P>
        The trouble starts with what customers really send: a part drawn in inches, or a whole slicer project. To see
        what is inside such a file before you convert it, TechDraw AI shows the size and any left-out parts in a free
        preview. We make it, and its STL download needs an account, so it has no score here.
      </P>

      <KeyTakeaways
        items={[
          "56 conversions on December 30, 2026: 34 right, 19 wrong files, 3 refusals.",
          "Of the 19 wrong files, one came with a warning. The other 18 downloaded as if nothing had happened.",
          "The four failures: inches read as millimeters, helper shapes printed as solid blocks, cut-outs ignored, and mirrored parts turned inside out.",
          "A size check catches the inch error, but it misses a modifier or a mirrored part. Look at the model and its volume too.",
        ]}
      />

      <H2 id="results">The results, file by file</H2>
      <P>
        A file passes when the STL has the right size, the right volume and the right number of separate bodies. We
        measured the downloaded files with a script and did not trust the previews. Nothing was printed.
        All seven passed the plain file and the three-part file, so the table skips those two.
      </P>
      <Table
        caption="Eight files, seven converters, logged out, default settings. Our own measurements, December 30, 2026"
        head={["Converter", "Right", "Inches", "Mirrored", "Project", "Modifier, 2 files", "Cut-out"]}
        rows={[
          ["ImageToStl", "8 of 8", "OK", "OK", "OK", "OK", "OK"],
          ["Compressly", "7 of 8", "OK", "OK", "OK", "OK", "Not cut, warned"],
          ["Innerscene", "6 of 8", "OK", "Inside out", "OK", "OK", "Not cut"],
          ["AnyConv", "5 of 8", "OK", "OK", "OK", "Solid, both", "Solid"],
          ["3D AI Studio", "3 of 8", "25.4x small", "Inside out", "OK", "Solid, both", "Solid"],
          ["Online 3D Viewer", "3 of 8", "25.4x small", "Inside out", "OK", "Solid, both", "Solid"],
          ["MeshConvert", "2 of 8", "25.4x small", "Inside out", "Refused", "1 refused, 1 solid", "Refused"],
        ]}
      />
      <Figure
        src="/blog/3mfstl-four-results.webp"
        alt="Four renders at one scale: a correct bracket, a bracket with a large extra block, a bracket with a smaller extra block, and a tiny bracket"
        width={1600}
        height={1336}
        caption="Four real STL files from the test, drawn at the same scale. Top left: ImageToStl, file 6. Top right: AnyConv, file 6. Bottom left: AnyConv, file 8. Bottom right: MeshConvert, file 2."
      />

      <H2 id="setup">What we sent</H2>
      <P>
        One bracket, 80 x 50 x 40 mm, saved eight ways. We built it ourselves, so we knew the right answer before we
        started. Files 1 to 4 are plain 3MF files. Files 5 to 8 were saved by the slicers themselves.
      </P>
      <Table
        caption="The eight test files, the correct result and how many of the seven converters got it"
        head={["File", "What it checks", "Correct result", "Passed"]}
        rows={[
          ["1. Plain", "The basics", "80 x 50 x 40 mm, 35.1 cm³", "7 of 7"],
          ["2. Drawn in inches", "The unit is read and scaled", "80 x 50 x 40 mm, 35.1 cm³", "4 of 7"],
          ["3. Bracket and two pins", "Position, rotation and copies", "106 x 96 x 40 mm, 3 bodies", "7 of 7"],
          ["4. Mirrored", "Faces still point outward", "35.1 cm³, not minus 35.1", "3 of 7"],
          ["5. OrcaSlicer project", "Model stored in a second file", "35.1 cm³", "6 of 7"],
          ["6. OrcaSlicer, with modifier", "Helper shape left out", "35.1 cm³, 1 body", "3 of 7"],
          ["7. PrusaSlicer, with modifier", "Same, stored another way", "35.1 cm³, 1 body", "3 of 7"],
          ["8. OrcaSlicer, with cut-out", "Slot really cut", "33.1 cm³, 1 body", "1 of 7"],
        ]}
      />
      <P>
        This is not every converter on the web. We left out Convert3D and Zamzar because their terms restrict automated
        use, and Meshy because its site refused our request. That says nothing about how well they convert.
      </P>
      <Figure
        src="/blog/3mfstl-trio.webp"
        alt="Three tall finned vases side by side: navy blue, bright orange and light blue"
        width={1024}
        height={1024}
        caption="Several objects in one file is the easy case: all seven converters kept three parts in place. Original: 3D printed vases, the middle one changed from blue to orange with MeltFlex AI."
        credit="Andrea Martelli on Behance"
        creditUrl="https://www.behance.net/gallery/156708409/3D-printed-vases"
      />

      <H2 id="inch">Failure 1: an 80 mm bracket became a 3 mm crumb</H2>
      <P>
        A 3MF states its unit. The{" "}
        <Ext href="https://github.com/3MFConsortium/spec_core/blob/master/3MF%20Core%20Specification.md" nofollow>3MF specification</Ext>{" "}
        allows micron, millimeter, centimeter, inch, foot and meter. An STL holds bare numbers, and slicers read them as
        millimeters.
      </P>
      <P>
        So the converter has one multiplication to do. 3D AI Studio, Online 3D Viewer and MeshConvert skipped it. The
        bracket arrived as 3.15 x 1.97 x 1.57 mm, and its volume fell from 35,134 to 2.1 cubic millimeters.
      </P>
      <P>
        Two of the three at least print the size on screen, so you can catch it. 3D AI Studio shows only a triangle
        count, and its page says &quot;3MF stores millimeters&quot;. That is the default, not the rule.
      </P>
      <Figure
        src="/blog/3mfstl-hook.webp"
        alt="A bright orange 3D printed wall hook with visible layer lines, screwed to a white door"
        width={1024}
        height={1024}
        caption="With a small part like a hook, a wrong size is easy to miss on screen. Original: 3D Printed Hanger, changed from black to orange with MeltFlex AI."
        credit="Sai Sowmith Madadi on Behance"
        creditUrl="https://www.behance.net/gallery/107559865/3D-Printed-Hanger"
      />

      <H2 id="modifier">Failure 2: a block nobody ordered</H2>
      <P>
        A modifier is a helper shape. The{" "}
        <Ext href="https://wiki.bambulab.com/en/software/bambu-studio/modifier" nofollow>Bambu Lab wiki</Ext>{" "}
        gives the typical use: more infill in a weak area to make it stronger. The shape itself is never printed.
      </P>
      <P>
        AnyConv, 3D AI Studio and Online 3D Viewer wrote ours into the STL as a solid 30 mm cube, for both slicers.
        MeshConvert did it with the PrusaSlicer file.
      </P>
      <P>
        The outer size stayed 80 x 50 x 40 mm, so a size check does not help. Added up, the volume is 62.1 cm³ instead
        of 35.1. A shop that prices by volume would quote 77% too much material, then print a block over the part.
      </P>
      <Figure
        src="/blog/3mfstl-organizer.webp"
        alt="A forest green desk organizer with two deep compartments and a shallow tray in front"
        width={1152}
        height={864}
        caption="A thin divider like this one is a spot where a modifier with denser infill can help. Original: Three Cell Desk Organizer, changed from light blue to forest green with MeltFlex AI."
        credit="Mikhail Ivanov on Behance"
        creditUrl="https://www.behance.net/gallery/257859375/Three-Cell-Desk-Organizer-for-Pens-and-Business-Cards"
      />

      <H2 id="cut-out">Failure 3: the slot that was never cut</H2>
      <P>
        Slicers can also store a negative part: a shape to cut out of the model. Ours cut a 24 x 14 mm slot through the
        base. Only ImageToStl cut it.
      </P>
      <Figure
        src="/blog/3mfstl-imagetostl.webp"
        alt="ImageToStl viewer with the orange bracket and a clean rectangular slot through its base"
        width={1400}
        height={660}
        caption="ImageToStl on file 8, December 30, 2026. The slot is there."
      />
      <P>
        Compressly and Innerscene left the slot out. Compressly said so, and sent us to the slicer. That is the one
        warning in our title. Innerscene said nothing.
      </P>
      <P>
        AnyConv, 3D AI Studio and Online 3D Viewer did the opposite of a cut. They added the cutting shape as a solid
        block, so the slot became a lump and the part grew to 42 mm tall. MeshConvert could not open the file.
      </P>
      <Figure
        src="/blog/3mfstl-compressly.webp"
        alt="Compressly result panel with the bracket, its size and a yellow note that one negative part was left out"
        width={1170}
        height={683}
        caption="Compressly on file 8, December 30, 2026. The slot is missing, but you are told before you download."
      />
      <Figure
        src="/blog/3mfstl-smile.webp"
        alt="A sunny yellow cube planter with a smiling face pressed into the front and a green succulent inside"
        width={1152}
        height={864}
        caption="A pressed-in face like this can be made with a negative part. Lose the cut and you print a blank wall. Original: Happy Planter, changed from white to yellow with MeltFlex AI."
        credit="Javier Paz on Behance"
        creditUrl="https://www.behance.net/gallery/64777157/Happy-Planter-3D-printed-planter"
      />

      <H2 id="mirror">Failure 4: the mirrored part turned inside out</H2>
      <P>
        Left and right hand parts are often one model with one copy mirrored. Mirroring flips which way every triangle
        faces, so a converter has to flip them back. The specification says the shape &quot;MUST NOT change the sign of
        its volume&quot;.
      </P>
      <P>
        Innerscene, 3D AI Studio, Online 3D Viewer and MeshConvert missed it. Our script read minus 35,134 cubic
        millimeters. The part can still look normal in a viewer, so watch for a negative volume in your quoting tool. Our{" "}
        <Internal href="/blog/best-stl-repair-software">STL repair test</Internal> covers the fixes.
      </P>
      <Figure
        src="/blog/3mfstl-legs.webp"
        alt="Two coral pink planters shaped like trousers with white feet, on a wooden table"
        width={1152}
        height={864}
        caption="Left and right feet are a classic mirrored pair. Original: Succulent Planter with Legs, pots changed from white to coral with MeltFlex AI, which left the feet white."
        credit="Javier Paz on Behance"
        creditUrl="https://www.behance.net/gallery/80002839/Succulent-Planter-with-Legs"
      />

      <H2 id="our-mistake">What we got wrong first</H2>
      <P>
        This was our second attempt. On December 28 we wrote the slicer projects by hand, copying the layout of a Bambu
        Studio file. ImageToStl put a solid block in the STL, and we nearly published it as a failure.
      </P>
      <P>
        Then we let OrcaSlicer and PrusaSlicer save the projects. ImageToStl got every one right. On the same day it
        still failed our handmade copy. The fault was in our file, or at least in a file no customer would send.
      </P>
      <Callout>
        <Strong>If you run your own test,</Strong> use a project your slicer saved, not one you built to look like it.
        Files 1 to 4 gave the same results on both days.
      </Callout>

      <H2 id="which">Which converter for which job</H2>
      <Table
        caption="What each converter is good for. Limits and deletion times from the vendors' own pages, read December 30, 2026"
        head={["Converter", "Use it for", "Watch out for", "Where the file goes"]}
        rows={[
          ["ImageToStl", "Slicer projects, cut-outs, batches of up to 200 files", "Ads around the tool", "Server, STL kept 4 hours, 500 MB limit"],
          ["Compressly", "Customer files you may not upload", "Does not cut negative parts, but tells you", "Your browser, 200 MB on a computer"],
          ["Innerscene", "Plain parts and modifiers", "Swaps height and depth, so rotate the part in the slicer", "Your browser"],
          ["AnyConv", "Single parts, inches included", "Helper shapes turn solid", "Server, deleted after 1 hour, 100 MB limit"],
          ["3D AI Studio", "Single parts in millimeters", "Shows no size", "Your browser"],
          ["Online 3D Viewer", "Looking first: shows size, can compute volume", "Does not scale inches", "Your browser"],
          ["MeshConvert", "Single parts in millimeters", "Could not open the OrcaSlicer projects", "Server, deleted after 20 minutes"],
        ]}
      />
      <P>
        MeshConvert told us the project files &quot;may be damaged&quot;. They were not. OrcaSlicer keeps the model in a
        second file inside the 3MF, which the{" "}
        <Ext href="https://github.com/3MFConsortium/spec_production" nofollow>production extension</Ext> allows. A
        refusal is still better than a wrong part.
      </P>
      <Figure
        src="/blog/3mfstl-twist.webp"
        alt="A sage green vase with deep twisted ribs on a light gray background"
        width={1024}
        height={1024}
        caption="Innerscene laid every part on its side. A vase like this needs one rotation before it prints. Original: Vases, changed from sand to sage green with MeltFlex AI."
        credit="Sara Correia on Behance"
        creditUrl="https://www.behance.net/gallery/152678465/Vases-Printed-Interiors"
      />

      <H2 id="techdraw">Looking inside the file with TechDraw AI</H2>
      <P>
        TechDraw AI and MeltFlex AI, which recolored the product pictures here, are made by the publisher of this site.
        We test without logging in. TechDraw AI&apos;s{" "}
        <Ext href="/go/td-3mf-to-stl" nofollow>3MF to STL page</Ext> opens a file without an account but asks for a free
        one to download, so we have no STL of its own to measure.
      </P>
      <P>
        Its preview read the overall size of all eight files correctly and listed both modifiers as left out. It does not cut
        negative parts either, and says so. It shows no volume, so we cannot vouch for the mirrored part. It also called
        our OrcaSlicer files Bambu Studio projects.
      </P>
      <Figure
        src="/blog/3mfstl-techdraw.webp"
        alt="TechDraw AI preview of file 8 with the bracket, its size and a note that the negative part is not cut out"
        width={1400}
        height={806}
        caption="TechDraw AI on file 8, logged out, December 30, 2026. This is the preview, not a downloaded STL."
      />
      <P>
        Where it helps a print shop is a project with many parts. You can tick single objects, or ask for one STL per
        object in a ZIP. For one quick file, Compressly is less work.
      </P>
      <Figure
        src="/blog/3mfstl-bowls.webp"
        alt="Three teal vessels in a row on a wooden table: a tall one, a medium one and a wide low one"
        width={1245}
        height={832}
        caption="A set like this is easier to print as three STL files than as one. Original: Kubire desk organizer, changed from yellow to teal with MeltFlex AI."
        credit="Keita Akiyama on Behance"
        creditUrl="https://www.behance.net/gallery/179034095/Kubire-desk-organizer"
      />

      <H2 id="slicer">Is it safer to export from the slicer?</H2>
      <P>
        Usually. We had OrcaSlicer 2.5.5 and PrusaSlicer 2.9.8 reopen their own modifier projects and export an STL.
        Both left the modifier out and matched the right volume.
      </P>
      <P>
        But not always. OrcaSlicer&apos;s export of the cut-out file came back without the slot. We ran it from the
        command line, which can differ from the menu, so look at the result before you send it on.
      </P>
      <UL>
        <LI><Strong>Bambu Studio and OrcaSlicer:</Strong> File, Export, Export all objects as one STL.</LI>
        <LI><Strong>PrusaSlicer:</Strong> File, Export, Export Plate as STL/OBJ.</LI>
        <LI><Strong>Cura:</Strong> File, Export, then pick STL as the file type.</LI>
      </UL>
      <P>
        Those menu paths come from Compressly&apos;s guide, and names change a little between versions.
      </P>
      <VideoEmbed
        id="YT-5NA9siC8"
        title="How to Convert 3MF to STL for 3D Printing"
        caption="Video: Austin's Lab on YouTube."
      />

      <H2 id="check">A 4-step check before you quote</H2>
      <OL>
        <LI><Strong>Compare one dimension</Strong> with the customer&apos;s email or drawing. This catches the inch error.</LI>
        <LI><Strong>Turn the model around once.</Strong> Look for a block that does not belong, or a slot that should be there.</LI>
        <LI><Strong>Read the volume.</Strong> A negative or surprising number means the mesh needs a look.</LI>
        <LI><Strong>Keep the original 3MF.</Strong> Colors, plates and print settings are gone from the STL for good.</LI>
      </OL>
      <Figure
        src="/blog/3mfstl-cat.webp"
        alt="A cobalt blue cat figurine with white painted bones, an orange eye flower and a purple flower on its side"
        width={1024}
        height={1024}
        caption="An STL cannot carry any of these colors, so write them on the order. Original: Cat from Day of the Dead, body changed from black to cobalt blue with MeltFlex AI."
        credit="Pablo Garcia on Behance"
        creditUrl="https://www.behance.net/gallery/257843441/Cat-from-Day-of-the-Dead-3D-Printed"
      />
      <P>
        Not sure whether to ask customers for a 3MF at all? Start with our{" "}
        <Internal href="/blog/3mf-file">3MF file guide</Internal>. If they send CAD files instead, see{" "}
        <Internal href="/blog/step-to-stl">STEP to STL</Internal> or{" "}
        <Internal href="/blog/sldprt-to-stl">SLDPRT to STL without SolidWorks</Internal>.
      </P>

      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
