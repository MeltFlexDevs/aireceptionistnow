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
  slug: "sldprt-to-stl",
  title: "SLDPRT to STL Without SolidWorks, and the 1,000x Scale Trap",
  description:
    "How a shop turns a customer's SolidWorks part into a print-ready STL with no license: four NIST parts, two free browser tools, measured 17 Dec 2026.",
  date: "2026-12-17",
  updated: "2026-12-17",
  readingTime: "11 min read",
  tag: "Guides",
  hero: "/blog/sldprt-to-stl-collage.webp",
  ogImage: "/blog/sldprt-to-stl-og.jpg",
  heroAlt:
    "Left: NIST's FTC-06 SolidWorks part opened in TechDraw AI's browser converter, 8,116 triangles, 304.8 by 97.8 by 247.6 mm. Right: a ramp, two casting molds and a tool cabinet re-rendered with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Test part: NIST FTC-06. Right panels: renders by Muhammad Nasir and Selena Larrusse on Behance, re-rendered with MeltFlex AI",
  heroCreditUrl:
    "https://www.behance.net/gallery/259781573/Two-Part-Casting-Mold-Mold-Design",
  keywords: [
    "sldprt to stl",
    "sldprt to stl converter",
    "convert sldprt to stl without solidworks",
    "solidworks part to stl",
    "sldprt to stl online",
    "open sldprt without solidworks",
  ],
  sections: [
    { id: "routes", title: "Your four routes" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "ask-the-sender", title: "Route 1: ask the sender" },
    { id: "techdraw", title: "Route 2: TechDraw AI" },
    { id: "convert3d", title: "Route 3: Convert3D" },
    { id: "results", title: "The measurements" },
    { id: "check", title: "Check the STL before you quote" },
    { id: "not-tested", title: "Routes we read about" },
    { id: "which-route", title: "Which route for which job" },
    { id: "finish", title: "Showing the customer a finish" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "Can I convert SLDPRT to STL without SolidWorks?",
      a: "Yes. On 17 December 2026 two free browser tools did it for us with no account: TechDraw AI's SLDPRT to STL converter and Convert3D. Both converted all four NIST SolidWorks test parts we gave them. Neither has the feature tree; you get the finished shape only.",
    },
    {
      q: "Why is my converted STL 1,000 times too small?",
      a: "The STL was written in meters and your slicer read the numbers as millimeters. Convert3D did this on all four of our parts: a 304.8 mm part came out as 0.30. SolidWorks' own eDrawings help says its STL export always uses meters too. Scale the model by 1,000 in the slicer, or use a converter that writes millimeters.",
    },
    {
      q: "Is my SolidWorks file uploaded when I convert it online?",
      a: "Not with the two tools we tested. TechDraw AI's network log showed it fetching its readers and analytics only. Convert3D sent one request with the file size in kilobytes and no request carrying the file. Both pages say the file stays in the browser.",
    },
    {
      q: "Which settings give the most accurate STL from an SLDPRT?",
      a: "In TechDraw AI, the 0.02 mm chord setting. It kept all four NIST parts within 0.12 mm of NIST's own STEP, against up to 0.63 mm at the 0.1 mm default. In SolidWorks itself, the STL options dialog has Coarse, Fine and Custom resolution, and a lower deviation gives a finer mesh.",
    },
    {
      q: "Can I get a STEP file from an SLDPRT without SolidWorks?",
      a: "TechDraw AI writes one from the same page. In our test its STEP matched NIST's STEP of the same part within 0.05 mm on all four parts, with the same face count on three of them. A STEP keeps true curves, which is better than an STL if the part goes to CAD or CNC.",
    },
    {
      q: "Can I use Onshape Free to convert a customer's SolidWorks part?",
      a: "Onshape's pricing page says its Free plan is for non-commercial projects and lists unlimited public storage. A shop converting a paying customer's part is commercial use, and the upload would sit in public storage. The paid Standard plan is listed at $1,500 per user per year.",
    },
    {
      q: "Does a converted SLDPRT keep every configuration?",
      a: "No. TechDraw AI's FAQ says you get the configuration that was active when the part was saved. If the customer's part has variants, ask which one they want and ask them to save the file with it active.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title:
      "NIST: MBE PMI Validation and Conformance Testing, CAD models and STEP files (read 17 Dec 2026)",
    url: "https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-0",
  },
  {
    title:
      "NIST: FTC/CTC PMI CAD models ZIP, SolidWorks MBD 2018 parts and STEP definitions (downloaded 17 Dec 2026)",
    url: "https://www.nist.gov/system/files/documents/noindex/2024/05/07/NIST-FTC-CTC-PMI-CAD-models.zip",
  },
  {
    title:
      "TechDraw AI: SLDPRT to STL converter and its FAQ (read and tested 17 Dec 2026)",
    url: "/go/td-sldprt-to-stl",
    nofollow: true,
  },
  {
    title: "Convert3D: SLDPRT to STL converter (tested 17 Dec 2026)",
    url: "https://convert3d.org/sldprt-to-stl",
    nofollow: true,
  },
  {
    title: "Convert3D: pricing (read 17 Dec 2026)",
    url: "https://convert3d.org/pricing",
    nofollow: true,
  },
  {
    title:
      "SOLIDWORKS 2025 Help: STL, 3D Manufacturing Format, and Additive Manufacturing File Export Options (read 17 Dec 2026)",
    url: "https://help.solidworks.com/2025/English/SolidWorks/sldworks/HIDD_STL.htm",
  },
  {
    title:
      "eDrawings 2025 Help: Saving Files as STL Files (read 17 Dec 2026)",
    url: "https://help.solidworks.com/2025/English/eDrawings/t_Saving_Files_as_STL_Files.htm",
  },
  {
    title: "eDrawings: download page and product comparison (read 17 Dec 2026)",
    url: "https://www.edrawingsviewer.com/download-edrawings",
  },
  {
    title: "Onshape: plans and pricing (read 17 Dec 2026)",
    url: "https://www.onshape.com/en/pricing",
  },
  {
    title: "CAD Exchanger: SLDPRT to STL (read 17 Dec 2026)",
    url: "https://cadexchanger.com/sldprt-to-stl/",
    nofollow: true,
  },
  {
    title: "ImageToStl: SLDPRT to STL page (read 17 Dec 2026)",
    url: "https://imagetostl.com/convert/file/sldprt/to/stl",
    nofollow: true,
  },
  {
    title: "Online 3D Viewer (used 17 Dec 2026 to read STL sizes)",
    url: "https://3dviewer.net/",
    nofollow: true,
  },
  {
    title: "Mahdi Designs on YouTube: Fix SolidWorks STL files, smoother 3D prints",
    url: "https://www.youtube.com/watch?v=Htk0_bEu06w",
  },
  {
    title: "MeltFlex AI: home page (used 17 Dec 2026 for the finish images)",
    url: "/go/start",
    nofollow: true,
  },
  {
    title:
      "Behance: Curved Walkway Ramp, Steel and Aluminium Frame by Muhammad Nasir (source renders)",
    url: "https://www.behance.net/gallery/259720083/Curved-Walkway-Ramp-Steel-and-Aluminium-Frame",
    nofollow: true,
  },
  {
    title:
      "Behance: Two Part Casting Mold by Muhammad Nasir (source renders)",
    url: "https://www.behance.net/gallery/259781573/Two-Part-Casting-Mold-Mold-Design",
    nofollow: true,
  },
  {
    title: "Behance: Pet hair remover by NMPD (source render)",
    url: "https://www.behance.net/gallery/231515989/Pet-hair-remover",
    nofollow: true,
  },
  {
    title: "Behance: AfterCut by Selena Larrusse (source render)",
    url: "https://www.behance.net/gallery/258791721/AfterCut-Desinfectadora-de-herramientas-de-barberia",
    nofollow: true,
  },
];

