import {
  Lead,
  P,
  H2,
  H3,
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
  slug: "step-to-stl",
  title: "STEP to STL: ImageToStl vs TechDraw AI vs Online 3D Viewer",
  description:
    "Three NIST STEP files through three free converters on 15 Dec 2026: how far each STL strays from the real part, and which one uploads your file.",
  date: "2026-12-15",
  updated: "2026-12-15",
  readingTime: "10 min read",
  tag: "Guides",
  hero: "/blog/step-to-stl-collage.webp",
  ogImage: "/blog/step-to-stl-og.jpg",
  heroAlt:
    "Four panels: the 800 mm NIST test part meshed by TechDraw AI with 1,722 triangles and by ImageToStl with 12,746 triangles, plus a 3D printed lamp shade and speaker parts recolored with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Test part: NIST CTC-01. Lower panels: Saloon by Dillon Hutchins and TOGL1 Speaker Design by Maanit Singh on Behance, recolored with MeltFlex AI",
  heroCreditUrl: "https://www.behance.net/gallery/238392369/Saloon",
  keywords: [
    "step to stl",
    "step to stl converter",
    "convert step file to stl",
    "stp to stl",
    "step to stl for 3d printing",
    "step to stl without upload",
  ],
  sections: [
    { id: "side-by-side", title: "The three tools side by side" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "results", title: "The measurements" },
    { id: "imagetostl", title: "ImageToStl" },
    { id: "techdraw", title: "TechDraw AI" },
    { id: "online-3d-viewer", title: "Online 3D Viewer" },
    { id: "how-accurate", title: "How accurate is accurate enough?" },
    { id: "skip-it", title: "When you can skip the conversion" },
    { id: "which-one", title: "Which one for which job" },
    { id: "color", title: "Showing the customer the color" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "What is the most accurate free way to convert a STEP file to STL?",
      a: "In our test on 15 December 2026 it was ImageToStl. Its meshes stayed within 0.04 mm of the true surface on all three NIST parts, against 0.05 to 0.11 mm for TechDraw AI at its finest setting and 0.11 to 0.31 mm for Online 3D Viewer. ImageToStl uploads the file to its server; the other two do not.",
    },
    {
      q: "Can I convert a STEP file to STL without uploading it?",
      a: "Yes. TechDraw AI and Online 3D Viewer both read the file in the browser tab. We checked the network log on 15 December 2026 and saw each page fetch its conversion engine and send analytics pings, but no request carrying our file. ImageToStl says on its own page that the file is uploaded to its server.",
    },
    {
      q: "Why does my STL look faceted after converting from STEP?",
      a: "A STEP file stores exact curves and an STL stores flat triangles, so every curve becomes a run of short straight edges. Too few triangles and you see them. On our 800 mm part TechDraw AI's default made 1,722 triangles and sat up to 1.46 mm off the surface; its finest setting cut that to 0.11 mm.",
    },
    {
      q: "What chord height should I use for 3D printing?",
      a: "Protolabs Network recommends a chord height of 1/20th of the layer thickness and never below 0.001 mm. For a 0.2 mm layer that works out to 0.01 mm by our math. Only ImageToStl came close to that in our test, and only on the two larger parts.",
    },
    {
      q: "Do I have to convert STEP to STL before slicing?",
      a: "Often not. PrusaSlicer has imported STEP files since version 2.5.0, and Bambu Studio opens STEP directly and lets you set the linear and angle deflection on import. You still need an STL when the printer software, the quoting tool or the customer asks for one.",
    },
    {
      q: "Is it safe to upload a customer's STEP file to an online converter?",
      a: "That depends on your agreement with the customer. ImageToStl says it does not store the STEP file and deletes the STL after 4 hours, but the file still leaves your machine. For a part under NDA, a tool that converts in the browser avoids the question.",
    },
    {
      q: "Does the STL keep the size of the STEP file?",
      a: "It did in our test. All three tools returned the 800 mm part at 800 by 450 by 150 mm. An STL file stores no unit, so check the size in the slicer before you print, whichever tool you use.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title:
      "NIST: MBE PMI Validation and Conformance Testing, test cases and CAD models (read 15 Dec 2026)",
    url: "https://www.nist.gov/ctl/smart-connected-systems-division/smart-connected-manufacturing-systems-group/mbe-pmi-0",
  },
  {
    title:
      "NIST: PMI STEP files with README, the three test parts (downloaded 15 Dec 2026)",
    url: "https://www.nist.gov/document/nist-pmi-step-files",
  },
  {
    title: "ImageToStl: STEP to STL converter (read and tested 15 Dec 2026)",
    url: "https://imagetostl.com/convert/file/step/to/stl",
    nofollow: true,
  },
  {
    title:
      "TechDraw AI: STEP converter page with STL download (read and tested 15 Dec 2026)",
    url: "/go/td-step-to-3mf",
    nofollow: true,
  },
  {
    title: "Online 3D Viewer (tested 15 Dec 2026)",
    url: "https://3dviewer.net/",
    nofollow: true,
  },
  {
    title:
      "Online 3D Viewer: user manual, loading models (read 15 Dec 2026)",
    url: "https://3dviewer.net/info/index.html",
    nofollow: true,
  },
  {
    title:
      "GitHub: kovacsv/Online3DViewer, license and libraries (read 15 Dec 2026)",
    url: "https://github.com/kovacsv/Online3DViewer",
  },
  {
    title:
      "Protolabs Network: 3D printing STL files, a step-by-step guide (read 15 Dec 2026)",
    url: "https://www.hubs.com/knowledge-base/3d-printing-stl-files-step-step-guide/",
  },
  {
    title: "GitHub: PrusaSlicer 2.5.0 release notes (read 15 Dec 2026)",
    url: "https://github.com/prusa3d/PrusaSlicer/releases/tag/version_2.5.0",
  },
  {
    title: "Bambu Lab Wiki: STEP format (read 15 Dec 2026)",
    url: "https://wiki.bambulab.com/en/software/bambu-studio/step",
  },
  {
    title:
      "Think Design Make on YouTube: The Difference between an STL file and an STEP file",
    url: "https://www.youtube.com/watch?v=IFkAaaoYcQw",
  },
  {
    title: "MeltFlex AI: home page (used 15 Dec 2026 for the color images)",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "Behance: Saloon by Dillon Hutchins (source images)",
    url: "https://www.behance.net/gallery/238392369/Saloon",
    nofollow: true,
  },
  {
    title: "Behance: TOGL1 Speaker Design by Maanit Singh (source image)",
    url: "https://www.behance.net/gallery/257169437/TOGL1-Speaker-Design",
    nofollow: true,
  },
  {
    title: "Behance: GeekShapes by Ksenya Ilyukhina (source renders)",
    url: "https://www.behance.net/gallery/259208087/GeekShapes-Modular-Board-Game-Accessories",
    nofollow: true,
  },
  {
    title:
      "Behance: BELAZ × NASA mobile nuclear power station by Vadim Sadovski (source render)",
    url: "https://www.behance.net/gallery/256771001/BELAZ-NASA-mobile-nuclear-power-station",
    nofollow: true,
  },
];

const DH = "Source image: Saloon by Dillon Hutchins";
const DH_URL = "https://www.behance.net/gallery/238392369/Saloon";
const MS = "Source image: TOGL1 Speaker Design by Maanit Singh";
const MS_URL =
  "https://www.behance.net/gallery/257169437/TOGL1-Speaker-Design";
const KI = "Source render: GeekShapes by Ksenya Ilyukhina";
const KI_URL =
  "https://www.behance.net/gallery/259208087/GeekShapes-Modular-Board-Game-Accessories";
const VS =
  "Source render: BELAZ × NASA mobile nuclear power station by Vadim Sadovski";
const VS_URL =
  "https://www.behance.net/gallery/256771001/BELAZ-NASA-mobile-nuclear-power-station";

export default function Body() {
  return (
    <>
      <Lead>
        STEP to STL conversion was most accurate on ImageToStl in our 15
        December 2026 test: its meshes stayed within 0.04 mm of the true
        surface on three NIST parts, but your file is uploaded to its server.{" "}
        <Ext href="/go/td-step-to-3mf" nofollow>
          TechDraw AI
        </Ext>{" "}
        converts in the browser with no upload and came second at its finest
        setting (0.05 to 0.11 mm), though its default is too coarse for parts
        over about 200 mm.
      </Lead>
      <P>
        Online 3D Viewer also works without an upload, but it has no quality
        setting and landed between 0.11 and 0.31 mm. All three are free and
        none asked for an account.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>Closest mesh: ImageToStl.</Strong>{" "}
          0.007 to 0.037 mm off
            the true surface, with files 3 to 10 times larger than TechDraw
            AI&apos;s.
          </>,
          <>
            <Strong>No upload: TechDraw AI and Online 3D Viewer.</Strong> We
            watched the network log. Neither sent our file anywhere.
          </>,
          <>
            <Strong>Defaults matter more than the tool.</Strong>{" "}
          TechDraw
            AI&apos;s default was 1.46 mm off on an 800 mm part. Its finest
            setting was 0.11 mm off on the same file.
          </>,
          <>
            <Strong>You may not need to convert.</Strong> PrusaSlicer and
            Bambu Studio open STEP files directly.
          </>,
        ]}
      />

      <H2 id="side-by-side">How do the three converters compare?</H2>
      <P>
        A print shop or machine shop usually meets this job the same way. A
        customer sends a STEP file, and the slicer, the quoting tool or the
        printer wants a mesh. Here is what each tool does with that file.
      </P>
      <Table
        caption="Our hands-on test of 15 December 2026 on three NIST parts, plus each tool's own page read the same day. Gap = largest distance between the STL and the true surface."
        head={["", "ImageToStl", "TechDraw AI", "Online 3D Viewer"]}
        rows={[
          [
            "Where the file goes",
            "Uploaded to a server",
            "Stays in the browser",
            "Stays in the browser",
          ],
          [
            "Largest gap, 3 parts",
            "0.007 to 0.037 mm",
            "0.05 to 0.11 mm (finest), 0.09 to 1.46 mm (default)",
            "0.11 to 0.31 mm",
          ],
          [
            "Quality setting",
            "Low, Medium, High (no effect on our files)",
            "4 chord heights",
            "None",
          ],
          [
            "STL size, 800 mm part",
            "637 KB",
            "221 KB (finest), 86 KB (default)",
            "141 KB",
          ],
          [
            "Stated limits",
            "500 MB, 200 files per batch",
            "No file size limit",
            "None stated",
          ],
          ["Account needed", "No", "No", "No"],
          [
            "Ads and consent wall",
            "Yes, both",
            "No",
            "Yes, both",
          ],
          ["Price", "Free", "Free", "Free, open source"],
        ]}
      />
      <P>
        So the choice is a trade. One tool gives the closest mesh and takes
        your file. Two keep the file on your machine and give a looser mesh,
        one of them with a setting to tighten it.
      </P>

      <H2 id="how-we-tested">How did we test them?</H2>
      <P>
        We ran everything on 15 December 2026 in a clean browser session with
        no logins. We created no accounts, started no trials and paid for
        nothing.
      </P>
      <UL>
        <LI>
          <Strong>The files:</Strong>{" "}
          three geometry-only STEP parts from
          NIST&apos;s MBE PMI test project. A 63 mm ring (FTC-11), a 485 mm
          frame (CTC-03) and an 800 mm plate (CTC-01). NIST says they can be
          used without any restrictions.
        </LI>
        <LI>
          <Strong>The reference:</Strong> we meshed each STEP file ourselves
          with the Open CASCADE kernel at 0.002 mm. A second run of the ring
          at 0.0005 mm differed from it by 0.004 mm at most, so that is our
          measuring floor.
        </LI>
        <LI>
          <Strong>The measurement:</Strong> 30,000 points sampled on each
          STL, and the distance from each point to the reference surface. We
          report the largest gap and the gap that 99% of points stay under.
        </LI>
        <LI>
          <Strong>The rest:</Strong>{" "}
          triangle count, file size, open edges,
          outer dimensions, and the browser&apos;s network log to see where
          the file went.
        </LI>
      </UL>
      <P>
        <Strong>Tested hands-on:</Strong> ImageToStl, TechDraw AI and Online
        3D Viewer. <Strong>Read, not run:</Strong> the PrusaSlicer release
        notes and the Bambu Studio wiki, for the section on skipping the
        conversion.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. TechDraw AI did not win this test on
        accuracy, and the numbers below show where it fell short.
      </Callout>

      <H2 id="results">What did the measurements show?</H2>
      <P>
        ImageToStl was closest on every part. TechDraw AI at its finest
        setting had the second smallest largest gap on every part. Online 3D
        Viewer beat TechDraw AI&apos;s default on the two big parts and lost
        to it on the small ring.
      </P>
      <Figure
        src="/blog/s2s-deviation.webp"
        alt="Dot chart of the largest gap between each STL and the true surface for three NIST parts: ImageToStl 0.037, 0.007 and 0.015 mm; TechDraw AI finest 0.07, 0.054 and 0.11 mm; Online 3D Viewer 0.11, 0.17 and 0.31 mm; TechDraw AI default 0.091, 0.70 and 1.46 mm"
        width={960}
        height={660}
        caption="Our measurements of 15 December 2026. The axis is logarithmic: each step to the right is ten times further from the real part."
      />
      <Table
        caption="Own measurements, 15 December 2026. Gap = distance from the STL to our 0.002 mm reference mesh of the same STEP file, 30,000 sample points per STL."
        head={[
          "Part and tool",
          "Triangles",
          "File size",
          "Largest gap",
          "99% within",
        ]}
        rows={[
          [<Strong key="a">Ring, 63 mm</Strong>, "", "", "", ""],
          ["ImageToStl", "47,624", "2,381 KB", "0.037 mm", "0.009 mm"],
          ["TechDraw AI, finest", "4,612", "231 KB", "0.070 mm", "0.065 mm"],
          ["TechDraw AI, default", "1,536", "77 KB", "0.091 mm", "0.075 mm"],
          ["Online 3D Viewer", "5,518", "276 KB", "0.108 mm", "0.028 mm"],
          [<Strong key="b">Frame, 485 mm</Strong>, "", "", "", ""],
          ["ImageToStl", "13,694", "685 KB", "0.007 mm", "0.002 mm"],
          ["TechDraw AI, finest", "4,682", "234 KB", "0.054 mm", "0.017 mm"],
          ["Online 3D Viewer", "3,226", "161 KB", "0.166 mm", "0.051 mm"],
          ["TechDraw AI, default", "1,848", "92 KB", "0.696 mm", "0.206 mm"],
          [<Strong key="c">Plate, 800 mm</Strong>, "", "", "", ""],
          ["ImageToStl", "12,746", "637 KB", "0.015 mm", "0.014 mm"],
          ["TechDraw AI, finest", "4,426", "221 KB", "0.107 mm", "0.104 mm"],
          ["Online 3D Viewer", "2,828", "141 KB", "0.314 mm", "0.307 mm"],
          ["TechDraw AI, default", "1,722", "86 KB", "1.464 mm", "0.424 mm"],
        ]}
      />
      <P>
        Two honest footnotes. On the ring, Online 3D Viewer was closer than
        TechDraw AI over 99% of the surface (0.028 mm against 0.065 mm), even
        though its worst spot was further out. And ImageToStl&apos;s 0.007 mm
        on the frame is close to our measuring floor.
      </P>
      <Figure
        src="/blog/s2s-corner.webp"
        alt="Four wireframe panels of one rounded corner of the 800 mm NIST plate seen from above: TechDraw AI default (1,722 triangles, 1.46 mm off) with few long edges on the arc, Online 3D Viewer (2,828, 0.31 mm) and TechDraw AI finest (4,426, 0.11 mm) with more, and ImageToStl (12,746, 0.015 mm) with edges so dense they merge"
        width={1000}
        height={1040}
        caption="The same corner of the same part from each download, drawn from the STL files. Fewer lines on the curve means longer flat facets on the print."
      />
      <H3>What stayed the same in all three</H3>
      <UL>
        <LI>
          <Strong>Size.</Strong> Every STL of the plate measured 800 by 450
          by 150 mm. Nothing was scaled or flipped to inches.
        </LI>
        <LI>
          <Strong>Closed meshes.</Strong> The ring and the frame came out
          watertight from all three tools, at every setting.
        </LI>
        <LI>
          <Strong>One shared flaw.</Strong>{" "}
          The plate had the same 2 open
          edges in every download and in our own reference. That is the
          source file: NIST&apos;s README warns the files are not error
          free.
        </LI>
      </UL>

      <H2 id="imagetostl">ImageToStl: the closest mesh, on its server</H2>
      <P>
        ImageToStl is a converter site with a long list of formats. You pick
        the file, press Convert, and a download link appears. Ours appeared
        about two seconds after the click for each part. The download is a
        ZIP holding the STL and a readme.
      </P>
      <Figure
        src="/blog/s2s-imagetostl.webp"
        alt="ImageToStl result screen showing the converted NIST plate in a 3D preview with Download, Delete, Convert Another, Feedback and Play buttons"
        width={1400}
        height={580}
        caption="ImageToStl after converting the 800 mm plate on 15 December 2026. Our screenshot, cropped to the tool; the page around it carries ads."
      />
      <P>
        The accuracy is the reason to use it. 0.015 mm on an 800 mm part is
        about one hundredth of TechDraw AI&apos;s default and one seventh of
        its finest setting. The price is file size: its ring STL was 2,381
        KB against 231 KB.
      </P>
      <H3>What to know before you upload</H3>
      <UL>
        <LI>
          <Strong>The file leaves your machine.</Strong>{" "}
          The page says the
          file &quot;will be uploaded to our server&quot;. In the network log
          ours was posted to a host named s1.senseidownload.com.
        </LI>
        <LI>
          <Strong>Retention.</Strong> Its FAQ says it does not store the STEP
          file and that the STL is deleted 4 hours after upload. There is a
          Delete button on the result screen.
        </LI>
        <LI>
          <Strong>The Resolution option did nothing for us.</Strong> Its FAQ
          says Low, Medium or High controls curve quality. We ran the plate
          at all three and the frame at two. The STL files were identical,
          byte for byte.
        </LI>
        <LI>
          <Strong>Ads and consent.</Strong> From our EU connection the site
          opened with a consent dialog naming 211 partners. We declined
          through its options screen and the tool still worked.
        </LI>
      </UL>
      <P>
        The limits are generous: 500 MB per file and up to 200 files in one
        batch, both from its own page. For a shop with a folder of
        non-confidential parts, that batch mode is a real time saver.
      </P>

      <H2 id="techdraw">TechDraw AI: no upload, four settings</H2>
      <P>
        TechDraw AI&apos;s STEP page is built around 3MF, with Download STL
        and Download OBJ beside it. The file is read in the browser tab by
        Open CASCADE, the same kernel FreeCAD uses, compiled to run in the
        page.
      </P>
      <Figure
        src="/blog/s2s-techdraw.webp"
        alt="TechDraw AI converter showing the NIST ring at 4,612 triangles and 63.0 by 63.0 by 3.0 mm, with chord height options 0.2, 0.1, 0.05 and 0.02 mm and buttons Download 3MF, Download STL and Download OBJ"
        width={1400}
        height={1187}
        caption="TechDraw AI with the 63 mm ring at its finest setting on 15 December 2026. Our screenshot."
      />
      <P>
        We checked the no-upload claim. The network log showed the page
        fetching its conversion engine and an analytics ping. No request
        carried our file. The page says you can go offline once it has
        loaded, which fits what we saw.
      </P>
      <P>
        The weak point is the default. The page labels its settings as chord
        heights in millimeters, and the default is 0.1 mm. On our parts the
        measured gap did not match the label once the part got big.
      </P>
      <Table
        caption="TechDraw AI's four settings on our three parts: largest measured gap (triangle count). Own measurements, 15 December 2026."
        head={["Setting label", "Ring, 63 mm", "Frame, 485 mm", "Plate, 800 mm"]}
        rows={[
          ["0.2 mm", "0.157 mm (1,152)", "1.060 mm (1,328)", "3.254 mm (1,162)"],
          [
            "0.1 mm (default)",
            "0.091 mm (1,536)",
            "0.696 mm (1,848)",
            "1.464 mm (1,722)",
          ],
          ["0.05 mm", "0.073 mm (2,880)", "0.181 mm (2,916)", "0.380 mm (2,802)"],
          ["0.02 mm", "0.070 mm (4,612)", "0.054 mm (4,682)", "0.107 mm (4,426)"],
        ]}
      />
      <P>
        Read the table by column. On the 63 mm ring the default held its
        label: 0.091 mm. On the 800 mm plate the same setting was 1.46 mm
        off, about 15 times the label. The setting behaves as if it scales
        with the size of the part.
      </P>
      <P>
        To be fair to the tool, its own page says the 0.1 mm default suits
        parts &quot;under about 200 mm&quot;. Our numbers agree with that
        limit. They do not agree with reading the labels as a guaranteed
        maximum.
      </P>
      <Callout>
        <Strong>Our rule after this test:</Strong> in TechDraw AI, pick 0.02
        mm for anything larger than your hand. The file stays small (221 KB
        for the plate) and the gap drops from 1.46 mm to 0.11 mm.
      </Callout>
      <P>
        Small rounded edges are the other limit. The ring has 1.5 mm rounds,
        and no setting got below 0.07 mm on that part. ImageToStl reached
        0.037 mm on it with ten times the triangles.
      </P>

      <H2 id="online-3d-viewer">Online 3D Viewer: open source, no knobs</H2>
      <P>
        Online 3D Viewer is a free, open source viewer under the MIT license
        that also exports. You drop the STEP file in, open Export, choose
        Stereolithography Binary and save. Its manual says a local model
        &quot;won&apos;t be uploaded to any web server&quot;.
      </P>
      <Figure
        src="/blog/s2s-online-3d-viewer.webp"
        alt="Online 3D Viewer with the NIST plate loaded, the Export dialog set to Stereolithography Binary, and a details panel showing 3,008 vertices, 2,828 triangles, unit millimeter and size 800.00 by 450.00 by 150.00"
        width={1400}
        height={614}
        caption="Online 3D Viewer's export dialog with the 800 mm plate on 15 December 2026. Our screenshot."
      />
      <P>
        The network log agreed with the manual. The page loaded the same
        Open CASCADE reader that TechDraw AI uses, plus analytics and ad
        requests.
        We saw no request with our file in it.
      </P>
      <P>
        There is no quality control at all. You get one mesh per file: 2,828
        triangles and a 0.31 mm gap on the plate. That is better than
        TechDraw AI&apos;s default on big parts and worse than its finest
        setting on every part.
      </P>
      <P>
        What it adds is everything around the export. It shows vertex and
        triangle counts, the unit and the size, and it has a measure tool.
        Like ImageToStl, it opened with a 211 partner consent dialog on our
        connection.
      </P>

      <H2 id="how-accurate">How accurate does an STL need to be?</H2>
      <P>
        Less than a CAD user fears and more than most defaults give. The
        clearest published rule we found is from Protolabs Network: set the
        chord height to 1/20th of the layer thickness, and never below 0.001
        mm.
      </P>
      <P>
        For a 0.2 mm layer that is 0.01 mm by our math. Against that bar,
        ImageToStl passed on the frame (0.007 mm) and nearly passed on the
        plate (0.015 mm). Nothing passed on the ring, where the small rounds
        are hard to mesh.
      </P>
      <P>
        Protolabs Network also warns about the other direction. Past a
        certain point more triangles bring no benefit and only make the file
        harder to handle. So do not chase zeros. Decide what the part needs.
      </P>
      <UL>
        <LI>
          <Strong>Brackets, jigs, covers:</Strong> flat faces convert
          exactly, so only the curves carry a gap. Any tool here is a fair
          start at its best setting.
        </LI>
        <LI>
          <Strong>Bores, press fits, mating curves:</Strong> this is where a
          gap like our 1.46 mm matters. Use the tightest mesh you can get, or
          skip the mesh (next section).
        </LI>
        <LI>
          <Strong>Visible curved surfaces:</Strong> Protolabs Network notes
          that a low resolution leaves visible triangles on the printed
          surface. If the customer will look at it, mesh it fine.
        </LI>
      </UL>
      <VideoEmbed
        id="IFkAaaoYcQw"
        title="The Difference between an STL file and an STEP file."
        caption="Think Design Make on the two formats. Useful background if a customer asks why you want their STEP file and not an STL."
      />

      <H2 id="skip-it">Do you need to convert at all?</H2>
      <P>
        Sometimes no. ImageToStl&apos;s page says slicer software
        &quot;cannot usually open STEP files&quot;. That was true for years.
        It is less true now.
      </P>
      <UL>
        <LI>
          <Strong>PrusaSlicer:</Strong> the 2.5.0 release notes list STEP
          file import among the new features.
        </LI>
        <LI>
          <Strong>Bambu Studio:</Strong> its wiki says you can drag the STEP
          file in directly, and that import quality is set by two values,
          linear deflection and angle deflection.
        </LI>
      </UL>
      <P>
        If your slicer reads STEP, let it. It meshes at its own tolerance
        and you skip a step where accuracy can leak. We did not run the
        slicers in this test, so we have no gap numbers for them.
      </P>
      <P>
        You still need an STL when the machine software wants one, when a
        quoting tool only takes meshes, or when the customer asks for it
        back. If the mesh then turns out broken, our{" "}
        <Internal href="/blog/best-stl-repair-software">
          STL repair software
        </Internal>{" "}
        test covers the fix.
      </P>

      <H2 id="which-one">Which converter fits which job?</H2>
      <Table
        caption="Our picks from the test of 15 December 2026. They follow from the measurements above, not from who makes the tool."
        head={["Your situation", "Use", "Why"]}
        rows={[
          [
            "Large part, accuracy first, nothing confidential",
            "ImageToStl",
            "0.007 to 0.037 mm in our test",
          ],
          [
            "Customer file under NDA",
            "TechDraw AI at 0.02 mm",
            "No upload, 0.05 to 0.11 mm",
          ],
          [
            "Small part, quick quote",
            "TechDraw AI or Online 3D Viewer",
            "Both near 0.1 mm on the 63 mm ring",
          ],
          [
            "A folder of parts at once",
            "ImageToStl",
            "Batch of up to 200 files",
          ],
          [
            "You want to inspect and measure first",
            "Online 3D Viewer",
            "Counts, size, unit and a measure tool",
          ],
          [
            "Your slicer opens STEP",
            "No converter",
            "PrusaSlicer 2.5.0 and Bambu Studio import it",
          ],
        ]}
      />
      <P>
        One gap in our test: all three parts were single solids. For
        assemblies, see our{" "}
        <Internal href="/blog/best-step-to-3mf-converter">
          STEP to 3MF converter
        </Internal>{" "}
        test, where we ran an 18 solid assembly and 3MF kept the parts
        apart.
      </P>

      <H2 id="color">How do you show the customer the color before you print?</H2>
      <P>
        The mesh settles shape and size. The customer&apos;s next question is
        usually color, and a test print per color is slow. A picture is
        faster.
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on images of 3D printed products
        by designers on Behance. Each request asked for one change of
        filament color. We sent 8 and kept 7. One came back with the lamp&apos;s
        shape altered, so we dropped it.
      </P>
      <Figure
        src="/blog/s2s-lamp-terracotta.webp"
        alt="A wavy 3D printed lamp shade recolored from white to terracotta orange, glowing, on a grey base against a beige wall"
        width={1024}
        height={1024}
        caption="Asked: the white shade in terracotta PLA, still lit. Got it; the grey base ring and cable stayed."
        credit={DH}
        creditUrl={DH_URL}
      />
      <Figure
        src="/blog/s2s-lamp-sage.webp"
        alt="A pleated 3D printed lamp shade recolored from white to translucent green, glowing from inside"
        width={1024}
        height={1024}
        caption="Asked: the pleated shade in sage green PETG. It came back a deeper olive than sage. Usable, but name the filament to the customer."
        credit={DH}
        creditUrl={DH_URL}
      />
      <Figure
        src="/blog/s2s-lamp-blue.webp"
        alt="A ribbed 3D printed table lamp recolored from cream to sky blue on a wooden table beside a stack of books"
        width={1024}
        height={1024}
        caption="Asked: shade and base in sky blue PLA. Got it; the table, books and print lines stayed."
        credit={DH}
        creditUrl={DH_URL}
      />
      <Figure
        src="/blog/s2s-speaker-orange.webp"
        alt="Flat lay of 3D printed speaker housing parts recolored from white to bright orange, beside two black speaker drivers and a grey electronics block"
        width={1200}
        height={675}
        caption="Asked: every white printed part in orange PETG. All of them changed; the drivers, wires and electronics block were left alone."
        credit={MS}
        creditUrl={MS_URL}
      />
      <Figure
        src="/blog/s2s-clamp-red.webp"
        alt="A ring-shaped table edge clamp with a ribbed thumb screw, recolored from beige to glossy red"
        width={1160}
        height={864}
        caption="Asked: the beige clamp and thumb screw in glossy red. Got it; the shape and the shadows stayed."
        credit={KI}
        creditUrl={KI_URL}
      />
      <Figure
        src="/blog/s2s-clips-yellow.webp"
        alt="A grey board on corner clips and legs with hexagonal trays, all recolored from blue to yellow, with a coffee cup in a holder"
        width={1160}
        height={864}
        caption="Asked: the blue clips, legs and trays in yellow, cup holder kept beige. Got all of it; the cup and board stayed."
        credit={KI}
        creditUrl={KI_URL}
      />
      <Figure
        src="/blog/s2s-model-yellow.webp"
        alt="A scale model of a six-wheeled concept haul vehicle with its body recolored from light grey to a muted yellow, with glowing orange panels on top"
        width={1200}
        height={753}
        caption="Asked: the grey body of this model in mining yellow. It came back a muted sand yellow; wheels and glowing panels stayed."
        credit={VS}
        creditUrl={VS_URL}
      />
      <P>
        The limits matter. MeltFlex AI edits a picture. It cannot open a STEP
        or STL file, keeps nothing to scale, and does not know which
        filaments you stock. Agree the color with it; print from the mesh.
      </P>
      <P>
        If those customers reach you by phone while you are at the printers,
        our guide to an{" "}
        <Internal href="/blog/answering-service-for-small-business">
          answering service for small business
        </Internal>{" "}
        covers who picks up.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
