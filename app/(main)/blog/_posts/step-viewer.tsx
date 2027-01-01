import {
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
  slug: "step-viewer",
  title: "6 STEP Viewer Tools Ranked by Error: One Was Off by 25.4x",
  description:
    "We gave six free STEP viewers one part with known size, bore, volume and weight. Two got four of five readings right. One showed an inch file 25.4x too big.",
  date: "2026-12-25",
  updated: "2026-12-25",
  readingTime: "10 min read",
  tag: "Guides",
  hero: "/blog/step-viewer-collage.webp",
  ogImage: "/blog/step-viewer-og.jpg",
  heroAlt:
    "Six machined parts recolored with MeltFlex AI: a bare aluminum mounting plate, a blue lever bracket, a green bearing block, a stainless bushing, a red link bracket and a cast aluminum engine cylinder",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Zulkarnain Jabbar, M Sujon B, Dalvert Alcántara, Dina Awad and Shahin Hassan, recolored with MeltFlex AI",
  keywords: [
    "step viewer",
    "step file viewer",
    "free step viewer",
    "stp viewer",
    "online step viewer",
    "step viewer with measurement",
  ],
  sections: [
    { id: "ranking", title: "The ranking" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "inch-file", title: "The inch file that grew 25.4x" },
    { id: "holes", title: "Holes: where good viewers slip" },
    { id: "tools", title: "The 6 viewers, one by one" },
    { id: "assemblies", title: "What happens with an assembly" },
    { id: "privacy", title: "Where your customer's file goes" },
    { id: "desktop", title: "When to install a desktop viewer" },
    { id: "routine", title: "A 5-step check before you quote" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "Made Good Designs STEP Viewer",
      description:
        "Four of five readings right, and the most repeatable hole measurement: 25.000 mm four times out of four. No weight.",
      url: "https://madegooddesigns.com/tools/step-viewer/",
    },
    {
      name: "TechDraw AI STEP viewer",
      description:
        "Four of five readings right and the only one of the six that gave a weight for free. Its bore reading varied from 24.99 to 25.21 mm.",
    },
    {
      name: "Online 3D Viewer",
      description:
        "Three of five: both sizes and the volume. Measuring does not snap to edges, so hole readings depend on your hand.",
      url: "https://3dviewer.net/",
    },
    {
      name: "WaveSpeed STEP Viewer",
      description:
        "Two of five: the overall size on both files. No volume, weight or measuring tool in our run.",
      url: "https://wavespeed.ai/free-tools/step-viewer",
    },
    {
      name: "ImageToStl STEP viewer",
      description:
        "Two of five: size and volume on the millimeter file. The inch file was shown 25.4 times too big.",
      url: "https://imagetostl.com/view-step-online",
    },
    {
      name: "Innerscene STEP Viewer",
      description:
        "None of five by our strict rule, though its bore readings were within 0.15 mm. We found no overall size readout.",
      url: "https://www.innerscene.com/tools/step-viewer",
    },
  ],
  faqs: [
    {
      q: "What is the best free STEP viewer for a machine shop?",
      a: "In our 24 and 25 December 2026 test, Made Good Designs had the most repeatable measurements and TechDraw AI was the only one that also gave a weight. Both open the file in the browser without an account. For complex assemblies, a desktop viewer such as CAD Assistant is the safer choice.",
    },
    {
      q: "Can I open a STEP file without CAD software?",
      a: "Yes. All six viewers in this test opened our STEP part in a normal browser tab, with no account and nothing to install. You can look at the part, and in most of them read its size, but a viewer is for checking a part, not for redesigning it.",
    },
    {
      q: "Is a STEP file in inches or millimeters?",
      a: "Either. The unit is written inside the file, and a viewer should read it and convert. Our inch file has coordinates such as 2.362 with the unit INCH, which is 60 mm. Compare one known dimension with the drawing before you quote.",
    },
    {
      q: "Can an online STEP viewer measure a hole diameter?",
      a: "Yes, if it snaps to edges and you check the depth difference. Click two opposite points on the same rim. If the reading shows a Z difference in a top view, one click landed on a different edge and the number is wrong.",
    },
    {
      q: "Do online STEP viewers upload my file?",
      a: "Some do. ImageToStl sent our file to a server and says it does not store the STEP file and deletes the preview after one hour. The other five viewers in this test state that the file is read in your browser and not uploaded.",
    },
    {
      q: "Is STP the same as STEP?",
      a: "Yes. Both extensions are used for the same ISO 10303-21 text format. If a viewer opens one, it should open the other.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "Made Good Designs: STEP Viewer (tested 24 and 25 Dec 2026)",
    url: "https://madegooddesigns.com/tools/step-viewer/",
  },
  {
    title: "TechDraw AI: STEP viewer and FAQ (tested 24 and 25 Dec 2026)",
    url: "/go/td-step-viewer",
    nofollow: true,
  },
  {
    title: "Online 3D Viewer (tested 24 and 25 Dec 2026)",
    url: "https://3dviewer.net/",
  },
  {
    title: "Online 3D Viewer: user manual (read 25 Dec 2026)",
    url: "https://3dviewer.net/info/",
  },
  {
    title: "WaveSpeed: STEP Viewer (tested 24 and 25 Dec 2026)",
    url: "https://wavespeed.ai/free-tools/step-viewer",
  },
  {
    title: "ImageToStl: view STEP online (tested 24 and 25 Dec 2026)",
    url: "https://imagetostl.com/view-step-online",
  },
  {
    title: "Innerscene: STEP viewer (tested 24 and 25 Dec 2026)",
    url: "https://www.innerscene.com/tools/step-viewer",
  },
  {
    title: "MeshInspector: STP viewer (read 25 Dec 2026)",
    url: "https://meshinspector.com/3d-viewers/stp/",
  },
  {
    title: "Open Cascade: CAD Assistant (read 25 Dec 2026)",
    url: "https://www.opencascade.com/products/cad-assistant/",
  },
  {
    title: "Open Design Alliance: Open STEP Viewer (read 25 Dec 2026)",
    url: "https://openstepviewer.com/",
  },
  {
    title: "NIST: MBE PMI validation test models (read 25 Dec 2026)",
    url: "https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-validation",
  },
  {
    title: "Library of Congress: STEP-file, ISO 10303-21 (read 25 Dec 2026)",
    url: "https://www.loc.gov/preservation/digital/formats/fdd/fdd000448.shtml",
  },
];

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          A STEP viewer is only useful for quoting if its numbers are right, so
          we ranked six free ones on a part whose size, bore, volume and weight
          we had worked out by hand. Made Good Designs won on repeatable
          measurements. TechDraw AI came second: same score, the only free
          weight, but less steady hole readings.
        </Strong>
      </P>
      <P>
        The result to remember is lower down the table. ImageToStl showed our
        inch file as 120 x 80 x 32 inches. The part is 120 x 80 x 32
        millimeters. A shop that quotes from that screen is pricing a part 25.4
        times too long in every direction.
      </P>

      <KeyTakeaways
        items={[
          "Made Good Designs and TechDraw AI each got four of five readings right. Hole accuracy broke the tie.",
          "Every viewer that shows a volume was within 0.1% of our hand calculation on the millimeter file.",
          "Units and holes caused the errors, not volume.",
          "Even the top two gave a wrong hole size when a click snapped to the bottom of a counterbore.",
        ]}
      />

      <H2 id="ranking">The ranking</H2>
      <P>
        Each viewer could earn five points, one per reading a shop needs for a
        rough quote. A missing reading scores nothing. Size had to match as
        shown, volume and weight had to be within 0.1%, and every bore attempt
        had to land within 0.05 mm.
      </P>
      <Table
        caption="Score on one test part, 24 and 25 December 2026"
        head={["Rank", "Viewer", "Size, mm file", "Size, inch file", "Volume", "25 mm bore", "Weight", "Score"]}
        rows={[
          ["1", <Strong key="a">Made Good Designs</Strong>, "Right", "Right", "+0.01%", "Right, 4 of 4", "Not shown", "4 / 5"],
          ["2", <Strong key="b">TechDraw AI</Strong>, "Right", "Right", "Right as rounded", "24.99 to 25.21 mm", "944.9 g, right", "4 / 5"],
          ["3", <Strong key="c">Online 3D Viewer</Strong>, "Right", "Right", "+0.01%", "By eye, 23.1 to 27.3 mm", "Not shown", "3 / 5"],
          ["4", <Strong key="d">WaveSpeed</Strong>, "Right", "Right", "Not shown", "No tool found", "Not shown", "2 / 5"],
          ["5", <Strong key="e">ImageToStl</Strong>, "Right", "Wrong, 25.4x", "-0.05%", "No tool found", "Not shown", "2 / 5"],
          ["6", <Strong key="f">Innerscene</Strong>, "Not shown", "Not shown", "Behind paid AI", "24.97 to 25.15 mm", "Behind paid AI", "0 / 5"],
        ]}
      />
      <P>
        Two ties needed a rule. Made Good Designs ranks above TechDraw AI
        because its bore readings were closer. WaveSpeed ranks above ImageToStl
        because a missing number is safer than a wrong one.
      </P>
      <P>
        Disclosure: TechDraw AI, and MeltFlex AI which recolored the part images,
        are made by the publisher of this site. The scoring rule is ours too, so the test files are below for you to repeat
        it.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We made one flange with the features a small milled part usually has: a
        plate with rounded corners, a raised boss, a bore, and four
        counterbored holes. All its dimensions are round numbers, so the volume
        can be checked with a calculator.
      </P>
      <Figure
        src="/blog/stepv-part.webp"
        alt="Dimensioned sketch of the test flange: 120 by 80 mm plate, 12 mm thick, 40 mm boss, 25 mm bore, 32 mm total height and four counterbored holes"
        width={1560}
        height={800}
        caption="Our test part. The hand calculation gives 120,371 mm³, and the CAD kernel that wrote the file agrees."
      />
      <P>
        We saved the same solid twice, once in millimeters and once in inches,
        plus an assembly of the flange with four pins. Then we opened the files
        in each viewer, logged out, in an automated desktop Chrome. Each
        click went where a person would put it, and we checked the screen
        afterwards.
      </P>
      <UL>
        <LI>
          <Ext href="/blog/files/step-viewer-test-mm.step">
            Millimeter test file
          </Ext>{" "}
          (70 KB)
        </LI>
        <LI>
          <Ext href="/blog/files/step-viewer-test-inch.step">
            Inch test file
          </Ext>{" "}
          (76 KB)
        </LI>
      </UL>
      <P>
        One part is a small sample. It says nothing about a 500-part assembly,
        a scanned surface or an old export with broken faces.
      </P>
      <Figure
        src="/blog/stepv-bearing.webp"
        alt="Bearing block with two bosses, polished steel on the left and matte machine green on the right"
        width={1592}
        height={560}
        caption="Bosses, bores and mounting holes: the kind of part we had in mind. Left: the original render. Right: painted machine green with MeltFlex AI."
        credit="Mechanical Parts 3D Modeling by M Sujon B on Behance"
        creditUrl="https://www.behance.net/gallery/170360011/Mechanical-Parts-3D-Modeling"
      />

      <H2 id="inch-file">The inch file that grew 25.4x</H2>
      <P>
        A STEP file stores its length unit next to the geometry. Our inch file
        holds coordinates such as 2.362, with the unit INCH, for a point 60 mm
        from the center. A viewer has to read both.
      </P>
      <P>
        ImageToStl recognized the unit and labeled the panel &quot;Inches
        (file)&quot;. The numbers beside the label were still millimeters:
        120 x 80 x 32 in and 120,307 in³. When we switched the panel to
        millimeters, it showed 3,048 x 2,032 x 812.8 mm.
      </P>
      <Figure
        src="/blog/stepv-imagetostl-inch.webp"
        alt="ImageToStl info panel on our inch test file, showing a bounding box of 120 x 80 x 32 in and a volume of 120,307 cubic inches"
        width={990}
        height={425}
        caption="ImageToStl on the inch file, 25 December 2026. The correct size is 4.724 x 3.15 x 1.26 in."
      />
      <P>
        To rule out a fault in our own file, we repeated it with a public
        inch-based test model from{" "}
        <Ext href="https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-validation">
          NIST
        </Ext>
        , nist_ctc_03. TechDraw AI reads that part as 302.96 x 485.44 x 162.68
        mm. ImageToStl showed 302.96 x 485.45 x 162.68, labeled inches.
      </P>
      <Callout>
        <Strong>What the mistake costs:</Strong> volume grows with the cube of
        length. A 25.4x error makes the material volume about 16,387 times too
        big. Our 0.94 kg steel flange would be quoted at roughly 15,500 kg. That
        one is easy to spot. On a tiny part shown without context, it is not.
      </Callout>
      <Figure
        src="/blog/stepv-sheet.webp"
        alt="Bent sheet metal bracket in brushed stainless steel on the left and matte black powder coat on the right"
        width={1502}
        height={560}
        caption="Nothing in a picture of a bracket tells you if it is 60 mm or 60 inches wide. Left: the original render. Right: black powder coat added with MeltFlex AI."
        credit="Sheet Metal Bent Bracket by HAYTAM SALLAHI on Behance"
        creditUrl="https://www.behance.net/gallery/258316719/Sheet-Metal-Bent-Bracket"
      />

      <H2 id="holes">Holes: where good viewers slip</H2>
      <P>
        Four of the six have a measuring tool. None of the four simply reported
        a hole diameter when clicked in the way we used it. You click two
        opposite points on the rim and trust that both landed there.
      </P>
      <Table
        caption="Every hole reading we recorded"
        head={["Viewer", "25 mm bore", "11 mm counterbore", "Snaps to edges"]}
        rows={[
          ["Made Good Designs", "25.000 four times", "10.981, 12.381, one miss", "Yes, to mesh points"],
          ["TechDraw AI", "25, 25.21, 25.07, 24.99", "10.9, 12.63, 10.99, 10.99", "Yes, corners and edges"],
          ["Innerscene", "24.97, 25.15, 25.02", "11.50, 11.28, 11.64, 11.16", "Not that we saw"],
          ["Online 3D Viewer", "27.34, 24.72, 23.14, then zoomed in 25.09, 25.90, 24.87", "Not measured", "No"],
        ]}
      />
      <P>
        Look at the 12.381 and 12.63. In both, one click snapped to the rim and
        the other to the floor of the counterbore, 6.5 mm lower. The tool then
        measured a diagonal. TechDraw AI&apos;s 10.9 is worse, because the same
        slip gave a number that looks believable.
      </P>
      <Callout>
        <Strong>The giveaway is Z.</Strong> Both tools print the X, Y and Z
        parts of the distance. In a top view, a flat hole measurement must have
        Z at 0. If it reads 6.5, clear it and click again.
      </Callout>
      <Figure
        src="/blog/stepv-plate.webp"
        alt="Mounting plate with pockets, a central bore and several stepped holes, brown on the left and bare machined aluminum on the right"
        width={1612}
        height={560}
        caption="Stepped holes like these have several rims stacked in one place, which is where snapping goes wrong. Left: the original render. Right: changed to bare aluminum with MeltFlex AI."
        credit="Custom Mechanical Mounting Plate by Zulkarnain Jabbar on Behance"
        creditUrl="https://www.behance.net/gallery/258857975/Custom-Mechanical-Mounting-Plate-SolidWorks"
      />

      <Figure
        src="/blog/stepv-lever.webp"
        alt="Lever bracket with a curved slot and a bore, purple on the left and blue anodized on the right"
        width={2036}
        height={560}
        caption="On a lever like this, the bore and the slot matter more than the outline. Left: the original render. Right: blue anodizing added with MeltFlex AI, which also dropped the black CAD edge lines."
        credit="Custom Mechanical Lever Bracket by Zulkarnain Jabbar on Behance"
        creditUrl="https://www.behance.net/gallery/258857719/Custom-Mechanical-Lever-Bracket-SolidWorks"
      />

      <H2 id="tools">The 6 viewers, one by one</H2>

      <H3>1. Made Good Designs: the most repeatable numbers</H3>
      <P>
        <Ext href="https://madegooddesigns.com/tools/step-viewer/" nofollow>
          This viewer
        </Ext>{" "}
        puts a full report next to the model: size in millimeters and inches,
        volume, surface area, and whether each part is a closed solid. It also
        said plainly that our second file was in inches and had been converted.
      </P>
      <P>
        It showed 120.383 cm³ against a true 120.371. The bore came back as
        25.000 mm on all four attempts. What it lacks is a weight, so you
        multiply the volume by the density yourself.
      </P>
      <Figure
        src="/blog/stepv-madegood.webp"
        alt="Made Good Designs STEP viewer with the test flange from above, a 25.000 mm measurement and a model report"
        width={1160}
        height={800}
        caption="Made Good Designs on the millimeter file: 25.000 mm across the bore, with Z at 0.000."
      />

      <H3>2. TechDraw AI: the one that gives a weight</H3>
      <P>
        <Ext href="/go/td-step-viewer" nofollow>
          TechDraw AI&apos;s STEP viewer
        </Ext>{" "}
        has a material list with 13 densities. With steel selected it gave 944.9
        g, which is our hand figure to the last digit shown. It also flagged the
        second file as &quot;Modelled in inches&quot; and sized it correctly.
      </P>
      <P>
        It has two weak spots. The bore reading moved by 0.22 mm between
        attempts, because the click can snap to a point slightly down the wall.
        And it shows volume to only one decimal, 120.4 cm³, which is coarse for
        very small parts.
      </P>
      <P>
        Pick it when you need weight for material or freight, or when you want
        to go on to a 2D drawing. We did not test the drawing step here.
      </P>
      <Figure
        src="/blog/stepv-techdraw.webp"
        alt="TechDraw AI STEP viewer with the test flange from above, a 24.99 mm measurement and a steel weight of 944.9 g"
        width={1364}
        height={836}
        caption="TechDraw AI on the same file: the weight is exact, the bore reads 24.99 mm on this attempt."
      />

      <H3>3. Online 3D Viewer: solid on size and volume</H3>
      <P>
        <Ext href="https://3dviewer.net/">Online 3D Viewer</Ext> lists 18 file
        formats in its manual, STEP included. Size and volume were right on both
        files. The volume appears after you click Calculate.
      </P>
      <P>
        Its measuring tool takes the exact spot you click, with no snapping.
        Our six tries at a 25 mm bore ran from 23.14 to 27.34 mm. Zooming in
        narrowed that to 24.87 to 25.90. Use it for overall size, not for holes.
      </P>
      <Figure
        src="/blog/stepv-online3dviewer.webp"
        alt="Online 3D Viewer with the inch test file open, showing size 120 x 80 x 32 and volume 120,382.59"
        width={1440}
        height={1000}
        caption="Online 3D Viewer on the inch file: converted to millimeters correctly."
      />

      <H3>4. WaveSpeed: a quick look and the overall size</H3>
      <P>
        <Ext href="https://wavespeed.ai/free-tools/step-viewer" nofollow>
          WaveSpeed
        </Ext>{" "}
        showed 120 x 80 x 32 mm on both files, labeled width, depth and height.
        We found no volume, weight or measuring tool. It says it opens files up
        to 300 MB. It is fine for checking that a part is the one you expected.
      </P>
      <Figure
        src="/blog/stepv-wavespeed.webp"
        alt="WaveSpeed STEP viewer with the test flange and a model info panel listing triangles and vertices"
        width={1190}
        height={680}
        caption="WaveSpeed lists triangles and vertices, which matter for 3D printing more than for a machining quote."
      />

      <H3>5. ImageToStl: check the units every time</H3>
      <P>
        <Ext href="https://imagetostl.com/view-step-online" nofollow>
          ImageToStl
        </Ext>{" "}
        has a parts tree and a useful panel with volume and surface area for
        each part. On the millimeter file it was close: 120,307 mm³, or 0.05%
        low. The inch problem above is the reason it sits fifth.
      </P>

      <H3>6. Innerscene: many tools, no size on screen</H3>
      <P>
        <Ext href="https://www.innerscene.com/tools/step-viewer" nofollow>
          Innerscene
        </Ext>{" "}
        has the longest menus here, with sections, exports and walk mode. It
        scored zero because we found no overall size readout, and its Mass and
        volume command opened an AI panel that asks for your own API key or paid
        credits.
      </P>
      <P>
        That score undersells it. Its three bore readings were all within 0.15
        mm. It also crashed twice in our scripted browser with several viewers
        open. It worked in a fresh tab, so we did not count that against it.
      </P>
      <Figure
        src="/blog/stepv-innerscene.webp"
        alt="Innerscene viewer with the test flange from the front and three measurement lines across the bore"
        width={1440}
        height={1000}
        caption="Innerscene: three measurements across the 25 mm bore gave 24.97, 25.15 and 25.02 mm."
      />

      <H2 id="assemblies">What happens with an assembly</H2>
      <P>
        We added four 6 x 20 mm pins to the flange and saved it as one STEP
        assembly. The true volume is 122,633 mm³, and it would weigh 962.7 g in
        steel.
      </P>
      <Table
        caption="The five-body assembly"
        head={["Viewer", "Bodies found", "Volume or weight", "Part names"]}
        rows={[
          ["Made Good Designs", "5", "122.623 cm³", "Kept: flange_part, pin-1_part"],
          ["TechDraw AI", "5", "122.6 cm³, 962.6 g", "Lost: body 1 to body 5"],
          ["Online 3D Viewer", "Not counted", "122,622.58 mm³", "Tree not expanded"],
          ["ImageToStl", "5", "122,555 mm³", "Numbers instead of names"],
          ["WaveSpeed", "5 meshes", "Not shown", "Not shown"],
        ]}
      />
      <P>
        If you build a bill of materials from customer files, names matter.
        Made Good Designs was clearly better on this one. We did not run the
        assembly in Innerscene.
        To turn such a file into a numbered drawing, see our{" "}
        <Internal href="/blog/exploded-view">exploded view comparison</Internal>.
      </P>
      <Figure
        src="/blog/stepv-cylinder.webp"
        alt="Finned engine cylinder in dark gray on the left and bare cast aluminum on the right"
        width={1458}
        height={560}
        caption="A part like this usually arrives inside an assembly with gaskets and bolts. Left: the original render. Right: changed to bare cast aluminum with MeltFlex AI."
        credit="2 Stroke Engine Design by Shahin Hassan on Behance"
        creditUrl="https://www.behance.net/gallery/164393579/2-Stroke-Engine-Design"
      />

      <H2 id="privacy">Where your customer&apos;s file goes</H2>
      <P>
        Customer CAD is often covered by a nondisclosure agreement. Before you
        drop a file into a web page, find out if it leaves your computer.
      </P>
      <Table
        caption="What each site says, read 25 December 2026"
        head={["Viewer", "Upload", "Limit stated"]}
        rows={[
          ["Made Good Designs", "Says nothing is uploaded", "Warns about assemblies of hundreds of MB"],
          ["TechDraw AI", "Says the file never reaches a server", "None found"],
          ["WaveSpeed", "Says the model is not uploaded", "300 MB"],
          ["Innerscene", "Says no upload unless you share", "Warns above 100 MB"],
          ["ImageToStl", "Uploads. Says the preview is deleted after 1 hour", "500 MB"],
          ["Online 3D Viewer", "Says files from your computer are not uploaded", "None found"],
        ]}
      />
      <P>
        We watched network traffic while loading the part. ImageToStl called a
        conversion server. For the rest we saw only analytics and ad requests,
        or none. That is one session, not a security audit.
      </P>
      <P>
        MeshInspector is not in the ranking because its web app needs an
        account for STEP files, and says it converts them on its server.
      </P>

      <Figure
        src="/blog/stepv-bracket.webp"
        alt="Machined L-bracket on a white stand, silver on the left and black anodized on the right"
        width={1686}
        height={560}
        caption="A prototype like this may be under a nondisclosure agreement before it is ever machined. Left: the original photo. Right: black anodizing added with MeltFlex AI."
        credit="High-Precision CNC Machined Aluminum L-Bracket by efficient rapid on Behance"
        creditUrl="https://www.behance.net/gallery/248844297/High-Precision-CNC-Machined-Aluminum-L-Bracket"
      />

      <H2 id="desktop">When to install a desktop viewer</H2>
      <P>
        Go to a desktop program when the assembly is large, the file is
        confidential, or a wrong hole size would scrap a part. We did not test
        these two. The details come from their own pages.
      </P>
      <UL>
        <LI>
          <Ext href="https://www.opencascade.com/products/cad-assistant/">
            CAD Assistant
          </Ext>{" "}
          works offline and is free for personal and commercial use. It opens
          STEP AP203, AP214 and AP242.
        </LI>
        <LI>
          <Ext href="https://openstepviewer.com/">Open STEP Viewer</Ext> is free
          and cross-platform, keeps files local, and measures between points
          with snapping.
        </LI>
      </UL>
      <P>
        FreeCAD is the other free route. It is a full CAD program, so it can
        also edit and export the part. This short video shows how to open a STEP
        file in it.
      </P>
      <VideoEmbed
        id="sDxoJrs0yAM"
        title="How to open STEP in FreeCAD - Import and Export STEP file"
        caption="Video: CAD CAM Lessons on YouTube."
      />
      <Figure
        src="/blog/stepv-bushing.webp"
        alt="Flanged sealing bushing in bronze on the left and brushed stainless steel on the right"
        width={1458}
        height={560}
        caption="A sealing bushing lives or dies by its diameters, so measure it in CAD, not in a browser. Left: the original render. Right: changed to stainless steel with MeltFlex AI."
        credit="Flanged Bronze Sealing Bushing by Dalvert Alcántara on Behance"
        creditUrl="https://www.behance.net/gallery/259676319/Flanged-Bronze-Sealing-Bushing"
      />

      <H2 id="routine">A 5-step check before you quote</H2>
      <OL>
        <LI>
          <Strong>Open the file and read the unit.</Strong> Made Good
          Designs and TechDraw AI both name the unit the file was drawn in.
        </LI>
        <LI>
          <Strong>Compare one overall dimension</Strong>{" "}
          with the drawing or the
          customer&apos;s email. This catches a 25.4x error at once.
        </LI>
        <LI>
          <Strong>Measure one critical hole twice.</Strong> Z must be 0 in a top
          view, and the two readings should agree.
        </LI>
        <LI>
          <Strong>Take the volume or weight</Strong>{" "}
          for the finished part.
          Remember that you buy the block, not the part. Our flange fills only
          39% of a 120 x 80 x 32 mm blank.
        </LI>
        <LI>
          <Strong>Ask for the 2D drawing.</Strong> Tolerances, threads and
          finish decide the price, and most viewers do not show them.
        </LI>
      </OL>
      <Figure
        src="/blog/stepv-link.webp"
        alt="Angled link bracket in light gray on the left and glossy red powder coat on the right"
        width={1874}
        height={560}
        caption="Finish is part of the quote too, and a STEP viewer will not tell you about it. Left: the original render. Right: red powder coat added with MeltFlex AI."
        credit="Mechanical parts by Dina Awad on Behance"
        creditUrl="https://www.behance.net/gallery/229014207/Mechanical-parts"
      />
      <P>
        If the customer sent a flat pattern, use our{" "}
        <Internal href="/blog/dxf-viewer">DXF viewer checklist</Internal>. If you
        need a mesh for a printer, see the{" "}
        <Internal href="/blog/step-to-stl">STEP to STL comparison</Internal>. For
        2D AutoCAD files there is a separate{" "}
        <Internal href="/blog/best-dwg-viewer">DWG viewer test</Internal>.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
