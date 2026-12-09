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
  slug: "best-dwg-viewer",
  title: "DWG Viewer: 6 Best for Shops and Contractors (Tested 2026)",
  description:
    "Six DWG viewers for fabricators, shops and contractors, tested 8 Dec 2026 on three Autodesk sample drawings. Free and paid picks, privacy and prices checked.",
  date: "2026-12-08",
  updated: "2026-12-08",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-dwg-viewer-collage.webp",
  ogImage: "/blog/best-dwg-viewer-og.jpg",
  heroAlt:
    "Four pictures from our test: an Autodesk stair section drawing open in TechDraw AI's DWG viewer, and three steel stairs restyled with MeltFlex AI: a matte black rail, a perforated steel balustrade and a red spiral stair",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit: "Stair renders: Ercolani Bros., Ronen Bekerman and Giovanna Griffo on Behance",
  heroCreditUrl: "https://www.behance.net/gallery/6639379/Little-Penthouse-in-Roma-%28ITALIA%29",
  keywords: [
    "dwg viewer",
    "best dwg viewer",
    "free dwg viewer",
    "dwg viewer online",
    "dwg viewer for contractors",
    "open dwg without autocad",
    "dwg trueview alternative",
    "dwg viewer mac",
  ],
  sections: [
    { id: "what-matters", title: "What a shop needs from a DWG viewer" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 6 viewers, one by one" },
    { id: "test-results", title: "What our test files showed" },
    { id: "versions", title: "Which DWG version is my file?" },
    { id: "show-the-client", title: "From the drawing to the client" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "TechDraw AI DWG Viewer",
      description:
        "Best free DWG viewer for private customer drawings: opens R14 to 2018+ files in the browser, no account, no upload. Cannot measure; skips multileader notes and paper space layouts.",
    },
    {
      name: "Autodesk DWG TrueView",
      description:
        "Best free desktop DWG viewer for Windows shops: view, measure, mark up, plot and convert DWG files to older versions. Windows only.",
      url: "https://www.autodesk.com/viewers",
    },
    {
      name: "Autodesk Viewer",
      description:
        "Best for sharing a drawing with a client or crew by link, with measure and markup. Free, but uploads need an Autodesk Account and files are kept 30 days.",
      url: "https://viewer.autodesk.com/",
    },
    {
      name: "DWG FastView",
      description:
        "Best for field crews on phones and tablets: web, Windows, iOS and Android, with length and area measuring. Premium $4.99 a month.",
      url: "https://en.dwgfastview.com/upgrade/",
    },
    {
      name: "eDrawings Viewer",
      description:
        "Best free viewer for shops that also get SOLIDWORKS parts: free on Windows and Mac, opens DWG up to AutoCAD 2018.",
      url: "https://www.edrawingsviewer.com/download-edrawings",
    },
    {
      name: "AutoCAD LT and AutoCAD Web",
      description:
        "Best when you must edit the DWG, not only view it. AutoCAD Web from $9 a month; AutoCAD LT $70 a month or $540 a year.",
      url: "https://www.autodesk.com/products/autocad-lt/buy",
    },
  ],
  faqs: [
    {
      q: "What is the best free DWG viewer for a business?",
      a: "For a quick, private look at a customer's drawing, TechDraw AI's DWG Viewer opened all three Autodesk sample files in our 8 December 2026 test in the browser, with no account and no upload. If you need to measure or print on Windows, Autodesk's free DWG TrueView does both.",
    },
    {
      q: "Can I open a DWG file without AutoCAD?",
      a: "Yes. DWG TrueView (Windows), eDrawings Viewer (Windows and Mac) and browser viewers such as TechDraw AI and Autodesk Viewer all open DWG files for free. You only need AutoCAD LT or AutoCAD Web if you have to edit the drawing.",
    },
    {
      q: "Is it safe to upload a customer's DWG to an online viewer?",
      a: "Check the terms first. Autodesk Viewer stores uploads in the US for 30 days, and ShareCAD keeps files for one week and bans commercial use. TechDraw AI's viewer reads the file inside your browser tab and never sends it to a server, which suits drawings under an NDA.",
    },
    {
      q: "Which DWG viewer works on a Mac?",
      a: "eDrawings Viewer has a free Mac app, though it cannot measure DWG files on a Mac. Browser viewers work on any Mac: TechDraw AI, Autodesk Viewer, DWG FastView's web app and AutoCAD Web. DWG TrueView is Windows only.",
    },
    {
      q: "Can a DWG viewer measure the drawing?",
      a: "Some can. DWG TrueView, Autodesk Viewer and DWG FastView have measuring tools. TechDraw AI's viewer shows the overall size and a scale bar but has no point-to-point measure, so use one of the others when you take dimensions for a quote.",
    },
    {
      q: "Why does my DWG file not open in a viewer?",
      a: "Most often the file is newer than the viewer. eDrawings reads DWG up to AutoCAD 2018, for example. Ask the sender to save the file down to an older version, or convert it with DWG TrueView, which writes versions back to R14.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "TechDraw AI: DWG Viewer, tool page and FAQ (tested 8 Dec 2026)",
    url: "/go/td-dwg-viewer",
    nofollow: true,
  },
  {
    title: "Autodesk: AutoCAD sample files, the three test drawings (downloaded 8 Dec 2026)",
    url: "https://www.autodesk.com/support/technical/article/caas/downloads/content/autocad-sample-files.html",
  },
  {
    title: "Autodesk: Find the right Autodesk viewer, DWG TrueView and Autodesk Viewer (read 8 Dec 2026)",
    url: "https://www.autodesk.com/viewers",
  },
  {
    title: "Autodesk: DWG TrueView product details and system requirements (read 8 Dec 2026)",
    url: "https://www.autodesk.com/products/dwg-trueview/product-details",
  },
  {
    title: "Autodesk Help: DWG TrueView, convert DWG files (2023 help, read 8 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/2023/ENU/DWGTrueView/files/GUID-02A76727-B2A9-4ADA-8866-3D8435985231.htm",
  },
  {
    title: "Autodesk Help: Autodesk Viewer, getting started (read 8 Dec 2026)",
    url: "https://help.autodesk.com/cloudhelp/ENU/ADSKVIEWER-Help/files/ADSKVIEWER_Help_GettingStarted_html.html",
  },
  {
    title: "Autodesk Support: Are files uploaded to Autodesk Viewer deleted after 30 days? (read 8 Dec 2026)",
    url: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Are-files-uploaded-to-the-Autodesk-Viewer-deleted-after-30-days-or-can-this-period-be-extended.html",
  },
  {
    title: "Autodesk Support: Where does Autodesk Viewer keep the data? (read 8 Dec 2026)",
    url: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Where-does-Autodesk-Viewer-keep-the-data.html",
  },
  {
    title: "Autodesk Support: Drawing format version codes for AutoCAD (read 8 Dec 2026)",
    url: "https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/drawing-version-codes-for-autocad.html",
  },
  {
    title: "Autodesk: AutoCAD LT pricing (read 8 Dec 2026, USD)",
    url: "https://www.autodesk.com/products/autocad-lt/buy",
  },
  {
    title: "Autodesk: AutoCAD Web overview (read 8 Dec 2026)",
    url: "https://www.autodesk.com/products/autocad-web/overview",
  },
  {
    title: "Gstarsoft: DWG FastView plans (read 8 Dec 2026)",
    url: "https://en.dwgfastview.com/upgrade/",
  },
  {
    title: "Gstarsoft: DWG FastView home page (read 8 Dec 2026)",
    url: "https://en.dwgfastview.com/",
  },
  {
    title: "Dassault Systemes: eDrawings Viewer download page (read 8 Dec 2026)",
    url: "https://www.edrawingsviewer.com/download-edrawings",
  },
  {
    title: "Dassault Systemes: eDrawings frequently asked questions (read 8 Dec 2026)",
    url: "https://www.edrawingsviewer.com/frequently-asked-questions",
  },
  {
    title: "SOLIDWORKS Help: eDrawings, opening files (2023 help, read 8 Dec 2026)",
    url: "https://help.solidworks.com/2023/English/edrawings/t_Opening_Files.htm",
  },
  {
    title: "ShareCAD: free online viewer (tested 8 Dec 2026)",
    url: "https://sharecad.org/",
  },
  {
    title: "ShareCAD: Terms of Use (read 8 Dec 2026)",
    url: "https://sharecad.org/Home/TermsOfUse",
  },
  {
    title: "ShareCAD: Privacy Policy (read 8 Dec 2026)",
    url: "https://sharecad.org/Home/PrivacyPolicy",
  },
  {
    title: "CADSoftTools: CST CAD Navigator, buy page (read 8 Dec 2026)",
    url: "https://cadsofttools.com/products/cst-cad-navigator/buy/",
  },
  {
    title: "Library of Congress: DWG format description fdd000445 (read 8 Dec 2026)",
    url: "https://www.loc.gov/preservation/digital/formats/fdd/fdd000445.shtml",
  },
  {
    title: "MeltFlex AI: AI stairs design tool page",
    url: "/go/ai-stairs-design",
    nofollow: true,
  },
  {
    title: "AutoCAD & Engineering Basics on YouTube: How to Measure Objects, DWG TrueView",
    url: "https://www.youtube.com/watch?v=fB6oIZi7TfY",
  },
  {
    title: "Ercolani Bros. | DoKC Lab: Little Penthouse in Roma (Behance), source photos for our renders",
    url: "https://www.behance.net/gallery/6639379/Little-Penthouse-in-Roma-%28ITALIA%29",
  },
  {
    title: "Ronen Bekerman: NH House (Behance), source renders for our test",
    url: "https://www.behance.net/gallery/63569453/NH-House",
  },
  {
    title: "Giovanna Griffo: Minimal Illusion (Behance), source photo for our test",
    url: "https://www.behance.net/gallery/14901703/Minimal-Illusion",
  },
  {
    title: "Mahmoud M. Abd El Aziz: Sculptural Staircase (Behance), source render for our test",
    url: "https://www.behance.net/gallery/257608355/Sculptural-Staircase-Beyond-Function",
  },
];

const ERC = "Source photo: Little Penthouse in Roma by Ercolani Bros. | DoKC Lab";
const ERC_URL = "https://www.behance.net/gallery/6639379/Little-Penthouse-in-Roma-%28ITALIA%29";
const RON = "Source render: NH House by Ronen Bekerman";
const RON_URL = "https://www.behance.net/gallery/63569453/NH-House";
const GIO = "Source photo: Minimal Illusion by Giovanna Griffo";
const GIO_URL = "https://www.behance.net/gallery/14901703/Minimal-Illusion";
const MAH = "Source render: Sculptural Staircase by Mahmoud M. Abd El Aziz";
const MAH_URL = "https://www.behance.net/gallery/257608355/Sculptural-Staircase-Beyond-Function";
const ADSK = "Test file: Autodesk AutoCAD sample files";
const ADSK_URL =
  "https://www.autodesk.com/support/technical/article/caas/downloads/content/autocad-sample-files.html";

export default function Body() {
  return (
    <>
      <Lead>
        A DWG viewer for a shop or contractor has to open the customer&apos;s
        drawing fast, show it correctly and keep it private. In our 8 December
        2026 test the best pick was{" "}
        <Ext href="/go/td-dwg-viewer" nofollow>
          TechDraw AI
        </Ext>
        &apos;s free DWG Viewer, which opened three Autodesk sample drawings in
        the browser with no account and no upload, though it skipped leader
        notes and cannot measure.
      </Lead>
      <P>
        To measure and print on Windows, take Autodesk&apos;s free DWG
        TrueView. To share a drawing by link, Autodesk Viewer. Field crews on
        phones should look at DWG FastView, Mac shops at eDrawings, and anyone
        who must edit the file at AutoCAD LT or AutoCAD Web.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>TechDraw AI is our pick for a private first look.</Strong>{" "}
            It reads the DWG inside your browser tab and never sends it to a
            server. No account is needed to view.
          </>,
          <>
            <Strong>DWG TrueView is the best free desktop viewer.</Strong> It
            measures, marks up, plots and saves files down to older versions.
            Windows only.
          </>,
          <>
            <Strong>Online viewers keep your file.</Strong> Autodesk Viewer
            stores uploads in the US for 30 days. ShareCAD keeps them a week
            and bans commercial use.
          </>,
          <>
            <Strong>Parametric drawings trip some viewers.</Strong> ShareCAD
            drew stray lines across two of our three test files. TechDraw AI
            drew them clean.
          </>,
          <>
            <Strong>Viewing is free; editing is not.</Strong> AutoCAD LT is $70
            a month or $540 a year. AutoCAD Web starts at $9 a month.
          </>,
        ]}
      />

      <H2 id="what-matters">What does a shop or contractor need from a DWG viewer?</H2>
      <P>
        A fabricator, sign shop or contractor gets DWG files from architects,
        engineers and customers. Most of the time nobody in the shop runs
        AutoCAD. The job is simple: open it, read it, quote it.
      </P>
      <P>That gives four tests we cared about:</P>
      <UL>
        <LI>
          <Strong>Does it draw the file correctly?</Strong> Geometry, layers,
          dimensions and notes, without stray lines.
        </LI>
        <LI>
          <Strong>Where does the file go?</Strong> A customer&apos;s drawing
          may be under an NDA. Uploading it to a free service is a risk.
        </LI>
        <LI>
          <Strong>Can you take numbers off it?</Strong> Measuring and printing
          matter when you quote from the drawing.
        </LI>
        <LI>
          <Strong>What does it run on?</Strong> Office PC, shop Mac or a phone
          on site.
        </LI>
      </UL>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        On 8 December 2026 we downloaded three of Autodesk&apos;s own AutoCAD
        sample files, so anyone can repeat the test. They stand in for the
        drawings a customer sends.
      </P>
      <UL>
        <LI>
          <Strong>A stair and steel section sheet</Strong> with 28 dimensions,
          36 multileader notes and 14 hatches (AutoCAD 2007 format).
        </LI>
        <LI>
          <Strong>A small floor plan</Strong> with walls, doors and windows on
          their own layers, built with AutoCAD&apos;s parametric constraints
          (AutoCAD 2010 format).
        </LI>
        <LI>
          <Strong>A mechanical hub</Strong> in three views, also parametric
          (AutoCAD 2010 format).
        </LI>
      </UL>
      <P>
        <Strong>Tested hands-on:</Strong> TechDraw AI and ShareCAD, the two
        that open a DWG without an account. We also tried Aspose&apos;s online
        viewer, but it returned a network error from our connection, so we
        cannot rate it.
      </P>
      <P>
        <Strong>Reviewed from public pages:</Strong> DWG TrueView (Windows; we
        test on a Mac), Autodesk Viewer (account needed to upload), DWG
        FastView, eDrawings Viewer, AutoCAD LT and AutoCAD Web. We read each
        product, pricing and help page the same day.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> TechDraw AI and MeltFlex AI are made by
        the publisher of this site. We show where TechDraw AI fell short in our
        test, next to what it did well.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices from each vendor's own page, checked 8 December 2026 (USD unless stated)"
        head={["#", "Viewer", "Best for", "Price checked 8 Dec 2026", "Free option", "Hands-on"]}
        rows={[
          ["1", "TechDraw AI DWG Viewer", "Private first look at a customer's drawing", "Free to view", "Yes, no account", "Yes"],
          ["2", "DWG TrueView", "Measure, print and convert on Windows", "Free", "Yes", "No (Windows)"],
          ["3", "Autodesk Viewer", "Sharing a drawing by link, with markup", "Free", "Yes, account to upload", "No (account)"],
          ["4", "DWG FastView", "Crews on phones and tablets", "Premium $4.99/mo or $45.99/yr", "Free tier, ads on mobile", "No"],
          ["5", "eDrawings Viewer", "Mac shops, SOLIDWORKS customers", "Free desktop viewer", "Yes", "No (download)"],
          ["6", "AutoCAD LT / AutoCAD Web", "Editing the DWG", "LT $70/mo or $540/yr; Web from $9/mo", "Trial", "No (account)"],
        ]}
      />
      <P>
        Price is only half of it. The next table shows what each viewer lets
        you do with the file, and where the file goes.
      </P>
      <Table
        caption="Features and file handling, from each vendor's page or our own session on 8 December 2026"
        head={["Viewer", "Runs on", "Measure", "Print or PDF", "Convert DWG version", "Where the file goes"]}
        rows={[
          ["TechDraw AI", "Any browser", "No (overall size only)", "PDF download, free login", "No", "Stays in your browser"],
          ["DWG TrueView", "Windows 10 or 11, 64 bit", "Yes", "Yes", "Yes, down to R14", "Stays on your PC"],
          ["Autodesk Viewer", "Browser", "Yes", "Not stated", "Not stated", "Uploaded, stored in the US for 30 days"],
          ["DWG FastView", "Web, Windows, iOS, Android", "Length and area", "PDF, JPEG, PNG, BMP", "Yes", "Local view in browser; cloud sync with account"],
          ["eDrawings Viewer", "Windows, Mac", "Yes on Windows; not for DWG on Mac", "Not stated", "Not stated", "Stays on your computer"],
        ]}
      />

      <H2 id="ranking">The 6 DWG viewers, one by one</H2>

      <H3>1. TechDraw AI DWG Viewer: best for a private first look</H3>
      <Figure
        src="/blog/dwv-td-annot-zoom.webp"
        alt="TechDraw AI DWG viewer showing a zoomed stair section from an Autodesk sample drawing, with layers listed on the right and download buttons for DXF, SVG, PDF, PNG, JPG and STL"
        width={1440}
        height={762}
        caption="Our stair section test file in TechDraw AI's DWG Viewer, zoomed in. Dimensions such as 3'-6&quot; [1067] are drawn; the 36 leader notes are not."
        credit={ADSK}
        creditUrl={ADSK_URL}
      />
      <P>
        Best for: opening a drawing from a customer before you quote, on any
        computer, without installing anything or handing the file to a
        stranger. You drop the DWG on the page and it appears.
      </P>
      <P>
        TechDraw says the file &quot;is opened by JavaScript running in your
        browser tab and never sent to a server&quot;. We checked the
        page&apos;s network log during our test: no upload request went out.
        Viewing &quot;needs no account at all&quot;, and it reads DWG from
        R14 to 2018 and later.
      </P>
      <P>What it did with our three files:</P>
      <UL>
        <LI>
          <Strong>Stair sheet:</Strong> 1,801 entities on 49 layers,
          dimensions included. It listed 36 MultiLeader notes
          as &quot;not drawn&quot;.
        </LI>
        <LI>
          <Strong>Floor plan:</Strong> walls, doors and windows on their
          layers, clean. Its size, 12,192 mm wide, is exactly the 40 foot
          width in the drawing.
        </LI>
        <LI>
          <Strong>Mechanical hub:</Strong> all three views, clean. It listed
          the 17 parametric dimensions as not drawn, which is how AutoCAD
          stores those constraints.
        </LI>
      </UL>
      <P>
        It tells you what it skipped, by type and count, so nothing goes
        missing quietly. You can switch layers off, hide text and read the
        overall size from the file&apos;s own units.
      </P>
      <P>
        The limits are real. There is no point-to-point measure, so you cannot
        take a hole spacing off the screen. Leader notes, tables, 3D solids
        and paper space layouts are not drawn. Dark blue lines are hard to
        read on its dark canvas.
      </P>
      <P>
        Downloads (DXF, SVG, PDF, PNG, JPG or STL) asked us to log in. TechDraw
        says a free account is enough for that; we did not create one.
      </P>

      <H3>2. Autodesk DWG TrueView: best free desktop viewer for Windows</H3>
      <Figure
        src="/blog/dwv-trueview.webp"
        alt="Autodesk viewers page with the DWG TrueView card: view or convert DWG files on Windows, with Measure, Mark up and Convert listed as key features"
        width={1440}
        height={879}
        caption="DWG TrueView on Autodesk's viewers page, 8 December 2026."
      />
      <P>
        Best for: a shop office on Windows that measures and prints from DWG
        files every day. Autodesk says it lets you &quot;open, view, and plot
        AutoCAD, DWG, and DXF files&quot;.
      </P>
      <P>
        It is free and comes from the company that makes the format. The card
        on Autodesk&apos;s page lists measure, mark up and convert. Convert
        saves a new DWG down to an older version for a customer on old
        software. The 2023 help lists targets from AutoCAD
        2018 back to R14.
      </P>
      <UL>
        <LI>
          <Strong>Platform:</Strong> Windows only. Version 2026 needs 64 bit
          Windows 10 or 11, 8 GB of RAM and 4.0 GB of disk.
        </LI>
        <LI>
          <Strong>The catch:</Strong> no Mac, no phone, no browser. A big
          install for a viewer.
        </LI>
      </UL>
      <VideoEmbed
        id="fB6oIZi7TfY"
        title="How to Measure Objects - DWG TrueView"
        caption="AutoCAD & Engineering Basics shows how to take measurements off a drawing in DWG TrueView, the step a quote depends on."
      />

      <H3>3. Autodesk Viewer: best for sharing a drawing by link</H3>
      <Figure
        src="/blog/dwv-v-autodesk.webp"
        alt="Autodesk Viewer home page: easily view and share designs in your browser, with Sign in and Sign up for free buttons"
        width={1440}
        height={879}
        caption="Autodesk Viewer, 8 December 2026. Uploading needs a free Autodesk Account."
      />
      <P>
        Best for: sending a drawing to a client or crew who has nothing
        installed, and marking it up together. Autodesk says it can
        &quot;review, measure, mark up, and share designs without installing
        software&quot;, across 80+ file types.
      </P>
      <P>
        You need an Autodesk Account to upload. The people you share with
        &quot;just need the design file or a shared link&quot;. We do not
        create accounts for reviews, so we did not test it.
      </P>
      <P>
        Mind where the file goes. Uploads are stored in the US and kept for 30
        days by default; you can extend by 30 days at a time. After that,
        Autodesk says, &quot;all data is permanently destroyed&quot;.
      </P>

      <H3>4. DWG FastView: best for crews on phones and tablets</H3>
      <P>
        Best for: installers and site crews who check a drawing on a phone.
        Gstarsoft runs DWG FastView on the web, Windows, iOS and Android, with
        one account across them.
      </P>
      <P>
        It measures length and area, and exports to PDF, JPEG, PNG and BMP.
        Its home page also says you can &quot;choose local drawings to view in
        browser, no upload needed&quot;.
      </P>
      <UL>
        <LI>
          <Strong>Price:</Strong> a free tier with ads on mobile. Premium is
          $4.99 a month or $45.99 a year; Super adds 3D for $9.99 a month or
          $67.99 a year.
        </LI>
        <LI>
          <Strong>Refunds:</Strong> a full refund within 7 days, then by days
          remaining.
        </LI>
        <LI>
          <Strong>The catch:</Strong> no Mac desktop app, and its pages do not
          say which DWG versions it reads.
        </LI>
      </UL>

      <H3>5. eDrawings Viewer: best free viewer for Mac shops</H3>
      <Figure
        src="/blog/dwv-edrawings.webp"
        alt="eDrawings home page: review 2D and 3D designs with eDrawings, with a download button"
        width={1440}
        height={879}
        caption="eDrawings, from Dassault Systemes, 8 December 2026."
      />
      <P>
        Best for: a shop on Macs, or one that also receives SOLIDWORKS parts.
        Dassault says &quot;eDrawings Viewer is a free product&quot;, on
        Windows and Mac, with mobile apps sold separately.
      </P>
      <P>
        It opens DWG and DXF, but its help puts the limit at files &quot;up to
        AutoCAD 2018&quot;. A newer file may need saving down first. And on a
        Mac, measuring cannot be switched on for DWG files, by its own FAQ.
      </P>

      <H3>6. AutoCAD LT and AutoCAD Web: best when you must edit</H3>
      <P>
        Best for: the day you need to change the drawing, not just read it.
        The free viewers above do not edit a DWG; DWG FastView adds some
        editing only on its paid plans.
      </P>
      <UL>
        <LI>
          <Strong>AutoCAD Web:</Strong> edit and annotate DWG files in the
          browser. The page showed &quot;Starting at $9&quot; a month.
        </LI>
        <LI>
          <Strong>AutoCAD LT:</Strong> full 2D drafting on the desktop.
          Autodesk&apos;s page: &quot;$540 and the price of a monthly AutoCAD
          LT subscription is $70&quot;.
        </LI>
      </UL>
      <P>
        Prices are the US prices Autodesk served us on 8 December 2026. Your
        region may show a different currency.
      </P>

      <H2 id="test-results">What did our three test files show?</H2>
      <P>
        Here is the side by side. ShareCAD is in the test because it opens a
        DWG with no account, but read why it is not ranked further down.
      </P>
      <Table
        caption="Our test, 8 December 2026, three Autodesk AutoCAD sample files. Entity counts read from each file with LibreDWG and ezdxf, and from each viewer's own report"
        head={["Test file", "DWG format", "Entities (model space)", "TechDraw AI", "ShareCAD"]}
        rows={[
          ["Stair and steel section sheet", "AC1021 (AutoCAD 2007)", "1,367", "Drawn with dimensions; 36 leader notes skipped and listed", "Drawn with dimensions and leader notes"],
          ["Floor plan, parametric", "AC1024 (AutoCAD 2010)", "48", "Clean; 14 constraint dimensions listed as not drawn", "Stray diagonal lines across the plan"],
          ["Mechanical hub, parametric", "AC1024 (AutoCAD 2010)", "88", "Clean; 17 constraint dimensions listed as not drawn", "Stray lines across all three views"],
        ]}
      />
      <P>
        TechDraw AI reported 1,801 entities on the stair sheet, more than the
        raw count in the table, probably because it counts the parts inside
        blocks.
      </P>
      <Figure
        src="/blog/dwv-annot-compare.webp"
        alt="Side by side: the stair section sheet in TechDraw AI without leader notes, and in ShareCAD with leader notes and dimensions drawn"
        width={1412}
        height={620}
        caption="The stair sheet. ShareCAD drew the leader notes; TechDraw AI skipped them and said so."
        credit={ADSK}
        creditUrl={ADSK_URL}
      />
      <Figure
        src="/blog/dwv-mech-compare.webp"
        alt="Side by side: a mechanical hub drawn cleanly in TechDraw AI, and the same file in ShareCAD with long stray lines crossing the views"
        width={1412}
        height={620}
        caption="The mechanical hub. TechDraw AI drew three clean views. ShareCAD drew the hidden constraints as stray lines across them."
        credit={ADSK}
        creditUrl={ADSK_URL}
      />
      <Figure
        src="/blog/dwv-arch-compare.webp"
        alt="Side by side: a floor plan drawn cleanly in TechDraw AI, and the same plan in ShareCAD with large stray diagonal shapes over it"
        width={1412}
        height={620}
        caption="The floor plan, the same pattern. A stray line on a shop drawing can cost a wrong cut."
        credit={ADSK}
        creditUrl={ADSK_URL}
      />
      <P>
        The lesson: no free viewer drew everything. Check one file you know
        well in any viewer before you trust it with a quote.
      </P>

      <H2 id="versions">Which DWG version is my file, and will it open?</H2>
      <P>
        A DWG file starts with a version code. A viewer that is older than the
        file may refuse it. Autodesk&apos;s own list:
      </P>
      <Table
        caption="Autodesk Support, Drawing format version codes for AutoCAD (read 8 December 2026). First release = the first one in Autodesk's row"
        head={["Code", "Used by AutoCAD", "First release"]}
        rows={[
          ["AC1014", "Release 14, 14.01 (LT97, LT98)", "R14"],
          ["AC1015", "2000, 2000i, 2002", "2000"],
          ["AC1018", "2004, 2005, 2006", "2004"],
          ["AC1021", "2007, 2008, 2009", "2007"],
          ["AC1024", "2010, 2011, 2012", "2010"],
          ["AC1027", "2013 to 2017", "2013"],
          ["AC1032", "2018 to 2024", "2018"],
        ]}
      />
      <P>
        That is why the version matters. eDrawings&apos; help says it reads
        files &quot;up to AutoCAD 2018&quot;. TechDraw AI reads R14 to 2018
        and later. To hand a
        file to someone on old software, DWG TrueView converts it down.
      </P>
      <P>
        To see your file&apos;s code, open it in a text editor: the first six
        characters are the code, such as AC1032.
      </P>

      <H2 id="show-the-client">From the drawing to the client: showing the finish</H2>
      <P>
        A viewer answers the shop&apos;s question: what are we building? The
        client asks another one: what will it look like? A stair fabricator
        reads the section in a DWG viewer, then gets asked about rail color,
        tread wood and infill panels.
      </P>
      <P>
        For that we used{" "}
        <Ext href="/go/ai-stairs-design" nofollow>
          MeltFlex AI
        </Ext>
        , the publisher&apos;s photo tool, on eight stair photos and renders
        by four designers on Behance. Each run asked for one change. All eight
        came back with the change we asked for.
      </P>
      <Figure
        src="/blog/dwv-rail-black-pair.webp"
        alt="Left: a folded steel stair with a grey steel handrail and horizontal rails. Right: the same stair with the handrail and rails in matte black"
        width={1412}
        height={1046}
        caption="Asked: the grey rail, post and four horizontal rails in matte black powder coat. Got it; treads and walls unchanged."
        credit={ERC}
        creditUrl={ERC_URL}
      />
      <Figure
        src="/blog/dwv-glass-to-bars-pair.webp"
        alt="Left: an open staircase with a frameless glass balustrade. Right: the same staircase with thin black vertical steel bars and a black handrail"
        width={1412}
        height={678}
        caption="Asked: thin black steel bars and a black handrail instead of the glass. Got it, on the stair and on the landing above."
        credit={RON}
        creditUrl={RON_URL}
      />
      <Figure
        src="/blog/dwv-green-to-perf-pair.webp"
        alt="Left: a white stair with a green glass balustrade over a dining table. Right: the same stair with a black perforated steel sheet balustrade"
        width={1412}
        height={700}
        caption="Asked: a black perforated steel panel instead of the green glass. Zoomed in, the perforation pattern is even."
        credit={RON}
        creditUrl={RON_URL}
      />
      <Figure
        src="/blog/dwv-risers-white.webp"
        alt="A folded steel stair with matte white risers and stringer and oak treads, seen from below"
        width={803}
        height={1200}
        caption="Asked: the brushed steel risers and stringer in matte white, oak treads kept. Got it."
        credit={ERC}
        creditUrl={ERC_URL}
      />
      <Figure
        src="/blog/dwv-treads-walnut.webp"
        alt="A narrow steel stair seen from above with dark walnut treads between a red wall and a white wall"
        width={803}
        height={1200}
        caption="Asked: dark walnut treads instead of light oak. Got it; the steel edge and the red wall stayed."
        credit={ERC}
        creditUrl={ERC_URL}
      />
      <Figure
        src="/blog/dwv-add-handrail.webp"
        alt="A stair with a glass balustrade and a new slim black steel handrail running along its top edge, above a dining table"
        width={1200}
        height={799}
        caption="Asked: a slim black steel handrail on top of the glass. Got it along the whole flight."
        credit={RON}
        creditUrl={RON_URL}
      />
      <Figure
        src="/blog/dwv-spiral-red.webp"
        alt="A spiral stair seen from above, its steel steps and thin balusters painted signal red against white walls"
        width={778}
        height={1200}
        caption="Asked: the dark blue spiral stair and balusters in signal red. Got it, down to the bottom turn."
        credit={GIO}
        creditUrl={GIO_URL}
      />
      <Figure
        src="/blog/dwv-spiral-steel.webp"
        alt="A sculptural spiral staircase clad in brushed stainless steel beside a kitchen and tall garden windows"
        width={1024}
        height={1024}
        caption="Asked: brushed stainless steel instead of the copper and purple cladding. Got it; the person on the stairs comes from the original render."
        credit={MAH}
        creditUrl={MAH_URL}
      />
      <P>
        The limits matter here too. MeltFlex AI edits a picture. It cannot
        open a DWG, it does not keep anything to scale, and it says nothing
        about loads or code. Use it to agree the look; build from the drawing.
      </P>
      <P>
        If you build stairs, our{" "}
        <Internal href="/blog/best-stair-design-software">
          stair design software
        </Internal>{" "}
        test goes further. Shops that also run CNC or 3D print jobs can see
        our{" "}
        <Internal href="/blog/best-g-code-viewer">G-code viewer</Internal>{" "}
        test. And if quotes come in by phone while you are on
        site, see our guide to a{" "}
        <Internal href="/blog/contractor-answering-service">
          contractor answering service
        </Internal>
        .
      </P>
      <P>A simple routine that works for most shops:</P>
      <OL>
        <LI>
          <Strong>Open the customer&apos;s DWG privately</Strong> in TechDraw
          AI and check what it lists as skipped.
        </LI>
        <LI>
          <Strong>Take the numbers</Strong> in DWG TrueView or Autodesk
          Viewer, which measure.
        </LI>
        <LI>
          <Strong>Show the client two or three finishes</Strong> on a photo of
          their space.
        </LI>
        <LI>
          <Strong>Quote from the drawing,</Strong> never from the picture.
        </LI>
      </OL>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>ShareCAD.</Strong> We tested it hands-on: free, files up to
          50 MB, and it drew the leader notes TechDraw AI skipped. But its own
          Terms of Use say it &quot;cannot be used for commercial purposes in
          any of its forms&quot;, files are processed on its servers and are
          &quot;stored for one week&quot;. That rules it out for a business.
          Its paid desktop sibling, CST CAD Navigator, is $125 a year or $310
          for life.
        </LI>
        <LI>
          <Strong>Aspose CAD Viewer.</Strong> Our upload ended in a
          &quot;Not connected&quot; error, which may be on our side. We do not
          rank what we could not test or read enough about.
        </LI>
        <LI>
          <Strong>Full CAD programs</Strong> such as BricsCAD or DraftSight.
          They open DWG files, but they are drafting tools, not viewers.
        </LI>
      </UL>
      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
