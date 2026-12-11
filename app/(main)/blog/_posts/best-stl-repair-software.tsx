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
  slug: "best-stl-repair-software",
  title: "STL Repair Software: 7 Best for 3D Print Shops (Tested 2026)",
  description:
    "Seven STL repair software picks for 3D print shops. We broke one STL on purpose, ran it through the free tools on 7 Dec 2026 and checked every result.",
  date: "2026-12-07",
  updated: "2026-12-07",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-stl-repair-software-collage.webp",
  ogImage: "/blog/best-stl-repair-software-og.jpg",
  heroAlt:
    "Four screens from our STL repair test: TechDraw AI's before and after fault table, Tripo's repaired file passing its solid check, Formware's repair log, and Tripo's checker counting 495 crossing face pairs in a patched file",
  heroWidth: 1600,
  heroHeight: 900,
  keywords: [
    "stl repair software",
    "best stl repair software",
    "stl repair tool",
    "free stl repair",
    "stl file repair for 3d printing",
    "repair stl online",
    "stl fixer",
    "mesh repair software",
  ],
  sections: [
    { id: "what-it-fixes", title: "What STL repair software fixes" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "test-results", title: "Test 1: seven faults in one file" },
    { id: "big-hole", title: "Test 2: a whole face missing" },
    { id: "ranking", title: "The 7 tools, one by one" },
    { id: "workflow", title: "A repair routine for incoming files" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI STL Repair",
      description:
        "Best for print shops that check customer files every day: free, no account, no file size limit, and the file never leaves the browser. Fixed every fault in our first test. On a whole missing face it closed the file with overlapping patches.",
    },
    {
      name: "Formware Online STL Repair",
      description:
        "Best free fixer for large holes: it rebuilt a whole missing face cleanly in our test. The file is uploaded to Formware's servers, with a 50 MB limit.",
      url: "https://www.formware.co/OnlineStlRepair",
    },
    {
      name: "Tripo STL Repair",
      description:
        "Best cautious free checker: repairs only within safety limits, then rechecks the result and counts crossing faces. Left our big hole open instead of guessing.",
      url: "https://www.tripo3d.ai/3d-tools/stl-repair",
    },
    {
      name: "Materialise Magics",
      description:
        "Best for industrial print bureaus that prepare whole builds: mesh and CAD repair plus build preparation. Windows only, annual licences, no public price.",
      url: "https://www.materialise.com/en/industrial/software/magics-data-build-preparation",
    },
    {
      name: "Autodesk Fusion with Netfabb",
      description:
        "Best for Windows shops already on Autodesk that need repair plus build preparation for many printers. $5,475 a year for one user on the US page.",
      url: "https://www.autodesk.com/products/netfabb/overview",
    },
    {
      name: "MeshInspector",
      description:
        "Best for hand repair of scans on Windows, macOS or Linux. Manual tools free; one-click Mesh Healer in the $300 a year Makers plan.",
      url: "https://meshinspector.com/pricing/",
    },
    {
      name: "PrusaSlicer or OrcaSlicer",
      description:
        "Best as the last line of defense: free slicers that repair small faults on import. Not a substitute for a real check on a paid job.",
      url: "https://www.prusa3d.com/p/prusaslicer/",
    },
  ],
  faqs: [
    {
      q: "What is the best STL repair software for a 3D print shop?",
      a: "For daily intake of customer files, TechDraw AI's STL Repair is our pick: free, no account, and it fixed every fault in our first test without uploading the file. For a big missing surface, Formware's free online fixer did the cleanest job. Industrial bureaus that prepare full builds should look at Materialise Magics or Autodesk Fusion with Netfabb.",
    },
    {
      q: "Is there free STL repair software that does not upload my file?",
      a: "Yes. TechDraw AI's STL Repair and Tripo's STL Repair both read the file inside your browser tab, and MeshInspector's free web tool says the same. Formware's free online fixer does upload the file to its servers and deletes it after download or after 6 hours.",
    },
    {
      q: "Can STL repair software fix any broken file?",
      a: "No. Holes, flipped faces, duplicate and zero-area triangles are routine. A large missing surface is not: in our test one tool covered it with overlapping patches, one refused, and one rebuilt it. When a tool cannot know what the missing shape was, the fix belongs in the original CAD model.",
    },
    {
      q: "Does my slicer repair STL files on its own?",
      a: "Partly. Prusa says PrusaSlicer repairs models automatically to a certain degree, and OrcaSlicer has a Fix Model command on Windows, macOS and Linux. PrusaSlicer's Fix by Netfabb option uses Microsoft's APIs and works on Windows only. For a paid job, check the file in a repair tool first.",
    },
    {
      q: "What does watertight or manifold mean for an STL?",
      a: "Every edge of the surface is shared by exactly two triangles, so the part has a clear inside and outside. An edge with one triangle is the rim of a hole. An edge with three or more is non-manifold. Slicers need a watertight file to know where to put material.",
    },
    {
      q: "How much does professional STL repair software cost?",
      a: "On 7 December 2026, Autodesk's US page showed Fusion with Netfabb at $5,475 a year for one user. MeshInspector's Makers plan is $300 per user a year and Professional is $790. Materialise sells Magics as annual licences without a public price.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: STL Repair tool and FAQ (tested 7 Dec 2026)",
    url: "/go/td-stl-repair",
    nofollow: true,
  },
  {
    title: "Formware: free online STL repair (tested 7 Dec 2026)",
    url: "https://www.formware.co/OnlineStlRepair",
  },
  {
    title: "Tripo AI: STL Repair, free online fixer (tested 7 Dec 2026)",
    url: "https://www.tripo3d.ai/3d-tools/stl-repair",
  },
  {
    title: "Materialise: Magics data and build preparation (read 7 Dec 2026)",
    url: "https://www.materialise.com/en/industrial/software/magics-data-build-preparation",
  },
  {
    title: "Materialise: Magics licensing (read 7 Dec 2026)",
    url: "https://www.materialise.com/en/industrial/software/magics-data-build-preparation/licensing",
  },
  {
    title: "Autodesk: Netfabb overview (read 7 Dec 2026)",
    url: "https://www.autodesk.com/products/netfabb/overview",
  },
  {
    title: "Autodesk: buy Fusion with Netfabb, US prices (read 7 Dec 2026)",
    url: "https://www.autodesk.com/products/netfabb/buy",
  },
  {
    title: "Autodesk Help: Netfabb editions and Netfabb Basic (read 7 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2026/ENU/NETF/files/GUID-E48353B3-E8BE-4D1C-8C2E-E207DAA32CBE.htm",
  },
  {
    title: "MeshInspector: free online STL repair (read 7 Dec 2026)",
    url: "https://meshinspector.com/feature/stl-file-repair/",
  },
  {
    title: "MeshInspector: pricing (read 7 Dec 2026)",
    url: "https://meshinspector.com/pricing/",
  },
  {
    title: "Prusa: PrusaSlicer download page (read 7 Dec 2026)",
    url: "https://www.prusa3d.com/p/prusaslicer/",
  },
  {
    title: "Prusa Knowledge Base: corrupted 3D models for printing (read 7 Dec 2026)",
    url: "https://help.prusa3d.com/article/corrupted-3d-models-for-printing_2205",
  },
  {
    title: "OrcaSlicer wiki: STL transformation and Fix Model (read 7 Dec 2026)",
    url: "https://www.orcaslicer.com/wiki/print_prepare/prepare_stl_transformation",
  },
  {
    title: "Bambu Lab wiki: Fix model in Bambu Studio (read 7 Dec 2026)",
    url: "https://wiki.bambulab.com/en/software/bambu-studio/fix-model",
  },
  {
    title: "Microsoft Learn: deprecated Windows features, 3D Builder (read 7 Dec 2026)",
    url: "https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features",
  },
  {
    title: "Autodesk Marketplace: Meshmixer (read 7 Dec 2026)",
    url: "https://marketplace.autodesk.com/apps/2e40e347-0369-4603-b83f-ecab324aed0f",
  },
  {
    title: "All3DP on YouTube: free STL repair tools for models your slicer can't fix",
    url: "https://www.youtube.com/watch?v=zSzea4V2Fig",
  },
];

