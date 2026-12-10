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
  slug: "best-orthographic-drawing-software",
  title: "Orthographic Drawing Software: 7 Best for Shops (Tested 2026)",
  description:
    "Seven orthographic drawing tools for machine shops and print services, tested 10 Dec 2026 on two parts we modeled. What each one draws, costs and leaves out.",
  date: "2026-12-10",
  updated: "2026-12-10",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-orthographic-drawing-software-collage.webp",
  ogImage: "/blog/best-orthographic-drawing-software-og.jpg",
  heroAlt:
    "Four pictures from our test: an L-bracket turned into front, top and side views in TechDraw AI, the same drawing re-drawn from its DXF by our own script, and two CNC router renders restyled with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit: "Router renders: Dyspersja Studio on Behance",
  heroCreditUrl: "https://www.behance.net/gallery/236503331/MINI-CNC-concept",
  keywords: [
    "orthographic drawing software",
    "best orthographic drawing software",
    "orthographic drawing maker",
    "3d model to 2d drawing software",
    "stl to orthographic drawing",
    "step to 2d drawing",
    "free orthographic drawing software",
    "engineering drawing software for machine shops",
  ],
  sections: [
    { id: "what-matters", title: "What a shop needs from it" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 7 tools, one by one" },
    { id: "test-results", title: "What our two test parts showed" },
    { id: "show-the-client", title: "From the drawing to the client" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI Orthographic Drawing Maker",
      description:
        "Best free way to turn a customer's STL or STEP into aligned views with hidden lines and overall dimensions, in the browser, no account. Leaves feature dimensions and the title block to you.",
    },
    {
      name: "FreeCAD TechDraw",
      description:
        "Best free full drawing package: projection groups, sections, detail views, dimensions, export to DXF, SVG and PDF. Desktop install and a learning curve.",
      url: "https://wiki.freecad.org/TechDraw_Workbench",
    },
    {
      name: "Onshape",
      description:
        "Best browser CAD with drawings that stay linked to the model, for teams. $1,500 per user per year for Standard; the free plan is public and non-commercial.",
      url: "https://www.onshape.com/en/pricing",
    },
    {
      name: "Autodesk Fusion",
      description:
        "Best all-in-one CAD and CAM for small shops: automated drawings from the 3D design. $680 a year; the free personal license limits drawings to one sheet, print only.",
      url: "https://www.autodesk.com/products/fusion-360/overview",
    },
    {
      name: "SOLIDWORKS",
      description:
        "Best when your customers already send SOLIDWORKS files and want full drawings back. 3DEXPERIENCE SOLIDWORKS Standard is $2,820 a year.",
      url: "https://www.solidworks.com/how-to-buy/3dexperience-solidworks-plans-and-pricing",
    },
    {
      name: "Shapr3D",
      description:
        "Best on an iPad: 2D drawings with hidden lines and multiple projections. Solo is $199.99 a year; the free plan cannot export drawings.",
      url: "https://www.shapr3d.com/pricing",
    },
    {
      name: "SketchUp Pro with LayOut",
      description:
        "Best for wood, cabinet and fabrication shops that already model in SketchUp: scaled views and associative dimensions, export to PDF and DWG/DXF.",
      url: "https://sketchup.trimble.com/en/plans-and-pricing",
    },
  ],
  faqs: [
    {
      q: "What is the best free orthographic drawing software?",
      a: "For a quick drawing from a finished STL or STEP file, TechDraw AI's Orthographic Drawing Maker drew correct aligned views with hidden lines and overall dimensions in our 10 December 2026 test, with no account. For a full drawing with feature dimensions and a title block, FreeCAD's TechDraw workbench is free and open source.",
    },
    {
      q: "Can I make an orthographic drawing from an STL file?",
      a: "Yes. TechDraw AI reads STL, STEP, IGES, OBJ, 3MF and PLY and draws the views from the mesh. Curved faces come in as flat facets, so check holes and fillets; our 96-facet bore still measured 16.0 mm in the exported DXF.",
    },
    {
      q: "What is the difference between first angle and third angle projection?",
      a: "Only where the views sit. In third angle, used in the US, the top view is placed above the front view. In first angle, common in Europe, it goes below. Put the projection symbol on the drawing so the shop builds the part the right way round.",
    },
    {
      q: "Does an orthographic drawing need every dimension?",
      a: "A drawing a shop quotes and machines from needs the feature sizes, not just the overall box. Automatic tools such as TechDraw AI add only width, height and depth. Add hole sizes, wall thicknesses and tolerances yourself, in CAD or on the exported DXF.",
    },
    {
      q: "Which tools export orthographic views to DXF or DWG?",
      a: "From the vendors' own pages: TechDraw AI exports DXF, DWG, SVG and PDF; FreeCAD exports DXF, SVG and PDF; Onshape exports PDF, DWG and DXF; SketchUp LayOut exports PDF, DWG/DXF and JPG; Shapr3D's paid plans export DWG, DXF and PDF.",
    },
    {
      q: "Is the free Fusion license enough for shop drawings?",
      a: "Usually not. Autodesk's help page for the personal license says drawings are a single sheet, print only, and the license is for personal, non-commercial projects. A business doing paid work needs the $680 a year plan or another tool.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: Orthographic Drawing Maker, tool page and FAQ (tested 10 Dec 2026)",
    url: "/go/td-orthographic-drawing",
    nofollow: true,
  },
  {
    title: "FreeCAD Wiki: TechDraw Workbench (read 10 Dec 2026)",
    url: "https://wiki.freecad.org/TechDraw_Workbench",
  },
  {
    title: "FreeCAD Wiki: TechDraw ProjectionGroup (read 10 Dec 2026)",
    url: "https://wiki.freecad.org/TechDraw_ProjectionGroup",
  },
  {
    title: "FreeCAD: News, FreeCAD 26.3 is out (read 10 Dec 2026)",
    url: "https://www.freecad.org/news/",
  },
  {
    title: "Onshape: Pricing (read 10 Dec 2026)",
    url: "https://www.onshape.com/en/pricing",
  },
  {
    title: "Onshape: Free plan (read 10 Dec 2026)",
    url: "https://www.onshape.com/en/products/free",
  },
  {
    title: "Onshape: Drawings feature page and FAQ (read 10 Dec 2026)",
    url: "https://www.onshape.com/en/features/drawings",
  },
  {
    title: "Autodesk: Fusion overview and plans (read 10 Dec 2026)",
    url: "https://www.autodesk.com/products/fusion-360/overview",
  },
  {
    title: "Autodesk: Fusion for personal use (read 10 Dec 2026)",
    url: "https://www.autodesk.com/products/fusion-360/personal",
  },
  {
    title: "Autodesk Help: Fusion free license changes (read 10 Dec 2026)",
    url: "https://help.autodesk.com/view/fusion360/ENU/?caas=caas%2Fsfdcarticles%2Fsfdcarticles%2FFusion-360-Free-License-Changes.html",
  },
  {
    title: "SOLIDWORKS: 3DEXPERIENCE SOLIDWORKS plans and pricing (read 10 Dec 2026)",
    url: "https://www.solidworks.com/how-to-buy/3dexperience-solidworks-plans-and-pricing",
  },
  {
    title: "SOLIDWORKS: SOLIDWORKS for Makers (read 10 Dec 2026)",
    url: "https://www.solidworks.com/solution/solidworks-makers",
  },
  {
    title: "SOLIDWORKS: Drafter (read 10 Dec 2026)",
    url: "https://www.solidworks.com/product/drafter",
  },
  {
    title: "Shapr3D: Pricing (read 10 Dec 2026)",
    url: "https://www.shapr3d.com/pricing",
  },
  {
    title: "Shapr3D: 2D drawings (read 10 Dec 2026)",
    url: "https://www.shapr3d.com/product/2d-drawings",
  },
  {
    title: "SketchUp: Plans and pricing (read 10 Dec 2026)",
    url: "https://sketchup.trimble.com/en/plans-and-pricing",
  },
  {
    title: "SketchUp: LayOut (read 10 Dec 2026)",
    url: "https://sketchup.trimble.com/en/products/layout",
  },
  {
    title: "Autodesk: Inventor overview and FAQ (read 10 Dec 2026)",
    url: "https://www.autodesk.com/products/inventor/overview",
  },
  {
    title: "Siemens: Solid Edge Community Edition download page (read 10 Dec 2026)",
    url: "https://resources.sw.siemens.com/en-US/download-solid-edge-community-edition/",
  },
  {
    title: "Glasgow Caledonian University: Orthographic projection, week 8 course notes (read 10 Dec 2026)",
    url: "https://edshare.gcu.ac.uk/1682/2/week_8/index.html",
  },
  {
    title: "MangoJelly Solutions for FreeCAD on YouTube: Learn the Basics of Tech Draw Workbench in 15 minutes",
    url: "https://www.youtube.com/watch?v=02Gv4gN117M",
  },
  {
    title: "MeltFlex AI: home page",
    url: "/go/start",
    nofollow: true,
  },
  {
    title: "Dyspersja Studio: MINI CNC concept (Behance), source renders for our test",
    url: "https://www.behance.net/gallery/236503331/MINI-CNC-concept",
  },
  {
    title: "Nacho Riesco Gostanza: Tympanums (Behance), source render for our test",
    url: "https://www.behance.net/gallery/249202911/Tympanums",
  },
];

const DS = "Source render: MINI CNC concept by Dyspersja Studio";
const DS_URL = "https://www.behance.net/gallery/236503331/MINI-CNC-concept";
const NR = "Source render: Tympanums by Nacho Riesco Gostanza";
const NR_URL = "https://www.behance.net/gallery/249202911/Tympanums";

export default function Body() {
  return (
    <>
      <Lead>
        Orthographic drawing software turns a 3D model into the flat front,
        top and side views a shop quotes and machines from. In our 10 December
        2026 test the best pick for a quick drawing from a customer&apos;s STL
        or STEP was{" "}
        <Ext href="/go/td-orthographic-drawing" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free Orthographic Drawing Maker: correct views and hidden
        lines, no account, though it adds only overall dimensions.
      </Lead>
      <P>
        For a complete drawing with feature dimensions and a title block,
        FreeCAD is the best free choice. Onshape suits teams in the browser,
        Fusion suits small CAD and CAM shops, SOLIDWORKS suits shops whose
        customers send SOLIDWORKS files, Shapr3D works on an iPad and SketchUp
        LayOut suits wood and fabrication shops.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI got the geometry right on both test parts.</Strong>{" "}
            The DXF measured 80 by 50 by 40 mm for the bracket and a 16.0 mm
            bore for the bushing, exactly as modeled.
          </>,
          <>
            <Strong>It draws views, not a finished drawing.</Strong> No
            wall thickness, no hole size, no center lines and no title block.
            Its own page says feature dimensions and the title block are
            left to you.
          </>,
          <>
            <Strong>Free full drawings mean FreeCAD.</Strong> It is open
            source, with projection groups in first or third angle and export
            to DXF, SVG and PDF.
          </>,
          <>
            <Strong>Free CAD plans have catches for a business.</Strong>{" "}
            Onshape Free is public and non-commercial; free Fusion drawings are
            one sheet, print only.
          </>,
          <>
            <Strong>Entry paid plans run from $199.99 to $2,820 a year</Strong>{" "}
            on the pricing pages we read: Shapr3D Solo at the low end,
            SOLIDWORKS Standard at the top.
          </>,
        ]}
      />

      <H2 id="what-matters">What does a shop need from orthographic drawing software?</H2>
      <P>
        A machine shop, fabricator or 3D print service often gets a model and
        no drawing. Someone has to check the size, write a quote and agree
        the part with the customer. A clean set of views does all three.
      </P>
      <P>We judged each tool on five questions:</P>
      <UL>
        <LI>
          <Strong>Does it read the files you get?</Strong> STL from print
          customers, STEP from engineers, sometimes OBJ or 3MF.
        </LI>
        <LI>
          <Strong>Are the views right?</Strong> Aligned, in the projection
          your customer expects, with hidden edges dashed.
        </LI>
        <LI>
          <Strong>Are the sizes true?</Strong> A drawing at the wrong scale is
          worse than none.
        </LI>
        <LI>
          <Strong>Can you finish the drawing?</Strong> Feature dimensions,
          tolerances, a title block, then DXF, DWG or PDF out.
        </LI>
        <LI>
          <Strong>What does it cost a business?</Strong> Many free plans rule
          out commercial work.
        </LI>
      </UL>
      <P>
        One rule trips people up. Glasgow Caledonian University&apos;s course
        notes put it simply: &quot;The difference between First Angle and Third
        Angle is in the positioning&quot;. In third angle, the US habit,
        &quot;The PLAN is always projected ABOVE the FRONT view.&quot;
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        On 10 December 2026 we modeled two parts in a short Python script, so
        we knew every size before any tool touched them:
      </P>
      <UL>
        <LI>
          <Strong>An L-bracket:</Strong> 80 by 50 by 40 mm with 6 mm walls,
          saved as a 20-triangle STL.
        </LI>
        <LI>
          <Strong>A bushing:</Strong> 40 mm across, 12 mm thick, with a 16 mm
          bore, saved as a 768-triangle STL with 96 facets around each circle.
        </LI>
      </UL>
      <P>
        We loaded both into TechDraw AI, downloaded the DXF, DWG and PDF, and
        then read the DXF with our own script. That check does not trust the
        tool&apos;s screen: it measures the lines in the file.
      </P>
      <P>
        <Strong>Tested hands-on:</Strong> TechDraw AI, the only tool here that
        makes a drawing in the browser with no account.
      </P>
      <P>
        <Strong>Reviewed from public pages:</Strong> FreeCAD, Onshape, Fusion,
        SOLIDWORKS, Shapr3D and SketchUp. They need an install, an account or
        a paid seat, and we create no accounts for these tests. We read each
        product, help and pricing page the same day.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. We list what TechDraw AI left out of our
        test drawings next to what it got right.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices from each vendor's own page, checked 10 December 2026 (USD)"
        head={["#", "Tool", "Best for", "Price checked 10 Dec 2026", "Free option", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI Orthographic Drawing Maker", "Quick views from a customer's STL or STEP", "Free", "Yes, no account", "Yes"],
          ["2", "FreeCAD TechDraw", "Full drawings at no cost", "Free, open source", "Yes", "No (desktop)"],
          ["3", "Onshape", "Teams working in the browser", "Standard $1,500 per user per year", "Public, non-commercial only", "No"],
          ["4", "Autodesk Fusion", "Small shops doing CAD and CAM", "$680 a year or $85 a month", "Personal use, 1 sheet print only", "No"],
          ["5", "SOLIDWORKS", "Shops whose customers use SOLIDWORKS", "Standard $2,820 a year", "No (Makers $48 a year, personal)", "No"],
          ["6", "Shapr3D", "Drawing on an iPad", "Solo $199.99 a year", "Yes, no drawing export", "No"],
          ["7", "SketchUp Pro with LayOut", "Wood, cabinet and fabrication shops", "$33.25 a month, billed yearly", "No LayOut on free plans", "No"],
        ]}
      />
      <P>
        Price is half the story. The next table shows what each tool does
        with the drawing itself, from its own pages or our test.
      </P>
      <Table
        caption="Drawing features, from each vendor's page or our own session on 10 December 2026"
        head={["Tool", "Runs on", "Views made for you", "Hidden lines", "Exports", "Feature dimensions"]}
        rows={[
          ["TechDraw AI", "Any browser", "Yes, 7 to choose from", "Yes, dashed", "DXF, DWG, SVG, PDF", "No, overall only"],
          ["FreeCAD TechDraw", "Windows, macOS, Linux", "Yes, projection group", "Not stated", "DXF, SVG, PDF", "Yes"],
          ["Onshape", "Browser, iPad, phones", "Yes, standard views", "Not stated", "PDF, DWG, DXF", "Yes, with GD&T"],
          ["Autodesk Fusion", "Windows, macOS", "Yes, automated drawings", "Not stated", "DXF for sheet metal flats", "Yes, with tolerances"],
          ["SOLIDWORKS", "Windows (desktop)", "Yes, drag and drop", "Not stated", "Not stated on pages read", "Yes"],
          ["Shapr3D", "Windows, macOS, iPad", "Yes", "Yes", "DWG, DXF, PDF (paid)", "Yes, with tolerances"],
          ["SketchUp LayOut", "Desktop", "Yes, scaled views", "Not stated", "PDF, DWG/DXF, JPG", "Yes, associative"],
        ]}
      />

      <H2 id="ranking">The 7 orthographic drawing tools, one by one</H2>

      <H3>1. TechDraw AI Orthographic Drawing Maker: best for quick views from a customer file</H3>
      <Figure
        src="/blog/odw-td-bracket.webp"
        alt="TechDraw AI Orthographic Drawing Maker showing our L-bracket model on the left and its top, front and right side views on the right, with a dashed hidden line and 80, 40 and 50 mm dimensions"
        width={1440}
        height={677}
        caption="Our L-bracket in TechDraw AI. Third angle: top view above the front, right side to the right, one hidden edge dashed."
      />
      <P>
        Best for: a shop that needs a clean set of views from an STL or STEP
        today, to check size, quote or send for approval. You drop the file on
        the page and the drawing appears beside the model.
      </P>
      <P>
        The page promises &quot;No sign-up · no upload · no watermark · true
        millimetres&quot;. It reads STL, STEP, IGES, OBJ, 3MF and PLY, and says
        the file &quot;is read in the browser and never uploaded.&quot; We
        needed no account to download any of the four formats.
      </P>
      <UL>
        <LI>
          <Strong>Views:</Strong> front, top and right by default, plus left,
          rear, bottom and isometric. You can &quot;choose third angle or
          first angle&quot;.
        </LI>
        <LI>
          <Strong>Lines:</Strong> hidden edges dashed, and a corner-angle
          slider that decides which facet edges on a curved face count as
          real edges.
        </LI>
        <LI>
          <Strong>Out:</Strong> DXF, SVG, DWG and PDF, with the PDF at 1:1 or
          fitted to A4, A3 or Letter.
        </LI>
      </UL>
      <Figure
        src="/blog/odw-td-controls.webp"
        alt="TechDraw AI drawing controls: third angle or first angle, view buttons for front, top, right, left, rear, bottom and isometric, line options and download buttons for DXF, SVG, DWG and PDF"
        width={1440}
        height={724}
        caption="The controls after loading a file: projection, views, line options and four download formats."
      />
      <P>
        The limits showed up in our test. It adds only the overall width,
        height and depth: no dimension on the 6 mm wall or the 16 mm bore,
        and no center lines. The
        page is honest about it; it &quot;leaves you the feature dimensions
        and the title block&quot;.
      </P>
      <P>
        It also treats the file&apos;s Z axis as up. Our bracket was modeled
        lying down, so the L shape landed in the top view. We found no rotate
        control, so export your model the right way up or pick the views to
        suit.
      </P>

      <H3>2. FreeCAD TechDraw: best free tool for a complete drawing</H3>
      <P>
        Best for: a shop that wants a real drawing sheet, dimensions and all,
        and pays nothing. FreeCAD is &quot;free and open source software
        under the LGPL-2.0-or-later license&quot;. Its news page announced
        FreeCAD 26.3 this month.
      </P>
      <P>
        The TechDraw workbench builds pages from a 3D model &quot;which can
        be further exported to different formats like DXF, SVG, and
        PDF.&quot; A projection group places several aligned views at once,
        in first or third angle. It also does sections, detail views and
        dimensions.
      </P>
      <P>
        The catch is time. It is a desktop install for Windows, macOS and
        Linux, and the workbench takes a while to learn. The video below is a
        good 15-minute start.
      </P>
      <VideoEmbed
        id="02Gv4gN117M"
        title="FreeCAD Learn the Basics of Tech Draw Workbench in 15 minutes"
        caption="MangoJelly Solutions walks through a TechDraw sheet from a 3D part: views, dimensions and export."
      />

      <H3>3. Onshape: best browser CAD for teams</H3>
      <P>
        Best for: a shop with several people who model and draw, and want no
        installs. Onshape runs in the browser and on iPad and phones, and its
        drawings stay linked to the model and bill of materials.
      </P>
      <UL>
        <LI>
          <Strong>Drawings:</Strong> standard and custom views, sections, GD&amp;T
          and ANSI or ISO standards. &quot;Onshape supports export of PDF,
          DWG, and DXF formats.&quot;
        </LI>
        <LI>
          <Strong>Price:</Strong> Standard is $1,500 per user per year,
          Professional $2,500.
        </LI>
        <LI>
          <Strong>The catch:</Strong> the Free plan is for
          &quot;non-commercial product designs that are open-source publicly
          online&quot;. &quot;Only paid plans support private data and
          commercial use.&quot; A customer&apos;s part does not belong there.
        </LI>
      </UL>

      <H3>4. Autodesk Fusion: best all-in-one for small CAD and CAM shops</H3>
      <P>
        Best for: a small shop that models, programs and draws in one place.
        Fusion&apos;s automated drawings make 2D sheets from the 3D design,
        with dimensions, notes and tolerances, and DXF flat patterns for
        sheet metal.
      </P>
      <UL>
        <LI>
          <Strong>Price:</Strong> $680 a year or $85 a month. Fusion for
          Manufacturing is $2,040 a year.
        </LI>
        <LI>
          <Strong>Free license:</Strong> &quot;For personal, non-commercial
          projects only&quot;, for people earning under $1,000 a year from it.
          Autodesk&apos;s help page says drawings are &quot;Single sheet, print
          only.&quot;
        </LI>
        <LI>
          <Strong>Platform:</Strong> &quot;Fusion runs as a desktop app on
          Windows and macOS&quot;.
        </LI>
      </UL>

      <H3>5. SOLIDWORKS: best when your customers send SOLIDWORKS files</H3>
      <P>
        Best for: a machine shop whose customers design in SOLIDWORKS and
        expect drawings back in the same system. The plans page lists
        &quot;parts, assemblies and drawings capabilities&quot;, and its
        cloud Drafter says: &quot;Drag and drop your 3D model into a drawing
        to automatically create a view.&quot;
      </P>
      <UL>
        <LI>
          <Strong>Price:</Strong> &quot;3DEXPERIENCE SOLIDWORKS Standard is
          $2,820 USD/year&quot;. Professional is $3,456 and Premium $4,716.
        </LI>
        <LI>
          <Strong>Makers:</Strong> $48 a year, but only for personal use and
          &quot;less than $2,000 USD in annual revenue&quot;.
        </LI>
        <LI>
          <Strong>Platform:</Strong> the desktop version runs on Windows.
        </LI>
      </UL>

      <H3>6. Shapr3D: best for drawing on an iPad</H3>
      <P>
        Best for: a shop owner who sketches parts on a tablet and wants
        drawings from the same model. Shapr3D lets you set scale and views,
        &quot;include hidden lines, or add multiple projections&quot;, with
        ISO or ANSI layout, tolerances and section views.
      </P>
      <UL>
        <LI>
          <Strong>Price:</Strong> Solo is $199.99 billed yearly; Studio is
          $449.99 a year per editor.
        </LI>
        <LI>
          <Strong>The catch:</Strong> the free plan has 2 projects and export
          is &quot;Low-res STL and 3MF only&quot;. No DXF, DWG or PDF until you
          pay.
        </LI>
        <LI>
          <Strong>Platform:</Strong> Windows, macOS, iPad and iPhone.
        </LI>
      </UL>

      <H3>7. SketchUp Pro with LayOut: best for wood and fabrication shops</H3>
      <P>
        Best for: cabinet, furniture and steel fabrication shops that already
        model in SketchUp. LayOut places several scaled views of the model on
        a page, with associative dimensions, and exports &quot;such as PDF,
        DWG/DXF, and JPG&quot;.
      </P>
      <P>
        SketchUp Pro is $33.25 a month per user, billed yearly, and includes
        LayOut. No free plan includes it.
      </P>

      <H2 id="test-results">What did our two test parts show?</H2>
      <P>
        Here is what TechDraw AI drew, and what its DXF measured when our
        own script read it.
      </P>
      <Table
        caption="Our test, 10 December 2026. Reference sizes from our own model script; output read from the downloaded DXF"
        head={["Check", "L-bracket (reference)", "L-bracket (TechDraw AI)", "Bushing (reference)", "Bushing (TechDraw AI)"]}
        rows={[
          ["Overall size", "80 x 50 x 40 mm", "80, 50 and 40 mm dimensions", "40 x 40 x 12 mm", "40, 40 and 12 mm dimensions"],
          ["Hidden edges", "One, in the front view", "Dashed in the right place", "Bore, in both side views", "Dashed, 16.0 mm apart"],
          ["Feature sizes", "6 mm walls", "Not dimensioned", "16 mm bore", "Drawn at 16.0 mm, not dimensioned"],
          ["Curves", "None", "n/a", "96 facets per circle", "Smooth, no facet stripes"],
          ["DXF contents", "n/a", "Layers VISIBLE, HIDDEN, DIM, TEXT; units mm", "n/a", "Circles as 97-point polylines"],
          ["Flaws found", "n/a", "Hidden edge written twice", "n/a", "No center lines"],
        ]}
      />
      <Figure
        src="/blog/odw-dxf-check.webp"
        alt="The L-bracket DXF re-drawn by our own script in black on white: top view with a 50 mm dimension, front view with 40 and 80 mm dimensions and a dashed hidden line, and the right side view"
        width={1304}
        height={960}
        caption="TechDraw AI's DXF, opened and re-drawn by our own script instead of the tool. Sizes and layers matched."
      />
      <Figure
        src="/blog/odw-td-bushing.webp"
        alt="TechDraw AI showing a bushing model and its drawing: a top view with two circles and front and right side views with dashed lines for the bore"
        width={1440}
        height={677}
        caption="The bushing: the bore shows as dashed lines in both side views. No bore diameter or center lines were added."
      />
      <P>
        Two details matter if the DXF goes to CAM. The circles come out as 96 short
        straight segments, not true arcs, so CAM sees a polygon, not a hole.
        And the bracket&apos;s hidden edge was written twice, on top of
        itself, so clean up duplicates if you edit the file.
      </P>
      <P>A routine that works for most shops:</P>
      <OL>
        <LI>
          <Strong>Get the views</Strong> from the customer&apos;s file in
          TechDraw AI, in the projection they expect.
        </LI>
        <LI>
          <Strong>Check the overall size</Strong> against the quote request
          and your stock.
        </LI>
        <LI>
          <Strong>Add feature dimensions and a title block</Strong> in your
          CAD tool, FreeCAD if you have nothing else.
        </LI>
        <LI>
          <Strong>Send the PDF for sign-off</Strong> before any metal is cut.
        </LI>
      </OL>

      <H2 id="show-the-client">From the drawing to the client: showing the finish</H2>
      <P>
        A drawing answers the shop&apos;s question: what size, what shape?
        The customer often asks another one: what will it look like? Powder
        coat color, bare aluminum, a material in place of a clay model.
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/start" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on renders of a CNC router and a
        carved ornament by two designers on Behance. Each run asked for one
        change. Seven of eight came back usable; we dropped the eighth.
      </P>
      <Figure
        src="/blog/odw-clay-to-color-pair.webp"
        alt="Left: a white clay render of a CNC router. Right: the same router rendered with orange steel side plates, silver aluminum rails and black motors"
        width={1412}
        height={394}
        caption="Asked: turn the clay model into real materials. Got orange steel plates, silver rails and black motors on the same shape."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-router-plywood-pair.webp"
        alt="Left: a CNC router with an empty slotted bed. Right: the same router with a sheet of birch plywood clamped on the bed"
        width={1412}
        height={467}
        caption="Asked: a sheet of birch plywood clamped on the bed. Got it, with one small clamp visible at the front."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-router-front-blue.webp"
        alt="A CNC router seen straight from the front on an orange glowing platform, with its gantry legs recolored cobalt blue"
        width={1200}
        height={799}
        caption="Asked: the orange frame in cobalt blue. The gantry legs turned blue; the long base rail stayed dark, so this one is partial."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-rail-black.webp"
        alt="Close-up of the router's side rail in matte black instead of orange, with teal and orange cables along it"
        width={1200}
        height={799}
        caption="Asked: the orange side rail in matte black anodized aluminum. Got it; the cables and table stayed."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-carriage-steel.webp"
        alt="Close-up of the router carriage and stepper motor, with the frame beside it in brushed silver aluminum instead of orange"
        width={1200}
        height={799}
        caption="Asked: the orange frame by the carriage in brushed aluminum. Got it; the motor, belt and tubes are unchanged."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-clay-closeup-color.webp"
        alt="Close-up of the router carriage rendered in silver aluminum with a black motor, black cable chain and teal air tubes"
        width={1200}
        height={675}
        caption="Asked: the white clay close-up in aluminum, black and teal. Got it, the shapes kept."
        credit={DS}
        creditUrl={DS_URL}
      />
      <Figure
        src="/blog/odw-carving-maple.webp"
        alt="A carved berry and leaf ornament in pale maple wood on a black background"
        width={1200}
        height={782}
        caption="Asked: the brown carved ornament in pale maple. Got it, every leaf kept. A polished bronze version came back too faint twice, so we dropped it."
        credit={NR}
        creditUrl={NR_URL}
      />
      <P>
        The limits matter. MeltFlex AI edits a picture. It cannot read an STL,
        it keeps nothing to scale and it does not check that a finish suits
        the part. Agree the look with it; make the part from the drawing.
      </P>
      <P>
        If you receive drawings as well as models, our{" "}
        <Internal href="/blog/best-dwg-viewer">DWG viewer</Internal> test
        covers that step. Print services fixing broken meshes should read the{" "}
        <Internal href="/blog/best-stl-repair-software">STL repair software</Internal>{" "}
        test, and CNC shops the{" "}
        <Internal href="/blog/best-g-code-viewer">G-code viewer</Internal> test.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>Autodesk Inventor.</Strong> Strong drawings, but $2,585 a
          year on Autodesk&apos;s page and Windows only. For most small shops
          it overlaps SOLIDWORKS and Fusion.
        </LI>
        <LI>
          <Strong>Solid Edge Community Edition.</Strong> Free, with automated
          drafting, but it &quot;may not be used for commercial
          purposes&quot; and its &quot;2D drawings are watermarked&quot;.
        </LI>
        <LI>
          <Strong>Flat-profile converters.</Strong> Tools that cut one outline
          from a model for a laser are a different job from a three-view
          drawing.
        </LI>
      </UL>
      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
