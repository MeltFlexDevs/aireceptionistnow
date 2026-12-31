import {
  P, H2, H3, UL, LI, Strong, Ext, Internal, Callout, KeyTakeaways, FAQList, Figure, Table, VideoEmbed, Sources,
  type Source, type FaqItem,
} from "../_components/prose";

const faqs: FaqItem[] = [
  {
    q: "Is Meshmixer discontinued?",
    a: "Autodesk says it has no current plans to retire Meshmixer, but that the tool is no longer in development and will not be supported. The last version is 3.5, dated April 17, 2018. The download is still free on Autodesk's marketplace, where the listing we read on December 31, 2026 names Windows only.",
  },
  {
    q: "What is the best free Meshmixer alternative?",
    a: "There is no single one. In our December 31, 2026 test, Blender with its 3D Print Toolbox covered the most jobs for free: repair, reduce, hollow and a voxel remesh that joins shells. PrusaSlicer is the better choice for cutting a part in two and for supports.",
  },
  {
    q: "Is there a Meshmixer alternative for Mac?",
    a: "Yes. Blender, MeshLab and PrusaSlicer all publish current macOS builds. We ran Blender, PrusaSlicer and MeshLab's filters on an Apple Silicon Mac for this test. Browser tools such as TechDraw AI's STL repair work on any system because nothing is installed.",
  },
  {
    q: "What replaces Meshmixer's Make Solid?",
    a: "A voxel remesh. In our test, Blender's Remesh modifier at a 0.5 mm voxel turned three overlapping shells into one solid within 0.014% of the right volume and 0.28 mm of the right surface. Like Make Solid, it rebuilds every surface, so sharp edges soften.",
  },
  {
    q: "Can I use Autodesk Fusion for free instead of Meshmixer?",
    a: "Not in a business. Autodesk's personal use license is for non-commercial projects and for individuals generating less than $1,000 a year. The archived Autodesk page we read listed the paid subscription at $57 a month, billed annually.",
  },
  {
    q: "Do I still need to repair an STL before slicing?",
    a: "Often not for an FDM print. PrusaSlicer 2.9.8 sliced our four damaged files to the same 3,775 mm of filament as the sound part. Repair still matters when you send the file on, quote from its volume, or print in resin.",
  },
  {
    q: "Does MeshLab have a hollow tool or supports?",
    a: "No. The PyMeshLab filter list we read has no filter with hollow or overhang in its name and no support generator. Its Uniform Mesh Resampling filter gave us an offset inner surface only, so turning that into a hollow part is manual work.",
  },
];

const sources: Source[] = [
  { title: "Autodesk Design and Make Marketplace: Meshmixer listing and status note (read Dec 31, 2026)", url: "https://marketplace.autodesk.com/apps/2e40e347-0369-4603-b83f-ecab324aed0f", nofollow: true },
  { title: "meshmixer.com download and FAQ pages, Internet Archive copies of June 4, 2020 and Dec 17, 2022 (read Dec 31, 2026)", url: "https://web.archive.org/web/20221217165219/https://meshmixer.com/download.html", nofollow: true },
  { title: "Autodesk Meshmixer manual: Inspector, Make Solid, Hollow, Plane Cut, Reduce, Overhangs (read Dec 31, 2026)", url: "https://help.autodesk.com/view/MSHMXR/2019/ENU/", nofollow: true },
  { title: "Autodesk Fusion help: mesh Repair, Reduce, Plane Cut, Shell (read Dec 31, 2026)", url: "https://help.autodesk.com/cloudhelp/ENU/Fusion-Mesh/files/MESH-REPAIR.htm", nofollow: true },
  { title: "Autodesk Fusion: price and personal use terms, Internet Archive copies of Dec 27 and Dec 25, 2026 (read Dec 31, 2026)", url: "https://web.archive.org/web/20261227190722/https://www.autodesk.com/products/fusion-360/overview", nofollow: true },
  { title: "Blender 5.3 release notes and download index (read and run Dec 31, 2026)", url: "https://developer.blender.org/docs/release_notes/", nofollow: true },
  { title: "Blender license page, Internet Archive copy of Dec 24, 2026 (read Dec 31, 2026)", url: "https://web.archive.org/web/20261224025540/https://www.blender.org/about/license/", nofollow: true },
  { title: "Blender Extensions: 3D Print Toolbox 1.5.0 (installed and run Dec 31, 2026)", url: "https://extensions.blender.org/add-ons/print3d-toolbox/", nofollow: true },
  { title: "Blender manual: Decimate, Remesh and Bisect (read Dec 31, 2026)", url: "https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/decimate.html", nofollow: true },
  { title: "MeshLab: home page and 2025.07 release (read Dec 31, 2026)", url: "https://www.meshlab.net/", nofollow: true },
  { title: "PyMeshLab: list of filters (read and run Dec 31, 2026)", url: "https://pymeshlab.readthedocs.io/en/latest/filter_list.html", nofollow: true },
  { title: "PrusaSlicer 2.9.8: product page and release (read and run Dec 31, 2026)", url: "https://www.prusa3d.com/p/prusaslicer/", nofollow: true },
  { title: "Prusa Knowledge Base: corrupted 3D models, Cut tool, Hollowing, Simplify mesh, Organic supports (read Dec 31, 2026)", url: "https://help.prusa3d.com/article/corrupted-3d-models-for-printing_2205", nofollow: true },
  { title: "Microsoft: deprecated Windows features, 3D Builder (read Dec 31, 2026)", url: "https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features", nofollow: true },
  { title: "TechDraw AI: STL repair page (read and tested Dec 31, 2026)", url: "/go/td-stl-repair", nofollow: true },
];

