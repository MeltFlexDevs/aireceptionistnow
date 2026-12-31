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
  slug: "awning-visualizer",
  title: "Awning Visualizer: 10 Checks, and the One All 7 Tools Failed",
  description:
    "Ten checks for an awning visualizer, run on 7 tools with the same two house photos on December 31, 2026. None put a real size on the photo. What each is for.",
  date: "2026-12-31",
  updated: "2026-12-31",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/awning-visualizer-collage.webp",
  ogImage: "/blog/awning-visualizer-og.jpg",
  heroAlt:
    "Six houses with an awning added by MeltFlex AI: a green striped patio awning over sliding doors, a terracotta striped window awning on a white cottage, a sand awning over a patio sofa, a navy striped awning on a bay window, a navy awning over a porch window and a cream awning over bifold doors at dusk",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source renders on Behance by Oversea Arch, Brigitta Kovacs, Natasa Ilic, Savanah Johnson, Arxh studio and Ar Maaz khan, awnings added with MeltFlex AI",
  keywords: [
    "awning visualizer",
    "awning visualizer free",
    "retractable awning visualizer",
    "awning design tool",
    "awning design software",
    "see an awning on my house",
  ],
  sections: [
    { id: "scorecard", title: "The scorecard" },
    { id: "how-we-tested", title: "How we tested" },
    { id: "photo", title: "Checks 1 to 3: the photo and the wall" },
    { id: "size", title: "Checks 4 and 5: size" },
    { id: "fabric", title: "Checks 6 and 7: fabric and stripes" },
    { id: "honest-picture", title: "Checks 8 and 9: an honest picture" },
    { id: "output", title: "Check 10: what leaves the tool" },
    { id: "which-one", title: "Which tool for which job" },
    { id: "ai-picture", title: "Where an AI picture fits" },
    { id: "routine", title: "A routine for the sales visit" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "Is there a free tool that shows an awning on my own photo?",
      a: "Yes. On December 31, 2026 the tools from Sunbrella, SunSetter, Solair, Sunesta and Tempotest all took our own house photo with no account and no contact details. The markilux configurator shows the awning alone, without a house.",
    },
    {
      q: "Can a visualizer tell me what size awning to order?",
      a: "No. None of the seven tools we tested put a width and projection in feet on our photo. The markilux configurator has real sizes in centimeters but no photo. The size comes from a tape measure on the wall.",
    },
    {
      q: "Which tool can show an awning on a wall photographed at an angle?",
      a: "In our test, two. Tempotest lets you turn a 3D grid to match the wall, which took us four attempts. MeltFlex AI drew the awning in perspective from a typed request in both runs. The Sunbrella, SunSetter, Solair and Sunesta tools drew it flat.",
    },
    {
      q: "Do SunSetter and Solair use the same tool as Sunbrella?",
      a: "SunSetter's page loads Sunbrella's Shade Studio in a frame, with the same 131 fabrics. Solair's tool has the same screens, the same fixed outline and the same 25 foot bar, with a longer list of 240 fabrics.",
    },
    {
      q: "Can I download the picture to send to a customer?",
      a: "Only one of the maker tools gave us a file: Tempotest saved a PNG with its logo in the corner. Sunbrella, SunSetter and Solair offer an email form. Sunesta's Print button returned a server error on the test day.",
    },
    {
      q: "Is an AI picture of an awning accurate enough for a quote?",
      a: "No. We asked for an awning exactly as wide as two patio doors three times. It came back 11, 20 and 19% wider. Use an AI picture to show the look, mark it as an illustration, and put the measured size on the quote.",
    },
    {
      q: "What photo works best?",
      a: "A straight on photo. The Shade Studio instructions ask for one, and say to include 5 feet on either side of the awning area. Four of the five photo tools could not follow a wall that runs away from the camera.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title: "Sunbrella Shade Studio (tested Dec 31, 2026)",
    url: "https://shadestudio.sunbrella.com/",
    nofollow: true,
  },
  {
    title: "Sunbrella blog: designing an awning with the Shade Studio tool (read Dec 31, 2026)",
    url: "https://www.sunbrella.com/blog/start-designing-your-sunbrella-fabric-awning-with-the-new-shade-studio-tool",
    nofollow: true,
  },
  {
    title: "SunSetter PerfectLook visualizer (tested Dec 31, 2026)",
    url: "https://www.sunsetter.com/cm/perfectlook-awning-visualizer/",
    nofollow: true,
  },
  {
    title: "Solair visualizer (tested Dec 31, 2026)",
    url: "https://www.solair.com/awning-visualizer/",
    nofollow: true,
  },
  {
    title: "Sunesta visualizer (tested Dec 31, 2026)",
    url: "https://sunesta.com/sunesta-awning-visualizer/",
    nofollow: true,
  },
  {
    title: "Tempotest USA: Desktop Visualizer page (read and tested Dec 31, 2026)",
    url: "https://www.tempotestusa.com/products/desktop_tempotest_visualizer.aspx",
    nofollow: true,
  },
  {
    title: "markilux 1300 configurator (tested Dec 31, 2026)",
    url: "https://konfigurator.markilux.com/en-us/markilux-1300",
    nofollow: true,
  },
  {
    title: "markilux: awning configurator and online tools (read Dec 31, 2026)",
    url: "https://www.markilux.com/en-us/service/awning-configurator",
    nofollow: true,
  },
  {
    title: "SunSetter: how to measure for a retractable awning (read Dec 31, 2026)",
    url: "https://www.sunsetter.com/cm/how-to-measure/",
    nofollow: true,
  },
  {
    title: "SunSetter: frequently asked questions, sizes and projections (read Dec 31, 2026)",
    url: "https://www.sunsetter.com/cm/faqs/",
    nofollow: true,
  },
  {
    title: "MeltFlex AI: exterior design tool page (read Dec 31, 2026)",
    url: "/go/exterior-design",
    nofollow: true,
  },
  {
    title: "MeltFlex AI: plans, watermark and commercial use (read Dec 31, 2026)",
    url: "/go/subscription",
    nofollow: true,
  },
];

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          An awning visualizer is good for choosing a fabric and showing a
          customer roughly how an awning will sit on the house, but none of the
          seven we tested on December 31, 2026 could put a real width and
          projection on a photo. MeltFlex AI drew the most believable picture,
          also on an angled wall, though it has no fabric catalog and drew the
          awning 11 to 20% too wide.
        </Strong>
      </P>
      <P>
        So this is a checklist, not a ranking. The tools do different jobs. A
        fabric maker&apos;s tool shows a real fabric. A configurator holds a
        real size. An AI editor makes a picture that looks like a photo. Know
        which one you are holding before a customer sees it.
      </P>

      <KeyTakeaways
        items={[
          "Five of seven tools took our own house photo with no account and no contact details.",
          "No tool put a size in feet on the photo. The one tool with real sizes shows no house.",
          "Only Tempotest and MeltFlex AI followed a wall photographed at an angle.",
          "Only Tempotest gave us a file to download. Three tools offer only an email form, and one Print button crashed.",
        ]}
      />

      <H2 id="scorecard">The scorecard</H2>
      <P>
        Each row is one check from the list below. Sunbrella&apos;s Shade
        Studio, SunSetter&apos;s PerfectLook and Solair&apos;s tool share one
        column, because they behaved as one editor with different fabric
        lists.
      </P>
      <Table
        caption="Ten checks on seven tools, same two photos, tested December 31, 2026"
        head={[
          "Check",
          "Shade Studio, SunSetter, Solair",
          "Sunesta",
          "Tempotest",
          "markilux",
          "MeltFlex AI",
        ]}
        rows={[
          ["1. Own photo, no account", "Yes", "Yes", "Yes", "No photo at all", "Yes, on our account"],
          ["2. How you place it", "Move the photo under a fixed outline", "3 sliders", "3D grid, then drag", "Not on a photo", "Typed sentence"],
          ["3. Angled wall", "No, drawn flat", "No, drawn flat", "Yes, on the 4th try", "Not on a photo", "Yes, 2 of 2"],
          ["4. Real size on the photo", "No, a fixed 25 ft bar", "No", "No, a 1 m grid", "Sizes in cm, no photo", "No, 11 to 20% too wide"],
          ["5. Same result twice", "Yes", "Yes", "Yes", "Yes", "No, 3 runs gave 3 widths"],
          ["6. Real fabrics", "131 named, Solair 240", "130 numbers", "235 named", "167 numbers", "None"],
          ["7. Stripes", "Follow the slope", "Follow the slope", "Follow the slope", "Not tried", "Follow the slope, pattern invented"],
          ["8. House left alone", "Yes, photo cropped", "Yes, photo cropped", "Yes, full photo", "No house", "Not always"],
          ["9. Open and closed", "Open only", "One fixed shape", "Open only", "Both", "Both, by request"],
          ["10. What you get", "Email form only", "Print failed, email", "PNG with logo", "Link, ID, PDF", "Image file"],
        ]}
      />
      <P>
        Disclosure: MeltFlex AI is made by the publisher of this site. That is
        why its misses are in the table and measured below.
      </P>

      <H2 id="how-we-tested">How we tested</H2>
      <P>
        We used two inputs for every tool, on December 31, 2026. Photo A shows
        the back of a house straight on, with two sliding patio doors. Photo B
        shows a patio wall that runs away from the camera at a steep angle.
      </P>
      <Figure
        src="/blog/aw-test-inputs.webp"
        alt="The two test inputs side by side: the back of a cream two story house with two sliding glass doors, and a patio with a white sofa beside a siding wall seen at a steep angle"
        width={1858}
        height={564}
        caption="Our two inputs. Both are 3D renders from Behance, used in place of customer photos: a suburban house by Oversea Arch (left) and a backyard in Austin, Texas by Natasa Ilic (right)."
        credit="Rendering images of a modern suburban house in the US by Oversea Arch on Behance"
        creditUrl="https://www.behance.net/gallery/230414277/Rendering-images-of-a-modern-suburban-house-in-the-US"
      />
      <P>
        The task on photo A: a retractable patio awning above the two doors, as
        wide as the doors, in charcoal fabric, then in a green and white
        stripe. On photo B: a sand or beige awning on the angled wall, out over
        the sofa.
      </P>
      <UL>
        <LI>
          <Strong>Tested hands-on with both photos:</Strong>{" "}
          Sunbrella Shade Studio, SunSetter PerfectLook, Solair, Sunesta,
          Tempotest and MeltFlex AI.
        </LI>
        <LI>
          <Strong>Tested hands-on, no photo input:</Strong>{" "}
          the markilux configurator, on the markilux 1300 model.
        </LI>
        <LI>
          <Strong>How:</Strong>{" "}
          logged out, in a desktop Chrome driven by script, every result
          checked by eye. We created no accounts and sent no forms.
        </LI>
      </UL>
      <P>
        Limits you should know. The inputs are renders, not phone photos.
        Button presses were sent by script, so we did not time a person.
        Tempotest and markilux ran in a second Chrome with software graphics,
        which is slower than a normal computer.
      </P>
      <P>
        MeltFlex AI got typed requests in its photo workspace, sent from our
        own script on a paid account: 14 requests on 8 renders, one attempt
        each. Widths were read by hand on copies scaled to 1,400 pixels wide.
      </P>

      <H2 id="photo">Checks 1 to 3: the photo and the wall</H2>

      <H3>1. It takes the customer&apos;s photo without a sign-up</H3>
      <P>
        Five tools did: Shade Studio, SunSetter, Solair, Sunesta and
        Tempotest. None asked for an account or an email before the awning was
        on the photo. The markilux configurator has no photo upload on screen.
        It shows the awning alone on a white background.
      </P>
      <P>
        The SunSetter page is worth a second look. Its tool sits in a frame
        loaded from Sunbrella&apos;s Shade Studio address, with a SunSetter
        logo and the same 131 fabrics. Solair&apos;s has the same screens and
        the same instructions.
      </P>

      <H3>2. Placing the awning does not eat the visit</H3>
      <P>
        Shade Studio works backwards from what you expect. The awning outline
        is fixed in the middle of the screen. You move and zoom the photo
        behind it with six buttons, then pick a fabric.
      </P>
      <P>
        Each press zoomed the photo by about 1%. One placement took us 72 zoom
        presses and 36 moves, sent by script. A person would hold the button
        down or drag, but it is still the slow step.
      </P>
      <Figure
        src="/blog/aw-shade-studio-editor.webp"
        alt="Sunbrella Shade Studio in the SunSetter version with our house photo, a charcoal awning above the patio doors and a list of Sunbrella fabric swatches with names and numbers"
        width={1300}
        height={612}
        caption="Shade Studio, SunSetter version, photo A with Charcoal Grey (4644). The awning is about twice as wide as the doors here: its size is fixed, so only the photo can move."
      />
      <P>
        Sunesta gives three sliders: Size, Horizontal and Vertical. Tempotest
        puts a 3D awning in the scene that you drag, with buttons for smaller,
        larger, shorter and taller. MeltFlex AI takes one typed sentence and
        places the awning itself.
      </P>
      <Figure
        src="/blog/aw-tempotest-editor.webp"
        alt="The Tempotest visualizer with our house photo, a small charcoal awning with a scalloped valance above the patio doors and menu icons for background, perspective, add model, design, fabrics and lights"
        width={1440}
        height={900}
        caption="Tempotest with photo A and fabric T97 Charcoal. The whole photo stays in view. The buttons at the lower left make the awning wider, narrower, shorter or taller."
      />

      <H3>3. It can follow a wall that is not square to the camera</H3>
      <P>
        Customers do not take straight on photos. Shade Studio asks for one:
        &quot;Take a straight on photo of your home where you want to install
        an awning.&quot; On photo B it drew a flat, level awning across siding
        that slopes away. Sunesta did the same.
      </P>
      <Figure
        src="/blog/aw-angled-wall-three-tools.webp"
        alt="Photo B as input and in three tools: Sunbrella Shade Studio with a flat tan awning that ignores the wall angle, Tempotest with a peach scalloped awning that follows the wall, and MeltFlex AI with a sand retractable awning with arms drawn in perspective"
        width={1368}
        height={1018}
        caption="Photo B, then the same photo in three tools. Shade Studio draws the awning flat. Tempotest follows the wall once its grid is turned. MeltFlex AI draws arms and a shadow, and also redraws the window glass."
        credit="Modern Farmhouse Backyard Design, Austin, Texas by Natasa Ilic on Behance"
        creditUrl="https://www.behance.net/gallery/258867135/Modern-Farmhouse-Backyard-Design-Austin-Texas"
      />
      <P>
        Tempotest has a Perspective step. You turn a grid until its lines run
        with the wall. It worked, but the grid kept turning after we let go,
        and it took four attempts. MeltFlex AI drew the awning in perspective
        in both of its runs.
      </P>

      <H2 id="size">Checks 4 and 5: size</H2>

      <H3>4. The picture carries a real size</H3>
      <P>
        This is the check every tool failed. No tool let us type a width in
        feet and see that awning on the photo.
      </P>
      <UL>
        <LI>
          <Strong>Shade Studio, SunSetter, Solair:</Strong>{" "}
          one outline over a bar marked 25&apos;. To match our doors we had to
          zoom the photo until the doors filled the outline. The bar still
          said 25&apos;.
        </LI>
        <LI>
          <Strong>Sunesta:</Strong>{" "}
          the Size slider is a free scale with no units.
        </LI>
        <LI>
          <Strong>Tempotest:</Strong>{" "}
          it asks you to zoom &quot;so that one square of the grid corresponds
          to one linear meter&quot;, but shows no width readout.
        </LI>
        <LI>
          <Strong>MeltFlex AI:</Strong>{" "}
          no size input at all. It draws what the sentence suggests.
        </LI>
      </UL>
      <P>
        The markilux configurator is the opposite case. Its 1300 model has a
        Width slider from 168 to 700 cm and an Extension slider from 150 to
        400 cm, and a switch that opens and closes the awning. There is no
        house behind it.
      </P>
      <Figure
        src="/blog/aw-markilux-configurator.webp"
        alt="The markilux configurator showing a charcoal markilux 1300 folding arm awning alone on a white background, with fabric swatches below and the fabric number 41480"
        width={1440}
        height={880}
        caption="markilux 1300 at 400 by 250 cm in fabric 41480. Real sizes and a real model, but the awning floats on white."
      />
      <P>
        The numbers that decide an order are not in any of these pictures.
        SunSetter&apos;s own measuring guide shows how many there are.
      </P>
      <Table
        caption="What a picture does not carry: SunSetter's published numbers"
        head={["Item", "SunSetter's figure"]}
        rows={[
          ["Mounting height needed", "At least 7 ft 6 in from the deck or patio floor to the bottom of any roof, eave or overhang"],
          ["Motorized widths", "8 ft to 20 ft"],
          ["Projection from the house", "Up to 10 ft 2 in. XL models: 11 ft 8 in or 13 ft 1 in"],
          ["Fabric against awning width", "Fabric is 4 1/2 in narrower on most models"],
          ["Wall brackets", "8 in of clear space along the whole width, at mounting height"],
        ]}
      />
      <P>
        Source: SunSetter, &quot;How to Measure for Your Retractable
        Awning&quot; and its FAQ page, both read December 31, 2026. Other
        makers publish their own figures.
      </P>

      <H3>5. The same request gives the same picture</H3>
      <P>
        The slider and outline tools repeat exactly. An AI editor does not. We
        sent MeltFlex AI the same sentence three times, asking for an awning
        &quot;exactly as wide as the two sliding doors together&quot;.
      </P>
      <Figure
        src="/blog/aw-a-three-runs.webp"
        alt="Photo A and three MeltFlex AI runs of the same request: a charcoal retractable awning above two sliding doors, each run a little wider than the doors and each a different width"
        width={1418}
        height={978}
        caption="Charcoal retractable awning over the sliding doors, three runs of one request. Original render: Rendering images of a modern suburban house in the US by Oversea Arch, re-rendered with MeltFlex AI with a charcoal awning added. Windows and doors are unchanged. The width is not what we asked for."
        credit="Oversea Arch on Behance"
        creditUrl="https://www.behance.net/gallery/230414277/Rendering-images-of-a-modern-suburban-house-in-the-US"
      />
      <Table
        caption="MeltFlex AI on photo A: awning width against the doors"
        head={["Request", "Width at the wall", "Against the doors with trim (279 px)"]}
        rows={[
          ["Charcoal, extended, run 1", "310 px", "11% wider"],
          ["Charcoal, extended, run 2", "335 px", "20% wider"],
          ["Charcoal, extended, run 3", "332 px", "19% wider"],
          ["Green and white stripe, extended", "333 px", "19% wider"],
          ["Retracted cassette only", "284 px", "2% wider"],
        ]}
      />
      <P>
        Source: our own readings, by hand, on 1,400 pixel wide copies. They are
        good to about 4 pixels, which is 1 to 2 points.
      </P>
      <Figure
        src="/blog/aw-width-chart.webp"
        alt="Bar chart of awning width in pixels against the 279 pixel door width: run 1 310, run 2 335, run 3 332, striped 333 and the retracted cassette 284"
        width={1200}
        height={482}
        caption="The same five results as bars. The dashed line is the width we asked for."
      />
      <P>
        Put that in feet. If those doors with their trim were 12 ft wide, the
        three pictures would show awnings of about 13.3, 14.4 and 14.3 ft. A
        customer who signs off on the picture has not signed off on a size.
      </P>

      <H2 id="fabric">Checks 6 and 7: fabric and stripes</H2>

      <H3>6. The fabric on screen is one you can order</H3>
      <P>
        This is where the fabric makers&apos; tools earn their place. Count
        what each one listed on the test day.
      </P>
      <Table
        caption="Fabrics and frame colors we counted in each tool, December 31, 2026"
        head={["Tool", "Fabrics", "How they are named", "Frame colors"]}
        rows={[
          ["Sunbrella Shade Studio", "131 (70 solids, 61 stripes)", "Name and number, such as Charcoal Grey (4644)", "4"],
          ["SunSetter PerfectLook", "131", "Same names and numbers", "3"],
          ["Solair", "240 (129 solids, 111 stripes)", "Names, Sunbrella and Dickson", "2"],
          ["Sunesta", "130", "Numbers only, such as 314-398", "None"],
          ["Tempotest", "235", "Number and name, such as T97 Charcoal", "None"],
          ["markilux 1300", "167", "Numbers only, such as 41480", "2"],
          ["MeltFlex AI", "None", "You describe a color in words", "By request"],
        ]}
      />
      <P>
        Source: our own counts in each tool. Tempotest&apos;s page says
        &quot;over 250 designs&quot;. We counted 235 in the list.
      </P>
      <P>
        An AI editor has no catalog. We asked MeltFlex AI for charcoal and got
        a believable charcoal. It is not Charcoal Grey (4644), and no order
        form will accept it.
      </P>

      <H3>7. Stripes run the right way</H3>
      <P>
        Stripes are the hard part to imagine, so they are worth a test. Every
        photo tool ran them down the slope and across the valance correctly.
        We used Beaufort Forest Green/Natural 6 Bar (4806) in Shade Studio and
        T33 Forest Green/White in Tempotest.
      </P>
      <Figure
        src="/blog/aw-sunesta-result.webp"
        alt="Sunesta's visualizer result on photo A twice: a small dark awning just above the two patio doors, and a green and cream striped awning that sits lower and covers the top of the doors"
        width={1396}
        height={564}
        caption="Sunesta on photo A. Its awning is a fixed-style shape, not a patio awning with arms. The striped graphic has a different height, so with the same sliders it dropped over the doors."
      />
      <P>
        MeltFlex AI also drew clean stripes. But the stripe width is its own
        invention. It will not match a real 6 bar pattern, so do not use it to
        choose between two stripes.
      </P>
      <Figure
        src="/blog/aw-a-fabric.webp"
        alt="Two MeltFlex AI results on photo A: a green and white striped retractable awning above the patio doors, and a slim white cassette on the wall with the awning retracted"
        width={1418}
        height={484}
        caption="Green and white striped awning, and the same awning retracted. Original render: Rendering images of a modern suburban house in the US by Oversea Arch, re-rendered with MeltFlex AI with a striped awning (left) and a closed white cassette (right) added."
        credit="Oversea Arch on Behance"
        creditUrl="https://www.behance.net/gallery/230414277/Rendering-images-of-a-modern-suburban-house-in-the-US"
      />

      <H2 id="honest-picture">Checks 8 and 9: an honest picture</H2>

      <H3>8. It leaves the house alone</H3>
      <P>
        The maker tools paste an awning on top of the photo, so the house
        cannot change. They do crop it. Shade Studio worked on a copy about
        707 pixels wide, which looked soft once zoomed. Sunesta cut our wide
        photo to a 4:3 frame.
      </P>
      <P>
        An AI editor redraws the whole image, and that is where to look
        closely. On photo A the windows, doors and trim came back the same in
        all six requests. On photo B both runs replaced the reflection in the
        right window with blinds.
      </P>
      <Figure
        src="/blog/aw-b-angled.webp"
        alt="Close view of the right window in photo B and in two MeltFlex AI runs: a sand retractable awning with a folding arm above it, and the window showing dark blinds where the input showed a pale reflection"
        width={1820}
        height={564}
        caption="Sand retractable awning over the patio sofa, two runs, close on the right window. Original render: Modern Farmhouse Backyard Design, Austin, Texas by Natasa Ilic, re-rendered with MeltFlex AI with a sand awning added. The glass was redrawn in both runs."
        credit="Natasa Ilic on Behance"
        creditUrl="https://www.behance.net/gallery/258867135/Modern-Farmhouse-Backyard-Design-Austin-Texas"
      />
      <P>
        It happened again on a side wall. We asked for two window awnings and
        got them, on the right windows. The windows under them came back
        smaller.
      </P>
      <Figure
        src="/blog/aw-side-windows.webp"
        alt="A cream cottage side wall before and after: two dark green fixed window awnings added above two windows, with both windows drawn smaller"
        width={1524}
        height={560}
        caption="Two dark green window awnings on the side wall. Original render: Residential Exterior Visualization, Cottage Home by Pixel Arch - Viz, re-rendered with MeltFlex AI with two green window awnings added. Both windows under them are smaller than in the original."
        credit="Pixel Arch - Viz on Behance"
        creditUrl="https://www.behance.net/gallery/258121503/Residential-Exterior-Visualization-Cottage-Home"
      />
      <Callout>
        Before an AI picture goes to a customer, lay it next to the original
        and check the windows, doors and trim. If they moved, make it again.
      </Callout>

      <H3>9. It shows the awning open and closed</H3>
      <P>
        A retractable awning spends much of its life rolled up, and customers
        ask what the box on the wall looks like. Shade Studio, Solair and
        Tempotest show the awning open only. Sunesta shows one fixed shape.
      </P>
      <P>
        Two tools showed both states. markilux has a button that opens and
        closes the 3D model. MeltFlex AI drew a slim white cassette when we
        asked for the awning retracted, and that request came closest to the
        door width, at 2% over.
      </P>
      <P>
        Look for arms and shadow too. Tempotest&apos;s awning had no arms and
        cast no shadow, so it read as a small fixed canopy. Shade Studio lays
        the same soft shadow on every photo. On photo B, MeltFlex AI drew
        folding arms and a shadow on the wall.
      </P>

      <H2 id="output">Check 10: what leaves the tool, and where the lead goes</H2>
      <P>
        A picture the customer cannot keep does little for the sale. Only one
        maker tool handed us a file.
      </P>
      <UL>
        <LI>
          <Strong>Tempotest:</Strong>{" "}
          a PNG of 2,784 by 1,566 pixels, with a large Tempotest logo in the
          lower right corner. No form, no email.
        </LI>
        <LI>
          <Strong>Shade Studio, SunSetter, Solair:</Strong>{" "}
          no download or print. The Share tab is an email form with two
          address fields. The Sunbrella and SunSetter versions put a Sunbrella
          logo square on the picture.
        </LI>
        <LI>
          <Strong>Sunesta:</Strong>{" "}
          Print and Email buttons. Print opened a page with a server error
          and no PDF.
        </LI>
        <LI>
          <Strong>markilux:</Strong>{" "}
          a share link, a configuration ID and a PDF overview. A price request
          form is passed to a markilux dealer in the buyer&apos;s region.
        </LI>
        <LI>
          <Strong>MeltFlex AI:</Strong>{" "}
          an image file of 1,344 by 756 pixels. Its plans page says free
          renders carry a small watermark, and that commercial use is included
          on the Pro and Enterprise plans, not on Standard.
        </LI>
      </UL>
      <Figure
        src="/blog/aw-solair-email-only.webp"
        alt="Solair's visualizer on the Share tab with our house photo and a green striped awning, showing fields for the recipient's email address and your email address, a robot check and a Send button"
        width={1300}
        height={716}
        caption="Solair's Share tab. The only way out is an email. The photo behind it is soft because the tool works on a small copy."
      />
      <Figure
        src="/blog/aw-sunesta-print-error.webp"
        alt="The page Sunesta's Print button opened, reading Pdf file downloading, then a PHP warning, a fatal error and the line There has been a critical error on this website"
        width={780}
        height={260}
        caption="What Sunesta's Print button returned on December 31, 2026. It may be fixed by the time you read this, so try it before a visit."
      />
      <P>
        Two more things for a dealer. First, think about where the
        customer&apos;s photo goes. In Shade Studio and Solair, opening the
        Share tab sent the finished picture to the maker&apos;s server before
        we typed any address. Tempotest kept our photo in the browser.
      </P>
      <P>
        Second, none of the maker tools showed a place for a dealer&apos;s
        name or logo. The forms on the SunSetter and Sunesta pages go to the
        maker, and markilux passes a request to one of its own dealers. If you
        sell another brand, the picture still advertises theirs.
      </P>

      <H2 id="which-one">Which tool for which job</H2>
      <Table
        caption="Our reading of the test, by job"
        head={["The job", "Reach for", "Why", "Watch out for"]}
        rows={[
          ["Choosing a Sunbrella fabric", "Shade Studio", "Named, numbered fabrics on the customer's wall", "Straight on photos only, email only"],
          ["A wall at an angle, real fabric", "Tempotest", "The grid follows the wall, and you get a file", "Logo on the file, no arms or shadow"],
          ["A quick look for a Sunesta buyer", "Sunesta", "Three sliders and done", "Shape is not a patio awning, Print failed"],
          ["Size, model and options", "markilux configurator", "Real centimeters, opens and closes", "No house in the picture"],
          ["Showing how it will feel", "An AI photo editor", "Arms, shadow, perspective, any wall", "No catalog, no size, check the house"],
        ]}
      />
      <P>
        Notice that no row says &quot;all of it&quot;. A dealer who wants one
        tool will be let down by each of them. Two tools and a tape measure
        cover the visit.
      </P>

      <H2 id="ai-picture">Where an AI picture fits, and where it does not</H2>
      <P>
        We tested MeltFlex AI as the AI editor because we hold an account. Its
        exterior tool page offers building styles, facade materials, entrance
        and window options. It has no awning models, no fabric list and no
        size field. We typed each request as a sentence instead.
      </P>
      <Figure
        src="/blog/aw-meltflex-exterior-tool.webp"
        alt="The MeltFlex AI exterior design tool page with an upload area, building type and architectural style tiles, facade and roof options, entrance and window menus and time of day tiles"
        width={1240}
        height={780}
        caption="MeltFlex AI's exterior tool on December 31, 2026. Styles and materials, but nothing that names an awning product."
      />
      <P>
        What it did well: all 14 requests put an awning where we asked. It
        handled window awnings, a bay window and evening light.
      </P>
      <Figure
        src="/blog/aw-cottage-window.webp"
        alt="A white cottage wall with a green window and wooden shutters before and after: a terracotta and cream striped window awning with a scalloped valance added above the window"
        width={1152}
        height={760}
        caption="Striped window awning above the cottage window. Original render: Wooden Cabins by Brigitta Kovacs, re-rendered with MeltFlex AI with a terracotta and cream striped awning added. Shutters, wall and plants are unchanged."
        credit="Brigitta Kovacs on Behance"
        creditUrl="https://www.behance.net/gallery/207040211/Wooden-Cabins"
      />
      <Figure
        src="/blog/aw-bay-stripe.webp"
        alt="A blue house with a ground floor bay window before and after: a navy and white striped awning added that follows the angled shape of the bay"
        width={1488}
        height={560}
        caption="Navy striped awning over the bay window. Original render: Classic Suburban House by Savanah Johnson, re-rendered with MeltFlex AI with a navy and white striped awning added. It follows the three sides of the bay."
        credit="Savanah Johnson on Behance"
        creditUrl="https://www.behance.net/gallery/257013767/Classic-Suburban-House-3D-Architectural-Visualization"
      />
      <Figure
        src="/blog/aw-bifold-dusk.webp"
        alt="A white house at dusk before and after: a cream retractable awning with a dark frame added above the wide bifold doors on the right"
        width={1506}
        height={560}
        caption="Cream retractable awning above the bifold doors at dusk. Original render: A modern Farmhouse exterior designed by Ar Maaz khan, re-rendered with MeltFlex AI with a cream awning added. The evening light carries onto the fabric."
        credit="Ar Maaz khan on Behance"
        creditUrl="https://www.behance.net/gallery/231871553/A-modern-Farmhouse-exterior-designed"
      />
      <P>
        What it cannot do is just as plain. It cannot name a model or a
        fabric. It cannot hold a width. It does not know the 7 ft 6 in of wall
        a SunSetter needs, so it will happily draw an awning where none would
        fit.
      </P>
      <Figure
        src="/blog/aw-porch-window.webp"
        alt="A white house with a raised porch before and after: a navy fixed fabric awning with a slim black frame added above the large porch window"
        width={1488}
        height={560}
        caption="Navy fixed awning above the porch window. Original render: Modern Farmhouse Residence by Arxh studio, re-rendered with MeltFlex AI with a navy awning added. It sits tight under the roof edge, a spot an installer would have to check."
        credit="Arxh studio on Behance"
        creditUrl="https://www.behance.net/gallery/238943315/Modern-Farmhouse-Residence"
      />
      <Figure
        src="/blog/aw-cabin-window.webp"
        alt="A dark cabin with a wood framed window before and after: a sand colored fixed window awning added above the window"
        width={1506}
        height={560}
        caption="Sand window awning on the dark cabin wall. Original render: Sauna and Terrace Visualization by Lena Shoberg, re-rendered with MeltFlex AI with a sand awning added."
        credit="Lena Shoberg on Behance"
        creditUrl="https://www.behance.net/gallery/259476515/Sauna-Terrace-Visualization-3ds-Max-AI"
      />
      <P>
        One more useful trick: it can take something away. We asked it to
        remove a garden umbrella and put an awning in its place.
      </P>
      <Figure
        src="/blog/aw-a-left.webp"
        alt="A wooden terrace with lounge chairs before and after: the white garden umbrella removed and a sand retractable awning added on the low wing of the house above the chairs"
        width={1662}
        height={560}
        caption="Sand retractable awning over the terrace, umbrella removed. Original render: Rendering images of a modern suburban house in the US by Oversea Arch, re-rendered with MeltFlex AI with the umbrella replaced by a sand awning."
        credit="Oversea Arch on Behance"
        creditUrl="https://www.behance.net/gallery/230414277/Rendering-images-of-a-modern-suburban-house-in-the-US"
      />

      <H2 id="routine">A routine for the sales visit</H2>
      <OL>
        <LI>
          <Strong>Measure first.</Strong>{" "}
          Wall height, clear width and the mounting space. The picture comes
          after the tape.
        </LI>
        <LI>
          <Strong>Take two photos.</Strong>{" "}
          One straight on with 5 feet either side of the awning area, as Shade
          Studio asks. One from where the customer sits.
        </LI>
        <LI>
          <Strong>Pick the fabric in the fabric maker&apos;s tool.</Strong>{" "}
          Write down its name and number.
        </LI>
        <LI>
          <Strong>Make the mood picture if you need one.</Strong>{" "}
          Use the seated photo. Compare it with the original before you show
          it.
        </LI>
        <LI>
          <Strong>Label it.</Strong>{" "}
          &quot;Illustration, not to scale&quot; on the picture. Width,
          projection and fabric number on the quote.
        </LI>
      </OL>
      <P>
        If measuring is new to someone on your team, this short video from an
        awning company walks through it.
      </P>
      <VideoEmbed
        id="7kH5EzC1IHA"
        title="Measuring For An Awning | Acacia"
        caption="Measuring For An Awning, by Acacia Awnings on YouTube."
      />
      <P>
        If you also sell what goes around the patio, see our tests of{" "}
        <Internal href="/blog/best-pergola-design-software">
          pergola design software
        </Internal>
        ,{" "}
        <Internal href="/blog/best-deck-design-software">
          deck design software
        </Internal>{" "}
        and the{" "}
        <Internal href="/blog/best-window-and-door-visualizer">
          window and door visualizer test
        </Internal>
        . MeltFlex AI&apos;s exterior tool is{" "}
        <Ext href="/go/exterior-design" nofollow>
          here
        </Ext>
        .
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