const RAMP = "Source render: Curved Walkway Ramp by Muhammad Nasir";
const RAMP_URL =
  "https://www.behance.net/gallery/259720083/Curved-Walkway-Ramp-Steel-and-Aluminium-Frame";
const MOLD = "Source render: Two Part Casting Mold by Muhammad Nasir";
const MOLD_URL =
  "https://www.behance.net/gallery/259781573/Two-Part-Casting-Mold-Mold-Design";
const NMPD = "Source render: Pet hair remover by NMPD";
const NMPD_URL = "https://www.behance.net/gallery/231515989/Pet-hair-remover";
const SL = "Source render: AfterCut by Selena Larrusse";
const SL_URL =
  "https://www.behance.net/gallery/258791721/AfterCut-Desinfectadora-de-herramientas-de-barberia";

export default function Body() {
  return (
    <>
      <Lead>
        SLDPRT to STL without SolidWorks takes three steps: open the part in a
        converter that reads the real solid, download the STL at the finest
        setting, and check it measures in millimeters. In our 17 December 2026 test,{" "}
        <Ext href="/go/td-sldprt-to-stl" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free browser converter did this with no upload and stayed
        within 0.12 mm of NIST&apos;s reference on four parts; its default
        setting was looser.
      </Lead>
      <P>
        Two big parts came out of TechDraw AI with small open edges. Convert3D, also free in the browser, gave closed meshes on three of
        four parts but saved every STL in meters, so a 305 mm part opens at 0.3 mm. If you can reach the
        person who made the part, asking them to export from SolidWorks is
        still the cleanest route.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>Two browser tools worked, no account.</Strong> TechDraw AI
            and Convert3D both read four of four NIST SolidWorks parts.
          </>,
          <>
            <Strong>Watch the units.</Strong> Convert3D&apos;s STL files were
            in meters, 1,000 times too small in a slicer. TechDraw AI&apos;s
            were in millimeters.
          </>,
          <>
            <Strong>Pick the fine setting.</Strong> TechDraw AI at 0.02 mm:
            0.055 to 0.113 mm off. At its 0.1 mm default: up to 0.633 mm off
            on a 780 mm part.
          </>,
          <>
            <Strong>Onshape Free is not for customer parts.</Strong> Its own
            pricing page says non-commercial use and public storage.
          </>,
        ]}
      />

      <H2 id="routes">What are your options for an SLDPRT file?</H2>
      <P>
        A customer emails a .SLDPRT and asks for a print or a quote. Your
        slicer wants a mesh. SLDPRT is SolidWorks&apos;
        own closed format, and only some converters read it. ImageToStl&apos;s
        page says plainly that it &quot;cannot convert directly from SLDPRT to
        STL&quot;.
      </P>
      <Table
        caption="Routes for a shop without a SolidWorks license. Tested = we ran it on 17 December 2026; the rest from each vendor's own page read the same day."
        head={["Route", "What you need", "File leaves your PC?", "STL units", "Cost"]}
        rows={[
          [
            "Ask the sender to export",
            "A reply from the customer",
            "They send it",
            "Unit chosen in the export dialog",
            "Free for you",
          ],
          [
            "TechDraw AI (tested)",
            "A browser",
            "No (network log checked)",
            "Millimeters",
            "Free, no paid tier of this tool",
          ],
          [
            "Convert3D (tested)",
            "A browser",
            "No (network log checked)",
            "Meters",
            "Free with a daily limit; USD 18 for 3 downloads; Pro USD 29/month",
          ],
          [
            "eDrawings (read only)",
            "Windows or Mac install",
            "No",
            "Always meters, per its help",
            "Not stated on the download page",
          ],
          [
            "Onshape (read only)",
            "An account",
            "Yes, to Onshape's cloud",
            "Set on export",
            "Free plan non-commercial; Standard $1,500 per user per year",
          ],
          [
            "CAD Exchanger Lab (read only)",
            "A desktop install",
            "No",
            "Not checked",
            "Not checked",
          ],
        ]}
      />
      <P>
        Routes 2 and 3 are the ones you can run tonight with no install and no
        signup. We ran them, measured their output and watched where the file
        went.
      </P>

      <H2 id="how-we-tested">How did we test the converters?</H2>
      <P>
        Everything ran on 17 December 2026 in a browser session with no logins.
        We created no accounts, started no trials and paid for nothing.
      </P>
      <UL>
        <LI>
          <Strong>The parts:</Strong> four SolidWorks MBD 2018 parts from
          NIST&apos;s MBE PMI test project. FTC-06 (305 by 98 by 248 mm), CTC-03
          (303 by 485 by 163 mm), FTC-11 (a 63 mm ring, 3 mm thick) and CTC-04
          (500 by 780 by 131 mm). NIST says these models &quot;can be used
          without any restrictions&quot;.
        </LI>
        <LI>
          <Strong>The truth:</Strong> NIST ships its own STEP file of each part
          in the same ZIP. We meshed each one with the Open CASCADE kernel at
          0.005 mm and measured every STL against that.
        </LI>
        <LI>
          <Strong>The numbers:</Strong> 8,000 points sampled on each STL and on
          the reference, then the largest distance between the two surfaces.
          Plus triangle count, file size, volume, outer size and open edges.
        </LI>
        <LI>
          <Strong>Privacy:</Strong> the browser&apos;s network log, to see
          whether the file left the machine.
        </LI>
      </UL>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. TechDraw AI did not win every row below,
        and the tables show where it fell short.
      </Callout>

      <H2 id="ask-the-sender">Route 1: how do you ask the sender for an STL?</H2>
      <P>
        If the customer has SolidWorks, two minutes of their time beats any
        converter. They have the feature tree and every configuration. You get
        exactly the version they mean. Send them these steps, taken from the
        SolidWorks 2025 help:
      </P>
      <OL>
        <LI>Click File, then Save As.</LI>
        <LI>
          In Save as type, pick STL (*.stl) and click Options.
        </LI>
        <LI>
          Under Output as, choose Binary. The help says binary files are
          smaller than ASCII.
        </LI>
        <LI>
          Set Unit to millimeters, so nobody has to guess a scale later.
        </LI>
        <LI>
          Under Resolution, choose Fine or Custom. The help says a lower
          deviation gives a more finely tessellated file, at the cost of size
          and time.
        </LI>
        <LI>Click OK, then Save, and email the .stl.</LI>
      </OL>
      <P>
        One option is worth naming. &quot;Do not translate STL output data to
        positive space&quot; keeps the part where it sits relative to the
        origin. Leave it off unless you need several STL files to line up.
      </P>
      <VideoEmbed
        id="Htk0_bEu06w"
        title="Fix SolidWorks STL files, smoother 3D prints"
        caption="Mahdi Designs explains the deviation and angle settings in the SolidWorks STL dialog and why a coarse STL prints with visible facets on curves. Worth forwarding to a customer who sends faceted files."
      />
      <P>
        Better still, ask for a STEP alongside the STL. A STEP keeps true
        circles, so you can re-mesh at your own tolerance or send it to CAM.
      </P>

      <H2 id="techdraw">Route 2: how do you convert SLDPRT to STL in TechDraw AI?</H2>
      <P>
        TechDraw AI&apos;s SLDPRT page runs two open source readers, openSW and
        sld2step, inside the browser tab. Its FAQ says it is free, with no
        watermark, no file size limit and no paid tier of the tool. Here is the
        run we did, step by step.
      </P>
      <H3>Step 1: open the page and drop the file</H3>
      <Figure
        src="/blog/s2l-techdraw-start.webp"
        alt="TechDraw AI SLDPRT to STL converter page with a Choose SLDPRT File button and the note Drop a file here, it never leaves your browser"
        width={800}
        height={440}
        caption="The empty converter on 17 December 2026, logged out. Our screenshot."
      />
      <P>
        Click Choose SLDPRT File or drag the part in. The first file takes
        longer: the page loads Python into the tab, about 10 MB per its FAQ,
        then caches it. After that each of our parts appeared within seconds.
      </P>
      <H3>Step 2: check the part and set the chord height</H3>
      <Figure
        src="/blog/s2l-techdraw-loaded.webp"
        alt="TechDraw AI showing the NIST FTC-06 part in 3D with 8,116 triangles and 304.8 by 97.8 by 247.6 mm, and chord height options 0.2, 0.1, 0.05 and 0.02 mm with 0.1 selected"
        width={800}
        height={820}
        caption="NIST's FTC-06 loaded at the 0.1 mm default. The size line is the first check: 304.8 by 97.8 by 247.6 mm is the real part. Our screenshot."
      />
      <P>
        Drag the model to make sure it is the part you expect. Then pick the
        chord height. It sets how closely the flat triangles follow the curves.
        Our advice after the test: choose 0.02 mm for anything bigger than your
        hand.
      </P>
      <H3>Step 3: download STL, and STEP if it goes to CAD</H3>
      <P>
        Download STL gives a binary STL in millimeters. Download STEP gives the
        exact solid; its FAQ says the STEP is written from the solid stored in
        the part, not from a mesh. 3MF and OBJ sit on the same row.
      </P>
      <P>
        We checked the no upload claim. The network log showed the page
        fetching Pyodide, the reader package and an Open CASCADE module, plus
        analytics. No request carried our file.
      </P>
      <H3>What it does not do</H3>
      <UL>
        <LI>
          <Strong>No feature tree.</Strong> You get the shape, not the
          sketches or editable dimensions.
        </LI>
        <LI>
          <Strong>One configuration.</Strong> Its FAQ says you get the one that
          was active when the part was saved.
        </LI>
        <LI>
          <Strong>Parts only.</Strong> For an SLDASM assembly, its FAQ says to
          convert the parts one by one.
        </LI>
        <LI>
          <Strong>Open edges on two big parts.</Strong> More on that in the
          measurements below.
        </LI>
      </UL>

      <H2 id="convert3d">Route 3: how do you convert SLDPRT to STL in Convert3D?</H2>
      <P>
        Convert3D is a general converter with 77 input formats, per its pricing
        page. On the SLDPRT to STL page you press Select 3D model files, pick
        the part, and a Done screen appears. Each of our parts was done within
        a few seconds.
      </P>
      <Figure
        src="/blog/s2l-convert3d-done.webp"
        alt="Convert3D result screen showing the converted FTC-06 part in a 3D preview, a Done message, the file name with .stl and a green Download button"
        width={1440}
        height={960}
        caption="Convert3D after converting FTC-06 on 17 December 2026, logged out. Our screenshot."
      />
      <P>
        The privacy side looked fine. Its pricing page calls conversion
        &quot;100% private, on-device&quot;. In the network log, the only
        request about our file was a short message with its size in kilobytes.
      </P>
      <H3>The 1,000x scale trap</H3>
      <P>
        Then we opened the downloads. Every Convert3D STL was in meters. An
        STL stores bare numbers with no unit, so a slicer reads 0.3048 as
        0.3048 mm. Your 305 mm bracket becomes a speck.
      </P>
      <Figure
        src="/blog/s2l-units.webp"
        alt="Two Online 3D Viewer windows side by side with the same FTC-06 part: the Convert3D STL reports size 0.30 by 0.10 by 0.25 and the TechDraw AI STL reports 304.80 by 97.79 by 247.65"
        width={1420}
        height={530}
        caption="The same part from both converters, opened in Online 3D Viewer. Left, Convert3D: 0.30 by 0.10 by 0.25. Right, TechDraw AI: 304.80 by 97.79 by 247.65. Our screenshots."
      />
      <P>
        This is not unique to Convert3D. SolidWorks&apos; own eDrawings help
        says its STL &quot;always uses meters for the unit of measure&quot;.
        The fix is one step: scale the model by 1,000 (100,000%) in the slicer
        and check the size again.
      </P>
      <P>
        Convert3D&apos;s free plan has a daily limit. Its pricing page lists a
        one-off USD 18 for 3 conversion downloads and a Pro plan at USD 29.00
        a month with unlimited conversions.
      </P>

      <H2 id="results">How accurate were the STL files?</H2>
      <P>
        Both tools got the shape right on every part. The differences were in
        how tightly the triangles hug the curves, and in whether the mesh came
        out closed.
      </P>
      <Table
        caption="Own measurements, 17 December 2026. Largest gap = largest distance between the STL and our mesh of NIST's STEP of the same part. Convert3D files scaled by 1,000 before measuring."
        head={["Part", "Convert3D", "TechDraw AI, 0.1 mm default", "TechDraw AI, 0.02 mm"]}
        rows={[
          ["FTC-06, 305 mm", "0.246 mm (7,098 tri)", "0.241 mm (8,116 tri)", "0.113 mm (14,924 tri)"],
          ["CTC-03, 485 mm", "0.220 mm (3,368 tri)", "0.285 mm (2,126 tri)", "0.055 mm (4,808 tri)"],
          ["FTC-11, 63 mm ring", "0.061 mm (3,550 tri)", "0.090 mm (1,536 tri)", "0.069 mm (4,612 tri)"],
          ["CTC-04, 780 mm", "0.248 mm (14,590 tri)", "0.633 mm (6,674 tri)", "0.063 mm (30,074 tri)"],
        ]}
      />
      <P>
        Read it by column. TechDraw AI at 0.02 mm was the closest on three of
        four parts. On the small ring Convert3D edged it, 0.061 against 0.069
        mm. TechDraw AI&apos;s default was the loosest on the two biggest
        parts, which is why we say to change it.
      </P>
      <Table
        caption="Own measurements, 17 December 2026. Open edges counted after merging shared vertices. Reference = NIST's STEP meshed by us with the Open CASCADE kernel."
        head={["Part", "Convert3D open edges", "TechDraw AI open edges", "Reference open edges", "STL file size, TechDraw AI 0.02 / Convert3D"]}
        rows={[
          ["FTC-06", "0", "8", "8", "728 KB / 346 KB"],
          ["CTC-03", "0", "0", "0", "234 KB / 164 KB"],
          ["FTC-11", "0", "0", "0", "225 KB / 173 KB"],
          ["CTC-04", "26", "44", "274", "1,468 KB / 712 KB"],
        ]}
      />
      <P>
        The open edges need context. Our own mesh of NIST&apos;s STEP had them
        on the same two parts, so they come from meshing those solids with
        the Open CASCADE kernel, not from a bad read. Still, Convert3D&apos;s
        meshes were closed on three parts and TechDraw AI&apos;s on two. Score
        that to Convert3D.
      </P>
      <H3>The STEP from TechDraw AI</H3>
      <P>
        We also downloaded TechDraw AI&apos;s STEP for each part and compared
        it with NIST&apos;s STEP. Every point we sampled on TechDraw AI&apos;s
        STEP lay within 0.05 mm of NIST&apos;s surface.
      </P>
      <P>
        Face counts matched on three parts (144, 139 and 6 faces).
        On CTC-04 TechDraw AI wrote 406 faces where NIST&apos;s file has 520,
        with the shape and volume still matching within 0.05 mm and 0.001%.
      </P>
      <P>
        Convert3D also lists SLDPRT to STP on its site. We did not test that
        output, so we make no claim about it.
      </P>

      <H2 id="check">What should you check before you quote or print?</H2>
      <P>
        Whatever route you take, run four checks on the STL before a price
        goes out. The first two caught real problems in our test.
      </P>
      <OL>
        <LI>
          <Strong>Size.</Strong> Compare the bounding box with the
          customer&apos;s drawing. 0.3 instead of 304.8 means meters.
        </LI>
        <LI>
          <Strong>Closed mesh.</Strong> Your slicer or a repair tool will flag
          open edges. Repair them before you trust the volume for a price; our{" "}
          <Internal href="/blog/best-stl-repair-software">
            STL repair software
          </Internal>{" "}
          test covers the tools.
        </LI>
        <LI>
          <Strong>Facets on curves.</Strong> Look at a hole or a fillet up
          close. Flat steps you can see will print as flat steps.
        </LI>
        <LI>
          <Strong>Right variant.</Strong> A converter gives you the saved
          configuration. Confirm with the customer that it is the one they
          want made.
        </LI>
      </OL>
      <P>
        If the part will be machined rather than printed, skip the mesh. Ask
        for STEP, or take TechDraw AI&apos;s STEP. Our{" "}
        <Internal href="/blog/step-to-stl">STEP to STL test</Internal> shows
        what happens to accuracy when you mesh it later. If you only need to
        look at the file, use our{" "}
        <Internal href="/blog/solidworks-viewer">
          SolidWorks viewer checklist
        </Internal>
        .
      </P>

      <H2 id="not-tested">What about eDrawings, Onshape and CAD Exchanger?</H2>
      <P>
        We read these from their own pages on 17 December 2026 and did not
        install or sign up for any of them.
      </P>
      <UL>
        <LI>
          <Strong>eDrawings Viewer.</Strong> Dassault&apos;s viewer for
          SolidWorks files runs on Windows and Mac, per its download page. Its
          help says STL export always writes meters. For an eDrawings file you
          received, STL export works only if the sender allowed it.
        </LI>
        <LI>
          <Strong>Onshape.</Strong> Forum answers often suggest it for this
          job. Its pricing page says the Free plan is for non-commercial
          projects, with &quot;Unlimited public storage&quot;. It also says
          &quot;Only paid plans support private data and commercial use.&quot;
          Standard is $1,500 per user per year.
        </LI>
        <LI>
          <Strong>CAD Exchanger Lab.</Strong> A desktop viewer and converter
          that its SLDPRT page says reads SLDPRT and writes STL. We did not
          check its price.
        </LI>
      </UL>
      <P>
        For a one-person shop, the Onshape point matters most. A paying
        customer&apos;s part is commercial work, and public storage is the
        opposite of what an NDA asks for.
      </P>

      <H2 id="which-route">Which route fits which job?</H2>
      <Table
        caption="Our picks from the test of 17 December 2026. They follow from the measurements above, not from who makes the tool."
        head={["Your situation", "Use", "Why"]}
        rows={[
          [
            "Customer has SolidWorks and answers email",
            "Ask them to export STL and STEP",
            "Their settings, their configuration, millimeters",
          ],
          [
            "Large part, accuracy first",
            "TechDraw AI at 0.02 mm",
            "0.055 to 0.113 mm on four parts",
          ],
          [
            "You need STEP for CAD or CNC",
            "TechDraw AI, Download STEP",
            "Within 0.05 mm of NIST's own STEP",
          ],
          [
            "You want a closed mesh with no repair step",
            "Convert3D, then scale by 1,000",
            "Closed on 3 of 4 parts",
          ],
          [
            "Part under NDA",
            "Either browser tool",
            "Neither sent our file anywhere",
          ],
          [
            "Assembly (SLDASM)",
            "Ask the sender",
            "TechDraw AI converts parts one at a time",
          ],
        ]}
      />
      <P>
        One gap in our test: all four parts were saved in SolidWorks 2018. We
        did not try files from the newest releases. TechDraw AI&apos;s own page
        reports 53 of 53 public parts giving a file and 47 as valid closed
        solids. That is its claim, not our test.
      </P>

      <H2 id="finish">How do you show the customer the finish before you make it?</H2>
      <P>
        The STL settles shape and size. The next question is usually finish:
        powder coat color, bare aluminum, which filament. A sample per option
        is slow, and a picture is often enough to decide.
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on product renders by designers on
        Behance. Each request asked for one finish change. We sent 8 and kept
        all 8; one did less than asked, and the caption says so.
      </P>
      <Figure
        src="/blog/s2l-ramp-yellow.webp"
        alt="A curved steel walkway ramp with its handrails, posts and guard panels recolored to safety yellow powder coat, deck left grey"
        width={1200}
        height={675}
        caption="Asked: the whole frame in safety yellow powder coat. Rails, posts and guard panels changed; the curved side beam stayed grey."
        credit={RAMP}
        creditUrl={RAMP_URL}
      />
      <Figure
        src="/blog/s2l-ramp-tread.webp"
        alt="The curved ramp seen from the entry end with its flat deck changed to aluminium diamond tread plate"
        width={1184}
        height={850}
        caption="Asked: the plain deck as aluminum diamond tread plate. Got it; rails and chains stayed."
        credit={RAMP}
        creditUrl={RAMP_URL}
      />
      <Figure
        src="/blog/s2l-ramp-black.webp"
        alt="The curved access ramp with frame, rails and deck in matte black powder coat"
        width={1184}
        height={850}
        caption="Asked: everything in matte black powder coat. Got it, chains and bolts included."
        credit={RAMP}
        creditUrl={RAMP_URL}
      />
      <Figure
        src="/blog/s2l-mold-blue.webp"
        alt="An exploded two part casting mold with the ribbed half shell cast part changed from orange to translucent blue resin"
        width={1200}
        height={826}
        caption="Asked: the orange cast part in translucent blue resin. Got it; both mold blocks stayed."
        credit={MOLD}
        creditUrl={MOLD_URL}
      />
      <Figure
        src="/blog/s2l-mold-alu.webp"
        alt="The casting mold with its dark bottom half changed to bare machined aluminium"
        width={1200}
        height={826}
        caption="Asked: the bottom mold half in bare machined aluminum. Got the metal look; the milling marks are faint."
        credit={MOLD}
        creditUrl={MOLD_URL}
      />
      <Figure
        src="/blog/s2l-mold-green.webp"
        alt="An exploded casting mold with the middle cast part recolored to matte forest green"
        width={1200}
        height={826}
        caption="Asked: the cast part in green PETG. Got it; spacing and blocks unchanged."
        credit={MOLD}
        creditUrl={MOLD_URL}
      />
      <Figure
        src="/blog/s2l-roller-olive.webp"
        alt="Two lint brushes with their black plastic housings recolored to olive green, orange loop inserts kept, on a black background"
        width={1200}
        height={675}
        caption="Asked: the black housings in olive green. Got it; the fabric pads and orange inserts stayed."
        credit={NMPD}
        creditUrl={NMPD_URL}
      />
      <Figure
        src="/blog/s2l-uvbox-white.webp"
        alt="A tool disinfection cabinet with its black housing and door recolored to glossy white, purple vents and handles kept"
        width={1200}
        height={799}
        caption="Asked: the black housing in glossy white. Got it; the purple vents, handles and display stayed."
        credit={SL}
        creditUrl={SL_URL}
      />
      <P>
        The limits are real. MeltFlex AI edits a picture. It cannot open an
        SLDPRT or STL, keeps nothing to scale and knows nothing about your
        coating line. Agree the finish with the picture; make the part from the
        file.
      </P>
      <P>
        If those customers call while you are at the machines, our guide to a{" "}
        <Internal href="/blog/contractor-answering-service">
          contractor answering service
        </Internal>{" "}
        covers who picks up.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
