import {
  Lead,
  P,
  H2,
  UL,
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
  slug: "dxf-viewer",
  title: "DXF Viewer: 9 Things to Check Before a Shop Trusts One",
  description:
    "What to check in a DXF viewer before you quote from it: units, curves, hidden layers, measuring, uploads. One test plate, six viewers tried on 17 Dec 2026.",
  date: "2026-12-17",
  updated: "2026-12-17",
  readingTime: "11 min read",
  tag: "Guides",
  hero: "/blog/dxf-viewer-collage.webp",
  ogImage: "/blog/dxf-viewer-og.jpg",
  heroAlt:
    "Left: our test plate DXF open in TechDraw AI's viewer and in Innerscene's viewer. Right: laser cut wings, a perforated bench, a bent steel table and a shop shelving grid re-rendered with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Left: our screenshots, 17 Dec 2026. Right: designs by pranta dey, Moatasem Mohamed, Yoshita Pinjala and Frankie Leung on Behance, re-rendered with MeltFlex AI",
  heroCreditUrl:
    "https://www.behance.net/gallery/207203609/laser-cut-Angel-Wings-sign-Wall-Decor",
  keywords: [
    "dxf viewer",
    "dxf viewer online",
    "free dxf viewer",
    "dxf file viewer",
    "open dxf file without autocad",
    "dxf viewer for laser cutting",
  ],
  sections: [
    { id: "checklist", title: "The 9 checks at a glance" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "access", title: "1. No account, no form" },
    { id: "privacy", title: "2. Where the file goes" },
    { id: "units", title: "3. Units" },
    { id: "curves", title: "4. Curves" },
    { id: "hidden-layers", title: "5. Switched-off layers" },
    { id: "layers", title: "6. Layer control" },
    { id: "measure", title: "7. Measuring" },
    { id: "files", title: "8. Old, binary and big files" },
    { id: "output", title: "9. PDF and print" },
    { id: "scorecard", title: "Scorecard" },
    { id: "finish", title: "Showing the finish" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "What is the best free DXF viewer?",
      a: "On our test plate on 17 December 2026, Innerscene's browser viewer drew every entity correctly and measured to the hundredth of a millimeter, but it read an inch file as millimeters. TechDraw AI's viewer read the units right and kept the file local, but drew one spline as straight lines and showed a switched-off layer. Pick by the check that matters most to your job.",
    },
    {
      q: "Can I open a DXF file without AutoCAD?",
      a: "Yes. Three browser viewers opened our DXF with no install and no account: TechDraw AI, Innerscene and ShareCAD. On Windows, Autodesk's DWG TrueView is a free desktop option, and eDrawings Viewer is free for Windows and Mac.",
    },
    {
      q: "Is my DXF uploaded when I use an online viewer?",
      a: "It depends on the viewer. TechDraw AI and Innerscene parsed our file in the browser; the network log showed no request carrying it. ShareCAD and Aspose send the file to their servers, and ShareCAD's privacy policy says loaded files are stored for one week.",
    },
    {
      q: "Why does my DXF open at the wrong size?",
      a: "The file stores numbers plus a unit code, $INSUNITS. If a viewer ignores that code or the code is 0 (unitless), the numbers are read in whatever unit the program assumes. A part drawn in inches but read as millimeters comes out 25.4 times too small, which is what one viewer did with our inch file.",
    },
    {
      q: "Can I measure a DXF in a free online viewer?",
      a: "In Innerscene, yes: it snapped to our circle centers and read 160.00 mm between holes that are 160 mm apart. TechDraw AI shows only the overall size. ShareCAD's online viewer had no measure tool; its maker sells a desktop app with measuring tools.",
    },
    {
      q: "Do I need an account to download a PDF from a DXF viewer?",
      a: "With TechDraw AI, yes: viewing is free with no account, but its download buttons opened a sign-in window in our test, and its FAQ says a free account is needed to download. Innerscene lists PDF export in its menu without a sign-in step; we did not download from it.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: DXF viewer and its FAQ (read and tested 17 Dec 2026)",
    url: "/go/td-dxf-viewer",
    nofollow: true,
  },
  {
    title: "Innerscene: free online DXF viewer and FAQ (read and tested 17 Dec 2026)",
    url: "https://www.innerscene.com/tools/dxf-viewer",
    nofollow: true,
  },
  {
    title: "ShareCAD: free online CAD viewer (tested 17 Dec 2026)",
    url: "https://beta.sharecad.org/",
    nofollow: true,
  },
  {
    title: "ShareCAD: privacy policy, file storage (read 17 Dec 2026)",
    url: "https://sharecad.org/Home/PrivacyPolicy",
    nofollow: true,
  },
  {
    title: "CADSoftTools: CST CAD Navigator features and prices (read 17 Dec 2026)",
    url: "https://cadsofttools.com/products/cst-cad-navigator/buy",
    nofollow: true,
  },
  {
    title: "Aspose: DXF viewer and FAQ (tried 17 Dec 2026)",
    url: "https://products.aspose.app/cad/viewer/dxf",
    nofollow: true,
  },
  {
    title: "eMachineShop: online DXF file viewer (tried 17 Dec 2026)",
    url: "https://www.emachineshop.com/free-online-dxf-file-viewer",
    nofollow: true,
  },
  {
    title: "Autodesk Viewer Help: Getting Started (read 17 Dec 2026)",
    url: "https://help.autodesk.com/view/ADSKVIEWER/ENU/?guid=ADSKVIEWER_Help_GettingStarted_html",
  },
  {
    title: "Autodesk Viewer Help: Supported File Types (read 17 Dec 2026)",
    url: "https://help.autodesk.com/view/ADSKVIEWER/ENU/?guid=ADSKVIEWER_Help_SupportedFileTypes_html",
  },
  {
    title: "Autodesk: File size limits of Autodesk Viewer (read 17 Dec 2026)",
    url: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/File-size-limits-of-Autodesk-Viewer.html",
  },
  {
    title: "Autodesk: DWG TrueView overview and system requirements (read 17 Dec 2026)",
    url: "https://www.autodesk.com/products/dwg-trueview/overview",
  },
  {
    title: "Autodesk: free CAD viewers page (read 17 Dec 2026)",
    url: "https://www.autodesk.com/viewers",
  },
  {
    title: "eDrawings: viewer download page (read 17 Dec 2026)",
    url: "https://www.edrawingsviewer.com/download-edrawings",
  },
  {
    title: "LibreCAD: home page (read 17 Dec 2026)",
    url: "https://librecad.org/",
  },
  {
    title: "Autodesk AutoCAD DXF Reference: HEADER section group codes, $INSUNITS (read 17 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2024/ENU/AutoCAD-DXF/files/GUID-A85E8E67-27CD-4C59-BE61-4DC9FADBE74A.htm",
  },
  {
    title: "Autodesk AutoCAD 2025 Help: INSUNITS system variable (read 17 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-Core/files/GUID-A58A87BB-482B-4042-A00A-EEF55A2B4FD8.htm",
  },
  {
    title: "ezdxf: the Python library we used to write the test files and the reference render",
    url: "https://ezdxf.mozman.at/",
  },
  {
    title: "SendCutSend on YouTube: How to Export Clean DXF Files, Education Chapter 4 Lesson 2",
    url: "https://www.youtube.com/watch?v=_67kfaOuPy4",
  },
  {
    title: "MeltFlex AI: home page (used 17 Dec 2026 for the finish images)",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "Behance: laser cut Angel Wings sign Wall Decor by pranta dey (two source images)",
    url: "https://www.behance.net/gallery/207203609/laser-cut-Angel-Wings-sign-Wall-Decor",
    nofollow: true,
  },
  {
    title: "Behance: Workshop Stool Design by Aditya Patankar (source render)",
    url: "https://www.behance.net/gallery/225475959/Workshop-Stool-Design",
    nofollow: true,
  },
  {
    title: "Behance: The Bend by Yoshita Pinjala (source photo)",
    url: "https://www.behance.net/gallery/87343543/The-Bend",
    nofollow: true,
  },
  {
    title: "Behance: Axis floor light by Indre Butku (source photo)",
    url: "https://www.behance.net/gallery/72325133/Axis-floor-light",
    nofollow: true,
  },
  {
    title: "Behance: University Lecture Hall Collection by Moatasem Mohamed (source renders)",
    url: "https://www.behance.net/gallery/252373619/University-Lecture-Hall-Collection",
    nofollow: true,
  },
  {
    title: "Behance: Sunsmith Yun Ping by Frankie Leung (source photos)",
    url: "https://www.behance.net/gallery/151432341/Sunsmith-Yun-Ping",
    nofollow: true,
  },
];

const WINGS = "Source image: laser cut Angel Wings sign Wall Decor by pranta dey";
const WINGS_URL =
  "https://www.behance.net/gallery/207203609/laser-cut-Angel-Wings-sign-Wall-Decor";
const WINGS2_URL =
  "https://www.behance.net/gallery/207203611/laser-cut-Angel-Wings-sign-Wall-Decor";
const STOOL = "Source render: Workshop Stool Design by Aditya Patankar";
const STOOL_URL = "https://www.behance.net/gallery/225475959/Workshop-Stool-Design";
const BEND = "Source photo: The Bend by Yoshita Pinjala";
const BEND_URL = "https://www.behance.net/gallery/87343543/The-Bend";
const AXIS = "Source photo: Axis floor light by Indre Butku";
const AXIS_URL = "https://www.behance.net/gallery/72325133/Axis-floor-light";
const HALL = "Source render: University Lecture Hall Collection by Moatasem Mohamed";
const HALL_URL =
  "https://www.behance.net/gallery/252373619/University-Lecture-Hall-Collection";
const SUN = "Source photo: Sunsmith Yun Ping by Frankie Leung";
const SUN_URL = "https://www.behance.net/gallery/151432341/Sunsmith-Yun-Ping";

export default function Body() {
  return (
    <>
      <Lead>
        A DXF viewer is safe to quote from only if it reads the file&apos;s
        units, draws curves as curves, hides switched-off layers, can measure,
        and keeps the customer&apos;s file on your machine. In our 17 December
        2026 test,{" "}
        <Ext href="/go/td-dxf-viewer" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free viewer passed on units and privacy but drew one spline as
        straight lines.
      </Lead>
      <P>
        Innerscene, also free in the browser, drew every entity right and
        measured exactly, but read our inch file as millimeters. No viewer we
        tried passed all nine checks below. Each check takes about a minute,
        so run them on your own file before you trust a viewer with a quote.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>Units first.</Strong> One viewer showed our 200 mm inch
            drawing as 7.874 mm. A wrong unit is a wrong quote.
          </>,
          <>
            <Strong>Watch the curves.</Strong> A spline stored as fit points
            came out as a zigzag in TechDraw AI and as a smooth curve in
            Innerscene and ShareCAD.
          </>,
          <>
            <Strong>Know where the file goes.</Strong> TechDraw AI and
            Innerscene kept it in the browser. ShareCAD and Aspose send it to
            a server.
          </>,
          <>
            <Strong>Two well known options need more than a click.</Strong>{" "}
            Autodesk Viewer needs an account; eMachineShop asked for a name
            and email before showing the file.
          </>,
        ]}
      />

      <H2 id="checklist">What should you check in a DXF viewer?</H2>
      <P>
        A sign shop, laser shop or fabricator opens customer DXFs to price
        them. The viewer is the first thing that touches the file. If it lies
        about size or shape, the quote is wrong before anyone looks at it.
      </P>
      <Table
        caption="The nine checks, with a one minute test for each. Results are from our test of 17 December 2026; see the scorecard further down for every tool."
        head={["#", "Check", "Why a shop cares", "One minute test"]}
        rows={[
          ["1", "Opens with no account or form", "Speed, and no lead form for each customer file", "Open the page, drop a file"],
          ["2", "File stays on your computer", "Customer drawings are often under NDA", "Read the privacy page; watch the network tab"],
          ["3", "Reads the file's units", "Inch read as mm is 25.4 times off", "Open an inch file; read the size or measure"],
          ["4", "Draws curves as curves", "Splines and ellipses become cut paths", "Look at a spline up close"],
          ["5", "Hides layers that are switched off", "Notes on a hidden layer are not for cutting", "Open a file with an off layer"],
          ["6", "Lets you toggle layers", "Separate cut, engrave and etch", "Click a layer off and on"],
          ["7", "Measures with snap", "Check hole spacing and stock size", "Measure a known distance"],
          ["8", "Opens R12, binary and big files", "Old machines and nested sheets", "Open one of each"],
          ["9", "PDF or print without signup", "The customer wants a proof", "Click Export or Print"],
        ]}
      />

      <H2 id="how-we-tested">How did we test the viewers?</H2>
      <P>
        We wrote our own test file so we knew the right answer for every
        check. It is a 200 by 120 mm plate made with the open source ezdxf
        library, saved as an R2018 DXF with the unit code set to millimeters.
      </P>
      <UL>
        <LI>
          <Strong>On the CUT layer:</Strong> the outline, four 10 mm holes on
          160 mm centers, a 40 by 10 mm slot made of polyline arcs, and three
          nested blocks (a nut inside a bolt).
        </LI>
        <LI>
          <Strong>On the ENGRAVE layer:</Strong> one spline stored as fit
          points, one stored as control points, an ellipse, a line of text and
          a two line note.
        </LI>
        <LI>
          <Strong>Also:</Strong> a solid hatch, a 200 mm dimension, and a text
          on a layer that is switched off in the file.
        </LI>
        <LI>
          <Strong>Extra files:</Strong> the same plate in inches, a binary
          copy, a bare R12 file, and a 4.3 MB sheet with 40,000 entities.
        </LI>
      </UL>
      <Figure
        src="/blog/dxfv-truth.webp"
        alt="Reference render of the test plate: red outline, four holes, three nut symbols, a rounded slot, two smooth blue splines, a blue ellipse, blue engraving text, a white hatch square and a green 200 dimension"
        width={801}
        height={528}
        caption="The right answer: our test plate drawn by ezdxf's own renderer. Every viewer below was compared with this picture."
      />
      <P>
        All tests ran on 17 December 2026 in Chrome on a Mac, logged out. We
        created no accounts and paid for nothing. Tested hands-on: TechDraw
        AI, Innerscene and ShareCAD. Tried but blocked: Aspose,
        eMachineShop and Autodesk Viewer. Read from their own pages: DWG
        TrueView, eDrawings and LibreCAD.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. TechDraw AI fell short on four of the
        nine checks in our test, and the sections below say which.
      </Callout>

      <H2 id="access">1. Does it open with no account and no form?</H2>
      <P>
        TechDraw AI, Innerscene and ShareCAD opened the plate straight away.
        Aspose took the file but then showed &quot;Not connected. Verify
        Network.&quot; Its upload server&apos;s address did not resolve in
        public DNS that night, so we could not test it.
      </P>
      <Figure
        src="/blog/dxfv-emachineshop-form.webp"
        alt="eMachineShop online DXF file viewer page covered by a Contact Information window asking for first name, last name and email with a Submit button"
        width={1200}
        height={467}
        caption="eMachineShop's viewer asked for a name and email after we picked the file. We did not fill it in. Our screenshot, 17 Dec 2026."
      />
      <P>
        Autodesk Viewer is the best known free option. Its help says: &quot;To
        start using Autodesk Viewer, you need an Autodesk Account.&quot; Its
        support page puts the upload limit at 1 GB per file. With an account,
        it is a capable viewer; we did not create one.
      </P>

      <H2 id="privacy">2. Does the file stay on your computer?</H2>
      <P>
        We watched the browser&apos;s network log while each file loaded.
        TechDraw AI sent analytics pings and nothing else. Innerscene sent a
        session request with an empty body and one with a short ID; no
        request carried the file. Both pages say the file is parsed in the browser.
      </P>
      <P>
        ShareCAD posted the file to its own server and drew it there. Its
        home page says &quot;All work is done on our servers&quot;, and its
        privacy policy says loaded files &quot;are stored for one week&quot;.
        Aspose&apos;s FAQ says &quot;We delete uploaded files after 24
        hours.&quot;
      </P>
      <Table
        caption="Where the file goes. Tested = network log read on 17 December 2026; the rest from each vendor's own page read the same day."
        head={["Viewer", "Where the DXF is read", "Kept for", "Account"]}
        rows={[
          ["TechDraw AI (tested)", "In your browser", "Not sent", "Not to view; free account to download"],
          ["Innerscene (tested)", "In your browser", "Not sent; share links kept 90 days", "No"],
          ["ShareCAD (tested)", "Their server", "One week, per privacy policy", "No"],
          ["Aspose (tried)", "Their server", "24 hours, per FAQ", "No"],
          ["Autodesk Viewer (read)", "Autodesk cloud", "Shared views expire after 30 days", "Yes"],
          ["DWG TrueView (read)", "Your Windows PC", "Not sent", "No"],
        ]}
      />
      <P>
        If a customer&apos;s part is under NDA, a server upload may be a
        breach on its own. A browser viewer that never sends the file avoids
        that question.
      </P>

      <H2 id="units">3. Does it read the file&apos;s units?</H2>
      <P>
        A DXF stores plain numbers plus a unit code in its header,
        $INSUNITS. Autodesk&apos;s DXF reference lists the codes: 0 is
        unitless, 1 inches, 2 feet, 4 millimeters, 5 centimeters, 6 meters. A
        viewer that ignores the code guesses, and a wrong guess scales the
        whole part.
      </P>
      <Table
        caption="What happens to our 200 mm plate when a viewer ignores $INSUNITS and assumes millimeters. Codes from Autodesk's DXF reference read 17 Dec 2026; the numbers are our own arithmetic."
        head={["$INSUNITS", "Unit", "Plate width stored in the file", "Shown if read as mm", "Error"]}
        rows={[
          ["1", "Inches", "7.874", "7.874 mm", "25.4 times too small"],
          ["2", "Feet", "0.656", "0.656 mm", "304.8 times too small"],
          ["4", "Millimeters", "200", "200 mm", "None"],
          ["5", "Centimeters", "20", "20 mm", "10 times too small"],
          ["6", "Meters", "0.2", "0.2 mm", "1,000 times too small"],
          ["0", "Unitless", "Whatever was drawn", "Depends on the program", "Ask the sender"],
        ]}
      />
      <P>
        TechDraw AI passed. For the inch copy it printed &quot;203 × 144 mm,
        units in file: inches&quot;, the plate plus its dimension and note.
        For the bare R12 file it said &quot;unitless (read as mm)&quot;, which
        at least tells you it guessed.
      </P>
      <Figure
        src="/blog/dxfv-innerscene-inch.webp"
        alt="Innerscene viewer showing the inch version of the test plate with a measurement across its width labelled 7.874 mm, and the dimension text 7.87"
        width={1200}
        height={765}
        caption="Innerscene measured the 7.874 inch plate as 7.874 mm. Its units panel said the file says MM; the file's code was 1, inches. A manual unit switch is in its Tools menu. Our screenshot, 17 Dec 2026."
      />
      <P>
        Innerscene failed this one on our file. On the millimeter copy it was
        exact. ShareCAD showed no size at all, so there was nothing to check.
      </P>
      <P>
        The cheapest fix is upstream: ask the customer to export in
        millimeters. SendCutSend&apos;s lesson below shows a designer doing
        that, and why stray sketch lines cause trouble too.
      </P>
      <VideoEmbed
        id="_67kfaOuPy4"
        title="How to Export Clean DXF Files, Education Chapter 4 Lesson 2"
        caption="SendCutSend, an online laser cutting service, on exporting a clean DXF from Fusion: turn off construction lines, set the units so the part is not scaled, and use the flat pattern for bent parts. Worth sending to customers who email messy files."
      />

      <H2 id="curves">4. Are curves drawn as curves?</H2>
      <P>
        A spline can be stored two ways: as control points, or as points the
        curve passes through (fit points). Our plate had one of each. A viewer
        that joins fit points with straight lines shows a shape the laser will
        not cut.
      </P>
      <Figure
        src="/blog/dxfv-techdraw-plate.webp"
        alt="TechDraw AI DXF viewer showing the test plate: the upper blue spline drawn as sharp straight zigzags, the lower spline smooth, a text THIS LAYER IS OFF above the plate, and a layer list with CUT, ENGRAVE, ETCH and DIMS"
        width={1000}
        height={560}
        caption="TechDraw AI on our plate. The upper spline (fit points) is a zigzag; the lower one (control points) is smooth. The text above the plate sits on a layer switched off in the file. Our screenshot, 17 Dec 2026."
      />
      <P>
        TechDraw AI drew the control point spline correctly and the fit point
        spline as straight segments. Innerscene and ShareCAD drew both
        smoothly. All three drew the slot arcs, the ellipse and the circles
        right.
      </P>

      <H2 id="hidden-layers">5. Are switched-off layers hidden?</H2>
      <P>
        Designers often keep notes, stock outlines or old versions on a layer
        they switch off. A viewer that shows them invites a wrong cut or a
        wrong price.
      </P>
      <P>
        TechDraw AI showed our &quot;THIS LAYER IS OFF&quot; text, and counted
        it in the overall size. That contradicts its own FAQ, which says
        &quot;Layers that are off or frozen in the file start hidden&quot;.
        Innerscene and ShareCAD hid it, as AutoCAD would.
      </P>
      <Figure
        src="/blog/dxfv-innerscene-plate.webp"
        alt="Innerscene viewer showing the test plate with both splines smooth, the off layer text hidden, red nut symbols, the white hatch square and blue engraving text"
        width={1200}
        height={663}
        caption="Innerscene on the same plate: both splines smooth, the off layer hidden, nested blocks in the CUT layer's red. Our screenshot, 17 Dec 2026."
      />

      <H2 id="layers">6. Can you switch layers on and off?</H2>
      <P>
        All three tested viewers have a layer control. TechDraw AI lists every
        layer with its entity count and a tick box, plus a Show text switch.
        Innerscene has a Layers item in its Tools menu, and ShareCAD a Layers
        button. We saw all three but did not toggle layers in any of them, so
        this check is a draw.
      </P>
      <P>
        For a laser job this is how you check that cut, engrave and etch
        lines sit on separate layers before the file reaches the machine.
      </P>

      <H2 id="measure">7. Can you measure a distance?</H2>
      <P>
        Innerscene was the only tested viewer with a measuring tool. It
        snapped to the plate corners and read 200.00 mm, then snapped to two
        hole centers and read 160.00 mm. Both are exact.
      </P>
      <P>
        TechDraw AI shows the overall size and a scale bar only; its FAQ says
        &quot;It is a viewer, not an editor&quot;. ShareCAD&apos;s online page
        had no measure tool. Its maker, CADSoftTools, sells the CST CAD
        Navigator desktop app with measuring tools at $125 a year or $310 for
        a lifetime license.
      </P>
      <P>
        On Windows, Autodesk&apos;s viewers page lists Measure among the key
        features of the free DWG TrueView, which needs 64-bit Windows 11 or
        10. eDrawings Viewer is a free download for Windows and Mac; we did
        not install it.
      </P>

      <H2 id="files">8. Does it open old, binary and big files?</H2>
      <P>
        Old machine software still writes R12. Some CAD programs write binary
        DXF. A nested sheet can hold tens of thousands of entities.
      </P>
      <UL>
        <LI>
          <Strong>TechDraw AI:</Strong> opened the R12 file, the binary copy
          and the 40,000 entity sheet. The big one showed its summary line
          525 ms after we picked it.
        </LI>
        <LI>
          <Strong>Innerscene:</Strong> opened the 40,000 entity sheet in 245
          ms. Its page says it supports R12 through R2018+, ASCII and binary;
          we did not run our R12 and binary copies through it.
        </LI>
        <LI>
          <Strong>ShareCAD:</Strong> we did not test these files. Its page
          gives an upload limit of 50 MB.
        </LI>
      </UL>
      <P>
        Both browser viewers were fast enough that speed should not decide
        anything here.
      </P>

      <H2 id="output">9. Can you get a PDF or print without signing up?</H2>
      <P>
        TechDraw AI offers DWG, SVG, PDF, PNG, JPG and STL downloads under the
        preview. In our test, Download PDF opened a window that said
        &quot;Log in to claim your FREE conversion&quot;. Its FAQ says the
        same: a free account is needed only to download.
      </P>
      <P>
        Innerscene&apos;s Export menu lists DXF, DWG, SVG, vector PDF and
        image formats, with no sign-in step in the menu. We did not download,
        so we cannot say what the file looks like. ShareCAD has a Print
        button on the viewer.
      </P>
      <Figure
        src="/blog/dxfv-sharecad-plate.webp"
        alt="ShareCAD viewer showing the test plate with smooth splines, red nut symbols, a black hatch square and blue engraving text in a stroke font, with Open, Print, Share and Layers buttons"
        width={1200}
        height={617}
        caption="ShareCAD drew the plate correctly, with Open, Print, Share and Layers buttons. The file was processed on its server. Our screenshot, 17 Dec 2026."
      />

      <H2 id="scorecard">How did each viewer score?</H2>
      <Table
        caption="Our test of 17 December 2026 on one test plate. Pass = matched the reference; Fail = did not; Not tested = we did not run that check. One plate is one file: test yours."
        head={["Check", "TechDraw AI", "Innerscene", "ShareCAD"]}
        rows={[
          ["1. No account or form", "Pass", "Pass", "Pass"],
          ["2. File stays local", "Pass", "Pass", "Fail (server, kept a week)"],
          ["3. Reads units", "Pass", "Fail (inch read as mm)", "No size shown"],
          ["4. Curves as curves", "Fail (fit point spline)", "Pass", "Pass"],
          ["5. Off layer hidden", "Fail", "Pass", "Pass"],
          ["6. Layer control", "Present, not toggled", "Present, not toggled", "Present, not toggled"],
          ["7. Measuring", "Overall size only", "Pass (200.00, 160.00 mm)", "Not online"],
          ["8. R12, binary, 40k entities", "Pass, 0.5 s", "40k in 0.25 s; rest not tested", "Not tested"],
          ["9. PDF without signup", "Fail (sign-in to download)", "Offered, not tried", "Print button, not tried"],
        ]}
      />
      <P>
        Read across, not down. If privacy and units matter most, TechDraw AI
        did best on our file. If you need to measure and see every entity as
        drawn, Innerscene did, as long as you set inch files by hand. ShareCAD
        drew well but sends the file to a server.
      </P>
      <P>
        If you use TechDraw AI today, untick note layers by hand and treat
        spline engraving in its preview as approximate until those two
        results change.
      </P>

      <H2 id="finish">How do you show the customer the finish before you cut?</H2>
      <P>
        The DXF settles shape and size. The customer&apos;s next question is
        usually the finish: which powder coat color, brass or black, bare or
        anodized. A sample in every color is slow, and a picture often settles
        it.
      </P>
      <P>
        For the pictures below we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on cut metal products and a
        metalwork shop shared by designers on Behance. Each request asked for
        one finish change. We sent 9 and kept all 9.
      </P>
      <Figure
        src="/blog/dxfv-wings-brass.webp"
        alt="Two laser cut metal wing panels on a white wall, recolored from black to brushed brass, wall lamps unchanged"
        width={1200}
        height={799}
        caption="Asked: the black laser cut wings in brushed brass. Got it; cut shapes and shadows unchanged."
        credit={WINGS}
        creditUrl={WINGS_URL}
      />
      <Figure
        src="/blog/dxfv-wings-red.webp"
        alt="Four laser cut metal wing panels on a white wall recolored to deep oxblood red"
        width={1200}
        height={799}
        caption="Asked: four black wing panels in oxblood red powder coat. Got it; every feather cutout kept."
        credit={WINGS}
        creditUrl={WINGS2_URL}
      />
      <Figure
        src="/blog/dxfv-bench-orange.webp"
        alt="A three seat bench with perforated sheet metal seats and backs recolored from blue to safety orange, grey steel legs"
        width={1200}
        height={675}
        caption="Asked: the blue perforated seats in safety orange. Got it; the hole pattern and grey legs stayed."
        credit={HALL}
        creditUrl={HALL_URL}
      />
      <Figure
        src="/blog/dxfv-chairs-green.webp"
        alt="Two folding tablet chairs with seat shells changed from blue to dark forest green, grey steel frames"
        width={1200}
        height={675}
        caption="Asked: the blue shells and tablets in forest green. Got it; the steel frames stayed grey."
        credit={HALL}
        creditUrl={HALL_URL}
      />
      <Figure
        src="/blog/dxfv-table-yellow.webp"
        alt="A folding table on a lawn with its bent steel tube frame recolored from black to glossy yellow, wooden slat top with a teapot"
        width={1200}
        height={797}
        caption="Asked: the black bent tube frame in signal yellow. Got it; the wooden top, teapot and lawn unchanged."
        credit={BEND}
        creditUrl={BEND_URL}
      />
      <Figure
        src="/blog/dxfv-stools-black.webp"
        alt="Three workshop stools whose yellow, orange and blue bent steel frames are all changed to matte black, wooden seats and tools on the floor unchanged"
        width={1200}
        height={424}
        caption="Asked: three colored stool frames in one matte black. Got it on all three."
        credit={STOOL}
        creditUrl={STOOL_URL}
      />
      <Figure
        src="/blog/dxfv-parts-black.webp"
        alt="Machined aluminium lamp parts, a tube, a curved bracket and two small blocks, changed from bare silver to matte black anodized"
        width={756}
        height={1344}
        caption="Asked: bare aluminum parts as black anodized. Got it; holes and edges kept, the sheet underneath stayed silver."
        credit={AXIS}
        creditUrl={AXIS_URL}
      />
      <Figure
        src="/blog/dxfv-pendants-black.webp"
        alt="Two cone pendant lamps changed from copper to matte black under a bronze tube ceiling grid"
        width={1200}
        height={799}
        caption="Asked: the copper pendant shades in matte black spun steel. Got it; the tube grid stayed bronze."
        credit={SUN}
        creditUrl={SUN_URL}
      />
      <Figure
        src="/blog/dxfv-shelf-black.webp"
        alt="A shop display of metal tube shelving and ceiling frame repainted from bronze to matte black, glass shelves, wooden door with round holes"
        width={1200}
        height={799}
        caption="Asked: the bronze tube shelving and ceiling frame in matte black. Got it; glass shelves and the objects on them stayed."
        credit={SUN}
        creditUrl={SUN_URL}
      />
      <P>
        The limits are real. MeltFlex AI edits a picture. It cannot open a
        DXF, keeps nothing to scale and knows nothing about your powder coat
        supplier&apos;s colors. Agree the look with the picture; cut from the
        file.
      </P>
      <P>
        If customers call about quotes while you are at the machine, our
        guide to a{" "}
        <Internal href="/blog/contractor-answering-service">
          contractor answering service
        </Internal>{" "}
        covers who picks up. For 3D files, see our{" "}
        <Internal href="/blog/step-viewer">STEP viewer ranking</Internal> and the{" "}
        <Internal href="/blog/sldprt-to-stl">SLDPRT to STL</Internal> test.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
