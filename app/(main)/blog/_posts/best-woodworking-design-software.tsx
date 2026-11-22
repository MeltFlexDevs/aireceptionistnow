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
  Sources,
  type Source,
  type FaqItem,
} from "../_components/prose";

export const meta = {
  slug: "best-woodworking-design-software",
  title: "The 10 Best Woodworking Design Software in 2026, Ranked",
  description:
    "Ten woodworking design programs ranked for hobby and small shops: shop drawings, cut lists, CNC, how hard each is to learn and what it costs. Prices checked November 2026.",
  date: "2026-11-22",
  updated: "2026-11-22",
  readingTime: "14 min read",
  tag: "Guides",
  hero: "/blog/best-woodworking-design-software-collage.webp",
  heroAlt:
    "A collage of seven of the ten woodworking design programs in this ranking, each in a browser window numbered by rank, with TechDraw AI large in the centre as number one",
  heroWidth: 1600,
  heroHeight: 900,
  keywords: [
    "woodworking design software",
    "best woodworking design software",
    "free woodworking design software",
    "easy woodworking design software",
    "best 3d design software for woodworking",
    "woodworking cabinet design software",
    "furniture design software",
    "woodworking plans software",
    "cut list software",
    "sketchup for woodworking",
    "furniture shop drawing from photo",
    "techdraw ai",
  ],
  sections: [
    { id: "short-answer", title: "The short answer" },
    { id: "what-you-need", title: "First: what do you need on the bench?" },
    { id: "how-we-ranked", title: "How we ranked them" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 10 programs, one by one" },
    { id: "left-out", title: "What we left out, and why" },
    { id: "how-to-choose", title: "How to pick in five minutes" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI",
      description:
        "Best overall for getting to a dimensioned shop drawing fast. Turns a photo or a hand sketch of a table, cabinet or chair into front, top and side views with real sizes; DXF and DWG for the CNC on Studio. One free drawing; Starter €29/month, Studio €89/month or €49/month yearly.",
      url: "https://techdrawai.com/ai-technical-drawing-furniture",
    },
    {
      name: "SketchUp",
      description:
        "Best 3D modeler for most woodworkers. Model every board, add up parts for a cut list, lay out plans in LayOut on Pro. SketchUp Free in the browser; Pro $399/year.",
      url: "https://sketchup.trimble.com/en/industries/woodworking",
    },
    {
      name: "Autodesk Fusion",
      description:
        "Best free path from design to CNC. Parametric CAD and CAM; free for non-commercial hobbyists under $1,000 a year in revenue. Paid $680/year.",
      url: "https://www.autodesk.com/products/fusion-360/personal",
    },
    {
      name: "SketchList 3D",
      description:
        "Best for cabinets and cut lists. Built for woodworkers, with cabinet libraries, joinery, cut lists and sheet layouts. 14-day trial; $599.99/year.",
      url: "https://sketchlist.com/",
    },
    {
      name: "Shapr3D",
      description:
        "Best on an iPad. Real CAD you sketch with a pencil, with 2D drawings and DXF on paid plans. Free for 2 projects; paid from $17/month.",
      url: "https://www.shapr3d.com/use-case/woodworking-design",
    },
    {
      name: "SOLIDWORKS for Makers",
      description:
        "Best value professional CAD. Cut lists, joinery and part drawings for a hobby price; personal use, with sales capped at $2,000 a year. $24 to $48/year.",
      url: "https://www.solidworks.com/solution/solidworks-makers/cad-woodworking-software",
    },
    {
      name: "FreeCAD with the Woodworking workbench",
      description:
        "Best fully free option, commercial use included. Open-source CAD plus an add-on with automatic cut lists and cabinet hardware. Free.",
      url: "https://github.com/dprojects/Woodworking",
    },
    {
      name: "CutList Optimizer",
      description:
        "Best cutting diagrams. Enter your parts and sheets, get an optimised layout with kerf and grain. 5 free calculations a day; from $15/month.",
      url: "https://www.cutlistoptimizer.com/",
    },
    {
      name: "Easel",
      description:
        "Best for a first hobby CNC. Design and carve in the browser. Free at one carve a week; Pro $24/month.",
      url: "https://easel.com/",
    },
    {
      name: "Vectric VCarve",
      description:
        "Best CNC carving software to own outright. 2D and 2.5D toolpaths, V-carving and 3D model import. Desktop edition from $349, Windows.",
      url: "https://www.vectric.com/products/vcarve/",
    },
  ],
  faqs: [
    {
      q: "What is the best woodworking design software?",
      a: "It depends on where you start. If you have a photo, a sketch or an existing piece and need a dimensioned shop drawing quickly, TechDraw AI gets you there in minutes without learning CAD. If you want to model a project board by board in 3D, SketchUp is what most woodworkers use and has a free browser version. For a free route that goes all the way to a CNC router, Autodesk Fusion's personal licence is the strongest. For cabinets and cut lists, SketchList 3D is built for exactly that.",
    },
    {
      q: "Is there free woodworking design software?",
      a: "Yes. SketchUp Free runs in a browser. Autodesk Fusion is free for non-commercial hobbyists who earn under $1,000 a year from it. FreeCAD with the Woodworking workbench is free and open source, commercial use included, and makes cut lists. Shapr3D's free plan allows 2 projects, Easel's free plan one carve a week, CutList Optimizer 5 calculations a day, and TechDraw AI one watermarked drawing.",
    },
    {
      q: "What is the easiest woodworking design software for beginners?",
      a: "For a drawing, TechDraw AI, because there is nothing to model: you upload a photo or sketch and type the overall sizes. For 3D, SketchUp and Shapr3D are the two that beginners pick up fastest; Shapr3D is especially natural on an iPad with a pencil. Fusion, FreeCAD and SOLIDWORKS are more powerful and take noticeably longer to learn.",
    },
    {
      q: "Which woodworking software makes a cut list?",
      a: "SketchList 3D, SOLIDWORKS for Makers and FreeCAD's Woodworking workbench produce cut lists directly, and SketchUp can add up parts for one through its reports. CutList Optimizer does not design anything but turns a parts list into an optimised cutting diagram for sheets and boards. TechDraw AI does not make a reliable cut list: its own testing found joint allowances are not visible in a photo, so it gives you the dimensions that a cut list is built from.",
    },
    {
      q: "Can AI make woodworking plans from a photo?",
      a: "Partly. TechDraw AI turns a photo of a table, cabinet or chair into front, top and side views with dimensions, once you give it the real overall width, depth and height. In its own published test, flat pieces such as a cabinet door came out close to buildable, while a chair's compound leg angles could not be measured from one photo and one width was dimensioned twice. Hidden joinery, such as a stopped housing or a tenon, has to be specified by you.",
    },
    {
      q: "What software do I need for a CNC router?",
      a: "You need design software that exports DXF or SVG, plus CAM software that turns it into G-code for your machine. Easel and Vectric VCarve do both and are the usual choices for hobby routers. Fusion includes CAM on its free personal licence. TechDraw AI and Shapr3D (on paid plans) and SketchList 3D export DXF that goes into a CAM program.",
    },
    {
      q: "Is SketchUp free for woodworking?",
      a: "SketchUp Free is free in a web browser and exports SKP, PNG and STL. The plan woodworkers usually want for printable plans and DWG is SketchUp Pro, $399 a year, which adds the desktop modeler and LayOut for 2D documents. SketchUp's own pages do not say whether the free plan allows commercial use, so check the terms if you sell your work.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: furniture shop drawings from a photo (read 22 Nov 2026)",
    url: "https://techdrawai.com/ai-technical-drawing-furniture",
  },
  {
    title: "TechDraw AI: Can AI make furniture shop drawings? We tested it (5 Aug 2026)",
    url: "https://techdrawai.com/blog/can-ai-make-furniture-shop-drawings",
  },
  {
    title: "TechDraw AI: plans, tools and limits (llms.txt, read 22 Nov 2026)",
    url: "https://techdrawai.com/llms.txt",
  },
  {
    title: "SketchUp: woodworking (read 22 Nov 2026)",
    url: "https://sketchup.trimble.com/en/industries/woodworking",
  },
  {
    title: "SketchUp: plans and pricing (read 22 Nov 2026)",
    url: "https://sketchup.trimble.com/en/plans-and-pricing",
  },
  {
    title: "SketchUp: SketchUp Free (read 22 Nov 2026)",
    url: "https://sketchup.trimble.com/en/plans-and-pricing/sketchup-free",
  },
  {
    title: "Autodesk: Fusion for personal use (read 22 Nov 2026)",
    url: "https://www.autodesk.com/products/fusion-360/personal",
  },
  {
    title: "Autodesk: Fusion personal use licence limits",
    url: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Fusion-360-Free-License-Changes.html",
  },
  {
    title: "Autodesk: new Fusion plans from January 2027 (read 22 Nov 2026)",
    url: "https://www.autodesk.com/campaigns/fusion-plans",
  },
  {
    title: "SketchList 3D: pricing (read 22 Nov 2026)",
    url: "https://sketchlist.com/pricing/",
  },
  {
    title: "SketchList 3D: system requirements",
    url: "https://sketchlist.com/system-requirements/",
  },
  {
    title: "Shapr3D: woodworking design (read 22 Nov 2026)",
    url: "https://www.shapr3d.com/use-case/woodworking-design",
  },
  {
    title: "Shapr3D: pricing (read 22 Nov 2026)",
    url: "https://www.shapr3d.com/pricing",
  },
  {
    title: "SOLIDWORKS: CAD woodworking software for makers (read 22 Nov 2026)",
    url: "https://www.solidworks.com/solution/solidworks-makers/cad-woodworking-software",
  },
  {
    title: "FreeCAD: downloads (read 22 Nov 2026)",
    url: "https://www.freecad.org/downloads.php",
  },
  {
    title: "Woodworking workbench for FreeCAD (GitHub, read 22 Nov 2026)",
    url: "https://github.com/dprojects/Woodworking",
  },
  {
    title: "CutList Optimizer (read 22 Nov 2026)",
    url: "https://www.cutlistoptimizer.com/",
  },
  {
    title: "Easel: Easel Pro features and pricing (read 22 Nov 2026)",
    url: "https://easel.com/product/easel-pro-feature-detail",
  },
  {
    title: "Vectric: VCarve (read 22 Nov 2026)",
    url: "https://www.vectric.com/products/vcarve/",
  },
  {
    title: "Vectric: buy VCarve (read 22 Nov 2026)",
    url: "https://www.vectric.com/purchase/vcarve",
  },
  {
    title: "Mozaik: products (read 22 Nov 2026)",
    url: "https://www.mozaiksoftware.com/mozaik-products",
  },
  {
    title: "Wood Designer: PolyBoard (read 22 Nov 2026)",
    url: "https://wooddesigner.org/product/polyboard/",
  },
  {
    title: "Fine Woodworking: the illustrated cut list",
    url: "https://www.finewoodworking.com/2018/11/29/the-illustrated-cutlist",
  },
];

export default function Body() {
  return (
    <>
      <Lead>
        If you have a piece of furniture, a photo of one or a sketch on the
        back of an envelope, and you need a dimensioned drawing you can build
        from, the fastest route in 2026 is{" "}
        <Ext href="https://techdrawai.com/ai-technical-drawing-furniture">
          TechDraw AI
        </Ext>
        . Upload the photo, type the real width, depth and height, and a few
        minutes later you have front, top and side views with dimensions, and
        DXF or DWG for the CNC on its Studio plan. It does not replace a 3D
        modeler, and it cannot see joints that are hidden inside the piece, so
        the next nine programs on this list are the ones woodworkers actually design and make with, from SketchUp to Fusion to a free cut-list optimiser. We
        read every vendor&apos;s own pages on 22 November 2026 and say where
        each one falls short, ours included.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is our top pick</Strong> for getting from a
            photo or sketch to a shop drawing without learning CAD. The first
            drawing is free.
          </>,
          <>
            <Strong>SketchUp is still the 3D tool most woodworkers use</Strong>
            , and SketchUp Free runs in a browser. Pro, with LayOut for plans,
            is $399 a year.
          </>,
          <>
            <Strong>Fusion is the best free route to a CNC</Strong> for
            hobbyists, but its free licence is non-commercial and its plans
            change name in January 2027.
          </>,
          <>
            <Strong>For cut lists</Strong>, SketchList 3D, SOLIDWORKS for
            Makers and FreeCAD&apos;s Woodworking workbench make them directly.
            CutList Optimizer turns any parts list into a cutting diagram.
          </>,
          <>
            <Strong>No software sees hidden joinery.</Strong> In TechDraw&apos;s
            own test, a chair&apos;s compound leg angle came back as a note,
            not a number. Check every dimension before you cut.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        Need a drawing of a piece that exists, or of the sketch in your head,
        today? TechDraw AI. Want to design a project board by board in 3D?
        SketchUp, or Shapr3D if you work on an iPad. Want to go from design to
        CNC for free? Fusion. Building cabinets and want the cut list done for
        you? SketchList 3D, or FreeCAD if you will trade money for time. Only
        need to cut sheet goods with less waste? CutList Optimizer next to
        whatever you design in.
      </P>

      <H2 id="what-you-need">First: what do you need on the bench?</H2>
      <P>
        &quot;Woodworking design software&quot; covers four different jobs,
        and most people only need one or two of them.
      </P>
      <UL>
        <LI>
          <Strong>A dimensioned drawing</Strong>: front, top and side views
          with sizes, the sheet you build from or hand to a client. TechDraw
          AI, SketchUp Pro with LayOut, Shapr3D, SOLIDWORKS.
        </LI>
        <LI>
          <Strong>A 3D model</Strong> you can turn around, change and check
          for fit before you cut. SketchUp, Fusion, Shapr3D, SketchList 3D,
          FreeCAD, SOLIDWORKS.
        </LI>
        <LI>
          <Strong>A cut list and cutting diagram</Strong>: every part, its
          size, and how to get them out of your boards and sheets. SketchList
          3D, SOLIDWORKS for Makers, FreeCAD&apos;s workbench, CutList
          Optimizer.
        </LI>
        <LI>
          <Strong>Toolpaths for a CNC router</Strong>: G-code your machine can
          run. Fusion, Easel, Vectric VCarve.
        </LI>
      </UL>

      <H2 id="how-we-ranked">How we ranked them</H2>
      <P>
        We ranked for a hobby woodworker or a small shop, not a cabinet
        factory, and weighed five things in this order:
      </P>
      <UL>
        <LI>
          <Strong>Time to a usable drawing.</Strong> How long from opening the
          program to a sheet you could build from.
        </LI>
        <LI>
          <Strong>Woodworking features.</Strong> Cut lists, joinery, sheet
          layouts, DXF for a CNC.
        </LI>
        <LI>
          <Strong>Learning curve.</Strong> What the vendor itself says, and
          what the program asks of you.
        </LI>
        <LI>
          <Strong>Free tier and price</Strong>, including whether you may sell
          what you make.
        </LI>
        <LI>
          <Strong>Platforms.</Strong> Windows, Mac, browser, iPad.
        </LI>
      </UL>
      <P>
        Weight the first one less, and SketchUp would be number one. We put it
        first because the reason most hobbyists never finish a plan is the
        weeks it takes to learn a modeler, and TechDraw AI is the one tool here
        that skips that.
      </P>
      <Callout>
        <Strong>What we did and didn&apos;t do.</Strong> We read every
        vendor&apos;s own product, pricing and help pages on 22 November 2026.
        For TechDraw AI we show drawings from its own published furniture test
        of 5 August 2026, mistakes included; we did not run new tests for this
        article. Where a vendor contradicts itself, we quote both. Prices are in
        US dollars unless a page showed us another currency. TechDraw AI is
        made by MeltFlex s.r.o., the company that also runs this site.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices as listed on each vendor's own page, 22 November 2026"
        head={["#", "Program", "Best for", "Cut list", "Free option", "Paid from"]}
        rows={[
          ["1", "TechDraw AI", "Photo or sketch to shop drawing", "No", "1 drawing", "€29/mo; DXF on €49/mo yearly"],
          ["2", "SketchUp", "3D modeling, most woodworkers", "Via reports", "SketchUp Free (web)", "$129/yr Go; $399/yr Pro"],
          ["3", "Autodesk Fusion", "Free design to CNC", "No", "Personal use, non-commercial", "$680/yr"],
          ["4", "SketchList 3D", "Cabinets and cut lists", "Yes", "14-day trial", "$599.99/yr"],
          ["5", "Shapr3D", "Designing on an iPad", "No", "2 projects", "$17/mo"],
          ["6", "SOLIDWORKS for Makers", "Pro CAD at a hobby price", "Yes", "No", "$24 to $48/yr"],
          ["7", "FreeCAD + Woodworking", "Free, commercial use allowed", "Yes", "Fully free", "Free"],
          ["8", "CutList Optimizer", "Cutting diagrams", "Diagrams", "5 a day", "$15/mo"],
          ["9", "Easel", "A first hobby CNC", "No", "1 carve a week", "$8/mo"],
          ["10", "Vectric VCarve", "CNC carving, owned outright", "No", "Trial", "$349 (Desktop)"],
        ]}
      />

      <H2 id="ranking">The 10 programs, one by one</H2>

      <H3>1. TechDraw AI: best for a shop drawing, fast</H3>
      <Figure
        src="/blog/wood-sw-techdraw.webp"
        alt='TechDraw AI furniture page: "Furniture shop drawings from a photo with AI", a photo upload box and a dimensioned multi-view drawing'
        width={1600}
        height={1067}
        caption="techdrawai.com/ai-technical-drawing-furniture, as of 22 November 2026."
      />
      <P>
        TechDraw AI does one job the rest of this list makes you work for: it
        turns a photo of a piece into a drawing you can build from. Photograph
        a table, a cabinet, a chair or a built-in, a three-quarter view of the
        whole piece works best, enter the overall width, depth and height from
        your tape measure, and it lays out front, top and side views with
        dimension lines the way a drafter would. It also works from a hand sketch, a prototype or a client&apos;s reference photo, so
        quoting a commission or documenting a piece you already built takes
        minutes instead of an evening. There is nothing to install and no CAD
        to learn.
      </P>
      <P>
        Exports are PDF for the bench and the client, DXF and DWG for a CNC
        router or a CAD program, and SVG for a laser. The DXF drops into
        SketchUp Pro, Fusion, Shapr3D or FreeCAD if you want to carry on in 3D,
        and TechDraw publishes a workflow guide for each.
      </P>
      <Figure
        src="/blog/wood-sw-techdraw-test-door.webp"
        alt="A photo of a cherry frame and panel cabinet door beside TechDraw AI's drawing of it, with a dimensioned front elevation, a top view and section A-A through the panel"
        width={1376}
        height={768}
        caption="A frame and panel door, photo and drawing, from TechDraw AI's own furniture test."
        credit="TechDraw AI, 5 August 2026"
        creditUrl="https://techdrawai.com/blog/can-ai-make-furniture-shop-drawings"
      />
      <P>
        TechDraw&apos;s own test of four pieces is the most useful thing to
        read before you try it, because it shows the failures. The cabinet
        door, flat and square, came back close to buildable, with a section
        through the panel groove. The groove is not visible in the photo; the
        drawing includes one because a frame and panel door has one, which is
        right here and would be wrong on a slab door with a routed profile.
      </P>
      <Figure
        src="/blog/wood-sw-techdraw-test-chair.webp"
        alt='A photo of an ash spindle-back dining chair beside TechDraw AI&apos;s front and side elevations, with a note reading "compound angle, not measurable from one photo" and the overall width dimensioned twice on the front view'
        width={1376}
        height={768}
        caption="The hard case: the leg angle comes back as a note, and the overall width is dimensioned twice."
        credit="TechDraw AI, 5 August 2026"
        creditUrl="https://techdrawai.com/blog/can-ai-make-furniture-shop-drawings"
      />
      <P>
        <Strong>Price:</Strong> one free drawing, as a watermarked PNG.
        Starter is €29 a month, or €11 a month billed yearly, for 120 credits
        (a drawing costs 5) with PNG export. PDF, DXF, DWG and SVG export need
        Studio, €89 a month or €49 a month billed yearly. Prices are set in
        euro; checkout shows a fixed price in US dollars.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> it is a drawing tool, not a 3D
        modeler, so you cannot design a new piece from scratch the way you
        would in SketchUp, and its 3D tools are for mechanical parts, not
        furniture. A photo has no scale, so every drawing needs your real
        measurements. Its own test found a chair&apos;s compound leg angles
        cannot be measured from one photo and that the overall width was
        dimensioned twice, and hidden joinery, a stopped housing or a tenon,
        has to be specified by you. It does not make a reliable cut list: the FAQ in its own furniture test says &quot;Not reliably&quot;, while a review quoted on its furniture page says it &quot;generated the whole BOM from one photo&quot;, and another review there mentions exporting DXF, which needs Studio. And the
        furniture page promises PDF, DXF and DWG export without saying that
        those need the Studio plan.
      </P>
      <P>
        <Strong>Best for:</Strong> documenting pieces you have built,
        reproducing an antique or a client&apos;s photo, quoting commissions,
        and anyone who needs a drawing this week and has no time to learn CAD.
      </P>

      <H3>2. SketchUp: best 3D modeler for most woodworkers</H3>
      <Figure
        src="/blog/wood-sw-sketchup.webp"
        alt='SketchUp woodworking page: "The best tool for any job", over a 3D model of a workbench, with Explore pricing and Try SketchUp buttons and a Cyber Week save 25% banner'
        width={1600}
        height={1067}
        caption="sketchup.trimble.com woodworking page, as of 22 November 2026."
      />
      <P>
        SketchUp is the program most woodworking plans, forums and YouTube
        builds assume you have. You model each board as a component, so
        changing one shelf changes every copy, and you can check a joint or a
        clearance before you cut anything. SketchUp itself pitches making a
        cut list &quot;in 3D before you build it&quot;, using its reports to
        add up parts and cost. Pro adds LayOut, which turns the model into
        dimensioned 2D plans.
      </P>
      <P>
        <Strong>Price:</Strong> SketchUp Free runs in a browser and exports
        SKP, PNG and STL. Go, for iPad and web, is $129 a year. Pro, the
        desktop modeler with LayOut and DWG, is $399 a year, on sale for
        $299.25 with code CYBERSK26 from 23 November to 4 December 2026.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> &quot;easy&quot; is relative:
        modeling a dovetailed drawer still takes real practice. The free plan
        has no LayOut, so no proper printed plans, and SketchUp&apos;s pages do
        not say whether it allows commercial use. The old SketchUp Free page
        and help URLs now return &quot;Page Not Found&quot;, and the main plans
        page does not mention the free plan at all.
      </P>
      <P>
        <Strong>Best for:</Strong> designing new furniture in 3D, and anyone
        who wants to follow published SketchUp plans.
      </P>

      <H3>3. Autodesk Fusion: best free route to a CNC</H3>
      <P>
        Fusion is parametric CAD with CAM built in: you design the part with
        sizes that drive the model, then generate the toolpaths for a CNC
        router in the same program. Autodesk markets it to woodworkers as
        furniture design software that combines CAD and CAM for CNC
        woodworking, and its personal licence is free.
      </P>
      <P>
        <Strong>Price:</Strong> free for one year at a time for qualifying
        non-commercial users who earn less than $1,000 a year from their
        projects. Autodesk&apos;s support article on the licence lists a
        maximum of 10 active documents and single-sheet, print-only drawings,
        with 2, 2.5 and 3-axis milling kept. The paid plan is $680 a year or
        $85 a month. On 28 January 2027 the plans get new names: the free one
        becomes Starter.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> the learning curve is the
        steepest of the mainstream options, and the free licence is not for
        paid work. Autodesk&apos;s own pages also disagree on the price: the
        overview says &quot;Starting at $57 / month&quot;, the FAQ says $85
        a month, and the same FAQ says &quot;$680 paid annually, or $680 paid
        every 3 years&quot;. Windows and macOS only.
      </P>
      <P>
        <Strong>Best for:</Strong> hobbyists with a CNC router who want one
        free program from design to G-code.
      </P>

      <H3>4. SketchList 3D: best for cabinets and cut lists</H3>
      <Figure
        src="/blog/wood-sw-sketchlist.webp"
        alt='SketchList 3D homepage: "SketchList 3D Woodworking Design Tool Built for Craftsmen", with a 3D model of a chest of drawers in the editor'
        width={1600}
        height={1067}
        caption="sketchlist.com, homepage as of 22 November 2026."
      />
      <P>
        SketchList 3D is the only program here designed from the start for
        woodworkers rather than adapted for them. You build with boards, not
        shapes, drag joinery and contours onto parts, reuse cabinet and
        furniture libraries, and get the cut list, an optimised material
        layout and DXF for a CNC out of the same model. Its pitch is
        &quot;without the CAD frustration&quot;, with free weekly live user
        meetings to back it up.
      </P>
      <P>
        <Strong>Price:</Strong> a 14-day free trial with no card, then $79.99
        a month, $599.99 a year, $899.99 for two years, or $999.99 one-time
        with a year of maintenance.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> no free plan, and it is the
        most expensive subscription on this list after Fusion. Windows and
        Mac only, and it &quot;may not run on a Windows Virtual Machine&quot;.
        Its Mac requirements are muddled: one page lists Catalina, Monterey or
        Mojave and also &quot;Mac OS 10.13 or higher&quot;.
      </P>
      <P>
        <Strong>Best for:</Strong> cabinet makers and anyone whose projects
        are mostly boxes, doors and drawers.
      </P>

      <H3>5. Shapr3D: best on an iPad</H3>
      <Figure
        src="/blog/wood-sw-shapr3d.webp"
        alt='Shapr3D woodworking page: "Woodworking design software: Imagine your next furniture project in 3D", with a 3D model of a cabinet and feature notes for beginners, iPad and Apple Pencil and 2D drawings'
        width={1600}
        height={1067}
        caption="shapr3d.com woodworking page, as of 22 November 2026."
      />
      <P>
        Shapr3D is real solid-modeling CAD that feels, in its own words,
        &quot;like sketching with pen and paper&quot;: on an iPad you draw
        with the Apple Pencil and push faces into solids. It makes 2D
        technical drawings and exports DXF, SVG, STL and STEP for CAM software
        or a CNC router, on Windows, macOS, iPad and iPhone.
      </P>
      <P>
        <Strong>Price:</Strong> the free plan allows 2 projects with
        basic-quality STL and 3MF export. Paid plans start at $17 a month;
        DXF, DWG, STEP and technical drawings need the paid Solo plan.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> no cut list. Two projects on
        the free plan is a trial, not a workshop. The woodworking page still
        offers a 14-day trial of &quot;Shapr3D Pro&quot;, a plan the pricing
        page no longer lists.
      </P>
      <P>
        <Strong>Best for:</Strong> woodworkers who think with a pencil and
        own an iPad.
      </P>

      <H3>6. SOLIDWORKS for Makers: best value professional CAD</H3>
      <P>
        SOLIDWORKS is industrial CAD, and its Makers edition sells it for a
        hobby price. Its woodworking page promises cut lists, bills of
        materials and part drawings, joints such as dovetails, mortise and
        tenon and pocket screws, DXF and DWG export, and 2.5 and 3-axis CAM.
        The desktop version runs on Windows; the browser version, xDesign,
        runs on Macs, Chromebooks and tablets.
      </P>
      <P>
        <Strong>Price and where it falls short:</Strong> it is priced for personal use: you may sell what you make up to $2,000 a year, and Makers files open only in SOLIDWORKS for Makers. The page cannot agree on what
        it costs: the offer says $24 a year, half the usual price, or $15 a
        month, while the FAQ on the same page says $48 a year. It is also a
        big program to learn for a bookcase.
      </P>
      <P>
        <Strong>Best for:</Strong> hobbyists who use SOLIDWORKS at work, or
        want to learn it.
      </P>

      <H3>7. FreeCAD with the Woodworking workbench: best fully free</H3>
      <Figure
        src="/blog/wood-sw-freecad.webp"
        alt="The dprojects Woodworking repository on GitHub, a FreeCAD add-on, showing its folders, an MIT licence and its latest release"
        width={1600}
        height={1067}
        caption="github.com/dprojects/Woodworking, as of 22 November 2026."
      />
      <P>
        FreeCAD is open-source parametric CAD for Windows, Mac and Linux, with
        no sign-up and no paywall. On its own it is a general engineering
        tool. The community Woodworking workbench turns it into a cabinet
        designer, &quot;designed primarily for creating simple cabinets for
        your home or garage&quot;, with an automatic cut list, dowels, screws
        and minifix fittings, and wood weight and cost estimates.
      </P>
      <P>
        <Strong>Price:</Strong> free. Both are open source, and the workbench
        is MIT licensed, so you can sell what you make.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> the steepest learning curve on
        this list, and the workbench is one developer&apos;s project, not a
        supported product.
      </P>
      <P>
        <Strong>Best for:</Strong> anyone who will invest time instead of
        money, especially for shop and garage cabinets.
      </P>

      <H3>8. CutList Optimizer: best cutting diagrams</H3>
      <Figure
        src="/blog/wood-sw-cutlist.webp"
        alt="CutList Optimizer web app with panel and stock sheet tables and options for kerf, labels, materials, edge banding and grain direction"
        width={1600}
        height={1067}
        caption="cutlistoptimizer.com, as of 22 November 2026."
      />
      <P>
        CutList Optimizer does not design anything. You type in the parts you
        need and the sheets or boards you have, and it works out how to cut
        them with the least waste, allowing for blade kerf, grain direction
        and edge banding. Diagrams export as PDF, image, Excel, SVG or DXF.
      </P>
      <P>
        <Strong>Price:</Strong> 5 calculations a day free, with 5 saved
        projects. Silver is $15 a month and Gold $25, with 10% off yearly. A
        3-day pass is $4.90.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> you still need something to
        design in. Several options are paid only.
      </P>
      <P>
        <Strong>Best for:</Strong> anyone cutting plywood or MDF, next to
        whichever program above you design in.
      </P>

      <H3>9. Easel: best for a first hobby CNC</H3>
      <Figure
        src="/blog/wood-sw-easel.webp"
        alt='Easel homepage: "Easel is the easiest software for design and CNC machining", with photos of carved wood projects'
        width={1600}
        height={1067}
        caption="easel.com, homepage as of 22 November 2026."
      />
      <P>
        Easel, from Inventables, is design and CNC software in one browser
        tab: draw or import a design, preview the carve and send it to the
        machine. It writes standard G-code, and its own claim is &quot;no
        experience needed&quot;.
      </P>
      <P>
        <Strong>Price:</Strong> free forever at one carve or G-code export a
        week. Starter is $8 a month or $72 a year; Pro is $24 a month, $216 a
        year or $599 for three years.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> it is for signs, inlays and
        carvings, not furniture: no cut lists, no joinery. Raster carving needs Starter or Pro.
      </P>
      <P>
        <Strong>Best for:</Strong> a first desktop CNC router and sign work.
      </P>

      <H3>10. Vectric VCarve: best CNC carving software to own</H3>
      <Figure
        src="/blog/wood-sw-vcarve.webp"
        alt='Vectric VCarve product page: "Add 2.5D decorative carving strategies", with a price shown in euro and a carved relief panel'
        width={1600}
        height={1067}
        caption="vectric.com VCarve page as shown to us from Europe, in euro, 22 November 2026."
      />
      <P>
        VCarve is the CNC software many hobby and small-shop router owners
        settle on: 2D and 2.5D toolpaths, V-carving, and import of 3D models
        to carve. The Desktop edition is &quot;aimed at hobby or
        non-production environments&quot; and limited to 24 by 24 inch jobs;
        Pro adds nesting and job set-up sheets.
      </P>
      <P>
        <Strong>Price:</Strong> Desktop from $349, which Vectric presents as
        $14.54 a month over two years (our screenshot shows the euro price
        Vectric gave a European visitor). Pro and Aspire prices did not load
        on Vectric&apos;s site for us. A fully functional trial withholds
        saving toolpaths and some exports.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> it makes toolpaths, not
        furniture designs, and it is Windows only; Vectric&apos;s Mac product,
        Spark, is a separate beginner tool.
      </P>
      <P>
        <Strong>Best for:</Strong> router owners who would rather buy once
        than subscribe.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>Mozaik.</Strong> Excellent cabinet shop software, from
          design to cut lists and G-code for more than 175 CNC brands, but
          Windows only, $125 to $325 a month and with only a paid trial. The
          right tool once cabinets pay your rent.
        </LI>
        <LI>
          <Strong>PolyBoard and Cabinet Vision.</Strong> Production cabinet
          software: PolyBoard costs $2,795 to $5,295, and Cabinet Vision
          publishes no price at all.
        </LI>
        <LI>
          <Strong>Cut-list phone apps.</Strong> Useful calculators, not design
          software.
        </LI>
      </UL>
      <P>
        If what you actually need is engineering CAD from a prompt or a photo,
        not furniture, our ranking of the{" "}
        <Internal href="/blog/best-ai-cad-generator">
          best AI CAD generators
        </Internal>{" "}
        covers nine of those.
      </P>

      <H2 id="how-to-choose">How to pick in five minutes</H2>
      <UL>
        <LI>
          <Strong>&quot;I have a photo or a sketch and need a drawing.&quot;</Strong>{" "}
          TechDraw AI.
        </LI>
        <LI>
          <Strong>&quot;I want to design new furniture in 3D.&quot;</Strong>{" "}
          SketchUp; Shapr3D on an iPad.
        </LI>
        <LI>
          <Strong>&quot;I have a CNC and no budget.&quot;</Strong> Fusion for
          personal use, or Easel for signs.
        </LI>
        <LI>
          <Strong>&quot;I build cabinets.&quot;</Strong> SketchList 3D, or
          FreeCAD with the Woodworking workbench if you will put the time in.
        </LI>
        <LI>
          <Strong>&quot;I waste too much plywood.&quot;</Strong> CutList
          Optimizer.
        </LI>
      </UL>
      <P>
        Whichever you choose, the rule from TechDraw&apos;s chair test holds
        for every program here: the sizes you give it are right, and the
        sizes it decides for you need checking. Measure twice, then check the
        drawing once more.
      </P>

      <H2 id="faq">FAQ</H2>
      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
