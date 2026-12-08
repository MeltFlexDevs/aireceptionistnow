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
  slug: "best-lighting-design-software",
  title: "Lighting Design Software: 6 Best for Showrooms (Tested 2026)",
  description:
    "Six lighting design software picks for showrooms, electricians and designers: AI photo previews and free lux calculators. Tested 8 Dec 2026, prices checked.",
  date: "2026-12-08",
  updated: "2026-12-08",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/best-lighting-design-software-collage.webp",
  ogImage: "/blog/best-lighting-design-software-og.jpg",
  heroAlt:
    "Four pictures from our test: a dining room before, the same room at night with a new brass chandelier, a dining table under a new brass dome pendant, and a kitchen with a new LED strip under the shelf, all made with MeltFlex AI",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit: "Source renders: Rawan khaled and Mirna A.Emad on Behance",
  heroCreditUrl: "https://www.behance.net/gallery/210141463/Livingroom-Design",
  keywords: [
    "lighting design software",
    "best lighting design software",
    "lighting design software for showrooms",
    "lighting design software for electricians",
    "lighting visualizer",
    "free lighting design software",
    "lighting calculation software",
    "dialux alternative",
  ],
  sections: [
    { id: "two-jobs", title: "Two jobs, two kinds of software" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "at-a-glance", title: "The ranking at a glance" },
    { id: "ranking", title: "The 6 tools, one by one" },
    { id: "light-levels", title: "How much light does each room need?" },
    { id: "workflow", title: "Show the light, then prove it" },
    { id: "left-out", title: "What we left out" },
    { id: "faq", title: "FAQ" },
  ],
  itemList: [
    {
      name: "MeltFlex AI (AI Lighting Design)",
      description:
        "Best for showing a client a new chandelier, pendant, sconce or LED strip, switched on, in a photo of their own room. Shows the look only: no lux levels, fixture counts or photometric files.",
    },
    {
      name: "DIALux evo",
      description:
        "Best free lighting calculation software. Standards-based calculations and ray-traced renders; free with member luminaires, Pro €29.99 a month in North America. Windows only.",
      url: "https://www.dialux.com/en-GB/pricing",
    },
    {
      name: "Visual Lighting (Acuity Brands)",
      description:
        "Best free browser calculator: the Visual Interior Tool sized a kitchen downlight layout in our test with no account. Desktop Visual Lighting is $300 a year, Windows only.",
      url: "https://www.visual-3d.com/",
    },
    {
      name: "ReluxDesktop",
      description:
        "Best free desktop alternative to DIALux, commercial use included, with one-click AI images and an Enscape renderer. Windows only; other brands' files need a paid add-on.",
      url: "https://relux.com/lighting-planning/reluxdesktop",
    },
    {
      name: "AGi32",
      description:
        "Best for engineers who need validated calculation accuracy and compliance-ready reports. From $164 on the Lighting Analysts e-store; Windows desktop.",
      url: "https://lightinganalysts.com/agi32/",
    },
    {
      name: "LightStanza",
      description:
        "Best for Mac users and teams that want calculations in the browser, synced with Revit. Free plan with 3 calculations a month; Starter $35 a month.",
      url: "https://lightstanza.com/usage-based-pricing/",
    },
  ],
  faqs: [
    {
      q: "What is the best lighting design software for a lighting showroom?",
      a: "A showroom needs two things. To sell the fixture, MeltFlex AI showed new lights switched on in a photo of the client's own room in our test. To check the light level, DIALux evo is the best free calculator, and Acuity's free Visual Interior Tool runs in the browser.",
    },
    {
      q: "Is there free lighting design software?",
      a: "Yes. DIALux evo and ReluxDesktop are free desktop programs for Windows, both with commercial use. They use luminaires from member brands for free; other brands need a paid add-on. Acuity's Visual Interior Tool and LightStanza's free plan run in the browser.",
    },
    {
      q: "Can I show a client a light fixture in a photo of their room?",
      a: "Yes. MeltFlex AI added a chandelier, pendants, sconces and an LED strip to room photos in our 8 December 2026 test, lit and at night where we asked. It shows the look only, and three of our ten renders missed part of the request. Check each picture before you send it.",
    },
    {
      q: "Which lighting design software works on a Mac?",
      a: "Of the calculation tools here, only LightStanza runs on a Mac without a virtual machine, because it works in the browser. DIALux evo, ReluxDesktop, AGi32 and Visual Lighting are Windows programs. MeltFlex AI and the Visual Interior Tool also run in any browser.",
    },
    {
      q: "How many recessed lights do I need in a kitchen?",
      a: "It depends on the fixture and the room. In our test, Acuity's Visual Interior Tool put 9 Juno 6 inch wafer downlights of 1,011 lumens in a 16 by 12 foot kitchen for 31 footcandles. Penn State's IES-based table gives 30 to 40 footcandles for a kitchen's general light.",
    },
    {
      q: "Can AI lighting tools replace DIALux or AGi32?",
      a: "No. AI tools such as MeltFlex AI draw a picture of the light. They do not read IES files or calculate footcandles, glare or energy. Use the picture to agree on the look, and a calculation tool to prove the light level.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "MeltFlex AI: AI lighting design tool page (tested 8 Dec 2026)",
    url: "/go/ai-lighting-design",
    nofollow: true,
  },
  {
    title: "MeltFlex AI: plans and pricing (read 8 Dec 2026)",
    url: "/go/subscription",
    nofollow: true,
  },
  {
    title: "DIAL: DIALux subscriptions and pricing (read 8 Dec 2026)",
    url: "https://www.dialux.com/en-GB/pricing",
  },
  {
    title: "DIAL: DIALux evo download and system requirements (read 8 Dec 2026)",
    url: "https://www.dialux.com/en-GB/download",
  },
  {
    title: "DIAL: DIALux evo overview (read 8 Dec 2026)",
    url: "https://www.dialux.com/en-GB/dialux",
  },
  {
    title: "Acuity Brands: Visual Lighting purchase page (read 8 Dec 2026)",
    url: "https://www.visual-3d.com/purchase/visuallighting.aspx",
  },
  {
    title: "Acuity Brands: Visual Lighting download and trial (read 8 Dec 2026)",
    url: "https://www.visual-3d.com/software/downloadvisual.aspx",
  },
  {
    title: "Acuity Brands: Visual Interior Tool (tested 8 Dec 2026)",
    url: "https://www.visual-3d.com/software/interiortool.aspx",
  },
  {
    title: "RELUX: ReluxDesktop (read 8 Dec 2026)",
    url: "https://relux.com/lighting-planning/reluxdesktop",
  },
  {
    title: "RELUX: shop, licence prices (read 8 Dec 2026)",
    url: "https://relux.com/shop",
  },
  {
    title: "Lighting Analysts: AGi32 (read 8 Dec 2026)",
    url: "https://lightinganalysts.com/agi32/",
  },
  {
    title: "Lighting Analysts: e-store, AGi32 and ElumTools (read 8 Dec 2026)",
    url: "https://estore.lightinganalysts.com/category/products/software/0ZGVY00000005Kf4AI",
  },
  {
    title: "LightStanza: usage-based pricing (read 8 Dec 2026)",
    url: "https://lightstanza.com/usage-based-pricing/",
  },
  {
    title: "LightStanza: home page (read 8 Dec 2026)",
    url: "https://lightstanza.com/",
  },
  {
    title: "Penn State EGEE 102: How much lighting is needed, residential lighting levels (read 8 Dec 2026)",
    url: "https://courses.ems.psu.edu/egee102/node/2363",
  },
  {
    title: "US DOE FEMP: Purchasing energy-efficient light bulbs, color temperature table (read 8 Dec 2026)",
    url: "https://www.energy.gov/cmei/femp/purchasing-energy-efficient-light-bulbs",
  },
  {
    title: "ENERGY STAR: Light Bulb Purchasing Guide (PDF, read 8 Dec 2026)",
    url: "https://www.energystar.gov/sites/default/files/asset/document/Light%20Bulb%20Purchasing%20Guide_16Mar2020.pdf",
  },
  {
    title: "Hugging Face: ZeroGPU usage tiers (read 8 Dec 2026)",
    url: "https://huggingface.co/docs/hub/spaces-zerogpu",
  },
  {
    title: "DIALux made by DIAL on YouTube: DIALux evo Tutorials for Beginners part 1",
    url: "https://www.youtube.com/watch?v=07YBwuBVPso",
  },
  {
    title: "Rawan khaled: Livingroom Design (Behance), source render for our test",
    url: "https://www.behance.net/gallery/210141463/Livingroom-Design",
  },
  {
    title: "Mirna A.Emad: Vaugirard Residence I (Behance), source renders for our test",
    url: "https://www.behance.net/gallery/126672473/Vaugirard-Residence-I-Interior-Design",
  },
  {
    title: "Ngurah Arya Hartawan: Living & Dining (Behance), source render for our test",
    url: "https://www.behance.net/gallery/14076431/Living-Dining",
  },
  {
    title: "Aive Studio: Villa Ground Floor (Behance), source render for our test",
    url: "https://www.behance.net/gallery/257889503/Villa-Ground-Floor",
  },
  {
    title: "SARA HARHASH: Al Jassim Villa, formal family living (Behance), source render for our test",
    url: "https://www.behance.net/gallery/259199373/2026-AL-JASSIM-VILLA-FORMAL-FAMILY-LIVING",
  },
];