export const meta = {
  slug: "meshmixer-alternatives",
  title: "Meshmixer Alternatives for Print Shops, Sorted by Job",
  description:
    "Meshmixer has had no new version since 2018. We ran repair, reduce, cut and hollow jobs through four of five alternatives and measured every file.",
  date: "2026-12-31",
  updated: "2026-12-31",
  readingTime: "11 min read",
  tag: "Guides",
  hero: "/blog/meshmixer-alternatives-collage.webp",
  ogImage: "/blog/meshmixer-alternatives-og.jpg",
  heroAlt:
    "Six 3D printed products recolored with MeltFlex AI: a red lattice bowl, a navy blue toy car, a stool with a yellow lattice frame, a white hollow lamp shade with round holes, a teal phone stand and black leaning vases",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Abraham Chintianto, Slava Stetsenko, Jenish Patel, Liza Il'ina, Nikolay Gavrilov and Rob Creet, recolored with MeltFlex AI",
  keywords: [
    "meshmixer alternatives",
    "meshmixer alternative",
    "meshmixer alternative mac",
    "free meshmixer alternative",
    "software like meshmixer",
    "meshmixer replacement",
  ],
  sections: [
    { id: "why-leave", title: "Why shops are leaving Meshmixer" },
    { id: "at-a-glance", title: "The alternatives at a glance" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "repair", title: "Replacing Inspector" },
    { id: "slicer", title: "Do you still need to repair?" },
    { id: "make-solid", title: "Replacing Make Solid" },
    { id: "reduce", title: "Replacing Reduce" },
    { id: "cut-hollow", title: "Replacing Plane Cut and Hollow" },
    { id: "supports", title: "Supports and sculpting" },
    { id: "five", title: "The five alternatives, one by one" },
    { id: "which", title: "Which one for which shop" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "Blender with the 3D Print Toolbox",
      description:
        "Free and open source. Covered the most Meshmixer jobs in our test: repair, reduce, hollow and a voxel remesh that joins shells. Windows, macOS and Linux.",
      url: "https://extensions.blender.org/add-ons/print3d-toolbox/",
    },
    {
      name: "PrusaSlicer",
      description:
        "Free and open source slicer. Cut our part into two closed bodies and sliced four damaged files as if they were sound. Also has supports and a simplify tool.",
      url: "https://www.prusa3d.com/p/prusaslicer/",
    },
    {
      name: "MeshLab",
      description:
        "Free and open source mesh processor for scans and heavy files. Strong at reducing triangles, but its repair filters need checking: one left our part inside out.",
      url: "https://www.meshlab.net/",
    },
    {
      name: "Autodesk Fusion",
      description:
        "Where Autodesk sends Meshmixer users. Has mesh Repair, Reduce, Plane Cut and Shell tools. Listed at $57 a month billed annually; the free license is not for business use. Not tested hands-on.",
      url: "https://www.autodesk.com/products/fusion-360/overview",
    },
    {
      name: "TechDraw AI STL Repair",
      description:
        "Free browser tool that reports faults and fills holes with no install and no upload. Repair only: no reduce, cut, hollow or supports.",
      url: "https://aireceptionistnow.com/go/td-stl-repair",
    },
  ],
  faqs,
};

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          Meshmixer alternatives depend on the job, because no single free tool covers everything the old Autodesk mesh
          editor did: Blender repairs, reduces and hollows, PrusaSlicer cuts and adds supports, MeshLab handles heavy
          scans, and Autodesk Fusion does most of it for a fee. For a quick repair with nothing to install, TechDraw
          AI&apos;s browser tool closed our test holes, but it does none of the other jobs.
        </Strong>
      </P>
      <P>
        We checked that on the night of December 31, 2026. One part we built ourselves went through four of the five tools as
        damaged STL files, and we measured every file that came out. Some results surprised us, including a repair
        that left the part inside out.
      </P>

      <KeyTakeaways
        items={[
          "Meshmixer still downloads for free, but its last version is 3.5 from April 2018 and Autodesk no longer develops or supports it.",
          "Blender with the free 3D Print Toolbox replaced the most jobs in our test: repair, reduce, hollow and joining shells.",
          "Three tools closed a missing back face, and all three skinned over the two screw holes while doing it. A closed mesh is not always the right mesh.",
          "PrusaSlicer sliced all four damaged files to the same 3,775 mm of filament as the sound part. For a plain FDM job the slicer may be all the repair you need.",
        ]}
      />

      <H2 id="why-leave">Why are shops moving off Meshmixer?</H2>
      <P>
        Because nobody is fixing it. Autodesk&apos;s own{" "}
        <Ext href="https://marketplace.autodesk.com/apps/2e40e347-0369-4603-b83f-ecab324aed0f" nofollow>
          marketplace listing
        </Ext>{" "}
        says: &quot;While we have no current plans to retire Meshmixer, please note that the tool is no longer in
        development and will not be supported by Autodesk moving forward.&quot;
      </P>
      <P>
        The same note tells users to &quot;download a trial of Fusion&quot;. The last release is Meshmixer 3.5, dated
        April 17, 2018 on the old download page. That is more than eight years without a new version.
      </P>
      <UL>
        <LI>
          <Strong>Mac users lost the installer.</Strong>{" "} An archived copy of the download page from June 2020 lists a
          Mac 3.5 build for &quot;OS X / macOS 10.11 or later&quot;. The December 2022 copy lists Windows only, and so
          does the listing today.
        </LI>
        <LI>
          <Strong>No support line.</Strong>{" "} The old FAQ page put it plainly: &quot;It is not a supported Autodesk
          product.&quot;
        </LI>
        <LI>
          <Strong>Another free repair tool is gone too.</Strong>{" "} Microsoft says that &quot;As of July 2024, 3D Builder is
          no longer supported and it was removed from the Microsoft Store.&quot;
        </LI>
      </UL>
      <Figure
        src="/blog/mmalt-meshmixer-listing.webp"
        alt="Autodesk marketplace page for Meshmixer showing the price Free, a Get button and a list of tools including hollowing and branching supports"
        width={1500}
        height={1000}
        caption="Meshmixer on Autodesk's marketplace, December 31, 2026. It is still free to get. The note that it is no longer in development sits further down the same page."
      />
      <P>
        The Windows installer is still offered, and if Meshmixer works for you there is no rush. The risk is a shop
        process that depends on software no one will patch.
      </P>

      <H2 id="at-a-glance">The alternatives at a glance</H2>
      <P>
        Meshmixer was several tools in one window. The table lists the jobs a print shop used it for and what does
        each job now. &quot;Tested&quot; means we ran it and measured the file. &quot;Docs&quot; means the maker
        documents the feature and we did not run it.
      </P>
      <Table
        caption="Meshmixer jobs and what replaces them. Tested entries: our own runs, December 31, 2026. Docs entries: the makers' manuals read the same day"
        head={["Meshmixer job", "Blender", "PrusaSlicer", "MeshLab", "Fusion", "TechDraw AI"]}
        rows={[
          ["Inspector (repair)", "Tested: Make Manifold", "Tested: fixes at slicing", "Tested: filters, with care", "Docs: Repair", "Tested: fills holes"],
          ["Make Solid", "Tested: voxel Remesh", "No", "Tested: did not close", "Docs: Repair, Rebuild type", "No"],
          ["Reduce", "Tested: Decimate", "Docs: Simplify model", "Tested: Quadric decimation", "Docs: Reduce", "No"],
          ["Plane Cut", "Tested: keeps one half", "Tested: two closed bodies", "Docs: section outline only", "Docs: Plane Cut", "No"],
          ["Hollow", "Tested: no drain hole", "Docs: resin printers", "Tested: offset surface only", "Docs: Shell", "No"],
          ["Supports", "Not in the toolbox", "Docs: organic, paint-on", "No", "Not checked", "No"],
          ["Sculpt", "Docs: Sculpt mode", "No", "No", "Not checked", "No"],
        ]}
      />
      <Table
        caption="Price, license and systems, from each maker's own pages read December 31, 2026. Fusion's price is from an Internet Archive copy of Autodesk's page dated December 27, 2026"
        head={["Tool", "Price", "License", "Runs on", "Version we used"]}
        rows={[
          ["Meshmixer", "Free", "Autodesk, unsupported", "Windows (listing today)", "3.5, not run"],
          ["Blender + 3D Print Toolbox", "Free", "GPL", "Windows, macOS, Linux", "5.3.1 + 1.5.0"],
          ["PrusaSlicer", "Free", "AGPL-3.0", "Windows, macOS, Linux (Flatpak)", "2.9.8"],
          ["MeshLab", "Free", "GPL", "Windows, macOS, Linux", "2025.07 filters"],
          ["Autodesk Fusion", "$57 a month, billed annually", "Subscription", "Not checked", "Not run"],
          ["TechDraw AI STL Repair", "Free", "Web tool", "Any browser", "Dec 31, 2026"],
        ]}
      />
      <P>
        Fusion has a free license too, but not for a shop. Autodesk limits it to &quot;personal, non-commercial projects
        only&quot; and to &quot;individuals generating less than $1,000 USD annually&quot;.
      </P>
      <Figure
        src="/blog/mmalt-bowl.webp"
        alt="A bright red 3D printed lattice bowl with thin struts on a dark gray surface"
        width={1184}
        height={855}
        caption="Thin struts like these are hard to check for holes by eye. Original: Voronoi Vase, changed from white to red with MeltFlex AI."
        credit="Abraham Chintianto on Behance"
        creditUrl="https://www.behance.net/gallery/130169369/Voronoi-Vase"
      />

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We built one wall hook, 40 x 60 x 42 mm with two screw holes and a volume of 16.46 cm³. Because we made it, we
        knew the right answer before any tool touched it. Then we damaged it four ways and added a dense knob for the
        reduce job.
      </P>
      <Figure
        src="/blog/mmalt-test-files.webp"
        alt="Six renders: a sound wall hook, a close view of a small hole in its ball, the hook from below with the back face missing, the hook with inward faces in red, the hook as three colored shells, and a bumpy gray knob"
        width={1600}
        height={2454}
        caption="The sound part and the five test files, drawn from the real STL files."
      />
      <UL>
        <LI>
          <Strong>Run hands-on:</Strong>{" "} Blender 5.3.1 with the 3D Print Toolbox 1.5.0, PrusaSlicer 2.9.8, MeshLab&apos;s
          filters, and TechDraw AI&apos;s STL repair page, logged out. Default settings unless we say otherwise.
        </LI>
        <LI>
          <Strong>Reviewed from public pages:</Strong>{" "} Autodesk Fusion, which needs an account, and Meshmixer itself,
          which has no current Mac build. We did not run either.
        </LI>
        <LI>
          <Strong>How we ran them:</Strong>{" "} Blender, PrusaSlicer and MeshLab&apos;s filters were driven by script,
          without the window. The MeshLab filters ran through PyMeshLab 2025.7, the Python package of the same
          project. Buttons and menus were not timed.
        </LI>
      </UL>
      <P>
        Every saved file was measured with a script: open edges, volume, number of bodies and size. Nothing was
        printed. All of it ran on an Apple Silicon Mac.
      </P>

      <H2 id="repair">What replaces Inspector for repair?</H2>
      <P>
        Blender&apos;s Make Manifold, or a browser repair tool: the two gave the same results on our files.
        Meshmixer&apos;s manual says the goal of Inspector is &quot;to create a closed mesh that has no holes or
        non-manifold areas&quot;. Here is how four tools did with the same four damaged files.
      </P>
      <Figure
        src="/blog/mmalt-scorecard.webp"
        alt="Grid of results for Blender, MeshLab, TechDraw AI and PrusaSlicer on four damaged files, with green for fixed, yellow for closed with skinned holes and red for not fixed"
        width={1600}
        height={896}
        caption="Repair results at default settings. Green: right. Yellow: closed, but changed. Red: not fixed in the saved file."
      />
      <Table
        caption="What each saved STL measured. The sound part is 16.46 cm³ with 0 open edges and 1 body. Our own measurements, December 31, 2026"
        head={["File", "Blender", "MeshLab filters", "TechDraw AI", "PrusaSlicer export"]}
        rows={[
          ["1. Small hole, 12 open edges", "0 open, 16.46 cm³", "0 open, 16.46 cm³", "0 open, 16.46 cm³", "12 open"],
          ["2. Open back, 132 open edges", "0 open, holes skinned", "128 open", "0 open, holes skinned", "132 open"],
          ["3. 2,181 flipped faces", "16.46 cm³", "Minus 16.46 cm³", "16.46 cm³", "16.46 cm³"],
          ["4. Three shells, 17.33 cm³", "3 bodies, 17.33", "3 bodies, 17.33", "3 bodies, 17.33", "3 bodies, 17.33"],
        ]}
      />
      <P>
        All three tools that closed file 1 used a flat patch, so the ball lost 0.07 mm of height. No one will see that
        on a print.
      </P>
      <H3>The closed mesh that was still wrong</H3>
      <P>
        File 2 has no back face, so the two screw holes end in open rims. Blender, TechDraw AI and MeshLab (once we
        raised its hole limit) each closed the back with one flat patch and then capped both screw holes as well.
      </P>
      <P>
        The result is closed and its volume reads right, because the caps have no thickness. But two faces now cover
        each screw hole where the original had none. Look at the back of a repaired part before you trust the word
        &quot;watertight&quot;.
      </P>
      <Figure
        src="/blog/mmalt-sealed-holes.webp"
        alt="Three renders of the hook from behind: the original with two open screw holes, and the Blender and TechDraw AI repairs with a flat red back and no visible holes"
        width={1600}
        height={495}
        caption="The back of the part, from the real files. New faces are red. Both repairs laid a skin over the two screw holes."
      />
      <H3>MeshLab turned the part inside out</H3>
      <P>
        On file 3, MeshLab&apos;s &quot;Re-Orient all faces coherently&quot; made every face agree, but they all agreed
        on the wrong side. The saved file measured minus 16.46 cm³. One more filter flips it back, yet nothing warned
        us.
      </P>
      <P>
        MeshLab&apos;s Close Holes also stops at holes of 30 edges by default, so it closed the plate outline of file 2
        and left 128 open edges around the screw holes. Raise the limit and it behaves like the other two.
      </P>
      <Callout>
        No tool joined the three overlapping shells of file 4. TechDraw AI at least listed three separate shells in
        its report, and its result screen says that self-intersections are not checked. Joining shells is the Make Solid job
        below.
      </Callout>

      <H2 id="slicer">Do you still need to repair before slicing?</H2>
      <P>
        Often not, for a plain FDM print. We sliced the sound part and all four damaged files in PrusaSlicer 2.9.8
        with its default profile. The sound part came to 3,775.26 mm of filament.
      </P>
      <P>
        Files 1, 2 and 3 came to exactly the same 3,775.26 mm. File 4, the three shells, came to 3,775.29 mm.
        The STL it exports still has the open edges, as the table shows, but it sliced around all four faults.
      </P>
      <P>
        Prusa&apos;s own help page words it more carefully: &quot;PrusaSlicer will automatically repair models to a
        certain degree, but it may be necessary to fix the model using a dedicated service.&quot; We did not print the
        G-code, and a worse file may behave differently.
      </P>
      <P>Repair is still worth doing in three cases:</P>
      <UL>
        <LI>You pass the STL to a customer, a partner or another machine.</LI>
        <LI>You quote from the volume. File 4 reads 5.3% too heavy until its shells are joined.</LI>
        <LI>You print on a machine whose software is stricter than this slicer. We tried one slicer only.</LI>
      </UL>
      <Figure
        src="/blog/mmalt-stand.webp"
        alt="A matte teal phone stand with a tray holding a black phone on a gray surface"
        width={1344}
        height={756}
        caption="A simple one-piece part, like our test hook. Original: Desk Organizer, Personalized Docking Station, changed from brown to teal with MeltFlex AI."
        credit="Nikolay Gavrilov on Behance"
        creditUrl="https://www.behance.net/gallery/194836209/Desk-Organizer-Personalized-Docking-Station"
      />

      <H2 id="make-solid">What replaces Make Solid?</H2>
      <P>
        A voxel remesh, and Blender has one. Meshmixer&apos;s manual describes Make Solid as an approximation built
        from &quot;a large number of tiny cubes known as voxels&quot; and adds: &quot;It might not be the solid you
        intended, but it will be solid.&quot;
      </P>
      <P>
        We gave file 4 to Blender&apos;s Remesh modifier in Voxel mode at 0.5 mm. It returned one solid of 16.458 cm³,
        which is 0.014% under the true 16.461 cm³. The surface moved by 0.28 mm at most.
      </P>
      <P>
        There is a price. The file grew from 6,036 to 65,604 triangles, sharp edges softened, and eight stray
        fragments with no volume came along. Delete loose parts afterward.
      </P>
      <P>
        MeshLab&apos;s Uniform Mesh Resampling did not get there. At a 0.5 mm cell it kept the inner walls where the
        shells overlap and left 414 open edges. A second try with multisampling left 451. MeshLab also lists a
        &quot;Mesh Boolean: Union&quot; filter, which we did not test.
      </P>

      <H2 id="reduce">What replaces Reduce?</H2>
      <P>
        Blender&apos;s Decimate modifier or MeshLab&apos;s quadric decimation. Both did this job well. Our dense knob
        has 327,680 triangles and weighs 16.4 MB as an STL. We asked each tool for 10%.
      </P>
      <Table
        caption="Reduce to 10% of the triangles. Volume and surface deviation measured against the original knob (65.551 cm³). Our own measurements, December 31, 2026"
        head={["Tool and setting", "Triangles", "Volume change", "Largest deviation", "Script time"]}
        rows={[
          ["Blender, Decimate, ratio 0.1", "32,768", "Minus 0.006%", "0.012 mm", "0.9 s"],
          ["MeshLab, Quadric Edge Collapse, 10%", "32,768", "Minus 0.007%", "0.014 mm", "1.1 s"],
        ]}
      />
      <Figure
        src="/blog/mmalt-reduce.webp"
        alt="Close view of the knob surface as a fine gray triangle mesh, then two green meshes with far larger triangles from Blender and MeshLab"
        width={1600}
        height={565}
        caption="The same patch of the knob before and after. A tenth of the triangles moved the surface by about a hundredth of a millimeter."
      />
      <P>
        For scale, the default PrusaSlicer profile we sliced with prints 0.3 mm layers, 25 times the largest deviation.
        PrusaSlicer has a Simplify tool too: the
        help page says to &quot;Right-click the model and pick Simplify model from the context menu.&quot; We did not
        measure that one, because it is not available from the command line.
      </P>
      <Figure
        src="/blog/mmalt-planter.webp"
        alt="A terracotta orange planter with a ribbed web surface holding a thyme plant against a white background"
        width={832}
        height={1247}
        caption="A rough organic surface takes many triangles. Original: Voronoi Web Vase, changed from a turquoise and rust finish to plain terracotta with MeltFlex AI, which also smoothed some of the surface texture."
        credit="Cody Norman on Behance"
        creditUrl="https://www.behance.net/gallery/49702529/Voronoi-Web-Vase"
      />

      <H2 id="cut-hollow">What replaces Plane Cut and Hollow?</H2>
      <P>
        PrusaSlicer for the cut, Blender for the hollow. We cut the hook at a height of 21 mm in PrusaSlicer. It wrote
        two closed bodies of 13.61 and 2.85 cm³, which add up to the original 16.46 cm³, and set both flat on the bed.
      </P>
      <P>
        In the window, the same tool can also add pins: the Cut tool page says it can &quot;Generate connectors and
        dowel pins for easy assembly.&quot; We did not test the connectors.
      </P>
      <P>
        Blender&apos;s toolbox has a Bisect button, but at its defaults it kept the lower half, closed and correct at
        13.61 cm³, and threw the upper half away. Fine for trimming a base, not for splitting a part in two.
      </P>
      <Figure
        src="/blog/mmalt-cut-hollow.webp"
        alt="Left: the hook cut into a plate with a short post and a separate ball piece. Right: the hook sliced open to show a red cavity inside a blue wall"
        width={1600}
        height={811}
        caption="Left: PrusaSlicer's two bodies, moved apart for the picture. Right: Blender's hollow part, cut open by us to show the cavity."
      />
      <P>
        For the hollow, we asked the toolbox for a 2 mm wall with a 0.5 mm voxel. It added a closed inner cavity of
        4.11 cm³, so the part dropped from 16.46 to 12.35 cm³, a quarter less material. It also left two stray
        fragments of two triangles each.
      </P>
      <P>
        What it did not add is a drain hole. Meshmixer&apos;s Hollow &quot;can also add escape holes&quot;, as its
        manual says. In Blender you cut that hole yourself, or the resin stays inside.
      </P>
      <P>
        PrusaSlicer has a Hollowing tool as well. Its help page sits under resin printing and begins: &quot;All objects
        sliced for the SLA printers are completely solid by default.&quot; We did not test it.
      </P>
      <Figure
        src="/blog/mmalt-lamp.webp"
        alt="A glossy white hollow lamp shade shaped like a vase, with round holes in its shell, hanging on a black cable"
        width={1145}
        height={896}
        caption="A hollow shell with openings, the shape a Hollow tool aims for. Original: Decorative lamp Vase, changed from speckled brown to white with MeltFlex AI. It also added small holes on the neck that the original does not have."
        credit="Liza Il'ina on Behance"
        creditUrl="https://www.behance.net/gallery/155445601/Decorative-lamp-Vase"
      />
      <Figure
        src="/blog/mmalt-car.webp"
        alt="A navy blue 3D printed toy car with a white bumper and yellow headlights on dark rocks"
        width={1248}
        height={831}
        caption="A model like this prints in several pieces, which is the Plane Cut job. Original: Retro Car pencil case, body changed from red to navy with MeltFlex AI."
        credit="Slava Stetsenko on Behance"
        creditUrl="https://www.behance.net/gallery/235583473/3D-Modeling-STL-Design-for-3D-Printing-Retro-Car"
      />

      <H2 id="supports">What about supports and sculpting?</H2>
      <P>
        We did not test these two, so this part rests on the makers&apos; own pages. Meshmixer&apos;s listing names
        &quot;Branching Support Structures for 3D printing&quot;. Slicers now have their own.
      </P>
      <UL>
        <LI>
          <Strong>Supports:</Strong>{" "} Prusa calls its Organic supports &quot;our significantly improved implementation
          of tree supports&quot;. Paint-on supports let you mark where they go.
        </LI>
        <LI>
          <Strong>Sculpting:</Strong>{" "} Blender has a Sculpt mode. Even Meshmixer&apos;s manual calls its own
          sculpting tools &quot;somewhat basic&quot; next to dedicated programs.
        </LI>
        <LI>
          <Strong>MeshLab:</Strong>{" "} its filter list has no support generator and no sculpting. It is a processing
          tool.
        </LI>
      </UL>
      <Figure
        src="/blog/mmalt-horns.webp"
        alt="Six matte black vases shaped like leaning horns on a white background"
        width={1344}
        height={756}
        caption="Leaning shapes like these are the kind that need supports. Original: Vase 001, changed from white to black with MeltFlex AI."
        credit="Rob Creet on Behance"
        creditUrl="https://www.behance.net/gallery/247558217/Vase-001"
      />
      <VideoEmbed
        id="YfkSE-pKSUw"
        title="How to repair corrupted models for 3D printing"
        caption="Prusa 3D's own walkthrough of repairing a broken model. We checked the video's title and channel, and did not use it as a source for any number here."
      />

      <H2 id="five">The five alternatives, one by one</H2>
      <H3>Blender with the 3D Print Toolbox: closest to one tool for everything</H3>
      <P>
        Blender is free under the GPL, and its license page says you may use it &quot;for any purpose&quot;. The 3D
        Print Toolbox is a free extension you add from inside Blender. Its page sums it up: &quot;Check for bad
        geometry and fix it with Make Manifold.&quot;
      </P>
      <P>
        In our test it closed three of four damaged files, reduced the knob, hollowed the hook and joined the shells with a
        remesh. The cost is the learning curve. Blender is a full 3D suite, and the print tools are a small corner of
        it.
      </P>
      <H3>PrusaSlicer: for cutting, supports and the slicing itself</H3>
      <P>
        PrusaSlicer is free and open source, and Prusa&apos;s page promises &quot;No account required.&quot; It gave us
        the only clean two-part cut, and it sliced every damaged file. It is not a mesh editor: its exported STL kept
        the holes.
      </P>
      <P>
        One note for honesty. Its automatic Netfabb repair is a Windows feature, as Prusa&apos;s help page says, so we
        could not test it on a Mac.
      </P>
      <H3>MeshLab: for scans and very heavy files</H3>
      <P>
        MeshLab calls itself &quot;the open source system for processing and editing 3D triangular meshes&quot;. Its
        reduce filter matched Blender in our test. Its repair filters work one at a time, and you must check each
        result: ours came back inside out once and half open once.
      </P>
      <P>It has no hollow tool, no supports and no sculpting. Its home page names its field: &quot;processing raw data
        produced by 3D digitization tools/devices&quot;. Use it when a scan needs thinning before anything else.</P>
      <H3>Autodesk Fusion: where Autodesk points you, for a fee</H3>
      <P>
        Fusion&apos;s help pages list mesh tools that mirror Meshmixer: Repair that &quot;Fixes flipped triangles and
        closes holes&quot;, Reduce, Plane Cut, and a Shell tool &quot;to hollow the interior volume of a mesh
        body&quot;. We read those pages and did not run Fusion, since it needs an account.
      </P>
      <P>
        The archived Autodesk page listed $57 a month, billed annually. Of the mesh help pages we read, only one
        conversion method is marked as part of a paid extension. For mesh cleanup alone, the free tools above did the
        measured jobs.
      </P>
      <H3>TechDraw AI STL Repair: a quick check in the browser</H3>
      <P>
        TechDraw AI and MeltFlex AI, which recolored the product pictures here, are made by the publisher of this
        site. So read this part with that in mind. The{" "}
        <Ext href="/go/td-stl-repair" nofollow>STL repair page</Ext>{" "}
        runs in the browser, and its page says the file
        &quot;is read in your browser and never uploaded&quot;. We saw no upload request during the test.
      </P>
      <P>
        Logged out, it counted the faults in each file, closed the small hole and the open back, and turned the
        flipped faces. It gave back an STL each time without an account. It made the same screw hole mistake as
        Blender, and it left the three shells as they were.
      </P>
      <P>
        That is all it does. It has no reduce, cut, hollow, supports or sculpting, so it replaces one Meshmixer
        button, not Meshmixer. It fits the front desk: a quick look at a customer file on any computer before the job
        goes further.
      </P>
      <Figure
        src="/blog/mmalt-techdraw-repair.webp"
        alt="TechDraw AI STL repair page showing the hook from below with a flat closed back, and a report with holes 3 to 0 and open edges 132 to 0"
        width={1500}
        height={1000}
        caption="TechDraw AI after repairing file 2, from our own session on December 31, 2026. The report says 3 holes filled. The preview shows the flat back with no screw holes."
      />

      <H2 id="which">Which one for which shop?</H2>
      <P>This table is our opinion, based on the measurements above. It is not a ranking.</P>
      <Table
        caption="Our suggestion by situation, after the December 31, 2026 test"
        head={["Your situation", "Start with", "Why"]}
        rows={[
          ["FDM shop, plain customer files", "PrusaSlicer", "Sliced all four damaged files, cuts cleanly"],
          ["Resin shop that hollows parts", "Blender + toolbox", "2 mm wall measured; add the drain hole yourself"],
          ["3D scans and huge meshes", "MeshLab, then Blender", "Reduce first, repair second"],
          ["Files with overlapping shells", "Blender, voxel Remesh", "The only clean join in our test"],
          ["Shop already paying for Fusion", "Fusion mesh tools", "Same job names as Meshmixer; not tested by us"],
          ["Quick check at intake, any computer", "TechDraw AI or a slicer preview", "Fault count with nothing installed"],
        ]}
      />
      <Figure
        src="/blog/mmalt-stool.webp"
        alt="A stool with a bright yellow lattice frame and orange, red and purple triangular cushions"
        width={1239}
        height={832}
        caption="A design with a frame and separate cushions has several shells by nature. Original: Web Stool, frame changed from teal to yellow with MeltFlex AI."
        credit="Jenish Patel on Behance"
        creditUrl="https://www.behance.net/gallery/75042845/Web-Stool"
      />
      <P>
        If repair is your main need, our{" "}
        <Internal href="/blog/best-stl-repair-software">STL repair software test</Internal> covers seven dedicated
        tools on seven faults. For files that arrive in other formats, see{" "}
        <Internal href="/blog/3mf-to-stl">3MF to STL</Internal> and{" "}
        <Internal href="/blog/step-to-stl">STEP to STL</Internal>.
      </P>
      <Figure
        src="/blog/mmalt-vase.webp"
        alt="A mustard yellow vase with a diamond texture on a teal block, with monstera leaves, a teal curtain and an orange background"
        width={928}
        height={1057}
        caption="Fine surface texture is the first thing a heavy reduce or a coarse remesh will soften. Original: Diseño de Jarrón paramétrico, vase changed from white to mustard yellow with MeltFlex AI."
        credit="Federico Batlle on Behance"
        creditUrl="https://www.behance.net/gallery/178858865/Diseno-de-Jarron-paramtrico-01A"
      />

      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
