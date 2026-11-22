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
  slug: "ikea-room-planner",
  title: "IKEA Room Planner: 8 Ways to Plan a Room With IKEA, Ranked",
  description:
    "IKEA folded its US room planner into Kreativ. Eight ways to plan a room with real IKEA furniture, ranked: what each shows, where it fails, what it costs.",
  date: "2026-11-22",
  updated: "2026-11-22",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/ikea-room-planner-collage.webp",
  heroAlt:
    "A collage of seven of the eight ways to plan a room with IKEA furniture in this ranking, each in a browser window numbered by rank, with MeltFlex AI large in the centre as number one",
  heroWidth: 1600,
  heroHeight: 900,
  keywords: [
    "ikea room planner",
    "room planner ikea",
    "ikea kreativ room planner",
    "ikea kreativ",
    "ikea home planner",
    "ikea 3d room planner",
    "ikea living room planner",
    "ikea bedroom planner",
    "plan a room with ikea furniture",
    "ikea furniture in my room",
    "ikea room design app",
    "meltflex ai",
  ],
  sections: [
    { id: "short-answer", title: "The short answer" },
    { id: "where-it-went", title: "Where did the IKEA room planner go?" },
    { id: "how-we-ranked", title: "How we ranked them" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 8 options, one by one" },
    { id: "left-out", title: "What we left out, and why" },
    { id: "how-to-choose", title: "Which one for your room" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "MeltFlex AI",
      description:
        "Best overall for seeing a whole room of IKEA furniture on a photo of your own room. Redesigns the photo in about 20 seconds and places real IKEA products, with prices and links, on the free tier. Standard €19/month or €12/month yearly.",
      url: "https://www.meltflexai.com/",
    },
    {
      name: "IKEA Kreativ",
      description:
        "Best free official tool. IKEA's own room designer: real IKEA 3D models with price and availability, from a LiDAR scan, typed room dimensions or a photo. Free; no textiles, ceiling items or full kitchens.",
      url: "https://www.ikea.com/us/en/home-design/",
    },
    {
      name: "IKEA product planners (PAX, BESTÅ, KALLAX and more)",
      description:
        "Best for one storage system or sofa. Configure every module and organizer of a single IKEA series exactly and save the design. Free, online.",
      url: "https://www.ikea.com/us/en/planners/",
    },
    {
      name: "IKEA Kitchen planner",
      description:
        "Best for kitchens, which Kreativ does not do. A free 3D kitchen planner in the browser; not compatible with mobile devices.",
      url: "https://www.ikea.com/us/en/planners/kitchen-planner/",
    },
    {
      name: "IKEA free planning appointment",
      description:
        "Best if you would rather a person did it. A free 1-hour session (90 minutes for kitchens) that ends with a 3D plan, product list and price estimate.",
      url: "https://www.ikea.com/us/en/customer-service/services/planning-consultation/",
    },
    {
      name: "IKEA interior design service",
      description:
        "Best for a whole-room plan from a designer. $149 per room for two virtual meetings, a floor plan and a walk-through model, with one revision.",
      url: "https://www.ikea.com/us/en/customer-service/services/interior-design-services-for-every-budget-pub21dbc3d0/",
    },
    {
      name: "SketchUp with 3D Warehouse IKEA models",
      description:
        "Best for full floor plans built to the millimetre. Thousands of IKEA models uploaded by users, not by IKEA, so check each one against the product page.",
      url: "https://3dwarehouse.sketchup.com/",
    },
    {
      name: "Planner 5D",
      description:
        "Good floor plans and 3D, but we found no IKEA products in it, so you plan with look-alikes. Free plan; Premium $59.99/year.",
      url: "https://planner5d.com/",
    },
  ],
  faqs: [
    {
      q: "Does IKEA still have a room planner?",
      a: "Yes, but in the US it is now IKEA Kreativ. On ikea.com/us/en/planners, the bedroom, living room, office, hallway, dining room and children's room planners all open Kreativ. Only the kitchen, bathroom and outdoor planners, plus the product planners for series such as PAX and BESTÅ, are separate tools.",
    },
    {
      q: "Is the IKEA room planner free?",
      a: "Yes. IKEA Kreativ, the kitchen planner and the product planners are all free, and IKEA also offers free planning appointments of one hour, or 90 minutes for kitchens.  What IKEA charges for is its interior design service, $149 per room, and in-home kitchen planning, $199, which is credited toward installation if IKEA installs the kitchen.",
    },
    {
      q: "Can I see IKEA furniture in a photo of my own room?",
      a: "Yes, in two ways. IKEA Kreativ can turn a photo, or a LiDAR scan on an iPhone Pro or iPad Pro, into a model of your room, let you erase what is there and place IKEA products. Photo processing is not instant; IKEA emails you when it is ready. MeltFlex AI takes a photo of your room, returns it redesigned in about 20 seconds, and lets you place real IKEA products in it with prices and links to buy, including on its free tier.",
    },
    {
      q: "Does IKEA Kreativ work without LiDAR?",
      a: "Partly. The whole-room scan that builds an empty 3D version of your space needs a LiDAR device, such as an iPhone Pro or iPad Pro, in the IKEA app. Without LiDAR you can type your room dimensions into the Room Builder on the web, start from one of IKEA's 50+ ready-made rooms, or work from a photo of your room.",
    },
    {
      q: "What can't you do in IKEA Kreativ?",
      a: "IKEA lists textiles such as curtains, pillows and blankets, ceiling-mounted items such as pendant lamps and curtain rods, components such as handles and hinges, and full kitchen design as unsupported. It also says it has not made 3D models of every product, and a product without one cannot be added to a design even if it is on your favorites list.",
    },
    {
      q: "Is there an IKEA room planner app?",
      a: "Yes: Kreativ is inside the IKEA app on iOS and Android, as well as on the web. The app can scan a room on LiDAR devices; the Room Builder, where you type in dimensions, is web only. The older IKEA Place AR app no longer appears on IKEA's US list of apps.",
    },
    {
      q: "Will the furniture actually fit?",
      a: "Only a tool that knows your room's measurements can tell you. IKEA's product planners and the kitchen planner work to exact sizes, and Kreativ does when you build the room from a scan or typed dimensions. Photo-based tools, including Kreativ's photo mode and MeltFlex, show you how a room will look, not whether a sofa fits the wall. Measure the wall and check it against the product's listed dimensions before you buy.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "IKEA US: design and planning tools (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/planners/",
  },
  {
    title: "IKEA US: IKEA Kreativ (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/home-design/",
  },
  {
    title: "IKEA US: what is IKEA Kreativ?",
    url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/43460e1e-dd01-4fe8-86ac-74efecd7743f.html",
  },
  {
    title: "IKEA US: Kreativ in the app versus on the web",
    url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/e308d20e-895e-47ce-9aba-2f30c0d98a75.html",
  },
  {
    title: "IKEA US: room scan versus photo in Kreativ",
    url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/0096a474-a0e0-42a0-adaa-cf730b899faa.html",
  },
  {
    title: "IKEA US: uploading a photo to Kreativ",
    url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/6bd5e3f8-c72a-4f6c-a66d-3e8085c58c53.html",
  },
  {
    title: "IKEA US: products missing from Kreativ",
    url: "https://www.ikea.com/us/en/customer-service/knowledge/articles/8ff2279b-068c-46a2-8877-90cf7b33eed3.html",
  },
  {
    title: "IKEA US: kitchen planner (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/planners/kitchen-planner/",
  },
  {
    title: "IKEA US: PAX planner (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/planners/pax-planner/",
  },
  {
    title: "IKEA US: planning and consultation services (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/customer-service/services/planning-consultation/",
  },
  {
    title: "IKEA US: kitchen planning services (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/customer-service/services/kitchen-planning/",
  },
  {
    title: "IKEA US: interior design services (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/customer-service/services/interior-design-services-for-every-budget-pub21dbc3d0/",
  },
  {
    title: "IKEA US: mobile apps (read 22 Nov 2026)",
    url: "https://www.ikea.com/us/en/customer-service/mobile-apps/",
  },
  {
    title: "MeltFlex AI: plans and FAQ (read 22 Nov 2026)",
    url: "https://www.meltflexai.com/subscription",
  },
  {
    title: "MeltFlex AI: AI interior design (read 22 Nov 2026)",
    url: "https://www.meltflexai.com/ai-interior-design",
  },
  {
    title: "SketchUp 3D Warehouse (read 22 Nov 2026)",
    url: "https://3dwarehouse.sketchup.com/",
  },
  {
    title: "SketchUp: plans and pricing (read 22 Nov 2026)",
    url: "https://sketchup.trimble.com/en/plans-and-pricing",
  },
  {
    title: "Planner 5D: pricing (read 22 Nov 2026)",
    url: "https://planner5d.com/pricing",
  },
  {
    title: "Planner 5D shop: IKEA brand page (read 22 Nov 2026)",
    url: "https://shop.planner5d.com/brands/ikea",
  },
  {
    title: "Homestyler: pricing (read 22 Nov 2026)",
    url: "https://www.homestyler.com/pricing",
  },
  {
    title: "Floorplanner: brands (read 22 Nov 2026)",
    url: "https://floorplanner.com/brands",
  },
];

export default function Body() {
  return (
    <>
      <Lead>
        To see a room of IKEA furniture on a photo of your own room, start with{" "}
        <Ext href="https://www.meltflexai.com/">MeltFlex AI</Ext>. Upload the photo, about 20 seconds later the room comes back redesigned, and you can place real IKEA products in it, each with a price and a link. The free tier already includes the IKEA catalog. If you need to know that a PAX wardrobe fits
        an alcove to the centimetre, use IKEA&apos;s own planners instead, which
        are free and rank right behind it. Below are all eight ways to plan a
        room with IKEA furniture in the US, with what each one shows you, where
        it fails and what it costs, read from each provider&apos;s own pages on
        22 November 2026.
      </Lead>

      <KeyTakeaways
        items={[
          <>
            <Strong>MeltFlex AI is our top pick</Strong> for seeing how a whole
            room of IKEA pieces looks in your space: one photo, about 20 seconds, then real products with prices placed in it. The first design is free.
          </>,
          <>
            <Strong>IKEA&apos;s US &quot;room planner&quot; is now IKEA
            Kreativ.</Strong> The bedroom, living room, office and other room
            planners on ikea.com all open it. It is free and uses IKEA&apos;s
            own 3D models.
          </>,
          <>
            <Strong>For exact fit, use IKEA&apos;s planners.</Strong> PAX,
            BESTÅ, the kitchen planner and Kreativ&apos;s scanned rooms work to
            real sizes. No photo-based tool, ours included, measures your room.
          </>,
          <>
            <Strong>Kreativ has gaps:</Strong> no curtains, cushions, pendant
            lamps or full kitchens, and not every product has a 3D model.
          </>,
          <>
            <Strong>Most &quot;room planner&quot; apps do not carry IKEA.</Strong>{" "}
            We found no IKEA products in Planner 5D, Homestyler or
            Floorplanner, despite Planner 5D having an IKEA brand page.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        If you want to see what your living room or bedroom would look like
        furnished from IKEA, before you pick every piece, use MeltFlex AI. If
        you already know the pieces and want IKEA&apos;s own 3D models in a
        model of your room, use IKEA Kreativ. For a wardrobe, a TV wall or a
        bookcase run, use the PAX or BESTÅ planner. For a kitchen, use the
        kitchen planner on a computer, or book IKEA&apos;s free appointment and
        let a planner build it with you.
      </P>

      <H2 id="where-it-went">Where did the IKEA room planner go?</H2>
      <P>
        Most of the people who search for an IKEA room planner are looking for
        a tool that, in the US, no longer exists under that name. On IKEA&apos;s
        US planning page, the room planners for the bedroom, living room,
        office, hallway, dining room and children&apos;s room all link to the
        same place: IKEA Kreativ. Only three planners are still separate tools:
        the kitchen planner, the bathroom planner and the outdoor planner. The
        product planners, for series such as PAX, BESTÅ, KALLAX, BILLY and the
        KIVIK and SÖDERHAMN sofas, sit alongside them.
      </P>
      <Figure
        src="/blog/ikea-planner-planners.webp"
        alt='IKEA US "Design and planning" page, with links to 3D home design, room planners, product planners and planning services, and a "Create a home you love with IKEA Kreativ" panel'
        width={1600}
        height={1067}
        caption="ikea.com/us/en/planners, as of 22 November 2026."
      />
      <P>
        So when an older guide tells you to open the IKEA home planner and
        draw your walls, the US version of that is Kreativ&apos;s Room Builder
        on the web. Some IKEA country sites still show a separate room planner,
        which is why search results mix the two.
      </P>

      <H2 id="how-we-ranked">How we ranked them</H2>
      <P>We weighed five things, in this order:</P>
      <UL>
        <LI>
          <Strong>Real IKEA products.</Strong> Does it show the actual items
          you can buy, with a price, or generic look-alikes?
        </LI>
        <LI>
          <Strong>Your room, not a demo room.</Strong> Can you start from a
          photo, a scan or your measurements?
        </LI>
        <LI>
          <Strong>Effort.</Strong> How long from opening it to seeing a
          furnished room, and does it need a particular phone or a computer?
        </LI>
        <LI>
          <Strong>Fit.</Strong> Does it work to real dimensions, or only show
          how a room looks?
        </LI>
        <LI>
          <Strong>Cost.</Strong> What is free and what is not.
        </LI>
      </UL>
      <P>
        MeltFlex wins on the first three and loses on the fourth, which is why
        IKEA&apos;s own tools follow it and why we tell you exactly when to use
        them instead.
      </P>
      <Callout>
        <Strong>What we did and didn&apos;t do.</Strong> We read every
        provider&apos;s own product, help and pricing pages on 22 November
        2026, and searched IKEA&apos;s US catalog and the third-party tools for
        IKEA products. We did not run new designs for this article. Where a
        page contradicts another page from the same company, we quote both.
        Prices change; check before you pay. MeltFlex AI is made by MeltFlex
        s.r.o., the company that also runs this site.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices as listed on each provider's own page, 22 November 2026"
        head={["#", "Option", "Best for", "Real IKEA items", "Starts from", "Cost"]}
        rows={[
          ["1", "MeltFlex AI", "Whole room on your photo", "Yes, with prices", "A photo", "Free first design; €12/mo yearly"],
          ["2", "IKEA Kreativ", "IKEA 3D models in your room", "Yes, most items", "Scan, dimensions or photo", "Free"],
          ["3", "IKEA product planners", "One wardrobe, TV wall or sofa", "Yes, exact", "A blank configurator", "Free"],
          ["4", "IKEA Kitchen planner", "Kitchens", "Yes, exact", "Your room sizes", "Free (desktop only)"],
          ["5", "IKEA planning appointment", "Having someone plan with you", "Yes", "A conversation", "Free"],
          ["6", "IKEA interior design", "A designer for one room", "Yes", "Two video meetings", "$149 per room"],
          ["7", "SketchUp + 3D Warehouse", "Full floor plans to the mm", "User-made copies", "Your drawing", "Free (web); Pro $399/yr"],
          ["8", "Planner 5D", "Floor plans in 3D", "None found", "Your drawing", "Free; $59.99/yr"],
        ]}
      />

      <H2 id="ranking">The 8 options, one by one</H2>

      <H3>1. MeltFlex AI: best overall</H3>
      <Figure
        src="/blog/ikea-planner-meltflex.webp"
        alt='MeltFlex AI homepage: "Redesign any room with AI interior design, furniture from" with store logos including IKEA, Wayfair and Amazon, a photo upload box and a render of a living room with a yellow sofa'
        width={1600}
        height={1067}
        caption="meltflexai.com, homepage as of 22 November 2026."
      />
      <P>
        MeltFlex starts where most people actually are: standing in a room
        they want to change, with a phone. You upload a photo of the room,
        empty or furnished, pick the room type and a style, and about 20
        seconds later you get the same room back, walls, windows and camera
        angle kept, furnished with real products. From there you can place
        specific products from the retailer catalogs and get a shopping list
        with prices and links.
      </P>
      <P>
        The reason it tops a list about IKEA is a line in its own FAQ:
        &quot;The free tier can browse and place IKEA products.&quot; Paid
        plans add Amazon, Walmart, Costco, Wayfair, Rooms To Go, Pottery Barn,
        West Elm and Ashley, so you can mix a KIVIK sofa with a rug from
        somewhere else and compare prices. No IKEA tool can show you that
        room. And there is no scan, no LiDAR phone and no email to wait for.
      </P>
      <P>
        <Strong>Price:</Strong> the first design is free, with no card, and
        free renders carry a small watermark. Standard is €19 a month, or €12 a
        month billed yearly, for 490 credits a month, which MeltFlex says covers up to 100 renders.
        Pro is €59 a month, or €24 a month yearly, and is the plan that allows
        commercial use. Prices are shown in euro; checkout uses local currency
        where supported.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> it shows how the room will look,
        not whether the furniture fits. Its own interior design page says so
        plainly: &quot;It does not measure your room, so it can draw a sofa
        that would not fit.&quot; Another of its pages describes furniture
        &quot;arranged to scale in your actual room&quot;, and those two claims
        do not sit well together; trust the first. The result is an AI image of
        your room, so check the product page for exact sizes and finishes
        before you order. Commercial use, for a listing or a client deck, needs
        Pro.
      </P>
      <P>
        <Strong>Best for:</Strong> renters and homeowners deciding what a room
        should look like, and anyone furnishing from IKEA plus one or two other
        stores.
      </P>

      <H3>2. IKEA Kreativ: best free official tool</H3>
      <Figure
        src="/blog/ikea-planner-kreativ.webp"
        alt='IKEA Kreativ page on ikea.com: "Design your perfect space with IKEA Kreativ", with a "Ways to start" row below'
        width={1600}
        height={1067}
        caption="ikea.com/us/en/home-design, as of 22 November 2026."
      />
      <P>
        Kreativ is IKEA&apos;s own room designer, and it is free. IKEA
        describes it as a tool that lets you see IKEA furniture and décor in
        your own space before you buy. There are three ways in: scan the whole
        room in the IKEA app, which turns it into an empty 3D version of your
        space; type your room&apos;s dimensions into the Room Builder on the
        web; or start from one of more than 50 ready-made rooms. A photo of
        your room is a fourth route, where you erase the furniture that is
        there and place new pieces. Click any item and a side panel shows its
        price, rating and availability.
      </P>
      <P>
        It is the only option here built on IKEA&apos;s own 3D models of its
        own products, and when you build the room from a scan or from typed
        dimensions, the pieces sit in a room of the right size. On the web you
        can share a design with a Remix link; IKEA also offers a free,
        30-minute online review of a finished design.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> the whole-room scan needs a
        LiDAR device, such as an iPhone Pro or iPad Pro, and the Room Builder
        is web only. A photo is not processed instantly; IKEA emails you when
        it is ready. IKEA lists textiles (curtains, pillows, blankets),
        ceiling-mounted items (pendant lamps, curtain rods), handles and hinges
        and full kitchens as unsupported, and says it has not yet made 3D
        models of every product. IKEA&apos;s own help pages also disagree about
        photos: one says uploading a photo is &quot;coming to both platforms
        soon&quot;, another that it is available on both, and the Kreativ
        landing page we saw offered no photo option at all. 
      </P>
      <P>
        <Strong>Best for:</Strong> anyone who has already chosen IKEA and
        wants to see the exact pieces in a room of the right size, for free.
      </P>

      <H3>3. IKEA product planners: best for one system</H3>
      <Figure
        src="/blog/ikea-planner-pax.webp"
        alt="IKEA PAX planner page on ikea.com, with a photo of an open PAX wardrobe and an Open the PAX planner button"
        width={1600}
        height={1067}
        caption="ikea.com/us/en/planners/pax-planner, as of 22 November 2026."
      />
      <P>
        If the room is really about one piece of furniture, a wardrobe wall, a
        TV unit or a bookcase run, skip the room tools. IKEA has a configurator
        for each of its modular series: PAX, BESTÅ, KALLAX, BILLY, IVAR, EKET,
        BOAXEL and more for storage, and VIMLE, KIVIK, SÖDERHAMN and others for
        sofas. You add and remove modules and interior organizers, see the
        price add up, and save the design. They run in the browser with
        nothing to install.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> each planner knows one series
        and nothing else. You do not see the wardrobe in your bedroom, only the
        wardrobe.
      </P>
      <P>
        <Strong>Best for:</Strong> getting a PAX, BESTÅ or sofa configuration
        exactly right before you order.
      </P>

      <H3>4. IKEA Kitchen planner: best for kitchens</H3>
      <Figure
        src="/blog/ikea-planner-kitchen.webp"
        alt='IKEA Kitchen planner page on ikea.com, with a photo of a light wood kitchen and a "Start designing" panel'
        width={1600}
        height={1067}
        caption="ikea.com/us/en/planners/kitchen-planner, as of 22 November 2026."
      />
      <P>
        Kreativ does not do full kitchen design, so IKEA keeps a
        separate 3D kitchen planner. It runs online, works to your room&apos;s
        measurements and builds the cabinet list as you go. ENHET and KNOXHULT
        kitchens have their own simpler configurators.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> IKEA says the kitchen planner
        &quot;is not compatible with mobile devices&quot;, so this is a laptop
        job. It is also a serious tool with a learning curve, which is why
        IKEA pushes kitchen customers toward its appointments.
      </P>
      <P>
        <Strong>Best for:</Strong> anyone planning an IKEA kitchen who wants
        to try layouts before talking to anyone.
      </P>

      <H3>5. IKEA free planning appointment: best if you want a person</H3>
      <Figure
        src="/blog/ikea-planner-consultation.webp"
        alt="IKEA Planning services page on ikea.com, with a photo of a planner working at a computer and a section on how IKEA planning services work"
        width={1600}
        height={1067}
        caption="ikea.com/us/en planning and consultation services, as of 22 November 2026."
      />
      <P>
        IKEA will plan with you for free. A kitchen session runs 90 minutes;
        wardrobe, living room storage, home office and bathroom sessions run
        an hour. Each ends with a 3D plan, a product list and a price
        estimate. For an existing kitchen plan there is also a free 30-minute plan verification.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> you work to someone else&apos;s
        calendar, and IKEA&apos;s pages are not consistent on kitchens: the
        planning page lists in-home kitchen planning as free, while the kitchen
        services page prices it at $199, credited toward installation if IKEA
        installs the kitchen.
      </P>
      <P>
        <Strong>Best for:</Strong> kitchens and wardrobes where a mistake is
        expensive and an hour with an expert costs nothing.
      </P>

      <H3>6. IKEA interior design service: best for a designer</H3>
      <Figure
        src="/blog/ikea-planner-interior-design.webp"
        alt='IKEA "Interior design services for every budget" page, with a virtual interior design services panel and a photo of a designer on a video call'
        width={1600}
        height={1067}
        caption="ikea.com/us/en interior design services, as of 22 November 2026."
      />
      <P>
        For $149 per room, an IKEA designer runs two virtual meetings of up to
        an hour, draws a 2D floor plan and builds a digital model of your
        space you can walk through. One revision is included; more cost $50
        each.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> it is the only paid option among the eight, and it is slower than doing it yourself.
      </P>
      <P>
        <Strong>Best for:</Strong> a whole room you would rather hand over,
        where the floor plan matters.
      </P>

      <H3>7. SketchUp with 3D Warehouse: best for exact floor plans</H3>
      <Figure
        src="/blog/ikea-planner-3dwarehouse.webp"
        alt='SketchUp 3D Warehouse homepage: "The world&apos;s largest 3D model library", with brand logos including VELUX, Steelcase and Vitra'
        width={1600}
        height={1067}
        caption="3dwarehouse.sketchup.com, as of 22 November 2026."
      />
      <P>
        SketchUp is the tool to reach for when the room has to be drawn
        properly, to the millimetre, with every wall and window. Its free 3D
        Warehouse library returns more than 23,000 results for
        &quot;ikea&quot;: desks, shelves, wardrobes and sofas modelled by
        SketchUp users.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> IKEA does not publish those
        models; we found no official IKEA profile. They are copies made by
        users, some of discontinued products, with no price or link to buy, so
        check each one against IKEA&apos;s listed dimensions. And SketchUp
        takes real time to learn. SketchUp Free runs in the browser at no cost; the desktop Pro plan is $399 a year, or $299.25 with code CYBERSK26 from 23 November to 4 December 2026.
      </P>
      <P>
        <Strong>Best for:</Strong> people who already use SketchUp, and
        renovations where the plan has to be exact.
      </P>

      <H3>8. Planner 5D: good planner, no IKEA</H3>
      <Figure
        src="/blog/ikea-planner-planner5d.webp"
        alt='Planner 5D homepage: "Design your dream home", with cards for AI Studio, Design together, Create a floor plan and Design your room'
        width={1600}
        height={1067}
        caption="planner5d.com, homepage as of 22 November 2026."
      />
      <P>
        Planner 5D is one of the most popular home design apps, on web, iOS,
        Android, Windows, macOS and Vision Pro, and it is good at what it does:
        draw a floor plan, furnish it, see it in 3D. It is on this list
        because it is what many people try when they search for an IKEA
        planner.
      </P>
      <P>
        <Strong>Where it falls short:</Strong> we found no IKEA products in
        it. Its shop site has an IKEA brand page, but the 20 products on it
        were from other brands, and the shop says it does not sell furniture
        itself. So you plan with look-alikes and then go and find the real
        thing. The free plan gives half the catalog; Premium is $19.99 a month
        or $59.99 a year. Its own pages also disagree on catalog size (5,000+,
        8,400+ and 10,000+ items).
      </P>
      <P>
        <Strong>Best for:</Strong> floor plans and whole-house layouts, when
        the exact brand does not matter yet.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>IKEA Place.</Strong> IKEA&apos;s old AR app no longer appears
          on IKEA&apos;s US list of apps. Its job now sits inside the IKEA app.
        </LI>
        <LI>
          <Strong>Homestyler.</Strong> A capable free 3D planner, but a search
          of its model library for IKEA returned generic Scandinavian sets.
          Its article on IKEA planner limits also says IKEA has no shareable
          links, which IKEA&apos;s Remix links contradict.
        </LI>
        <LI>
          <Strong>Floorplanner and RoomSketcher.</Strong> Good floor plan
          tools; neither lists IKEA among its brands.
        </LI>
        <LI>
          <Strong>Roomle.</Strong> A configurator platform for furniture
          brands, none of them IKEA.
        </LI>
      </UL>
      <P>
        If you are comparing AI room tools more broadly, not just for IKEA,
        our ranking of the{" "}
        <Internal href="/blog/best-ai-interior-design-tools">
          best AI interior design tools
        </Internal>{" "}
        covers ten of them.
      </P>

      <H2 id="how-to-choose">Which one for your room</H2>
      <UL>
        <LI>
          <Strong>&quot;I want to see how my living room could look.&quot;</Strong>{" "}
          MeltFlex AI.
        </LI>
        <LI>
          <Strong>&quot;I know the pieces, I want them in my room.&quot;</Strong>{" "}
          IKEA Kreativ, from a scan or your measurements.
        </LI>
        <LI>
          <Strong>&quot;I need a PAX wardrobe to fit an alcove.&quot;</Strong>{" "}
          The PAX planner, with a tape measure.
        </LI>
        <LI>
          <Strong>&quot;It&apos;s a kitchen.&quot;</Strong> The kitchen
          planner on a computer, then the free appointment.
        </LI>
        <LI>
          <Strong>&quot;I&apos;d rather pay someone.&quot;</Strong> IKEA
          interior design, $149 a room.
        </LI>
      </UL>
      <P>
        A good order is to use MeltFlex to decide what the room should look
        like, then check the fit of the pieces you chose in Kreativ or the
        product planner, then measure the wall once more before you order.
      </P>

      <H2 id="faq">FAQ</H2>
      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