const RAWAN = "Source render: Livingroom Design by Rawan khaled";
const RAWAN_URL = "https://www.behance.net/gallery/210141463/Livingroom-Design";
const MIRNA = "Source render: Vaugirard Residence I by Mirna A.Emad";
const MIRNA_URL = "https://www.behance.net/gallery/126672473/Vaugirard-Residence-I-Interior-Design";
const NGURAH = "Source render: Living & Dining by Ngurah Arya Hartawan";
const NGURAH_URL = "https://www.behance.net/gallery/14076431/Living-Dining";
const AIVE = "Source render: Villa Ground Floor by Aive Studio";
const AIVE_URL = "https://www.behance.net/gallery/257889503/Villa-Ground-Floor";
const SARA = "Source render: Al Jassim Villa by SARA HARHASH";
const SARA_URL = "https://www.behance.net/gallery/259199373/2026-AL-JASSIM-VILLA-FORMAL-FAMILY-LIVING";

export default function Body() {
  return (
    <>
      <Lead>
        Lighting design software for a showroom or an electrician does two
        jobs: it shows the client how the new light will look, and it proves
        the room gets enough light. For the first job our pick is{" "}
        <Ext href="/go/ai-lighting-design" nofollow>
          MeltFlex AI
        </Ext>
        , which hung and lit new fixtures in room photos in our 8 December 2026
        test, but it draws a picture only, with no lux levels or fixture counts.
      </Lead>
      <P>
        For the second job, DIALux evo is the best free calculator, and
        Acuity&apos;s free Visual Interior Tool sized a kitchen layout in our
        test with no account. ReluxDesktop, AGi32 and LightStanza cover the
        rest, from free Windows software to cloud tools for Mac users.
      </P>

      <KeyTakeaways
        items={[
          <>
            <Strong>MeltFlex AI is our pick for the client meeting.</Strong>{" "}
            Upload a photo, pick a fixture, finish, time of day and bulb color,
            and the light appears switched on. It calculates nothing.
          </>,
          <>
            <Strong>DIALux evo is the best free calculator.</Strong> Free with
            luminaires from over 450 member brands. Pro is €29.99 a month in
            North America. Windows only.
          </>,
          <>
            <Strong>Visual&apos;s Interior Tool is the quickest free check.</Strong>{" "}
            In the browser, no account: 9 downlights for 31 footcandles in our
            16 by 12 foot kitchen.
          </>,
          <>
            <Strong>Only LightStanza runs on a Mac</Strong> among the
            calculation tools, because it is a web app. The others are Windows
            programs.
          </>,
          <>
            <Strong>Check every AI render.</Strong> Seven of our ten MeltFlex
            AI renders did what we asked. Three missed part of the request.
          </>,
        ]}
      />

      <H2 id="two-jobs">What does a showroom or electrician need lighting design software for?</H2>
      <P>
        A lighting job is sold on looks and delivered on numbers. The client
        has to like the chandelier first. Then the room has to get the right
        footcandles, without glare, inside the energy code.
      </P>
      <P>Software splits along the same line:</P>
      <UL>
        <LI>
          <Strong>Photo preview (sell the look).</Strong> The client sees a
          new fixture, lit, in a photo of their own room. MeltFlex AI does this.
        </LI>
        <LI>
          <Strong>Photometric calculation (prove the light).</Strong> Real IES
          files, footcandles on the table, glare and energy. DIALux evo,
          ReluxDesktop, AGi32, Visual and LightStanza.
        </LI>
        <LI>
          <Strong>Quick calculators (check it fast).</Strong> How many
          downlights, and how far apart. Visual&apos;s free web Design Tools.
        </LI>
      </UL>
      <P>
        This ranking is for the business that has to win the job first:
        lighting showrooms, electricians, remodelers and residential designers.
        So the photo tool ranks first, and we say plainly where each tool
        stops.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        On 8 December 2026 we used room renders by five designers on Behance,
        credited under each picture. They stand in for the photos a client
        would send.
      </P>
      <UL>
        <LI>
          <Strong>Tested hands-on:</Strong> MeltFlex AI (one run in the
          lighting tool, plus nine edits on eight rooms) and Acuity&apos;s
          Visual Interior Tool (a full kitchen layout).
        </LI>
        <LI>
          <Strong>Reviewed from public pages:</Strong> DIALux evo, ReluxDesktop,
          AGi32 (all Windows downloads; we test on a Mac) and LightStanza
          (signup needed). We read their product, pricing and download pages
          the same day.
        </LI>
      </UL>
      <P>
        We do not create accounts, fill lead forms or start trials for reviews.
        Prices are the ones each vendor showed us on 8 December 2026, in the
        currency the page showed.
      </P>
      <Callout>
        <Strong>Disclosure.</Strong> MeltFlex AI is made by the publisher of
        this site. We show its misses in the test below, next to its results.
      </Callout>

      <H2 id="at-a-glance">The ranking at a glance</H2>
      <Table
        caption="Prices from each vendor's own page, checked 8 December 2026"
        head={["#", "Tool", "Best for", "Price checked 8 Dec 2026", "Free option", "Hands-on"]}
        rows={[
          ["1", "MeltFlex AI", "Showing the lit fixture in the client's photo", "€19/mo Standard; €59/mo Pro (offer, €89 list)", "Free tool page; Pro needed for client work", "Yes"],
          ["2", "DIALux evo", "Free standards-based calculations", "Pro €29.99/mo or €329.99/yr (Region 1), plus VAT", "Free with member luminaires", "No (Windows)"],
          ["3", "Visual (Acuity)", "Fast free layouts in the browser", "Desktop $300/yr; Revit plugin $600", "Free web Design Tools", "Yes"],
          ["4", "ReluxDesktop", "Free desktop alternative, AI images", "Free; ThirdParty add-on CHF 88 per 12 months", "Free, commercial use included", "No (Windows)"],
          ["5", "AGi32", "Validated accuracy, compliance reports", "From $164 (e-store; period not shown)", "Trial download", "No (Windows)"],
          ["6", "LightStanza", "Mac users, browser and Revit", "Starter $35/mo; Core $99/mo; Premium $199/mo", "Free plan, 3 calculations a month", "No (signup)"],
        ]}
      />
      <P>
        The table above is about money. The one below is about what each tool
        starts from and what it hands you at the end.
      </P>
      <Table
        caption="Inputs, outputs and limits, from each vendor's page or our own session on 8 December 2026"
        head={["Tool", "Starts from", "Photometric files", "Hand-off", "Runs on"]}
        rows={[
          ["MeltFlex AI", "A photo of the room", "None", "The rendered image", "Browser"],
          ["DIALux evo", "A room or building model, DWG", "IES and LDT; other brands need Unlock Non-Members", "Calculations, false colors, ray-traced renders, reports", "Windows 10 or 11, 64 bit"],
          ["Visual Interior Tool", "Room size and reflectances", "Acuity catalog or your IES files", "Fixture count, spacing, footcandles, W/ft²", "Browser"],
          ["ReluxDesktop", "A room or building model", "Member files free; others need ReluxThirdParty", "Calculations, PDF output, AI images, Enscape renders", "Windows 10 or 11"],
          ["AGi32", "CAD files or a model", "All major formats", "Renderings, illuminance and luminance maps, reports", "Windows desktop"],
          ["LightStanza", "Revit, SketchUp, Rhino or a fresh model", "IES files", "Calculations; renderings and logo reports from Core", "Browser, PC and Mac"],
        ]}
      />

      <H2 id="ranking">The 6 tools, one by one</H2>

      <H3>1. MeltFlex AI: best for showing the client the new light in their own room</H3>
      <Figure
        src="/blog/lds-meltflex-tool.webp"
        alt="MeltFlex AI lighting design tool with our dining room photo uploaded, Chandelier fixture and Brass finish selected, time of day set to Night"
        width={1440}
        height={875}
        caption="MeltFlex AI's lighting tool, 8 December 2026: our test photo, with Chandelier, Brass and Night picked."
      />
      <P>
        Best for: the sales meeting, when a client cannot picture a fixture
        from a catalog photo. You upload a room photo, then pick from short
        lists.
      </P>
      <UL>
        <LI>
          <Strong>Light fixture:</Strong> chandelier, pendant lights, floor
          lamp and seven more.
        </LI>
        <LI>
          <Strong>Shade and finish:</Strong> clear or opal glass and more, plus
          brass, matte black, chrome, nickel, bronze or white. There is also an
          &quot;Upload a Light&quot; option, which we did not test.
        </LI>
        <LI>
          <Strong>Details:</Strong> time of day (keep, evening, night), light
          color from Candle 2200K to Daylight 5000K, and a mood.
        </LI>
      </UL>
      <P>
        We gave it a dining room with two long glass pendants, and asked for a
        brass chandelier at night in warm 2700K light.
      </P>
      <Figure
        src="/blog/lds-ui-pair.webp"
        alt="Left: a dining room with two long glass pendants in daylight. Right: the same room at night with a brass chandelier of glass globes, lit warm"
        width={1412}
        height={875}
        caption="Our run in the real tool. The two pendants became one brass chandelier with glass globes, the city outside went dark, and the walls took on a warm glow. The table, chairs and shelves stayed the same."
        credit={RAWAN}
        creditUrl={RAWAN_URL}
      />
      <P>
        The result screen also lists similar products from online stores, such
        as a chandelier &quot;from €139&quot; in our run. A showroom may not
        want that in front of a client, so send the image itself.
      </P>
      <P>
        Then we ran nine more edits, each with one concrete change. Six were
        right first time; the three misses are shown below and in the bulb
        color section.
      </P>
      <Figure
        src="/blog/lds-brass-pair.webp"
        alt="Left: a dining table under a teal pendant in daylight. Right: the same table under a large brass dome pendant at dusk"
        width={1412}
        height={840}
        caption="Asked: a 20 inch brass dome pendant over the table, early evening. Got it: the teal pendant became a brass dome, and the sky outside turned to dusk."
        credit={MIRNA}
        creditUrl={MIRNA_URL}
      />
      <Figure
        src="/blog/lds-liv-sconces.webp"
        alt="A living room with a black marble fireplace and a pair of white alabaster wall sconces, lit, on each side of a framed print"
        width={1082}
        height={928}
        caption="Asked: a pair of alabaster sconces beside the artwork over the fireplace. Got it, both lit, and the black mobile chandelier stayed."
        credit={MIRNA}
        creditUrl={MIRNA_URL}
      />
      <Figure
        src="/blog/lds-kit-strip.webp"
        alt="A kitchen with a warm LED strip glowing under a long floating wooden shelf over a terrazzo backsplash"
        width={1151}
        height={896}
        caption="Asked: an LED strip under the shelf, at night. The strip is convincing, but the windows still show daylight. A miss on the time of day."
        credit={MIRNA}
        creditUrl={MIRNA_URL}
      />
      <Figure
        src="/blog/lds-globes-pair.webp"
        alt="Left: a kitchen table under one black cone pendant in daylight. Right: the same kitchen at night with a cluster of clear glass globe pendants"
        width={1412}
        height={467}
        caption="Asked: three clear glass globes in a row along the table, at night. Night is right, but the globes hang in a cluster at one end. A miss on the layout."
        credit={NGURAH}
        creditUrl={NGURAH_URL}
      />
      <P>
        Price: the tool page calls itself a free lighting visualizer. For a
        business, the plan matters. Standard is €19 a month, but its plan card
        marks commercial use in client work as not included. Pro, €59 a month
        on an offer (€89 list), includes it.
      </P>
      <P>
        The limits are real. MeltFlex AI does not read IES files, so the glow
        it draws is a guess, not a calculation. It cannot tell you how many
        downlights a kitchen needs. And as three of our ten renders show, it can
        miss part of a request.
      </P>

      <H3>2. DIALux evo: best free lighting calculation software</H3>
      <Figure
        src="/blog/lds-dialux.webp"
        alt="DIALux pricing page with three plans: Free at 0 euros, Unlock Non-Members at 5.99 to 9.99 euros a month, and Pro at 19.99 to 29.99 euros a month"
        width={1440}
        height={900}
        caption="DIALux's pricing page, 8 December 2026."
      />
      <P>
        Best for: anyone who needs a real calculation and pays nothing. DIAL
        says you can &quot;use DIALux evo with all the core functions free of
        charge&quot;, for single rooms up to whole buildings.
      </P>
      <P>
        The free version covers indoor, outdoor, emergency and road lighting,
        daylight, energy assessment and DWG import and export. Ray tracing
        gives photorealistic renders for the client.
      </P>
      <UL>
        <LI>
          <Strong>The catch:</Strong> free use covers luminaires from over 450
          member brands. Another brand&apos;s files need Unlock Non-Members,
          €9.99 a month in Region 1, which includes North America.
        </LI>
        <LI>
          <Strong>Pro:</Strong> €29.99 a month or €329.99 a year in Region 1,
          plus VAT. It adds IFC, Office exports and custom report layouts.
        </LI>
        <LI>
          <Strong>Platform:</Strong> Windows 10 (1803 or later) or Windows 11,
          64 bit. The download needs no account.
        </LI>
      </UL>
      <VideoEmbed
        id="07YBwuBVPso"
        title="DIALux evo Tutorials for Beginners part 1: What is DIALux?"
        caption="DIAL's own beginner series, part 1: what DIALux evo does and how a project is set up."
      />

      <H3>3. Visual by Acuity Brands: best free calculator in the browser</H3>
      <Figure
        src="/blog/lds-visual-test.webp"
        alt="Visual Interior Tool with a 16 by 12 by 9 foot room, nine downlights in a 3 by 3 grid, 31 footcandles and 0.61 watts per square foot"
        width={1440}
        height={900}
        caption="Our test in the Visual Interior Tool, no account: 9 Juno WF6 downlights, 31 fc average, 0.61 W/ft²."
      />
      <P>
        Best for: a quick, free answer to &quot;how many lights, how far
        apart?&quot;. The Visual Design Tools are web-based. The Interior Tool
        runs a lumen-method calculation for a rectangular room.
      </P>
      <P>
        Our test: a 16 by 12 foot kitchen, 9 foot ceiling, default
        reflectances, target 30 footcandles. We picked a Juno WF6 6 inch wafer
        downlight at 2700K (1,011 lumens, 13 watts) from Acuity&apos;s catalog.
      </P>
      <P>
        It answered in seconds: 9 downlights in a 3 by 3 grid, 5.3 by 4 feet
        apart, 31 footcandles on average and 0.61 watts per square foot. It
        drew the layout in 3D too.
      </P>
      <P>
        Two cautions. The tool left the light loss factor at 1, so it allows
        nothing for dirt or aging; raise it yourself. And the lumen method
        gives an average for an empty room, as its own page says.
      </P>
      <P>
        The desktop program, Visual Lighting 2020 R2, is $300 a year per
        licence, with a 30 day trial. The Revit plugin is $600. Both run on
        Windows, and buying needs a login.
      </P>

      <H3>4. ReluxDesktop: best free desktop alternative to DIALux</H3>
      <P>
        Best for: a designer who wants a second free program, or AI images on
        top of real photometry. RELUX says it can be &quot;downloaded free of
        charge and used for personal, educational, and commercial
        purposes&quot;.
      </P>
      <P>
        Its AI-Image feature makes &quot;realistic visualisations of your
        lighting design with a single click&quot;, and a real-time renderer is
        powered by Enscape. That is useful for a client deck.
      </P>
      <UL>
        <LI>
          <Strong>The catch:</Strong> like DIALux, free use covers member
          brands. ReluxThirdParty, for other brands, was 88.00 CHF per 12
          months in the shop, although its info page still says CHF 74.
        </LI>
        <LI>
          <Strong>Platform:</Strong> Windows 10 or 11. RELUX says it
          &quot;cannot be run directly on MAC or Linux&quot;.
        </LI>
        <LI>
          <Strong>Revit:</Strong> ReluxCAD for Revit has a US edition with
          imperial units, 572.00 CHF per 12 months.
        </LI>
      </UL>

      <H3>5. AGi32: best for validated accuracy and compliance reports</H3>
      <Figure
        src="/blog/lds-agi32.webp"
        alt="Lighting Analysts AGi32 page: The Lighting Industry's Premier Calculation Tool"
        width={1440}
        height={900}
        caption="AGi32's page at Lighting Analysts, 8 December 2026."
      />
      <P>
        Best for: engineers and lighting designers who sign off on numbers.
        Lighting Analysts calls it &quot;The Lighting Industry&apos;s Premier
        Calculation Tool&quot;, with radiosity and direct-component engines.
      </P>
      <P>
        It makes renderings, illuminance and luminance maps, and
        compliance-ready reports, and claims precision within ±2% for
        illuminance. It imports 2D or 3D CAD from AutoCAD or SketchUp.
      </P>
      <P>
        Price: the e-store showed &quot;Starting at $164.00&quot; on 8
        December, without the billing period on the card. It is Windows
        desktop software, and too much for a showroom that only sells
        fixtures.
      </P>

      <H3>6. LightStanza: best for Mac users and browser-based teams</H3>
      <Figure
        src="/blog/lds-lightstanza.webp"
        alt="LightStanza home page: the next generation of lighting software, with Try us free and Book a demo buttons"
        width={1440}
        height={900}
        caption="LightStanza's home page, 8 December 2026."
      />
      <P>
        Best for: a team on Mac, or one that works in Revit and the browser.
        LightStanza &quot;is web-based and does not require a plugin&quot;,
        and &quot;works with PC and Mac&quot;.
      </P>
      <P>
        You drop IES files in and run calculations in the cloud. It reads
        Revit, SketchUp, Rhino and ArchiCAD geometry, and calls itself
        &quot;a direct alternative to agi32&quot;.
      </P>
      <P>
        Price: a free plan with 3 calculations a month, Starter $35 a month for
        9, Core $99 for 18 and Premium $199 for 40. Renderings and reports
        with your logo start at Core. You need an account, so we did not test
        it.
      </P>

      <H2 id="light-levels">How much light does each room need, and which bulb color?</H2>
      <P>
        These are the numbers a calculation tool checks, and the ones a client
        asks about. The first table is the target; our Visual test above hit
        it for a kitchen.
      </P>
      <Table
        caption="Penn State EGEE 102, Recommended Residential Lighting Levels, based on IES guidance (read 8 December 2026). Lux is our conversion at 10.764 lux per footcandle"
        head={["Room or task", "Footcandles (fc)", "About lux"]}
        rows={[
          ["Living rooms, bedrooms (ambient)", "10 to 20", "108 to 215"],
          ["Kitchen, general", "30 to 40", "323 to 431"],
          ["Kitchen tasks, stove and sink", "50 to 100", "538 to 1,076"],
          ["Dining room", "30 to 40", "323 to 431"],
          ["Bathrooms", "20 to 50", "215 to 538"],
          ["Home office, reading", "20 to 50", "215 to 538"],
          ["Hallways and entryways", "5 to 20", "54 to 215"],
          ["Garage workbench", "100", "1,076"],
        ]}
      />
      <P>
        Bulb color is the other half of the sale. The DOE notes that going
        from 2,700 K to 4,100 K is noticeable, so show the client both.
      </P>
      <Table
        caption="US DOE FEMP, Typical Correlated Color Temperatures of Light Bulbs (read 8 December 2026)"
        head={["Color temperature", "Kelvin", "Mood and effect", "Typical use"]}
        rows={[
          ["Warm", "2,700", "Friendly, personal", "Homes, libraries, restaurants"],
          ["Soft", "3,000", "Warm, pleasing", "Homes, lobbies, restaurants"],
          ["Neutral", "3,500", "Friendly, inviting", "Executive offices, reception areas"],
          ["Cool", "4,100", "Neat, clean, efficient", "Offices, classrooms, showrooms"],
        ]}
      />
      <Figure
        src="/blog/lds-kelvin-pair.webp"
        alt="The same dining room in the evening twice: on the left with warm amber 2700K light, on the right with crisper neutral 4000K light"
        width={1412}
        height={875}
        caption="The same dining room rendered by MeltFlex AI at warm 2700K and at neutral 4000K. The warm version reads cozy; the 4000K one is crisper, though the window is not as dark as we asked."
        credit={RAWAN}
        creditUrl={RAWAN_URL}
      />
      <P>
        ENERGY STAR&apos;s guide puts it simply: soft and warm white is
        &quot;ideal for most indoor applications&quot;, neutral and cool white
        is good for kitchens and work spaces, and daylight is good for reading.
      </P>

      <H2 id="workflow">How do you show a client new lighting before quoting?</H2>
      <P>
        The simplest setup is one photo tool for the look and one calculator
        for the numbers. This order keeps the preview honest.
      </P>
      <OL>
        <LI>
          <Strong>Get a photo with the ceiling in it.</Strong> Stand where the
          client sits, with the table or island in frame, in daylight.
        </LI>
        <LI>
          <Strong>Ask for evening or night.</Strong> A lamp barely shows at
          noon. Our rattan and ring renders below were left in daylight, and
          the glow is faint.
        </LI>
        <LI>
          <Strong>Show two or three fixtures and two bulb colors.</Strong> For
          example a dome pendant, a paper lantern and a ring, at 2700K and
          4000K.
        </LI>
        <LI>
          <Strong>Check each picture.</Strong> Count the fixtures, check the
          layout and the time of day before the client sees it.
        </LI>
        <LI>
          <Strong>Prove the light level.</Strong> Run the real fixture&apos;s
          IES file in DIALux evo, ReluxDesktop or the Visual Interior Tool, and
          check it against the table above and your local energy code.
        </LI>
      </OL>
      <Figure
        src="/blog/lds-din-rattan.webp"
        alt="A dining room with six grey chairs around an oval table under two large natural rattan dome pendants, in daylight"
        width={896}
        height={1120}
        caption="Asked: two rattan domes instead of the linear pendants. Right fixtures, right place, but in daylight they hardly look lit."
        credit={RAWAN}
        creditUrl={RAWAN_URL}
      />
      <Figure
        src="/blog/lds-liv-lantern.webp"
        alt="A living room with green velvet sofas and a large white round paper lantern pendant hanging in front of the window"
        width={1024}
        height={1024}
        caption="Asked: a white paper lantern instead of the petal pendant. A clean swap; the rest of the room is untouched."
        credit={AIVE}
        creditUrl={AIVE_URL}
      />
      <Figure
        src="/blog/lds-liv-ring.webp"
        alt="A double height living room with a large matte black ring chandelier with a glowing LED band above a white sectional sofa"
        width={896}
        height={1120}
        caption="Asked: a black LED ring instead of the twisted crystal chandelier. A clean swap at the same height."
        credit={SARA}
        creditUrl={SARA_URL}
      />
      <P>
        One more thing that loses lighting jobs: a client who calls about a
        quote and reaches voicemail. Our guide to an{" "}
        <Internal href="/blog/electrician-answering-service">
          electrician answering service
        </Internal>{" "}
        covers the options. If you also sell windows and doors, see our{" "}
        <Internal href="/blog/best-window-and-door-visualizer">
          window and door visualizer
        </Internal>{" "}
        test.
      </P>

      <H2 id="left-out">What we left out, and why</H2>
      <UL>
        <LI>
          <Strong>ElumTools.</Strong> It brings the AGi32 engine into Revit,
          and the e-store showed &quot;Starting at $1,544.00&quot;. A tool for
          engineering firms on Revit, not for showrooms.
        </LI>
        <LI>
          <Strong>IC-Light on Hugging Face.</Strong> An open source AI
          relighting demo. It changes the direction and mood of light in a
          photo, but it does not place a fixture. Logged-out users get 2
          minutes of free GPU time a day.
        </LI>
        <LI>
          <Strong>Fixture makers&apos; &quot;see it in your room&quot;
          tools.</Strong> We could not find one we could check on the
          maker&apos;s own page on 8 December 2026.
        </LI>
      </UL>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
