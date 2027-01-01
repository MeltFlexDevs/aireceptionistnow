import {
  P, H2, H3, UL, OL, LI, Strong, Ext, Internal, Callout, KeyTakeaways, FAQList, Figure, Table, VideoEmbed, Sources,
  type Source, type FaqItem,
} from "../_components/prose";

const faqs: FaqItem[] = [
  {
    q: "What is an exploded view?",
    a: "A drawing of an assembly with its parts pulled apart along the lines they go together on. It shows what the parts are, how many there are and where each one fits. Most have thin lines back to the original position and numbered balloons that match a parts list.",
  },
  {
    q: "How do I make an exploded view for free?",
    a: "Export the assembly as one STEP file and open it in a browser tool. TechDraw AI explodes it on opening and gives a full parts list without a mark. Step to SVG needs a few clicks, chose better directions in our January 1, 2027 test, and puts its name on free exports.",
  },
  {
    q: "Can I make an exploded view from an STL file?",
    a: "Not usefully. TechDraw AI's page says an STL or OBJ file holds one surface, so there is nothing to take apart. Ask for a STEP file, and make sure it was exported as an assembly rather than as one merged solid.",
  },
  {
    q: "Why does my parts list show the same bolt four times?",
    a: "Because the file says they are four different parts. In our test, four equal bolts saved under four names became four rows in both tools. Model the bolt once, place it four times and export again.",
  },
  {
    q: "Is Step to SVG free?",
    a: "Yes, with limits. On January 1, 2027 the free version put a STEPtoSVG.com mark on exports, showed the first 5 rows of a parts list in the drawing and left out DXF. Pro was listed at $11.99 a month or $100 once, before a 40% launch offer.",
  },
  {
    q: "Are my CAD files uploaded?",
    a: "Both makers say no: the file is read in your browser tab. TechDraw AI names one exception, a button that sends a single part to your account if you press it. We did not check the network traffic ourselves.",
  },
  {
    q: "Can FreeCAD make an exploded view?",
    a: "Yes. Its Assembly workbench has a Create Exploded View tool, and its documentation says the moved parts show up in drawings made from that view. You choose the moves yourself, either all parts at once from the middle or part by part.",
  },
];

const sources: Source[] = [
  { title: "TechDraw AI: exploded view generator (read and tested Jan 1, 2027)", url: "/go/td-exploded-view", nofollow: true },
  { title: "Step to SVG: the app, version 1.25.0 (tested Jan 1, 2027)", url: "https://steptosvg.com/app.html", nofollow: true },
  { title: "Step to SVG: automatic exploded views (read Jan 1, 2027)", url: "https://steptosvg.com/automatic-exploded-views.html", nofollow: true },
  { title: "Step to SVG: how to make an exploded view from a STEP file (read Jan 1, 2027)", url: "https://steptosvg.com/step-to-exploded-view.html", nofollow: true },
  { title: "Step to SVG: help, parts list and axis settings (read Jan 1, 2027)", url: "https://steptosvg.com/help.html", nofollow: true },
  { title: "Step to SVG: Free vs Pro and prices (read Jan 1, 2027)", url: "https://steptosvg.com/pro.html", nofollow: true },
  { title: "AS1 test assembly, as1-oc-214.stp, in the pythonocc-demos repository (downloaded Jan 1, 2027)", url: "https://github.com/tpaviot/pythonocc-demos/tree/master/assets/models", nofollow: true },
  { title: "FreeCAD documentation: Assembly, Create Exploded View (read Jan 1, 2027)", url: "https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Assembly_CreateView.md", nofollow: true },
  { title: "Onshape help: Exploded views, last updated Dec 11, 2026 (read Jan 1, 2027)", url: "https://cad.onshape.com/help/Content/Assembly/exploded_views.htm", nofollow: true },
  { title: "Autodesk Fusion help: create parts list, balloons and title block (read Jan 1, 2027)", url: "https://help.autodesk.com/cloudhelp/ENU/Fusion-Drawing/files/GUID-5B4323C7-B040-4F06-B2DE-08511A3C9B48.htm", nofollow: true },
];