export default function Body() {
  return (
    <>
      <Lead>
        STL repair software for a 3D print shop has to close holes, turn
        flipped faces the right way and clear junk triangles without changing
        the part. In our 7 December 2026 test the best free pick was{" "}
        <Ext href="/go/td-stl-repair" nofollow>
          TechDraw AI
        </Ext>
        &apos;s STL Repair, which fixed every fault it reported in our broken file
        inside the browser, though on a whole missing face it closed the part with
        overlapping patches.
      </Lead>
      <P>
        For that harder case, Formware&apos;s free online fixer did the cleanest
        job, and Tripo&apos;s free tool is the most cautious. Bureaus that
        prepare full industrial builds should look at Materialise Magics or
        Autodesk Fusion with Netfabb.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is our pick for daily intake.</Strong> Free, no
            account, no file size limit, and the file never leaves your
            computer. Its repair log matched exactly what we had broken.
          </>,
          <>
            <Strong>Formware rebuilt a missing face best.</Strong> It is free,
            but your customer&apos;s file goes to its servers, with a 50 MB
            limit.
          </>,
          <>
            <Strong>Tripo refuses to guess.</Strong> It fixed the routine
            faults, rechecked its own result, and left a big hole open rather
            than cover it.
          </>,
          <>
            <Strong>Paid suites are for build preparation.</Strong> Fusion with
            Netfabb is $5,475 a year for one user on Autodesk&apos;s US page.
            Magics has no public price. Both run on Windows only.
          </>,
          <>
            <Strong>Always check the result.</Strong> A watertight file is not
            the same as the right shape. Look at the part before you print it.
          </>,
        ]}
      />

      <H2 id="what-it-fixes">What does STL repair software actually fix?</H2>
      <P>
        An STL file is only a list of triangles. It stores no units, no
        history and no record of which triangles touch. When an export goes
        wrong, the slicer gets a surface with gaps and has to guess where the
        plastic goes.
      </P>
      <P>
        These are the faults that turn up in customer files, and what each one
        does to a print:
      </P>
      <UL>
        <LI>
          <Strong>Holes and open edges.</Strong> The surface does not enclose a
          solid. Walls go missing or the slicer refuses the file.
        </LI>
        <LI>
          <Strong>Flipped faces.</Strong> Triangles disagree about which side
          is outside. They show as black patches and can invert slicer regions.
        </LI>
        <LI>
          <Strong>Duplicate and zero-area triangles.</Strong> Junk from export.
          They make healthy edges look non-manifold.
        </LI>
        <LI>
          <Strong>Non-manifold edges.</Strong> Three or more triangles on one
          edge. Slicers read them unpredictably.
        </LI>
        <LI>
          <Strong>Loose fragments.</Strong> Small separate pieces that may be
          junk, or may be a real second part.
        </LI>
        <LI>
          <Strong>Self-intersections.</Strong> Faces that pass through each
          other. Some tools fix them, some only count them.
        </LI>
      </UL>
      <P>
        For a print shop the risk is money: a failed overnight print, a
        reprint, or a quote based on a wrong volume. So we judged each tool on
        the file it gave back, not on its feature list.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We modeled a simple bushing: a ring 40 mm across, with a 16 mm bore,
        12 mm tall. The clean file has 768 triangles and a volume of 12,657.9
        mm³. Then we broke it on purpose, so we knew the right answer.
      </P>
      <Figure
        src="/blog/stl-test-file.webp"
        alt="Our broken test file in TechDraw AI's viewer: a gray ring 66.3 by 40 by 12 mm with a small loose fragment floating to its right"
        width={1400}
        height={833}
        caption="Test file 1 in TechDraw AI's viewer: the ring, a missing sliver on the top face, and a loose fragment to the right."
      />
      <UL>
        <LI>
          <Strong>Test 1, seven faults:</Strong> 6 triangles deleted (6
          holes), 20 triangles flipped, 10 duplicated, 4 zero-area triangles
          added, and one loose fragment of 20 triangles.
        </LI>
        <LI>
          <Strong>Test 2, a whole face missing:</Strong> all 192 triangles of
          the top face deleted, leaving two open rims around the ring.
        </LI>
      </UL>
      <P>
        <Strong>Tested hands-on:</Strong> TechDraw AI STL Repair, Formware
        Online STL Repair and Tripo STL Repair, all free with no account. We
        downloaded every repaired file and checked it ourselves with the open
        source trimesh library: open edges, consistent normals, volume, and a
        cross-section just below the top.
      </P>
      <P>
        <Strong>Reviewed from public pages:</Strong> Materialise Magics,
        Autodesk Fusion with Netfabb, MeshInspector, PrusaSlicer and
        OrcaSlicer. The paid tools need a license or a trial account, and we do
        not create accounts or start trials for reviews. We read their product
        and pricing pages the same day.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI is made by the publisher of
        this site. We report where it lost below. Prices are the ones each
        vendor showed us on 7 December 2026.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices and limits from each vendor's own page, checked 7 December 2026"
        head={["#", "Tool", "Best for", "Price checked 7 Dec 2026", "File leaves your computer?", "Runs on", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI STL Repair", "Daily intake of customer files", "Free, no account", "No", "Browser", "Yes"],
          ["2", "Formware Online STL Repair", "Large holes", "Free; API from 100 EUR a month", "Yes, deleted after download or 6 hours", "Browser", "Yes"],
          ["3", "Tripo STL Repair", "Cautious checks with a recheck", "Free, no sign-up", "No", "Browser", "Yes"],
          ["4", "Materialise Magics", "Industrial build preparation", "Annual licences, no public price", "No, desktop", "Windows 64-bit", "No"],
          ["5", "Autodesk Fusion with Netfabb", "Autodesk shops, many printers", "$5,475/yr for 1 user ($457/mo, paid annually)", "No, desktop", "Windows", "No"],
          ["6", "MeshInspector", "Hand repair of scans", "$0 manual; $300/yr Makers; $790/yr Professional", "No for STL in the web tool", "Windows, macOS, Linux, browser", "No"],
          ["7", "PrusaSlicer or OrcaSlicer", "Last check at slicing", "Free", "No (Fix by Netfabb: Microsoft API)", "Windows, macOS, Linux", "No"],
        ]}
      />
      <P>
        The three free browser tools were the only ones we could run without an
        account, so they carry the test below. File limits: TechDraw AI says
        none, Tripo says up to 100 MB, and Formware&apos;s uploader stops at 50
        MB.
      </P>

      <H2 id="test-results">Test 1: which tool fixed all seven faults?</H2>
      <P>
        All three free tools returned a watertight file with consistent
        normals. The differences were in how they reported the damage and what
        they changed to fix it.
      </P>
      <Table
        caption="Our test, 7 December 2026. Fault counts as each tool reported them; the last three columns are our own trimesh check of the downloaded file. Clean part volume: 12,657.9 mm³"
        head={["Tool", "What it reported", "What it says it did", "Open edges after", "Main part volume after", "Loose fragment"]}
        rows={[
          ["TechDraw AI", "14 holes, 22 open edges, 53 flipped faces, 2 inside-out shells, 4 bad and 10 duplicate triangles, 34 non-manifold edges", "Removed 4 bad and 10 duplicate triangles, turned 20, filled 6 holes", "0", "12,657.9 mm³", "Kept"],
          ["Formware", "18 naked edges, 6 planar holes, 30 non-manifold edges, 90 inverted normals, 20 duplicate and 4 degenerate faces", "Repaired in 298 ms; 792 to 788 triangles", "0", "12,657.7 mm³", "Kept (reported 0 disjoint shells)"],
          ["Tripo", "22 boundary edges in 4 loops, 53 inconsistent normal edges, 4 degenerate and 10 duplicate faces, 34 non-manifold edges, 10 crossing face pairs", "Removed 14 faces, added 6, flipped 355; passes every solid check", "0", "12,657.9 mm³", "Kept, on purpose"],
        ]}
      />
      <P>
        TechDraw AI&apos;s repair log is the one a shop can trust at a glance.
        We deleted 6 triangles and flipped 20, and it reported filling exactly
        6 holes and turning exactly 20 triangles. The raw counts before repair
        look higher because one broken triangle touches several edges.
      </P>
      <Figure
        src="/blog/stl-td-before-after.webp"
        alt="TechDraw AI STL Repair report: seven kinds of fault found, before and after columns, every fault row going to zero, separate shells from 16 to 2"
        width={1200}
        height={803}
        caption="TechDraw AI after repair: every fault row at 0. The 2 shells left are the ring and the loose fragment."
      />
      <P>
        All three kept the loose fragment. That is a fair default, since some
        files really are two parts. TechDraw AI has a &quot;Delete loose
        fragments&quot; option for pieces under 2% of the model&apos;s size; we
        ticked it, and our fragment was still kept, so remove junk like that
        yourself.
      </P>
      <P>
        Formware&apos;s log said 0 disjoint shells, but the file it returned
        still had our fragment as a second shell. It is a small thing, but it
        is the kind of count a shop relies on.
      </P>

      <H2 id="big-hole">Test 2: what happens when a whole face is missing?</H2>
      <P>
        This is the case that separates the tools. Our second file had no top
        face at all, so the top of the ring was two open rims: one around the
        outside and one around the bore.
      </P>
      <Table
        caption="Our test, 7 December 2026. Crossing face pairs counted by Tripo's checker on each downloaded file; volume and slice area from our trimesh check. Clean part: 12,657.9 mm³ and a 1,054.8 mm² ring at 5.9 mm"
        head={["Tool", "Result", "Open edges after", "Crossing face pairs", "Volume after", "Slice at 5.9 mm"]}
        rows={[
          ["TechDraw AI", "Filled 2 holes, one patch per rim", "0", "495", "12,657.9 mm³", "Ring, 1,054.8 mm²"],
          ["Formware", "Rebuilt the ring-shaped top in 1,824 ms; 576 to 1,184 triangles", "0", "0", "12,655.6 mm³", "Ring, 1,054.8 mm²"],
          ["Tripo", "No safe repair was applied; suggests rebuilding the model", "192", "Not applicable", "Open file", "Not applicable"],
        ]}
      />
      <P>
        Formware got it right. It built a new ring-shaped top with nothing over
        the bore, and the volume came within 0.02% of the clean part.
      </P>
      <P>
        TechDraw AI filled each rim with a fan of triangles from its center.
        The outer patch spans the bore and the inner patch cancels it out, so
        the volume is exact and a slice just below the top is the right ring.
        But the two patches overlap.
      </P>
      <Figure
        src="/blog/stl-tripo-checks-techdraw.webp"
        alt="Tripo STL Repair checking TechDraw AI's repaired file: no open boundary found, but the preview shows the bore covered and the checker lists crossing faces"
        width={1440}
        height={748}
        caption="We loaded TechDraw AI's test 2 result into Tripo's checker: no open edges, but 495 crossing face pairs, and Tripo's viewer drew the bore as covered."
      />
      <P>
        TechDraw AI&apos;s own FAQ says very large rims are left open rather
        than covered. Ours was covered, so do not rely on that. It does warn
        that &quot;a patch across a big opening will look like a patch&quot;,
        and its report lists self-intersections as something it does not check.
      </P>
      <Figure
        src="/blog/stl-tripo-refused.webp"
        alt="Tripo STL Repair on the open top bushing: no safe repair was applied, before and after table with 192 boundary edges unchanged"
        width={1440}
        height={748}
        caption="Tripo on test 2: no safe repair was applied, 192 open edges unchanged. Honest, but the file is still broken."
      />
      <P>
        Tripo refused, which is honest. Its page says holes smaller than about
        a third of the model&apos;s diagonal are filled. Ours was bigger, so it
        left the file as it was and pointed to a rebuild.
      </P>

      <H2 id="ranking">The 7 tools, one by one</H2>

      <H3>1. TechDraw AI STL Repair: best for daily intake of customer files</H3>
      <Figure
        src="/blog/stl-td-report.webp"
        alt="TechDraw AI STL Repair fault report before repair: holes 14, open edges 22, flipped faces 53, inside-out shells 2, bad triangles 4, duplicate triangles 10, non-manifold edges 34"
        width={1200}
        height={768}
        caption="TechDraw AI's report before anything is changed. Each row explains what that fault does to a print."
      />
      <P>
        Best for: a print shop that checks every incoming file and cannot send
        customer parts to someone else&apos;s server. Its FAQ puts it plainly:
        &quot;For a client&apos;s part under NDA that is the difference between
        usable and not.&quot;
      </P>
      <UL>
        <LI>
          <Strong>Local:</Strong> the file is read in the browser tab and
          never uploaded. The page says it keeps working offline once loaded.
        </LI>
        <LI>
          <Strong>Free:</Strong> no account, no watermark and no file size
          limit, per its FAQ.
        </LI>
        <LI>
          <Strong>Report first:</Strong> every fault is counted before
          anything changes, then shown as before and after.
        </LI>
        <LI>
          <Strong>Output:</Strong> STL, 3MF or OBJ.
        </LI>
      </UL>
      <Figure
        src="/blog/stl-td-what-it-did.webp"
        alt="TechDraw AI repair summary: removed 4 zero-area and 10 duplicate triangles, turned 20 triangles, filled 6 holes, a note that self-intersections are not checked, and download buttons for STL, 3MF and OBJ"
        width={1200}
        height={616}
        caption="What TechDraw AI says it did, and what it did not do: self-intersections are not checked."
      />
      <P>
        The limits are real. It does not check or fix self-intersections. Its
        hole filler is a simple fan, which closed our big opening with
        overlapping patches. For a missing surface, use Formware or fix the
        CAD model.
      </P>
      <P>
        The wider reason a shop might keep it open: the same site turns a
        customer&apos;s sketch or text into a model with{" "}
        <Ext href="/go/td-text-to-stl" nofollow>
          text to STL
        </Ext>{" "}
        and a 2D outline into a solid with{" "}
        <Ext href="/go/td-dxf-to-stl" nofollow>
          DXF to STL
        </Ext>
        . We did not test those here.
      </P>

      <H3>2. Formware Online STL Repair: best free fixer for large holes</H3>
      <Figure
        src="/blog/stl-formware-log.webp"
        alt="Formware online STL repair log for our test file: uploading, in queue, assigned to repair node, the fault counts, repairing 100 percent, time needed 298 ms, triangle count 792 to 788"
        width={1200}
        height={817}
        caption="Formware's log on test 1. Note the first lines: the file goes to a repair node on its servers."
      />
      <P>
        Best for: a file with a real missing surface. It was the only tool that
        rebuilt our missing top face as a clean ring, with no crossing faces.
      </P>
      <P>
        The trade-off is privacy. The log shows the file going to a repair
        node, and the page says files are &quot;deleted after download or
        otherwise after 6 hours&quot;. The uploader stops at 50 MB, and a
        repair times out after 4 minutes.
      </P>
      <P>
        Price: free. Formware also offers an API in beta that &quot;starts at
        100EUR per month&quot; for unlimited fixes in a private queue.
      </P>

      <H3>3. Tripo STL Repair: best cautious checker</H3>
      <Figure
        src="/blog/stl-tripo-after.webp"
        alt="Tripo STL Repair after repair of test 1: repaired, passes every solid check, with a before and after evidence table"
        width={1440}
        height={748}
        caption="Tripo after test 1: it reads its own result back and shows the evidence."
      />
      <P>
        Best for: a second opinion. Tripo reads the file in the browser, up to
        100 MB, and says it is never uploaded. It counts crossing faces, which
        TechDraw AI does not, and checks its own output after repair.
      </P>
      <P>
        It fixed every routine fault in test 1. In test 2 it changed nothing,
        because the hole was beyond its safety limit. That makes it the best
        free checker of the three, and we used it to check the other two.
      </P>
      <P>
        Two cautions: thin walls are not checked, and the page sells
        Tripo&apos;s own AI model generator next to the result.
      </P>

      <H3>4. Materialise Magics: best for industrial build preparation</H3>
      <Figure
        src="/blog/stl-magics.webp"
        alt="Materialise Magics product page: the most powerful 3D data and build preparation software, with a build plate of parts"
        width={1400}
        height={764}
        caption="Materialise Magics' product page, 7 December 2026."
      />
      <P>
        Best for: a service bureau with industrial machines that prepares full
        builds, not single files. Materialise lists &quot;automatic
        fixing&quot; alongside offsets and lattice structures, with both CAD
        and mesh tools.
      </P>
      <P>
        It runs on Windows 64-bit only. Materialise says &quot;Our licenses are
        sold annually&quot; and shows no price, so you talk to sales. A free
        business trial is offered.
      </P>

      <H3>5. Autodesk Fusion with Netfabb: best for Autodesk shops with many printers</H3>
      <Figure
        src="/blog/stl-netfabb.webp"
        alt="Autodesk Buy Netfabb page: Fusion with Netfabb annual subscription, 457 dollars a month paid annually, 5,475 dollars a year for one user"
        width={1400}
        height={764}
        caption="Autodesk's US buy page, 7 December 2026: $5,475 a year for one user."
      />
      <P>
        Best for: a Windows shop already on Autodesk that prints on several
        machines. The overview promises tools to &quot;Import, analyze, and
        repair models&quot; and a choice of 200+ 3D printers.
      </P>
      <P>
        It is now sold as one tier. Autodesk&apos;s help page says Netfabb
        Standard and Ultimate can no longer be subscribed to. A free, reduced
        Netfabb Basic mode starts when you run it without a license, and there
        is a 30-day trial.
      </P>

      <H3>6. MeshInspector: best for hand repair of scans</H3>
      <Figure
        src="/blog/stl-meshinspector.webp"
        alt="MeshInspector pricing page: Community free, Makers 300 dollars per user billed yearly, Professional 790 dollars per user billed yearly, Enterprise custom"
        width={1400}
        height={764}
        caption="MeshInspector's pricing page, 7 December 2026."
      />
      <P>
        Best for: scans and organic models you want to fix by hand, on any
        desktop system. The free web tool fills holes, flips normals and fixes
        tunnels, and the page says STL files are opened in the browser, not
        uploaded.
      </P>
      <P>
        One-click repair costs money. &quot;Mesh Healer, which repairs many
        problems at once, is in the paid Makers plan&quot;, at $300 per user a
        year. Professional, at $790, adds batch auto repair. We opened the free
        web tool, but it has no automatic fix, so it is not in our test.
      </P>

      <H3>7. PrusaSlicer or OrcaSlicer: the last line of defense</H3>
      <Figure
        src="/blog/stl-prusaslicer.webp"
        alt="PrusaSlicer download page: free, open-source, no account required, runs on your machine"
        width={1400}
        height={764}
        caption="PrusaSlicer's page, 7 December 2026."
      />
      <P>
        Best for: catching small faults at slicing time, free. Prusa says
        PrusaSlicer &quot;will automatically repair models to a certain
        degree&quot;. Its Fix by Netfabb option uses Microsoft&apos;s APIs and
        is for Windows.
      </P>
      <P>
        OrcaSlicer&apos;s Fix Model, per its wiki, &quot;works on Windows,
        macOS and Linux&quot;. A slicer fix is better than none, but it repairs
        silently. For a paid job you want a report you can show the customer.
      </P>

      <H2 id="workflow">How should a print shop check incoming STL files?</H2>
      <P>
        A short routine catches most bad files before they cost a print. It
        uses one free tool for most files and a second only when needed.
      </P>
      <OL>
        <LI>
          <Strong>Check before you quote.</Strong> Run every incoming file
          through a report first. TechDraw AI or Tripo shows the damage without
          uploading the customer&apos;s part.
        </LI>
        <LI>
          <Strong>Repair routine faults locally.</Strong> Holes of a few
          triangles, flipped faces and junk triangles are safe to fix
          automatically.
        </LI>
        <LI>
          <Strong>Compare the volume.</Strong> If the volume moves more than a
          fraction of a percent, the repair changed the part. Quote from the
          checked file.
        </LI>
        <LI>
          <Strong>Treat a big hole as a design problem.</Strong> Ask the
          customer for a new export, or try Formware if the file is not
          confidential.
        </LI>
        <LI>
          <Strong>Look at it, then slice it.</Strong> Rotate the repaired part
          and check the slicer preview before the job starts.
        </LI>
      </OL>
      <VideoEmbed
        id="zSzea4V2Fig"
        title="For Models Your Slicer Can't Fix: FREE STL Repair Tools That Really Work!"
        caption="All3DP's walkthrough of free STL repair tools, for files a slicer cannot fix on its own."
      />
      <P>
        Customer files usually arrive with a phone call or a quote request. If
        those go to voicemail while the printers run, our guide to{" "}
        <Internal href="/blog/missed-call-text-back">missed call text back</Internal>{" "}
        shows a cheap fix. For making new models from scratch, see our test of{" "}
        <Internal href="/blog/best-ai-cad-generator">AI CAD generators</Internal>.
        Shops that cut flat parts from customer meshes should see our{" "}
        <Internal href="/blog/best-stl-to-dxf-converter">STL to DXF converter</Internal>{" "}
        test.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>Microsoft 3D Builder.</Strong> Microsoft says that as of July
          2024 it &quot;is no longer supported and it was removed from the
          Microsoft Store&quot;.
        </LI>
        <LI>
          <Strong>Autodesk Meshmixer.</Strong> Still free, but Autodesk says
          it &quot;is no longer in development and will not be supported by
          Autodesk moving forward&quot;.
        </LI>
        <LI>
          <Strong>Bambu Studio.</Strong> Its own wiki says its Netfabb repair
          is only supported on Windows. Use it as a slicer, not as a repair
          tool.
        </LI>
      </UL>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
