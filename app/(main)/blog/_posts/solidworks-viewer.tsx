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
  slug: "solidworks-viewer",
  title: "SolidWorks Viewer Checklist: Catch the Old Revision First",
  description:
    "Ten checks for a free SolidWorks viewer, run on real SLDPRT, SLDASM and SLDDRW files in four tools. The big trap: an assembly that shows an old revision.",
  date: "2026-12-25",
  updated: "2026-12-25",
  readingTime: "11 min read",
  tag: "Guides",
  hero: "/blog/solidworks-viewer-collage.webp",
  ogImage: "/blog/solidworks-viewer-og.jpg",
  heroAlt:
    "Six CAD parts recolored with MeltFlex AI: a bare aluminum hub, an orange crane hook, a brass flange, a sage green wall shelf, a white tank with a yellow ladder and an engine with a red crankcase",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by M Sujon B, Matico Studio, Parthasarathy U, Fernando Daniel Rios Hernandez, Dina Awad and Shahin Hassan, recolored with MeltFlex AI",
  keywords: [
    "solidworks viewer",
    "solidworks viewer free",
    "free solidworks viewer",
    "solidworks part viewer",
    "online sldasm viewer",
    "how to open sldprt file",
  ],
  sections: [
    { id: "scorecard", title: "The scorecard" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "opening", title: "Checks 1 to 4: does it open?" },
    { id: "privacy", title: "Check 5: does the file stay with you?" },
    { id: "numbers", title: "Checks 6 to 8: can you trust the numbers?" },
    { id: "paperwork", title: "Checks 9 and 10: drawing and parts list" },
    { id: "which-one", title: "Which viewer for which job" },
    { id: "customer", title: "When the customer asks how it will look" },
    { id: "routine", title: "A 5-minute routine for a new file" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "Can I open a SolidWorks file without SolidWorks?",
      a: "Yes. In our December 25, 2026 test, TechDraw AI, Innerscene, Solidise and ShareCAD all opened a native SLDPRT part in a browser with no account. eDrawings, from the makers of SolidWorks, is a free desktop viewer for Windows and Mac.",
    },
    {
      q: "Is there a free SolidWorks viewer for Mac?",
      a: "Yes. The eDrawings Viewer has a Mac version, and its App Store page asks for macOS 13.5 or later. The browser viewers in this test also ran on a Mac, in Chrome.",
    },
    {
      q: "Can I open an SLDASM file without the part files?",
      a: "Often, yes. TechDraw AI, Innerscene and Solidise opened our 36-part assembly from the SLDASM file alone, because SolidWorks had saved a display copy of the parts in it. That copy can be older than the parts, so check the part names.",
    },
    {
      q: "How do I open an SLDDRW drawing without SolidWorks?",
      a: "Use eDrawings, which lists SLDDRW among its file types, or a browser viewer that reads the sheet image saved in the file. Innerscene and Solidise did that in our test. The simplest route is to ask the sender for a PDF.",
    },
    {
      q: "Are measurements in a SolidWorks viewer accurate?",
      a: "Good enough to check a size, not to inspect a part. Browser viewers measure the saved display mesh, which is made of flat facets. Our 6.000 inch ring read 5.997 inches along one axis. Use the drawing or a STEP file for anything with a tolerance.",
    },
    {
      q: "Can a viewer open a file from a newer SolidWorks version?",
      a: "All four browser viewers opened our part saved in SolidWorks 2025. An older SolidWorks seat usually cannot. Since SolidWorks 2024, the sender can save a file back to either of the two previous releases.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: SolidWorks viewer and FAQ (tested Dec 25, 2026)",
    url: "/go/td-solidworks-viewer",
    nofollow: true,
  },
  {
    title: "Solidise: SolidWorks viewer (tested Dec 25, 2026)",
    url: "https://solidise.com/tools/solidworks-viewer",
    nofollow: true,
  },
  {
    title: "Innerscene: SolidWorks viewer (tested Dec 25, 2026)",
    url: "https://www.innerscene.com/tools/solidworks-viewer",
    nofollow: true,
  },
  {
    title: "ShareCAD (tested Dec 25, 2026)",
    url: "https://beta.sharecad.org/",
    nofollow: true,
  },
  {
    title: "ShareCAD: privacy policy, dated Aug 7, 2018 (read Dec 25, 2026)",
    url: "https://sharecad.org/Home/PrivacyPolicy",
    nofollow: true,
  },
  {
    title: "Innerscene: privacy policy (read Dec 25, 2026)",
    url: "https://www.innerscene.com/privacy-policy",
    nofollow: true,
  },
  {
    title: "NIST: Design, Manufacturing, and Inspection Data for a Box Assembly (test files)",
    url: "https://catalog.data.gov/dataset/design-manufacturing-and-inspection-data-for-a-box-assembly",
  },
  {
    title: "UND-ARC RocketModels-2023 on GitHub, MIT license (test files)",
    url: "https://github.com/UND-ARC/RocketModels-2023",
  },
  {
    title: "Z-billi roboArm on GitHub, MIT license (test files)",
    url: "https://github.com/Z-billi/roboArm",
  },
  {
    title: "SolidWorks help 2026: opening files in eDrawings (read Dec 25, 2026)",
    url: "https://help.solidworks.com/2026/English/eDrawings/t_Opening_Files.htm",
  },
  {
    title: "SolidWorks help 2026: measure-enabled files (read Dec 25, 2026)",
    url: "https://help.solidworks.com/2026/English/eDrawings/c_Measure_Enabled_Files.htm",
  },
  {
    title: "SolidWorks help 2025: saving as previous versions (read Dec 25, 2026)",
    url: "https://help.solidworks.com/2025/English/SolidWorks/Sldworks/c_Save_SW_Docs_Previous_Versions.htm",
  },
  {
    title: "SolidWorks blog: backwards compatibility, Sept 2025 (read Dec 25, 2026)",
    url: "https://blogs.solidworks.com/tech/2025/09/solidworks-backwards-compatibility.html",
  },
  {
    title: "CADimensions: why Measure is missing in eDrawings (read Dec 25, 2026)",
    url: "https://knowledge.cadimensions.com/knowledge/why-is-the-measure-command-not-available-in-edrawings",
  },
  {
    title: "eDrawings on the Mac App Store (read Dec 25, 2026)",
    url: "https://apps.apple.com/us/app/edrawings/id1209754386?mt=12",
  },
];

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          A SolidWorks viewer lets a shop open SLDPRT and SLDASM files without a
          SolidWorks license, and several good ones are free. TechDraw AI was
          the handiest in our test for sizes and parts lists, Solidise for
          drawings and mass. Neither warned us that an assembly was showing an
          old revision.
        </Strong>
      </P>
      <P>
        That last point is why this is a checklist and not a ranking. Opening
        the file is the easy part. The costly mistake is quoting from a model
        that looks right and is out of date.
      </P>

      <KeyTakeaways
        items={[
          "All four browser viewers opened a native part. Three of four opened an assembly sent without its part files.",
          "We loaded a folder that held box revision B. Both viewers we tried drew revision A, with no warning.",
          "Browser viewers measure a saved display mesh, so treat the numbers as a check, not an inspection.",
          "Three viewers opened a file with the network switched off. ShareCAD uploads it.",
        ]}
      />

      <H2 id="scorecard">The scorecard</H2>
      <P>
        Each row is one check from the list below. &quot;None seen&quot; means
        we did not find the feature on screen, not that it cannot exist.
      </P>
      <Table
        caption="Ten checks in four free browser viewers, tested December 25, 2026"
        head={["Check", "TechDraw AI", "Solidise", "Innerscene", "ShareCAD"]}
        rows={[
          ["1. File types", "Part, assembly", "Part, assembly, drawing", "Part, assembly, drawing", "Part only"],
          ["2. Assembly without parts", "Yes", "Yes", "Yes", "No"],
          ["3. Old revision warning", "No", "Only a hint", "Not tested", "Cannot open it"],
          ["4. SolidWorks 2025 part", "Yes", "Yes", "Yes", "Yes"],
          ["5. Works offline once loaded", "Yes", "Yes", "Yes", "No, uploads"],
          ["6. Overall size shown", "Yes, mm and in", "None seen", "None seen", "None seen"],
          ["7. Measuring a 10 mm hole", "10 mm", "9.58 and 9.66 mm", "10.67 and 11.15 mm", "No tool"],
          ["8. Saved data", "Part no., revision, version", "Part no., assembly mass", "Material", "None seen"],
          ["9. SLDDRW drawing", "No, says so", "Yes, as an image", "Yes, as an image", "No"],
          ["10. Export, no account", "Parts list CSV, PNG", "Mesh and image menu", "STL downloaded", "None seen"],
        ]}
      />
      <P>
        Disclosure: TechDraw AI, and MeltFlex AI which recolored the part
        images, are made by the publisher of this site. That is why its misses
        are in the table too.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We used public files made by other people, not samples from the viewer
        makers. We opened them logged out, in an automated desktop Chrome on a
        Mac.
      </P>
      <UL>
        <LI>
          A machined box assembly from{" "}
          <Ext href="https://catalog.data.gov/dataset/design-manufacturing-and-inspection-data-for-a-box-assembly">
            NIST
          </Ext>
          , saved in SolidWorks 2016, with revisions A to D and a STEP file to
          check sizes against.
        </LI>
        <LI>
          A rocket centering ring with its drawing, from a{" "}
          <Ext href="https://github.com/UND-ARC/RocketModels-2023">
            University of North Dakota student club
          </Ext>
          , saved in SolidWorks 2022.
        </LI>
        <LI>
          Robot arm parts from{" "}
          <Ext href="https://github.com/Z-billi/roboArm">a GitHub project</Ext>
          , saved in SolidWorks 2025.
        </LI>
      </UL>
      <P>
        We did not install eDrawings. What we say about it comes from its help
        pages. Three sets of files are also a small sample, so repeat the checks
        with your own.
      </P>

      <H2 id="opening">Checks 1 to 4: does it open?</H2>

      <H3>1. It opens the file types you receive</H3>
      <P>
        SolidWorks uses three: SLDPRT for a part, SLDASM for an assembly and
        SLDDRW for a drawing. Many pages called &quot;SolidWorks viewer&quot;
        cover only one or two. ShareCAD lists SLDPRT and refused the other two.
        TechDraw AI does not open drawings, and tells you to ask for DXF, DWG or
        PDF.
      </P>
      <Figure
        src="/blog/swv-sharecad.webp"
        alt="ShareCAD message saying the format is not supported after an SLDASM assembly was opened"
        width={1180}
        height={650}
        caption="ShareCAD on an SLDASM file. The supported list below the message names only SLDPRT."
      />

      <H3>2. It opens an assembly sent without its parts</H3>
      <P>
        An SLDASM file points to separate part files, and customers forget to
        attach them. We sent each viewer the lone NIST assembly. TechDraw AI and
        Solidise both showed the full box and listed all 36 parts. Innerscene
        drew the box, but we saw no parts list.
      </P>
      <P>
        This works because SolidWorks can save a display copy of the parts
        inside the assembly. A copy is handy. It is also where the next problem
        starts.
      </P>
      <Figure
        src="/blog/swv-techdraw-assembly.webp"
        alt="TechDraw AI SolidWorks viewer showing the NIST box assembly with 36 parts and an overall size of 152.4 by 101.6 by 107.65 mm"
        width={1364}
        height={836}
        caption="TechDraw AI with only the SLDASM file: 36 parts, 8 different, and the overall size."
      />

      <H3>3. It tells you when the assembly is out of date</H3>
      <P>
        This is the check to run first. NIST&apos;s revision B folder contains
        a revision B box. The assembly file beside it is identical, byte for
        byte, to the one in the revision A folder, and still asks for the
        revision A box.
      </P>
      <P>
        We loaded the whole revision B folder in TechDraw AI and Solidise. Both
        drew the assembly with <Strong>box_rev-A</Strong>. TechDraw AI gave no
        warning. Solidise said it had refreshed 35 components from the files we
        gave it. There are 36, so the count was the only hint.
      </P>
      <Figure
        src="/blog/swv-stale-assembly.webp"
        alt="Assembly from the revision B folder open in TechDraw AI, with nist_mtc_crada_box_rev-A first in the parts list"
        width={1364}
        height={836}
        caption="The revision B folder, loaded whole. The first line of the parts list says box_rev-A."
      />
      <P>
        Neither viewer misread anything. The assembly really does ask for
        revision A. But a buyer who sees a clean model has no reason to doubt
        it.
      </P>
      <P>
        The help page for eDrawings says it shows a{" "}
        <Ext href="https://help.solidworks.com/2026/English/eDrawings/t_Opening_Files.htm">
          watermark warning
        </Ext>{" "}
        when a component&apos;s graphics may not match a later saved version.
        That is a real advantage, though a different case from ours: here the
        assembly names another file.
      </P>
      <Callout>
        <Strong>The 20-second check:</Strong> open the parts list, read the
        revision in each part name, and compare it with the files in the folder.
        If they differ, stop and ask before you price anything.
      </Callout>
      <Figure
        src="/blog/swv-pulley.webp"
        alt="Pulley assembly with green brackets on the left and dark charcoal brackets with bare steel sheaves on the right"
        width={1504}
        height={560}
        caption="An assembly can be wrong in one bracket and still look finished. Left: the original render. Right: brackets, base and sheaves recolored with MeltFlex AI."
        credit="Pulley Belt Roller Assembly by Riddesh Hirejagner on Behance"
        creditUrl="https://www.behance.net/gallery/258822803/Pulley-Belt-Roller-Assembly"
      />

      <H3>4. It opens files from a newer SolidWorks release</H3>
      <P>
        SolidWorks files do not normally open in an older version. The{" "}
        <Ext href="https://blogs.solidworks.com/tech/2025/09/solidworks-backwards-compatibility.html">
          SolidWorks blog
        </Ext>{" "}
        says the usual result is a &quot;Future Version&quot; error. All four
        browser viewers opened our part from SolidWorks 2025.
      </P>
      <P>
        If you own an older seat, the sender has a fix too. From SolidWorks
        2024 on, a file can be{" "}
        <Ext href="https://help.solidworks.com/2025/English/SolidWorks/Sldworks/c_Save_SW_Docs_Previous_Versions.htm">
          saved back to the previous two releases
        </Ext>
        . TechDraw AI prints the saved version next to the file name, so you
        know what to ask for.
      </P>

      <H2 id="privacy">Check 5: does the file stay with you?</H2>
      <P>
        Customer models are often under a nondisclosure agreement, so find out
        before you drop one in. You do not have to take a website&apos;s word
        for it.
      </P>
      <OL>
        <LI>Open the viewer page and let it finish loading.</LI>
        <LI>Turn off Wi-Fi or unplug the network cable.</LI>
        <LI>Open a test file that is not confidential.</LI>
      </OL>
      <P>
        If the model appears, the page can read it without a server. TechDraw
        AI, Solidise and Innerscene all passed. We also watched their network
        traffic and saw no request carrying the file. That is one session, not a
        security audit.
      </P>
      <Table
        caption="What happens to your file"
        head={["Viewer", "In our test", "What its site says"]}
        rows={[
          ["TechDraw AI", "Opened the part offline", "Free, no upload, no sign-up"],
          ["Solidise", "Opened the part offline", "Files are processed locally and not uploaded"],
          ["Innerscene", "Opened the part offline", "Uploads only if you share a link; shared files are hosted for 90 days"],
          ["ShareCAD", "Sent the file to its server", "Files are stored for one week"],
        ]}
      />
      <P>
        ShareCAD&apos;s{" "}
        <Ext href="https://sharecad.org/Home/PrivacyPolicy" nofollow>
          privacy policy
        </Ext>{" "}
        is dated 2018 and says personal information may be processed in the
        Russian Federation, among other places. For customer work under an NDA,
        we would rule it out.
      </P>
      <Figure
        src="/blog/swv-panel.webp"
        alt="Industrial control panel with recessed trays and two round handles, silver on the left and matte black on the right"
        width={848}
        height={560}
        caption="A product panel like this may be secret until launch. Left: the original image. Right: matte black finish added with MeltFlex AI."
        credit="Mechanical Engineering, Industrial 3D Product Design by Alex Morgan on Behance"
        creditUrl="https://www.behance.net/gallery/257587145/Mechanical-Engineering-Industrial-3D-Product-Design"
      />

      <H2 id="numbers">Checks 6 to 8: can you trust the numbers?</H2>

      <H3>6. It shows the overall size, with units</H3>
      <P>
        Overall size decides if a part fits your machine and which blank you
        buy. The NIST plate is 120 x 71.16 x 5 mm in its STEP file.{" "}
        <Ext href="/go/td-solidworks-viewer" nofollow>
          TechDraw AI&apos;s SolidWorks viewer
        </Ext>{" "}
        showed the same three numbers as soon as it opened, with a switch to
        inches. We saw no overall size in the other three.
      </P>

      <H3>7. It measures, and says how exact it is</H3>
      <P>
        Browser viewers read the display mesh saved in the file. On a mesh, a
        circle is a ring of short straight lines. Our ring is 6 inches across
        and read 5.997 x 6 inches in TechDraw AI, because the short lines stop
        just inside the true circle on one axis.
      </P>
      <P>
        TechDraw AI&apos;s own FAQ calls its measuring &quot;good for a quick
        check, not for inspection.&quot; Solidise labels its readings
        &quot;Approximate&quot;. Both are the right thing to say.
      </P>
      <Table
        caption="Measuring the NIST plate with mouse clicks"
        head={["Viewer", "Hole, true 10 mm", "Length, true 120 mm", "Snaps to geometry"]}
        rows={[
          ["TechDraw AI", "10 and 10 mm", "Not measured; 120 mm in size panel", "Yes, corners and edges"],
          ["Solidise", "9.58 and 9.66 mm", "120.00 mm", "Yes, faces, edges and points"],
          ["Innerscene", "10.67 and 11.15 mm", "118.95 mm", "Not that we saw"],
          ["ShareCAD", "No tool", "No tool", "No tool"],
        ]}
      />
      <P>
        Solidise&apos;s low hole reading is about picking, not bad data. It
        measured from a facet edge to a point, not across the full circle.
        Innerscene took the exact spot we clicked, so its error is ours. Measure
        any hole twice.
      </P>
      <Figure
        src="/blog/swv-techdraw-measure.webp"
        alt="TechDraw AI measuring a hole in the NIST plate, with a label reading 10 mm, X 10, Y 0, Z 0"
        width={1364}
        height={836}
        caption="TechDraw AI on the 10 mm hole. The Z value of 0 shows that both clicks landed at the same depth."
      />
      <Figure
        src="/blog/swv-solidise-measure.webp"
        alt="Solidise measuring panel with a point distance of 120.00 mm and an edge to point reading of 9.58 mm, marked as approximate"
        width={1440}
        height={480}
        caption="Solidise got the plate length right and prints a warning under its readings: Approximate, saved display tessellation."
      />
      <P>
        eDrawings has a different limit. According to{" "}
        <Ext href="https://knowledge.cadimensions.com/knowledge/why-is-the-measure-command-not-available-in-edrawings">
          CADimensions
        </Ext>
        , the free viewer cannot measure files that came from SolidWorks
        Standard. A sender can also save an eDrawings file with measuring
        disabled, and that{" "}
        <Ext href="https://help.solidworks.com/2026/English/eDrawings/c_Measure_Enabled_Files.htm">
          cannot be switched back on
        </Ext>
        .
      </P>
      <Figure
        src="/blog/swv-flange.webp"
        alt="Stepped round flange as a gray CAD model with black edge lines on the left and in polished brass on the right"
        width={1302}
        height={560}
        caption="Round parts are where a mesh drifts from the true size. Left: the original CAD view. Right: polished brass added with MeltFlex AI."
        credit="3D Part Modelling by Parthasarathy U on Behance"
        creditUrl="https://www.behance.net/gallery/255878419/3D-Part-Modelling"
      />

      <H3>8. It shows the part number, revision, material and mass</H3>
      <P>
        SolidWorks files carry properties typed in by the designer. No viewer
        here showed everything we wanted. TechDraw AI and Solidise read the part
        number. Innerscene was the only one to show the plate&apos;s material,
        6061 alloy. Solidise showed the assembly&apos;s saved mass, 1.30 kg.
      </P>
      <P>
        Do not trust the property blindly either. The NIST file named
        box_rev-<Strong>C</Strong> has the revision property{" "}
        <Strong>D</Strong>. The overall size of all four revisions is the same,
        so the size will not reveal which one you have.
      </P>
      <Figure
        src="/blog/swv-revision.webp"
        alt="File named nist_mtc_crada_box_rev-C open in TechDraw AI, with the custom property Revision showing D"
        width={1364}
        height={836}
        caption="File name says C, property says D. Only the customer can tell you which is right."
      />

      <H2 id="paperwork">Checks 9 and 10: drawing and parts list</H2>

      <H3>9. It opens the drawing, so you can compare it with the model</H3>
      <P>
        Tolerances, threads and finish usually live on the SLDDRW sheet.
        Innerscene and Solidise opened ours as the picture SolidWorks saved with
        it. You can read and zoom it, but only up to the resolution of that
        picture.
      </P>
      <P>
        Then compare the two. The ring drawing says 5.98 across the outside. The
        part file is 6.00 inches. That gap is about half a millimeter, and we do
        not know which one the club built. A shop should ask.
      </P>
      <Figure
        src="/blog/swv-innerscene-drawing.webp"
        alt="Innerscene showing the centering ring drawing with diameters of 4.02 and 5.98"
        width={640}
        height={400}
        caption="The drawing in Innerscene: 5.98 outside. The matching part file measures 6 inches."
      />

      <H3>10. It gives you a parts list or export without an account</H3>
      <P>
        For a quote on an assembly, a parts list saves typing. TechDraw AI
        downloaded a CSV with the name, quantity and size of each different
        part. Solidise shows a bill of materials on screen. Innerscene gave us
        an STL file, and its menu lists more formats.
      </P>
      <P>
        An STL made from a viewer is still the display mesh. If you are going to
        machine the part, ask for STEP. If you need to print it, our{" "}
        <Internal href="/blog/sldprt-to-stl">SLDPRT to STL test</Internal>{" "}
        covers the settings and a scale trap.
      </P>
      <Figure
        src="/blog/swv-solidise.webp"
        alt="Solidise with the NIST box assembly, saved mass of 1.302591 kg and the start of its bill of materials"
        width={1440}
        height={700}
        caption="Solidise puts saved mass, part number and the bill of materials on one screen."
      />
      <Figure
        src="/blog/swv-engine.webp"
        alt="Small two-stroke engine with a gray crankcase on the left and a dark red crankcase on the right"
        width={1442}
        height={560}
        caption="With this many bolts, count from a parts list, not by eye. Left: the original render. Right: crankcase recolored with MeltFlex AI."
        credit="2 Stroke Engine Design by Shahin Hassan on Behance"
        creditUrl="https://www.behance.net/gallery/164393579/2-Stroke-Engine-Design"
      />

      <H2 id="which-one">Which viewer for which job</H2>
      <Table
        caption="Our picks, based on the checks above"
        head={["Your job", "Start with", "Why"]}
        rows={[
          ["Will it fit my machine?", <Strong key="a">TechDraw AI</Strong>, "Overall size in mm and inches at once"],
          ["Quote an assembly", <Strong key="b">TechDraw AI or Solidise</Strong>, "CSV with part sizes, or a BOM with saved mass"],
          ["Read an SLDDRW drawing", <Strong key="c">Solidise or Innerscene</Strong>, "Both open the saved sheet image"],
          ["Find the material", <Strong key="d">Innerscene</Strong>, "The only one that showed it on our plate"],
          ["Customer works in eDrawings, or files change often", <Strong key="e">eDrawings</Strong>, "Official, free, documents an out-of-date warning"],
          ["Inspect or machine to a tolerance", <Strong key="f">None of these</Strong>, "Use STEP plus the dimensioned drawing"],
        ]}
      />
      <P>
        If you handle these files every week, keep two bookmarks: one viewer
        for size and parts, one for drawings. This video from SolidProfessor, a
        SolidWorks training company, covers the same job from their side.
      </P>
      <VideoEmbed
        id="4EnrD4zvYTk"
        title="Open SOLIDWORKS Files without SOLIDWORKS"
        caption="Video: SolidProfessor on YouTube."
      />

      <H2 id="customer">When the customer asks how it will look</H2>
      <P>
        A viewer shows gray geometry. Customers choose powder coat and plating
        by eye, and a gray part does not help them. You can take a picture from
        the viewer and ask an AI image tool to change only the finish.
      </P>
      <P>
        We did that with{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>{" "}
        on published CAD renders. We checked each result for shape: holes, ribs
        and rungs had to stay put. One of nine was dropped because its
        background turned black. Use pictures like these to agree on a color,
        never to read a dimension.
      </P>
      <Figure
        src="/blog/swv-hub.webp"
        alt="Round pocketed hub as a brown and yellow CAD model on the left and as bare machined aluminum on the right"
        width={1338}
        height={560}
        caption="Left: the original CAD view with highlighted fillets. Right: the same hub in bare aluminum, made with MeltFlex AI."
        credit="Mechanical 3D Part Modeling by M Sujon B on Behance"
        creditUrl="https://www.behance.net/gallery/170275811/Mechanical-3D-Part-Modeling"
      />
      <Figure
        src="/blog/swv-shelf.webp"
        alt="Metal wall shelf with lattice brackets, black on the left and sage green on the right"
        width={1128}
        height={560}
        caption="Left: the original black shelf. Right: sage green powder coat added with MeltFlex AI."
        credit="Modern Wall-Mounted Metal Shelf Bracket by Fernando Daniel Rios Hernandez on Behance"
        creditUrl="https://www.behance.net/gallery/237086817/Modern-Wall-Mounted-Metal-Shelf-Bracket"
      />
      <Figure
        src="/blog/swv-tank.webp"
        alt="Horizontal tank on two legs, chrome on the left and matte white with a yellow ladder on the right"
        width={1654}
        height={560}
        caption="Left: the original chrome render. Right: white paint and a safety yellow ladder added with MeltFlex AI."
        credit="Mechanical parts by Dina Awad on Behance"
        creditUrl="https://www.behance.net/gallery/229014207/Mechanical-parts"
      />
      <Figure
        src="/blog/swv-hook.webp"
        alt="Crane hook as a blue CAD model on the left and painted orange with a bare steel shank on the right"
        width={1508}
        height={560}
        caption="Left: the original CAD view. Right: orange paint, bare shank and a plain background, made with MeltFlex AI."
        credit="Crane Hook, 3D Mechanical Design by Matico Studio on Behance"
        creditUrl="https://www.behance.net/gallery/260167505/Crane-Hook-3D-Mechanical-Design-CAD-Modelling"
      />

      <H2 id="routine">A 5-minute routine for a new file</H2>
      <OL>
        <LI>
          <Strong>Count what you got.</Strong> Part, assembly, drawing. If the
          drawing is missing, ask for it now.
        </LI>
        <LI>
          <Strong>Check revisions.</Strong> Match the part names in the assembly
          to the files in the folder, then to the title block.
        </LI>
        <LI>
          <Strong>Read the overall size</Strong> and compare it with the
          drawing.
        </LI>
        <LI>
          <Strong>Measure one critical hole twice.</Strong> The two readings
          should agree with each other and with the drawing.
        </LI>
        <LI>
          <Strong>Send one email</Strong> with every mismatch, and ask for a
          STEP file and a PDF drawing of the revision to be made.
        </LI>
      </OL>
      <P>
        Shops that also get neutral files can use our{" "}
        <Internal href="/blog/step-viewer">STEP viewer test</Internal> and{" "}
        <Internal href="/blog/dxf-viewer">DXF viewer checklist</Internal>.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