export const meta = {
  slug: "exploded-view",
  title: "Exploded View Tools Compared: Right Axis or Full Parts List?",
  description:
    "We put the same four STEP files through TechDraw AI and Step to SVG. One slid washers off their bolts, the other hid rows of the parts list.",
  date: "2027-01-01",
  updated: "2027-01-01",
  readingTime: "10 min read",
  tag: "Guides",
  hero: "/blog/exploded-view-collage.webp",
  ogImage: "/blog/exploded-view-og.jpg",
  heroAlt:
    "Five products made of many parts, recolored with MeltFlex AI: an exploded rotary engine on teal, a lifting stand with a red gearbox, a yellow trolley hoist, a sage green block lamp and an olive green metal shelf",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Alex Casabò, Alex Morgan, Matico Studio, Chris Granneberg and Fernando Daniel Rios Hernandez, recolored with MeltFlex AI",
  keywords: [
    "exploded view",
    "exploded view software",
    "exploded view generator",
    "exploded view drawing",
    "exploded view from STEP file",
    "exploded assembly drawing",
  ],
  sections: [
    { id: "verdict", title: "Which one should you use?" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "housing", title: "Round 1: bolts and washers" },
    { id: "table", title: "Round 2: a flat-pack table" },
    { id: "rod", title: "Round 3: a file we did not make" },
    { id: "names", title: "Round 4: messy part names" },
    { id: "files", title: "What you can download" },
    { id: "steps", title: "How to make one in each tool" },
    { id: "check", title: "Four checks before it goes in a manual" },
    { id: "cad", title: "If you already have CAD" },
    { id: "faq", title: "FAQ" },
  ],
  faqs,
};

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          Exploded view drawings can come straight from a STEP file in a browser, and of the two tools we tested, Step
          to SVG pulled parts apart in the right directions. TechDraw AI took fewer steps and gave the full parts list
          and unmarked files for free, but it slid three washers off their bolts, so check its result before you print it.
        </Strong>
      </P>
      <P>
        We ran both on January 1, 2027 with the same four files. They are for shops that need a drawing for a manual, a
        spare parts page or a quote, and do not want to open a CAD seat to get it.
      </P>

      <KeyTakeaways
        items={[
          "Directions: Step to SVG made no wrong move that we could see in four files. TechDraw AI made two kinds: washers pushed sideways, and a rod lifted out of closed holes.",
          "Parts list: TechDraw AI printed every row for free. Free Step to SVG drawings stop at 5 rows, and three of our four files had more.",
          "Names: on a public test file, Step to SVG read nut, rod and bolt. TechDraw AI called the bolts \"l-bracket-assembly body\".",
          "Both tools listed four equal bolts as four different parts when the file gave them four names. Fix that in CAD, not in the drawing.",
        ]}
      />

      <H2 id="verdict">Which one should you use?</H2>
      <P>
        Pick by what would hurt more: a part drawn in the wrong place, or a parts list with missing rows. This table is
        the short version of our test.
      </P>
      <Table
        caption="Results on the same four STEP files. Our own test, January 1, 2027, both tools logged out. Prices and limits from each maker's pages the same day"
        head={["What we checked", "TechDraw AI", "Step to SVG, free"]}
        rows={[
          ["Files with a wrong direction", "3 of 4", "0 of 4"],
          ["Files with correct quantities per item", "2 of 4", "3 of 4"],
          ["Files with every row on the drawing", "4 of 4", "1 of 4"],
          ["Mark on the export", "None", "STEPtoSVG.com"],
          ["DXF for CAD", "Free", "Pro only"],
          ["Price to remove the limits", "No limit met", "$11.99 a month or $100 once"],
        ]}
      />
      <UL>
        <LI>
          <Strong>Choose Step to SVG</Strong>{" "}for assembly manuals, where the direction of each part is the message. If
          your parts list is longer than five rows, plan on paying for Pro.
        </LI>
        <LI>
          <Strong>Choose TechDraw AI</Strong>{" "}for a quick numbered drawing with a full parts list, or when you need a DXF or
          DWG without paying. Look at the top view before you send it.
        </LI>
        <LI>
          <Strong>Use your own CAD</Strong>{" "}if you have the native model open anyway. There the drawing can follow later
          changes.
        </LI>
      </UL>
      <P>
        TechDraw AI is made by the publisher of this site. That is why its mistakes are shown here as large as its
        rival&apos;s.
      </P>
      <Figure
        src="/blog/expl-wankel.webp"
        alt="A rotary engine pulled apart along one axis, with housings, spark plugs and bolts floating on a teal background"
        width={1180}
        height={864}
        caption="What a good exploded view does: every housing and bolt sits on the line it is assembled on. Original: Wankel Engine, background changed from orange to teal with MeltFlex AI."
        credit="Alex Casabò on Behance"
        creditUrl="https://www.behance.net/gallery/242110059/Wankel-Engine-Product-Visualization"
      />

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We built two assemblies ourselves, so we knew the right parts list before any tool opened them. The third file is
        a public one. The fourth is a copy of the first with messier names.
      </P>
      <Table
        caption="The four test files. Counts for files 1, 2 and 4 come from the script that built them. Counts for file 3 come from the product names and structure inside the STEP file"
        head={["File", "What it is", "Parts", "Different parts"]}
        rows={[
          ["1. Bearing housing", "Body, gasket, cover, 2 bushings, shaft, 4 washers, 4 bolts", "14", "7"],
          ["2. Side table", "Top, 4 legs, 4 rails, shelf, 8 bolts", "18", "6"],
          ["3. AS1, public file", "Plate, 2 brackets, rod, 6 bolts, 8 nuts", "18", "5"],
          ["4. Housing, messy names", "File 1 with every washer and bolt saved as its own part", "14", "7 in reality"],
        ]}
      />
      <UL>
        <LI>
          <Strong>Settings:</Strong>{" "}automatic explode at the default spacing, one run per file, no moves by hand. The
          only change was telling Step to SVG that Z points up, because its default is Y.
        </LI>
        <LI>
          <Strong>How we ran them:</Strong>{" "}both pages were driven by a script in Chrome on a Mac. So we can say what each
          tool produced, not how long it takes a person.
        </LI>
        <LI>
          <Strong>What we judged:</Strong>{" "}part count, names and quantities against the known list, and directions by eye.
          We looked at every drawing at an angle, and from above at files 1 to 3 in Step to SVG and file 1 in TechDraw AI.
        </LI>
      </UL>
      <P>
        Four small files are a small sample. None had more than 18 parts, so this says nothing about a machine with 500.
      </P>

      <H2 id="housing">Round 1: do the bolts and washers stay in line?</H2>
      <P>
        In Step to SVG, yes. In TechDraw AI, the bolts did and three of the four washers did not.
      </P>
      <Figure
        src="/blog/expl-housing.webp"
        alt="Two exploded line drawings of the same bearing housing. Left, TechDraw AI with seven balloons and a seven row parts list. Right, Step to SVG with five rows and a gray STEPtoSVG.com mark"
        width={1600}
        height={840}
        caption="File 1, the real exports. Left: all 7 rows, but look at the washers. Right: washers in line, but rows 6 and 7, the washers and bolts, are missing."
      />
      <P>
        Seen from above, the slip is plain. Each washer should sit right under its bolt head. TechDraw AI moved one to the
        left, one down and one both ways.
      </P>
      <Figure
        src="/blog/expl-washers.webp"
        alt="Two top views from TechDraw AI. In the first, three of four washers stick out from under their bolts. In the second, two still do"
        width={1560}
        height={730}
        caption="TechDraw AI from above. We clicked one washer and pressed +Z. That washer went back in line. The other two stayed where they were."
      />
      <P>
        The fix is easy, one washer at a time. But a worker following the uncorrected drawing would see washers that do
        not belong to any hole.
      </P>
      <H3>Step to SVG had its own problem here</H3>
      <P>
        At its default spacing of 8 mm, the shaft stayed hidden inside the bushings, and balloon 3, the shaft, pointed at
        a bushing. We ran it again at 40 mm and the shaft and both bushings came into view. So treat 8 mm as a start, not a
        result.
      </P>
      <Figure
        src="/blog/expl-steptosvg-screen.webp"
        alt="Step to SVG in the browser with the bearing housing exploded at 40 mm spacing, both orange bushings and the gray shaft visible"
        width={1500}
        height={1000}
        caption="Step to SVG, same file, 40 mm between parts. The part tree on the left marks every part that moved with an arrow."
      />
      <Figure
        src="/blog/expl-press.webp"
        alt="A lifting stand with a red gearbox, a hand wheel and a row of cap screws holding the gearbox to an aluminum base"
        width={864}
        height={1152}
        caption="On a real machine a gearbox like this has a screw in every corner, which is where a slipped washer would confuse people. Original: Mechanical Engineering, gearbox changed from green to red with MeltFlex AI."
        credit="Alex Morgan on Behance"
        creditUrl="https://www.behance.net/gallery/257587145/Mechanical-Engineering-Industrial-3D-Product-Design"
      />

      <H2 id="table">Round 2: how do they handle a flat-pack table?</H2>
      <P>
        Both gave a drawing we could use, with different strengths. TechDraw AI took more of the table apart. Step to SVG
        kept it tidier.
      </P>
      <Figure
        src="/blog/expl-table.webp"
        alt="Two exploded drawings of a small side table. Left, the top, rails and legs are all separate. Right, the top still rests on most of the rails"
        width={1600}
        height={840}
        caption="File 2, the real exports. TechDraw AI lists the 8 bolts. Step to SVG's free drawing leaves them out of the table, though it draws them."
      />
      <UL>
        <LI>
          <Strong>TechDraw AI</Strong>{" "}separated the top, rails, legs and shelf. Two bolts overlap at the front and right
          corners, and a few short dashes float beside the legs with no clear meaning.
        </LI>
        <LI>
          <Strong>Step to SVG</Strong>{" "}moved 13 of the 18 parts. The top, the shelf and three of the four rails stayed where
          they were, so you cannot see how the top meets the frame. Its bolts are easier to follow.
        </LI>
      </UL>
      <P>
        The missing row matters most on furniture. The bolt line is the one a customer counts before starting.
      </P>
      <Figure
        src="/blog/expl-shelf.webp"
        alt="A wall shelf made of a folded metal tray and two lattice side brackets in olive green"
        width={1024}
        height={1024}
        caption="A simple product still needs its parts shown: here a tray and two brackets. Original: Modern Wall-Mounted Metal Shelf Bracket, changed from black to olive green with MeltFlex AI."
        credit="Fernando Daniel Rios Hernandez on Behance"
        creditUrl="https://www.behance.net/gallery/237086817/Modern-Wall-Mounted-Metal-Shelf-Bracket"
      />

      <H2 id="rod">Round 3: what about a file we did not make?</H2>
      <P>
        Step to SVG won this round clearly. AS1 is a small assembly from the sample files of
        an open source CAD project: two brackets bolted to a plate, with a rod through both.
      </P>
      <Figure
        src="/blog/expl-rod.webp"
        alt="Two exploded drawings of two brackets on a plate. Left, the rod floats above the brackets. Right, the rod slides out sideways through a bracket hole"
        width={1600}
        height={840}
        caption="File 3, the real exports. The rod runs through a closed hole in each bracket. It can only leave sideways, as on the right."
      />
      <P>
        TechDraw AI lifted the rod straight up, which no one could do with the real parts. We clicked the rod and tried
        two other directions. It shifted, but it stayed above the brackets, so this one needs more than one click to
        repair.
      </P>
      <P>
        The names went wrong too. The file calls its parts nut, rod, bolt, l-bracket and plate. Step to SVG listed
        exactly those five. TechDraw AI kept only &quot;plate&quot; and used the sub-assembly name for the rest. It also split the
        8 nuts into a row of 6 and a row of 2.
      </P>
      <Callout>
        TechDraw AI&apos;s page says you can rename a part and the list follows. With six rows that is a minute of work. With
        sixty it is a reason to use the other tool.
      </Callout>
      <Figure
        src="/blog/expl-hoist.webp"
        alt="A trolley hoist with yellow wheels and hook held between two dark plates by three large nuts"
        width={1272}
        height={768}
        caption="Same kind of problem as the rod: pins through two plates can only come out sideways. Original: Crane Hook, wheels and hook changed from blue to yellow with MeltFlex AI."
        credit="Matico Studio on Behance"
        creditUrl="https://www.behance.net/gallery/260167505/Crane-Hook-3D-Mechanical-Design-CAD-Modelling"
      />

      <H2 id="names">Round 4: what happens with messy part names?</H2>
      <P>
        Both tools failed the same way. We saved the housing again with the four bolts named M6x26_A to M6x26_D, and the
        washers in the same style. The shapes are identical.
      </P>
      <Figure
        src="/blog/expl-names.webp"
        alt="Two exploded drawings of the housing with messy names. TechDraw AI shows thirteen rows with each bolt on its own line. Step to SVG shows the first five"
        width={1600}
        height={840}
        caption="File 4, the real exports. TechDraw AI printed 13 rows. Step to SVG also counted 13 and showed the first 5. The right answer is 7."
      />
      <P>
        Step to SVG says so in its help: identical parts means &quot;the same part name&quot;. TechDraw AI does not spell
        it out, but it behaved the same way here. Step to SVG did still spot the bolts and washers as fasteners by their
        shape.
      </P>
      <P>
        The cure is in the CAD file. Model one bolt, place it four times, and export. Our first file was built that way
        and both tools counted it correctly.
      </P>
      <Figure
        src="/blog/expl-engine.webp"
        alt="A two stroke engine with a blue crankcase, cooling fins and a flange held by many small bolts"
        width={1184}
        height={845}
        caption="Count the flange bolts. If each one has its own name, each one gets its own row. Original: 2 Stroke Engine Design, crankcase changed from gray to blue with MeltFlex AI."
        credit="Shahin Hassan on Behance"
        creditUrl="https://www.behance.net/gallery/164393579/2-Stroke-Engine-Design"
      />

      <H2 id="files">What can you download, and what does it cost?</H2>
      <P>
        TechDraw AI gives more file types for free. Step to SVG gives a better built SVG. We opened the files to see what
        is inside.
      </P>
      <Table
        caption="Exports without an account. File contents from our own downloads, January 1, 2027. Limits marked with * are from the makers' pages and were not tried"
        head={["Export", "TechDraw AI", "Step to SVG, free"]}
        rows={[
          ["SVG", "4 layers: lines, explosion lines, balloons, parts list", "One named group per visible part, with the mark"],
          ["PDF and PNG", "Yes, no mark", "Yes, with the mark*"],
          ["DXF", "Yes, the same 4 layers, in mm", "Pro only*"],
          ["DWG", "Offered*", "Not listed"],
          ["Parts list as CSV", "Yes", "Not seen"],
          ["Video of it coming apart", "Offered*", "Not seen"],
          ["Step-by-step manual", "Not seen", "3 steps free, all with Pro*"],
          ["3D web page to send", "Not seen", "Yes, with the mark*"],
        ]}
      />
      <P>
        The named groups matter if a designer finishes the drawing. In Step to SVG&apos;s file you can click the cover in
        Illustrator or Inkscape and color it. In TechDraw AI&apos;s file all the part lines share one layer.
      </P>
      <P>
        <Ext href="https://steptosvg.com/pro.html" nofollow>Step to SVG Pro</Ext> was listed at $11.99 a month or $100
        for a permanent license on January 1, 2027, with a launch code for 40% off. Exports made during its 7-day trial
        keep the mark.
      </P>
      <Figure
        src="/blog/expl-lamp.webp"
        alt="A desk lamp built from four stacked sage green blocks with a tilted cream cube as the head"
        width={1248}
        height={831}
        caption="For a product page, part colors help more than black lines do. Original: Analog Lighting Collection, changed from orange and yellow to sage and cream with MeltFlex AI."
        credit="Chris Granneberg on Behance"
        creditUrl="https://www.behance.net/gallery/181374325/Analog-Lighting-Collection"
      />

      <H2 id="steps">How do you make one in each tool?</H2>
      <P>
        Start with one STEP file of the whole assembly. Neither tool can take apart a model that was saved as a single
        solid.
      </P>
      <H3>TechDraw AI</H3>
      <OL>
        <LI>
          Open the{" "}
          <Ext href="/go/td-exploded-view" nofollow>exploded view page</Ext>{" "}and drop the file on it. It comes apart
          by itself.
        </LI>
        <LI>Press Top, then Front, and look for parts that left their axis. Click one and choose another direction.</LI>
        <LI>Switch from 3D to Drawing and set the spacing.</LI>
        <LI>Download the PDF, SVG or DXF, and the parts list as CSV if you need it.</LI>
      </OL>
      <Figure
        src="/blog/expl-techdraw-screen.webp"
        alt="TechDraw AI exploded view page with the bearing housing drawing, a spacing slider, the parts list and download buttons"
        width={1500}
        height={860}
        caption="TechDraw AI after dropping file 1 and pressing Drawing. Nothing else was clicked."
      />
      <H3>Step to SVG</H3>
      <OL>
        <LI>
          Open <Ext href="https://steptosvg.com/app.html" nofollow>the app</Ext> and choose the file. If the model lies on
          its side, set the up axis to Z in Settings.
        </LI>
        <LI>In the Positions tab press Auto explode, raise the space between parts, then Apply moves.</LI>
        <LI>In the Annotations tab press + Parts list, then Arrange balloons.</LI>
        <LI>Press svg at the top to export.</LI>
      </OL>
      <VideoEmbed
        id="SfP2vKbOCBU"
        title="Harnessing Exploded Views"
        caption="SOLIDWORKS' own video on exploded views, for readers who have the CAD program. We checked its title and channel, and did not use it as a source here."
      />

      <H2 id="check">Four checks before it goes in a manual</H2>
      <OL>
        <LI>
          <Strong>Look from above and from the front.</Strong>{" "}Washers, pins and nuts should sit on the axis of their
          hole. An angled view hides a sideways slip.
        </LI>
        <LI>
          <Strong>Ask if each part could really move that way.</Strong>{" "}A rod in a closed hole cannot go up.
        </LI>
        <LI>
          <Strong>Add up the quantities.</Strong>{" "}Our housing has 14 parts, so the list must add up to 14. A free Step to
          SVG drawing of it adds up to 6.
        </LI>
        <LI>
          <Strong>Follow every balloon to its part.</Strong>{" "}If a part is hidden, its balloon points at whatever covers it.
        </LI>
      </OL>
      <Figure
        src="/blog/expl-candelabra.webp"
        alt="A modular brass candle holder made of repeated connectors, with three lit candles against dark red"
        width={1177}
        height={832}
        caption="Repeated connectors like these should be one row with a quantity, not one row each. Original: FUSE Candelabra, changed from steel to brass with MeltFlex AI."
        credit="Cindy Evangeline on Behance"
        creditUrl="https://www.behance.net/gallery/207752579/FUSE-CANDELABRA-Modular-Candelabra"
      />

      <H2 id="cad">What if you already have CAD?</H2>
      <P>
        Then you may not need either tool. We did not test these three. The table is from their own help pages.
      </P>
      <Table
        caption="Exploded views inside CAD programs, from the makers' documentation read January 1, 2027. Not tested by us"
        head={["Program", "How parts move", "In the drawing"]}
        rows={[
          ["FreeCAD", "By hand: all parts from the middle, or chosen parts along an axis", "Views made from the exploded view show the moved parts"],
          ["Onshape", "By hand, in steps you can reorder and edit", "Pick the exploded view when you insert a view. Explode lines always show"],
          ["Autodesk Fusion", "Not covered on the page we read", "The parts list fills itself from the design. Balloons are placed one by one"],
        ]}
      />
      <P>
        The browser tools earn their place when a customer or supplier sends you only a STEP file, or when the person
        writing the manual has no CAD seat.
      </P>
      <Figure
        src="/blog/expl-radio.webp"
        alt="A three part audio device in mustard yellow with black hex bolts in the corners, sliders and two rows of buttons"
        width={832}
        height={1183}
        caption="Three stacked modules, each with its own corner bolts: a job where the order of parts matters. Original: PRiNT/Ai, body changed from gray to mustard with MeltFlex AI."
        credit="Sebastian Murrer on Behance"
        creditUrl="https://www.behance.net/gallery/233708409/PRiNTAi"
      />
      <P>
        To check a STEP file before you draw it, see our{" "}
        <Internal href="/blog/step-viewer">STEP viewer test</Internal>. For plain front, top and side views there is the{" "}
        <Internal href="/blog/best-orthographic-drawing-software">orthographic drawing software comparison</Internal>, and for
        SolidWorks files the <Internal href="/blog/solidworks-viewer">SolidWorks viewer checklist</Internal>.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
