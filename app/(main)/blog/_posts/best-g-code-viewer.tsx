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
  slug: "best-g-code-viewer",
  title: "G-Code Viewer: 6 Best for CNC and Print Shops (Tested 2026)",
  description:
    "Six G-code viewers for machine shops and 3D print services, tested 9 Dec 2026 on four real files. Which drew them right, which gave true numbers, and prices.",
  date: "2026-12-09",
  updated: "2026-12-09",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-g-code-viewer-collage.webp",
  ogImage: "/blog/best-g-code-viewer-og.jpg",
  heroAlt:
    "Four pictures from our test: an arc spiral CNC program and a sliced 3D print open in TechDraw AI's G-code viewer, and two CNC carved wall panels restyled with MeltFlex AI, one in walnut and one stained ebony",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit: "Panel renders: Hany Dawood and Michael Anderson on Behance",
  heroCreditUrl:
    "https://www.behance.net/gallery/248339963/Parametric-Wood-CNC-Panel-Liquid-Satin-Wall-Relief",
  keywords: [
    "g-code viewer",
    "best g-code viewer",
    "gcode viewer",
    "free g-code viewer",
    "g-code viewer online",
    "nc file viewer",
    "cnc simulator software",
    "g-code viewer for 3d printing",
  ],
  sections: [
    { id: "what-matters", title: "What a shop needs from a G-code viewer" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 6 viewers, one by one" },
    { id: "test-results", title: "What our four test files showed" },
    { id: "show-the-client", title: "From the program to the client" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI G-code Viewer",
      description:
        "Best free G-code viewer for shops that run both CNC and 3D print jobs: reads both dialects in the browser, no account, no upload. Overstated filament on a print with retractions; no pre-flight warnings.",
    },
    {
      name: "CutViewer",
      description:
        "Best free pre-flight check for CNC programs: job stats plus warnings such as cutting with the spindle off. Misreads sliced 3D print files.",
      url: "https://cutviewer.com/",
    },
    {
      name: "NC Viewer",
      description:
        "Best for stepping through and editing code line by line, for mill, lathe and 3 or 5 axis files. Free in the browser; no job stats in our session.",
      url: "https://ncviewer.com/",
    },
    {
      name: "CAMotics",
      description:
        "Best free desktop simulation of the cut workpiece for 3 axis routers and mills. Open source; no 5 axis or lathe.",
      url: "https://camotics.org/",
    },
    {
      name: "NCnetic Viewer",
      description:
        "Best low-cost 4 and 5 axis simulation with parametric code on Windows: $140 for a perpetual single-user license.",
      url: "https://ncnetic.com/gcode-viewer/",
    },
    {
      name: "CIMCO Edit",
      description:
        "Best full CNC editor for production shops: editing, file compare, backplot and solid simulation on Windows, sold through resellers.",
      url: "https://www.cimco.com/software/cimco-edit/",
    },
  ],
  faqs: [
    {
      q: "What is the best free G-code viewer?",
      a: "For a shop that handles both CNC programs and 3D print files, TechDraw AI's free G-code Viewer read both kinds in our 9 December 2026 test, in the browser, with no account and no upload. For CNC only, CutViewer is the strongest free option because it also warns about problems such as cutting with the spindle off.",
    },
    {
      q: "Can I view G-code online without uploading the file?",
      a: "Yes. TechDraw AI, CutViewer and NC Viewer all say the file is read inside your browser and not sent to a server. We checked TechDraw AI's network log during our test and saw no upload request.",
    },
    {
      q: "Why does my G-code show nothing in a viewer?",
      a: "The program may use control-specific code that the viewer does not evaluate. LinuxCNC's sample 3D_Chips.ngc writes every coordinate as an expression with named parameters, and none of the three browser viewers we tested drew it. Post the program for a generic control, or use a simulator that knows your control's dialect.",
    },
    {
      q: "How accurate is the run time a G-code viewer shows?",
      a: "Treat it as a lower bound. TechDraw AI and CutViewer both divide distance by the commanded feed; TechDraw AI says real machines accelerate into and out of each move, so short-segment programs take longer. Use it to compare two versions of a job, not to quote machine time.",
    },
    {
      q: "Can a G-code viewer check a 3D print file?",
      a: "TechDraw AI and NC Viewer both support printer files. In our test TechDraw AI found all 240 layers and the 0.20 mm layer height of an OrcaSlicer file, but its filament total was higher than the slicer's. CutViewer read the same print as a CNC job and raised 132,672 false warnings.",
    },
    {
      q: "Do I need paid software like CIMCO Edit?",
      a: "Only if you edit programs every day, run multi-axis or mill-turn machines, or need solid simulation and DNC transfers. For checking a CAM post or a customer's file before it runs, the free browser viewers in this test cover most of the job.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: G-code Viewer, tool page and FAQ (tested 9 Dec 2026)",
    url: "/go/td-gcode-viewer",
    nofollow: true,
  },
  {
    title: "LinuxCNC: nc_files sample programs on GitHub, arcspiral.ngc, 3dtest.ngc and 3D_Chips.ngc (downloaded 9 Dec 2026)",
    url: "https://github.com/LinuxCNC/linuxcnc/tree/master/nc_files",
  },
  {
    title: "gcode-thumb benchmark data: orca_3DBenchy_brim.gcode, sliced with OrcaSlicer 2.3.0 (downloaded 9 Dec 2026)",
    url: "https://github.com/Matthieu-LAURENT39/gcode-thumb",
  },
  {
    title: "CutViewer: home page and FAQ (tested 9 Dec 2026)",
    url: "https://cutviewer.com/",
  },
  {
    title: "CNC Cookbook: G-Wizard Editor is no longer available, CutViewer page (read 9 Dec 2026)",
    url: "https://www.cnccookbook.com/cutviewer/",
  },
  {
    title: "NC Viewer by Toolpath Labs: the app and its welcome notes (tested 9 Dec 2026)",
    url: "https://ncviewer.com/",
  },
  {
    title: "CAMotics: About, Features and Limitations (read 9 Dec 2026)",
    url: "https://camotics.org/",
  },
  {
    title: "CAMotics: Downloads, version 1.2.0 (read 9 Dec 2026)",
    url: "https://camotics.org/download.html",
  },
  {
    title: "NCnetic: standalone G-code viewer (read 9 Dec 2026)",
    url: "https://ncnetic.com/gcode-viewer/",
  },
  {
    title: "NCnetic: Licenses and pricing (read 9 Dec 2026)",
    url: "https://ncnetic.com/licenses/licenses-viewers",
  },
  {
    title: "CIMCO: CIMCO Edit product page (read 9 Dec 2026)",
    url: "https://www.cimco.com/software/cimco-edit/",
  },
  {
    title: "CIMCO: Public downloads and 30 day evaluation (read 9 Dec 2026)",
    url: "https://www.cimco.com/download/",
  },
  {
    title: "Brad Curry on YouTube: Using NCviewer to write and verify gcode",
    url: "https://www.youtube.com/watch?v=5cCwU3ECX5I",
  },
  {
    title: "MeltFlex AI: home page",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "Hany Dawood: Parametric Wood CNC Panel, Liquid Satin Wall Relief (Behance), source renders for our test",
    url: "https://www.behance.net/gallery/248339963/Parametric-Wood-CNC-Panel-Liquid-Satin-Wall-Relief",
  },
  {
    title: "Michael Anderson: dis-plās (Behance), source photo for our test",
    url: "https://www.behance.net/gallery/19215413/dis-plas",
  },
  {
    title: "Michael Anderson: fri-ne-tik (Behance), source photo for our test",
    url: "https://www.behance.net/gallery/19216431/fri-ne-tik",
  },
  {
    title: "Михаил Малюткин: Wall Panel SVG (Behance), source render for our test",
    url: "https://www.behance.net/gallery/139734393/Wall-Panel-SVG",
  },
];

const HANY = "Source render: Parametric Wood CNC Panel by Hany Dawood";
const HANY_URL =
  "https://www.behance.net/gallery/248339963/Parametric-Wood-CNC-Panel-Liquid-Satin-Wall-Relief";
const MA1 = "Source photo: dis-plās by Michael Anderson";
const MA1_URL = "https://www.behance.net/gallery/19215413/dis-plas";
const MA2 = "Source photo: fri-ne-tik by Michael Anderson";
const MA2_URL = "https://www.behance.net/gallery/19216431/fri-ne-tik";
const MM = "Source render: Wall Panel SVG by Михаил Малюткин";
const MM_URL = "https://www.behance.net/gallery/139734393/Wall-Panel-SVG";
const LCNC = "Test file: LinuxCNC sample programs";
const LCNC_URL = "https://github.com/LinuxCNC/linuxcnc/tree/master/nc_files";

export default function Body() {
  return (
    <>
      <Lead>
        A G-code viewer for a CNC or 3D print shop has to draw the toolpath
        right, give true numbers and keep the file private. In our 9 December
        2026 test the best pick for shops running both kinds of job was{" "}
        <Ext href="/go/td-gcode-viewer" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free G-code Viewer: no account, no upload, though it
        overstated filament on one print and gives no warnings.
      </Lead>
      <P>
        For CNC programs only, CutViewer is the best free pre-flight check. NC
        Viewer is best for stepping through code line by line. CAMotics
        simulates the cut stock on the desktop, NCnetic adds 5 axis for $140,
        and CIMCO Edit is the full editor for production shops.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is the only free viewer here that read both dialects well.</Strong>{" "}
            It switched to layers and filament for a sliced print and to
            feeds and depth for a CNC program, on its own.
          </>,
          <>
            <Strong>CutViewer caught a real problem the others missed.</Strong>{" "}
            On a LinuxCNC test file it flagged 25 cutting moves with the
            spindle never switched on.
          </>,
          <>
            <Strong>No browser viewer drew a parametric LinuxCNC program.</Strong>{" "}
            TechDraw AI, CutViewer and NC Viewer all came up empty on
            3D_Chips.ngc.
          </>,
          <>
            <Strong>Run time is a floor, not a quote.</Strong> On our arc
            spiral, TechDraw AI said 4 min 15 s and CutViewer 4 min 14 s.
            Neither models acceleration.
          </>,
          <>
            <Strong>Viewing is free; editing seats are not.</Strong> NCnetic
            is $140 one time. CIMCO Edit is sold through resellers with a 30
            day evaluation.
          </>,
        ]}
      />

      <H2 id="what-matters">What does a shop need from a G-code viewer?</H2>
      <P>
        A machine shop, router shop or 3D print service gets programs from its
        own CAM, from customers and from old jobs. Before a file reaches a
        machine, someone wants to see it. A crash costs a tool, a part or a
        spindle.
      </P>
      <P>That gives four tests we cared about:</P>
      <UL>
        <LI>
          <Strong>Does it draw the program as the control would?</Strong> Arcs
          in all planes, modal moves, inch files.
        </LI>
        <LI>
          <Strong>Are the numbers right?</Strong> Part size, cut distance, run
          time, feeds, and for prints, layers and filament.
        </LI>
        <LI>
          <Strong>Does it warn you?</Strong> A missing feed or a cut with the
          spindle off should not be a surprise at the machine.
        </LI>
        <LI>
          <Strong>Where does the file go?</Strong> A customer&apos;s program
          may be under an NDA.
        </LI>
      </UL>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        On 9 December 2026 we opened four public files in every viewer that
        works without an account. Anyone can download them and repeat the
        test.
      </P>
      <UL>
        <LI>
          <Strong>arcspiral.ngc</Strong> from LinuxCNC: an inch program, about
          1,000 lines, almost all bare R-form arcs that repeat one G2.
        </LI>
        <LI>
          <Strong>3dtest.ngc</Strong> from LinuxCNC: full circles and letters
          in the XY, XZ and YZ planes (G17, G18, G19).
        </LI>
        <LI>
          <Strong>3D_Chips.ngc</Strong> from LinuxCNC: a 4,711 line 3D carving
          where every coordinate is an expression with named parameters.
        </LI>
        <LI>
          <Strong>A 3DBenchy print</Strong> sliced in OrcaSlicer 2.3.0: 240
          layers, and the slicer&apos;s own total of 3,947.87 mm of filament.
        </LI>
      </UL>
      <P>
        We also wrote a short script to compute the arc spiral ourselves: a
        cut path of 2.569 m, a part 97.4 by 99.0 mm and 4.21 minutes at the
        file&apos;s feed. That gave us a reference for the viewers&apos;
        numbers.
      </P>
      <P>
        <Strong>Tested hands-on:</Strong> TechDraw AI, CutViewer and NC
        Viewer, the three that run in a browser with no account.
      </P>
      <P>
        <Strong>Reviewed from public pages:</Strong> CAMotics and NCnetic
        (desktop installs) and CIMCO Edit (Windows, evaluation download). We
        read each product, download and pricing page the same day.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. We show where TechDraw AI fell short in our
        test, next to what it did well.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices from each vendor's own page, checked 9 December 2026 (USD unless stated)"
        head={["#", "Viewer", "Best for", "Price checked 9 Dec 2026", "Free option", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI G-code Viewer", "Shops running CNC and 3D print jobs", "Free", "Yes, no account", "Yes"],
          ["2", "CutViewer", "Pre-flight checks on CNC programs", "Free", "Yes, no account", "Yes"],
          ["3", "NC Viewer", "Stepping through and editing code", "Free", "Yes, no account", "Yes"],
          ["4", "CAMotics", "Simulating the cut stock, 3 axis", "Free, open source", "Yes", "No (desktop)"],
          ["5", "NCnetic Viewer", "4 and 5 axis, parametric code", "$140 (120 euro) perpetual", "Trial license", "No (Windows)"],
          ["6", "CIMCO Edit", "Full CNC editing in production", "Not listed; through resellers", "30 day evaluation", "No (Windows)"],
        ]}
      />
      <P>
        Price is only half of it. The next table shows what each viewer does
        with the file, from its own pages or our own session.
      </P>
      <Table
        caption="Features and file handling, from each vendor's page or our own session on 9 December 2026"
        head={["Viewer", "Runs on", "Job stats", "Warnings", "3D print files", "Where the file goes"]}
        rows={[
          ["TechDraw AI", "Any browser", "Yes", "No", "Yes, layers and filament", "Stays in your browser"],
          ["CutViewer", "Any browser", "Yes", "Yes", "No (read as CNC)", "Stays in your browser"],
          ["NC Viewer", "Browser, works offline", "None seen", "No", "Yes, per its notes", "Stays in your browser"],
          ["CAMotics", "Windows, macOS, Linux", "Not stated", "Verification, no collision checks", "Not yet", "Stays on your computer"],
          ["NCnetic Viewer", "Windows", "Not stated", "Not stated", "Not stated", "Stays on your computer"],
          ["CIMCO Edit", "Windows", "Yes", "Yes, syntax and error reports", "Not stated", "Stays on your computer"],
        ]}
      />

      <H2 id="ranking">The 6 G-code viewers, one by one</H2>

      <H3>1. TechDraw AI G-code Viewer: best for mixed CNC and print shops</H3>
      <Figure
        src="/blog/gcv-td-3dtest.webp"
        alt="TechDraw AI G-code viewer showing circles and letters in three planes from a LinuxCNC test program, with cutting moves, cut path, travel, estimated time, feed range, depth and units listed below"
        width={1440}
        height={1268}
        caption="Our 3-plane test file in TechDraw AI. It drew the XY, XZ and YZ circles and printed the job numbers underneath."
        credit={LCNC}
        creditUrl={LCNC_URL}
      />
      <P>
        Best for: a shop that runs CNC programs and 3D prints, and wants one
        free page that reads both. You drop the file on the page and the path
        appears.
      </P>
      <P>
        TechDraw says the file &quot;is opened by code running in your browser
        tab and never leaves the machine&quot;. We checked the network log
        during our test: no upload request went out. There is no account to
        view.
      </P>
      <P>What it did with our four files:</P>
      <UL>
        <LI>
          <Strong>Arc spiral:</Strong> 97.4 by 98.9 mm, a 2.57 m cut path and
          4 min 15 s, all close to our own numbers. It noted the file was in
          inches and converted to millimetres.
        </LI>
        <LI>
          <Strong>3-plane test:</Strong> all three circles in the right
          planes, a 56.1 mm cube, 53 s.
        </LI>
        <LI>
          <Strong>3D_Chips:</Strong> &quot;No moves in that file&quot;. It
          does not evaluate LinuxCNC&apos;s named parameters.
        </LI>
        <LI>
          <Strong>Benchy print:</Strong> it switched to print mode by itself
          and found 240 layers at 0.20 mm, with a layer slider.
        </LI>
      </UL>
      <Figure
        src="/blog/gcv-td-benchy.webp"
        alt="A sliced 3DBenchy boat shown layer by layer in TechDraw AI's G-code viewer, labelled sliced print"
        width={1440}
        height={705}
        caption="The OrcaSlicer Benchy in TechDraw AI. Layers and layer height were right; the filament total was not."
      />
      <P>
        The limits are real. It reported 5.39 m of filament for the Benchy;
        the slicer says 3.95 m. Our own count shows why: 5.39 m is every
        forward push of the filament, including the re-primes after each
        retraction. The weight it shows comes from that same length, so it
        reads high on prints with many retractions.
      </P>
      <P>
        It also gives no warnings: it drew the 3-plane file without saying the
        spindle is never switched on. Travel on the print showed as 0.00 m.
        And its time ignores acceleration, which the page says next to the
        number.
      </P>
      <P>
        If you need the print as a solid, TechDraw&apos;s{" "}
        <Ext href="/go/td-gcode-to-stl" nofollow>
          G-code to STL
        </Ext>{" "}
        page shares the same reader.
      </P>

      <H3>2. CutViewer: best free pre-flight check for CNC programs</H3>
      <Figure
        src="/blog/gcv-cv-3dtest.webp"
        alt="CutViewer showing the LinuxCNC 3-plane test program with a Job panel listing size, time, cutting and rapid distance, and a warning for 25 cutting moves with the spindle off"
        width={1440}
        height={740}
        caption="CutViewer on the same 3-plane file. Note the warning: 25 cutting moves with no M3 or M4 before them."
        credit={LCNC}
        creditUrl={LCNC_URL}
      />
      <P>
        Best for: a CNC shop that wants a quick check before a program goes to
        the machine. It is free, with &quot;no signup, no account and no usage
        limits&quot;, and files are read in your browser.
      </P>
      <P>
        Its edge is the checks. It warns about a missing feed rate, arcs that
        do not close, cutting with the spindle off, rapids below Z0 and missing
        units, with links to the lines. On our 3-plane file it caught the
        missing spindle start. TechDraw AI and NC Viewer did not.
      </P>
      <UL>
        <LI>
          <Strong>Numbers:</Strong> the arc spiral came out at 3.833 by 3.896
          in, 101 in of cutting and 4m 14s. That matches our reference.
        </LI>
        <LI>
          <Strong>Editor:</Strong> change a line and the path redraws. Save
          the edited file.
        </LI>
        <LI>
          <Strong>The catch:</Strong> it read our Benchy print as a CNC job: a
          179.8 by 165.3 mm part and 132,672 spindle warnings. Not for print
          files.
        </LI>
      </UL>
      <P>
        CNC Cookbook says its own G-Wizard Editor &quot;is no longer
        available&quot; and now recommends CutViewer. It also lists what
        CutViewer lacks, such as Fanuc macros and lathe mode.
      </P>

      <H3>3. NC Viewer: best for stepping through code line by line</H3>
      <Figure
        src="/blog/gcv-ncv-arcspiral.webp"
        alt="NC Viewer with the arc spiral program in its code editor on the left and the spiral toolpath drawn on a 3D grid on the right"
        width={1440}
        height={740}
        caption="The arc spiral in NC Viewer. It drew the bare R-form arcs correctly."
        credit={LCNC}
        creditUrl={LCNC_URL}
      />
      <P>
        Best for: learning or debugging a program one block at a time, and
        multi-axis or lathe files. Its welcome notes list mill, lathe and 3D
        printer support, and 3 or 5 axis files.
      </P>
      <P>
        It drew our arc spiral and our 3-plane file cleanly. It uses a code
        editor next to the plot, a digital readout and playback controls. The
        notes say files are &quot;never sent to our servers&quot; and that it
        works offline once cached.
      </P>
      <P>
        The catch for a shop: we found no run time or distance readout in our
        session. It also drew nothing for 3D_Chips.
      </P>
      <VideoEmbed
        id="5cCwU3ECX5I"
        title="Using NCviewer to write and verify gcode"
        caption="Brad Curry shows how to write and check a program in NC Viewer, step by step."
      />

      <H3>4. CAMotics: best free simulation of the cut workpiece</H3>
      <P>
        Best for: router and mill users who want to see the material removed,
        not just the path. CAMotics says it can &quot;simulate 3-axis GCode
        programs for CNC&quot; and that it is &quot;Open-Source and
        free&quot;.
      </P>
      <UL>
        <LI>
          <Strong>Platforms:</Strong> version 1.2.0 for Windows, macOS and
          Debian Linux.
        </LI>
        <LI>
          <Strong>Useful extras:</Strong> ball, cone and other tool shapes,
          LinuxCNC O-code support and export of the cut part to STL.
        </LI>
        <LI>
          <Strong>Its own limits:</Strong> no 5 axis, no lathe, no collision
          detection yet, and &quot;Not all of the LinuxCNC GCode language is
          implemented, yet&quot;.
        </LI>
      </UL>
      <P>
        We did not install it, so we cannot say if it reads 3D_Chips. Of the
        tools here, it is the one built around LinuxCNC code.
      </P>

      <H3>5. NCnetic Viewer: best low-cost 4 and 5 axis simulation</H3>
      <P>
        Best for: a Windows shop with rotary axes that wants more than a free
        backplot without a big license. NCnetic&apos;s standalone viewer
        supports 4 and 5 axis machines with configurable kinematics.
      </P>
      <P>
        It also handles parametric programming (variables and loops) and
        custom dictionaries for macros and control-specific codes. That is
        exactly where the browser viewers failed in our test.
      </P>
      <UL>
        <LI>
          <Strong>Price:</Strong> &quot;Single user perpetual license: 120€ /
          $140 USD&quot;, node-locked to one computer, with a trial license.
        </LI>
        <LI>
          <Strong>The catch:</Strong> a portable Windows .exe, so no Mac. We
          did not test it.
        </LI>
      </UL>

      <H3>6. CIMCO Edit: best full editor for production shops</H3>
      <P>
        Best for: shops whose programmers edit NC code all day. CIMCO calls it
        &quot;The editor-of-choice for professional CNC programmers&quot;.
        It adds file compare, NC-specific editing tools, DNC transfers to
        machines and links to Mastercam, Fusion and other CAM systems.
      </P>
      <UL>
        <LI>
          <Strong>Two editions:</Strong> Core edits and backplots
          (&quot;Toolpath visualisation only&quot;). Ultra adds solid
          simulation and collision detection.
        </LI>
        <LI>
          <Strong>Price:</Strong> not on the site. It is sold through local
          resellers. Downloads can be &quot;evaluated for 30 days&quot;.
        </LI>
        <LI>
          <Strong>Platform:</Strong> Windows. CIMCO describes it as a
          &quot;Windows-based application&quot;.
        </LI>
      </UL>

      <H2 id="test-results">What did our four test files show?</H2>
      <P>
        Here is the side by side for the three browser viewers. Numbers are
        what each one displayed.
      </P>
      <Table
        caption="Our test, 9 December 2026. Reference values from our own parser and from OrcaSlicer's file header"
        head={["Test file", "Reference", "TechDraw AI", "CutViewer", "NC Viewer"]}
        rows={[
          ["arcspiral.ngc (inch, R arcs)", "97.4 x 99.0 mm, 2.57 m, 4.2 min", "97.4 x 98.9 mm, 2.57 m, 4 min 15 s", "3.833 x 3.896 in, 101 in, 4m 14s", "Drawn correctly, no stats"],
          ["3dtest.ngc (3 planes)", "No M3 anywhere in the file", "Drawn; 56.1 mm, 53 s; no warning", "Drawn; 2.207 in, 50s; warned 25 times", "Drawn correctly, no stats"],
          ["3D_Chips.ngc (named parameters)", "100 x 100 x 50 mm block, per its header", "No moves found", "Size 0; 2 lines flagged", "Nothing drawn"],
          ["Benchy print (OrcaSlicer)", "240 layers, 3,947.87 mm filament", "240 layers, 0.20 mm, 5.39 m filament", "Read as CNC; 132,672 warnings", "Not tested"],
        ]}
      />
      <Figure
        src="/blog/gcv-ncv-3dchips.webp"
        alt="NC Viewer with the 3D_Chips program open in the editor, showing named parameter expressions, and an empty 3D plot"
        width={1440}
        height={740}
        caption="3D_Chips.ngc in NC Viewer: the code loads, the plot stays empty. TechDraw AI and CutViewer drew nothing either."
        credit={LCNC}
        creditUrl={LCNC_URL}
      />
      <P>
        The lesson: no free viewer did everything. Pick by the files you
        actually run, and keep one file you know well to test any new viewer.
      </P>
      <P>A simple routine that works for most shops:</P>
      <OL>
        <LI>
          <Strong>Open the file privately</Strong> in a browser viewer. Use
          TechDraw AI for prints, CutViewer for CNC.
        </LI>
        <LI>
          <Strong>Read the warnings</Strong> in CutViewer before anything
          goes to a mill or router.
        </LI>
        <LI>
          <Strong>Check size and depth</Strong> against the drawing and the
          stock.
        </LI>
        <LI>
          <Strong>Trust the slicer or control</Strong> for filament and run
          time, not the viewer.
        </LI>
      </OL>

      <H2 id="show-the-client">From the program to the client: showing the finish</H2>
      <P>
        A viewer answers the shop&apos;s question: will this program cut the
        part? The client asks another one: what will it look like on my wall?
        A shop that routes decorative panels gets asked about wood, paint and
        metal finishes before anything is cut.
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on eight panel photos and renders
        by three designers on Behance. Each run asked for one change of
        finish. All eight came back with it; one needed a second try.
      </P>
      <Figure
        src="/blog/gcv-lobby-walnut-pair.webp"
        alt="Left: a shiny gold wave relief panel leaning on a lobby wall. Right: the same panel as dark walnut wood"
        width={1412}
        height={394}
        caption="Asked: the gold wave relief in dark oiled walnut. Got it; the wave pattern and the lobby stayed."
        credit={HANY}
        creditUrl={HANY_URL}
      />
      <Figure
        src="/blog/gcv-window-ebony-pair.webp"
        alt="Left: three carved plywood panels on a wall by a shop window. Right: the same panels stained deep ebony black"
        width={1412}
        height={700}
        caption="Asked: the three carved plywood panels stained ebony. Got it, with the carved layers still readable."
        credit={MA1}
        creditUrl={MA1_URL}
      />
      <Figure
        src="/blog/gcv-night-black.webp"
        alt="A wave relief panel in matte black aluminum leaning on a stone wall in a hotel lobby at night"
        width={1200}
        height={675}
        caption="Asked: the gold relief in matte black powder-coated aluminum. Got it."
        credit={HANY}
        creditUrl={HANY_URL}
      />
      <Figure
        src="/blog/gcv-frame-copper.webp"
        alt="A framed wave relief in brushed copper leaning on a dark plaster wall beside candles and a sofa"
        width={1200}
        height={675}
        caption="Asked: brushed copper inside the old frame. Got it; the frame is unchanged."
        credit={HANY}
        creditUrl={HANY_URL}
      />
      <Figure
        src="/blog/gcv-entry-corten.webp"
        alt="A matte rust brown wave relief panel on the stone wall beside a villa entrance at dusk"
        width={1200}
        height={675}
        caption="Asked: weathering corten steel. The first try came back shiny, like copper; the second is matte rust brown, though the rust patches are faint."
        credit={HANY}
        creditUrl={HANY_URL}
      />
      <Figure
        src="/blog/gcv-terrace-white.webp"
        alt="A white painted wave relief panel leaning on a wall on a terrace at sunset"
        width={1200}
        height={675}
        caption="Asked: matte white painted MDF. Got it; the waves read clearly in the low sun."
        credit={HANY}
        creditUrl={HANY_URL}
      />
      <Figure
        src="/blog/gcv-navy-sage.webp"
        alt="A carved plywood relief panel painted pale sage green standing against a navy blue wall"
        width={1024}
        height={1024}
        caption="Asked: sage green paint. It came back a pale sage; the carved contours stayed visible."
        credit={MA2}
        creditUrl={MA2_URL}
      />
      <Figure
        src="/blog/gcv-shelf-birch.webp"
        alt="A layered geometric wall panel in light birch plywood with a white back layer, standing on a wooden shelf"
        width={1152}
        height={864}
        caption="Asked: the brown layered panel in light birch plywood, white back kept. Got it."
        credit={MM}
        creditUrl={MM_URL}
      />
      <P>
        The limits matter here too. MeltFlex AI edits a picture. It cannot
        open a G-code file, it keeps nothing to scale and it cannot tell you
        whether a router can cut that relief. Use it to agree the look; cut
        from the program.
      </P>
      <P>
        If you also receive customer drawings, our{" "}
        <Internal href="/blog/best-dwg-viewer">DWG viewer</Internal> test
        covers the step before CAM. And print services fixing broken models
        should see our{" "}
        <Internal href="/blog/best-stl-repair-software">
          STL repair software
        </Internal>{" "}
        test.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>G-Wizard Editor.</Strong> CNC Cookbook says it is no longer
          available and sends users to CutViewer, which is ranked above.
        </LI>
        <LI>
          <Strong>Slicer previews.</Strong> OrcaSlicer, PrusaSlicer and Cura
          preview their own output well, but they are not general viewers for
          CNC programs.
        </LI>
        <LI>
          <Strong>Full CAM packages</Strong> such as Fusion or Mastercam. They
          simulate their own toolpaths, but they are CAM systems, not
          viewers.
        </LI>
      </UL>
      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
