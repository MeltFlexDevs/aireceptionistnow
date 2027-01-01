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
  slug: "mural-mockup",
  title: "Mural Mockup on a Client's Own Wall, From Photo to Permit",
  description:
    "Make a mural mockup on the client's own wall photo: one design, four tools, tested 1 January 2027. Which kept the artwork exact, and which shifted the colors.",
  date: "2027-01-01",
  updated: "2027-01-01",
  readingTime: "12 min read",
  tag: "Guides",
  hero: "/blog/mural-mockup-collage.webp",
  ogImage: "/blog/mural-mockup-og.jpg",
  heroAlt:
    "Six walls with a mural added by MeltFlex AI: a sun and hills design on a long white house wall, citrus fruit above a cafe bench, the same sun and hills design above a sofa, magnolia branches in a lobby, pastel hills in a waiting area and desert dunes behind a hotel bed",
  heroWidth: 1600,
  heroHeight: 900,
  heroCredit:
    "Source images on Behance by Natallia Mironchyk, RAMOPRIMO STUDIO, alexander tyurin, Olga Protsenko, Mélissa Aouali and ALINA MACHIN, murals added with MeltFlex AI",
  keywords: [
    "mural mockup",
    "wall mural mockup",
    "mural wall mockup",
    "free mural mockup",
    "mural mockup free",
    "mural proposal mockup",
  ],
  sections: [
    {
      id: "routes",
      title: "Which of the three routes fits?",
    },
    {
      id: "step-1",
      title: "Step 1: Photograph and measure",
    },
    {
      id: "step-2",
      title: "Step 2: Export the design flat",
    },
    {
      id: "step-3",
      title: "Step 3: Place it by hand in Photopea",
    },
    {
      id: "step-4",
      title: "Step 4: Let an AI editor place it",
    },
    {
      id: "colors",
      title: "How far did the AI move the colors?",
    },
    {
      id: "step-5",
      title: "Step 5: Show a concept before you draw",
    },
    {
      id: "step-6",
      title: "Step 6: Turn the picture into a proposal",
    },
    {
      id: "how-we-tested",
      title: "How we tested",
    },
    {
      id: "faq",
      title: "Frequently asked questions",
    },
  ],
  faqs: [
    {
      q: "How do I make a mural mockup for free?",
      a: "Open the wall photo in Photopea, place your artwork on top as a second image, choose Distort and drag the four corners onto the wall. On 1 January 2027 it exported a clean 1,400 pixel JPG with no account. The page shows ads while you work.",
    },
    {
      q: "Can AI put my own mural design on a wall photo?",
      a: "Yes, if the tool accepts a second image. MeltFlex AI and EditThisPic both placed our attached artwork on the wall, with the lettering readable and the shapes in order. The colors moved with the light of the room, so the picture cannot serve as a color proof.",
    },
    {
      q: "Should I use Multiply for a mural mockup?",
      a: "On a white or very light wall, yes. Multiply lets shadows and texture show through the paint. On a dark wall it fails, because it can only darken what is already there. Our orange sun turned brown on a dark green wall, so we went back to Normal.",
    },
    {
      q: "What does a city want to see in a mural application?",
      a: "It depends on the city. Orlando asks for a JPG or PDF of the concept, a picture of the location and the owner's written approval. Ojai, California asks for a full-color, to scale rendering plus site photographs. Read your own city's form before you draw.",
    },
    {
      q: "How much paint does a mural need?",
      a: "Nova Color lists 240 to 320 square feet per gallon for its paint, less on stucco, cement and rough wood. A design 10 feet high and 26 feet wide is 260 square feet, so two coats take about 1.6 to 2.2 gallons in total. Split that by color area.",
    },
    {
      q: "Who owns an AI picture of my mural design?",
      a: "We did not test that, and terms differ by tool. Read the terms before you upload a client's logo or another artist's work. Orlando says copyrighted images are not allowed in murals, and Minneapolis tells groups to get permission first.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title:
      "Photopea Learn: Layer Transformation, perspective and warp (read 1 Jan 2027)",
    url: "https://www.photopea.com/learn/free-transform",
    nofollow: true,
  },
  {
    title: "Photopea editor (tested 1 Jan 2027)",
    url: "https://www.photopea.com/",
    nofollow: true,
  },
  {
    title:
      "Mockups Design: Street wall mockup, PSD and online editor (tested 1 Jan 2027)",
    url: "https://mockups-design.com/street-wall-mockup/",
    nofollow: true,
  },
  {
    title: "EditThisPic: AI Wall Mural Visualizer (tested 1 Jan 2027)",
    url: "https://editthispic.com/edit/ai-wall-mural-visualizer",
    nofollow: true,
  },
  {
    title: "EditThisPic: pricing (read 1 Jan 2027)",
    url: "https://editthispic.com/pricing",
    nofollow: true,
  },
  {
    title: "MeltFlex AI: plans and credits (read 1 Jan 2027)",
    url: "/go/subscription",
    nofollow: true,
  },
  {
    title:
      "City of Orlando: Apply for a Mural Permit for Your Business (read 1 Jan 2027)",
    url: "https://orlando.gov/Building-Development/Planning-Approvals/Apply-for-a-Mural-Permit-for-Your-Business",
  },
  {
    title:
      "City of Ojai: Mural Application for Private Commercial Property, PDF (read 1 Jan 2027)",
    url: "https://ojai.ca.gov/DocumentCenter/View/544/Mural-Application-PDF",
  },
  {
    title:
      "Portland Permitting & Development: Original Art Mural Permits (read 1 Jan 2027)",
    url: "https://www.portland.gov/ppd/original-art-mural-permits",
  },
  {
    title: "City of Boise: Public Mural Guidelines, PDF (read 1 Jan 2027)",
    url: "https://www.cityofboise.org/media/17663/mural-guidelines.pdf",
  },
  {
    title: "City of Minneapolis: Mural Guidelines, PDF (read 1 Jan 2027)",
    url: "https://www.minneapolismn.gov/media/-www-content-assets/documents/arts/Mural-Guidelines.pdf",
  },
  {
    title: "Nova Color: FAQ, paint coverage (read 1 Jan 2027)",
    url: "https://novacolorpaint.com/pages/faq",
    nofollow: true,
  },
  {
    title:
      "Just Paint by Golden Artist Colors: Estimating Paint Amounts for a Mural (read 1 Jan 2027)",
    url: "https://justpaint.org/estimating-paint-amounts-for-a-mural/",
    nofollow: true,
  },
];

export default function Body() {
  return (
    <>
      <P>
        <Strong>
          A mural mockup on the client&apos;s own wall takes one straight photo,
          one flat export of your design and a tool that fits the design to the
          wall. MeltFlex AI did it from one typed request and kept the lettering
          and shapes, but it darkened the colors on a dark wall, so finish the
          version you sign off on by hand in Photopea.
        </Strong>
      </P>
      <P>
        We put one design on two walls on 1 January 2027, using a free stock
        mockup, a free photo editor and two AI editors. Below are the steps,
        each result and what it got wrong.
      </P>
      <KeyTakeaways
        items={[
          "Photopea placed the artwork exactly, for free and without an account. Budget for the corner dragging and any masking.",
          "MeltFlex AI kept the sun in our design within 6 pixels of its place on a 2,600 pixel wide artwork, in three runs out of three.",
          "The same three runs moved the colors by a Delta E of 5.9 to 17.4 on a dark wall. Do not match paint to an AI picture.",
          "The Multiply blend mode works on a white wall and ruins the picture on a dark one.",
          "Orlando caps text at 5 percent of a mural. Measured as a box around the words, our two-word design was over that.",
        ]}
      />
      <H2 id="routes">Which of the three routes fits?</H2>
      <P>
        Most pages that rank for this search offer stock walls: a ready photo
        with a slot for your art. They look good in a portfolio. A client who
        owns a wall wants to see that wall.
      </P>
      <Table
        caption={"Three routes, as tested on 1 January 2027"}
        head={[
          "Route",
          "Shows the client's wall?",
          "Artwork stays exact?",
          "What it cost us",
          "Use it for",
        ]}
        rows={[
          [
            <Strong key="a">Stock wall template</Strong>,
            "No",
            "Yes",
            "Free with a watermark at 1,000 px",
            "Portfolio, social posts",
          ],
          [
            <Strong key="a">Photo editor by hand (Photopea)</Strong>,
            "Yes",
            "Yes",
            "Free, with ads, no account",
            "The version the client approves",
          ],
          [
            <Strong key="a">AI photo editor</Strong>,
            "Yes",
            "Shapes close, colors shift",
            "1 free edit a week at EditThisPic. 10 credits a picture at MeltFlex AI",
            "First pitch, several ideas fast",
          ],
        ]}
      />
      <P>
        Disclosure: MeltFlex AI is made by the publisher of this site. We tested
        it from our own paid account, and its misses are shown next to its
        results.
      </P>
      <Figure
        src="/blog/mm-stock-editor.webp"
        alt={
          "The Mockups Design online editor with our Grow Wild artwork on a stock street wall, covered by repeated watermark text"
        }
        width={1368}
        height={856}
        caption={
          "The stock route: Mockups Design's Street wall mockup with our artwork dropped in. Without full access it saves 1,000 pixels with a watermark. Full access was $6 for 7 days or $12 for 30 days. The PSD version is free."
        }
      />
      <H2 id="step-1">Step 1: Photograph and measure</H2>
      <P>
        Every later step depends on this photo. Take it in flat daylight if you
        can, because hard shadows have to be rebuilt on top of the design.
      </P>
      <UL>
        <LI>
          <Strong>Stand square to the wall.</Strong>{" "}A straight shot is the
          easiest to place and to measure from.
        </LI>
        <LI>
          <Strong>Take a second shot from the sidewalk.</Strong>{" "}People will
          mostly see the mural at an angle.
        </LI>
        <LI>
          <Strong>Keep the ground and the roof line in frame.</Strong>{" "}They show
          the perspective.
        </LI>
        <LI>
          <Strong>Measure one thing in the picture,</Strong>{" "}such as a door. It
          sets the scale for everything else.
        </LI>
      </UL>
      <P>
        Golden Artist Colors&apos; Just Paint does exactly that in its mural
        guide. It uses an 8-foot door as the reference and reads the wall as 20
        by 60 feet.
      </P>
      <Figure
        src="/blog/mm-test-inputs.webp"
        alt={
          "Two test walls side by side: a dark green plaster wall behind a pale sofa, and a long white exterior wall of a modern house seen at an angle"
        }
        width={1410}
        height={438}
        caption={
          "Our two test walls. Both are 3D renders from Behance used in place of client photos. Wall A is by alexander tyurin, wall B by Natallia Mironchyk."
        }
        credit={
          "JOYFUL DENTAL CLINIC INTERIOR DESIGN by alexander tyurin on Behance"
        }
        creditUrl="https://www.behance.net/gallery/144546621/JOYFUL-DENTAL-CLINIC-INTERIOR-DESIGN"
      />
      <H2 id="step-2">Step 2: Export the design flat</H2>
      <P>
        Export the design alone, with no wall behind it and no fake texture.
        Match its proportions to the wall first. If the wall is 26 by 10 feet,
        the file should be 2.6 to 1.
      </P>
      <Figure
        src="/blog/mm-artwork.webp"
        alt={
          "Flat mural artwork reading Grow Wild, with an orange sun, teal and navy hills, three birds and four cream plants"
        }
        width={2600}
        height={1000}
        caption={
          "Our test design, drawn for this post: 2,600 by 1,000 pixels, four flat background colors, two words, three birds and four plants. Simple shapes make errors easy to see and count."
        }
      />
      <P>
        Before you go further, check the share of lettering. Orlando&apos;s
        permit page says text can take up no more than 5 percent of the overall
        mural design.
      </P>
      <P>
        In our design the box around GROW WILD is 6.1 percent of the area. The
        painted letters alone are 3.0 percent. The page does not say which way
        the city measures, so ask before you draw.
      </P>
      <H2 id="step-3">Step 3: Place it by hand in Photopea</H2>
      <P>
        <Ext href="https://www.photopea.com/" nofollow>
          Photopea
        </Ext>{" "}
        runs in the browser and works much like Photoshop. It opened, edited and
        exported without an account.
      </P>
      <OL>
        <LI>
          <Strong>Open the wall photo.</Strong>{" "}Then use File, Open & Place to
          add the design as a second layer.
        </LI>
        <LI>
          <Strong>Right-click the design</Strong>{" "}while the transform box is
          showing and choose Distort. Photopea&apos;s own guide says to hold
          Ctrl and drag the corners. In our Chrome on a Mac, a Ctrl-click opened
          this menu instead.
        </LI>
        <LI>
          <Strong>Drag each corner</Strong>{" "}to where it belongs on the wall.
          Follow the roof line along the top and the wall&apos;s lower edge
          along the bottom.
        </LI>
        <LI>
          <Strong>Press Enter,</Strong>{" "}then set the blend mode in the Layers
          panel.
        </LI>
        <LI>
          <Strong>Export</Strong>{" "}with File, Export as, JPG.
        </LI>
      </OL>
      <Figure
        src="/blog/mm-photopea-menu.webp"
        alt={
          "Photopea with the Grow Wild artwork over a photo of a white house and a right-click menu listing Scale, Rotate, Skew, Distort, Perspective and Warp"
        }
        width={1120}
        height={820}
        caption={
          "Step 2 in the list: the right-click menu during a transform. Distort frees each corner."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <Figure
        src="/blog/mm-photopea-corners.webp"
        alt={
          "Photopea with the Grow Wild artwork distorted to follow the slanted white wall, with handles on its corners"
        }
        width={1120}
        height={720}
        caption={
          "Step 3 in the list: four corner drags, and the design follows the wall. We left a white margin so the edges stay readable."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <H3>The blend mode trap</H3>
      <P>
        Many tutorials tell you to set the design to Multiply so the wall shows
        through. Multiply can only darken. On white render that is useful. On a
        dark wall it destroys the design.
      </P>
      <Figure
        src="/blog/mm-blend-modes.webp"
        alt={
          "Four Photopea results: the mural on a white wall in Normal and Multiply, both bright, and on a dark green wall in Normal, bright, and Multiply, almost black"
        }
        width={1410}
        height={882}
        caption={
          "The same artwork in both modes. On the white wall Multiply adds a little shade. On the dark wall the orange sun turns brown and the words almost vanish."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <Callout>
        <Strong>Rule of thumb:</Strong>{" "}light wall, Multiply. Dark wall, Normal,
        because you would prime that wall first anyway.
      </Callout>
      <P>
        If a plant, lamp or sofa stands in front of the wall, you also have to
        mask it. We avoided that on wall A by placing the design between the
        plant and the glass door.
      </P>
      <VideoEmbed
        id="66VzcqKh158"
        title="How to design a mural mock-up for mural proposals and presentations"
        caption="A mural artist's own take on mock-ups for proposals, from the channel I am Detour. It also ranked for this search when we checked Ahrefs."
      />
      <H2 id="step-4">Step 4: Let an AI editor place it</H2>
      <P>
        An AI editor takes the wall photo, your design as a second image and a
        typed request. It works out perspective, light and the things in front
        of the wall. Our request, slightly shortened so you can copy it:
      </P>
      <Callout>
        Paint the attached artwork on the long white exterior wall as a wall
        mural, following the perspective of the wall. Copy the artwork exactly:
        same colors, same shapes, same lettering, complete and not cropped. It
        must look like exterior paint, with no frame. Keep everything else
        exactly the same.
      </Callout>
      <Figure
        src="/blog/mm-three-runs.webp"
        alt={
          "Photopea result and three MeltFlex AI results of the Grow Wild mural on a dark green wall above a sofa"
        }
        width={1410}
        height={882}
        caption={
          "Wall A. MeltFlex AI put the mural behind the plant and let the plaster show through, which Photopea does not do by itself. In runs 1 and 3 it also drew a faint second mural in the glass panel on the right."
        }
        credit={
          "JOYFUL DENTAL CLINIC INTERIOR DESIGN by alexander tyurin on Behance"
        }
        creditUrl="https://www.behance.net/gallery/144546621/JOYFUL-DENTAL-CLINIC-INTERIOR-DESIGN"
      />
      <P>
        The drawing held up well. We straightened each result back to the flat
        artwork and compared. The edges of the sun landed within 6 pixels of the
        original on a 2,600 pixel wide design, which is about 0.2 percent.
      </P>
      <P>
        All eight letters, three birds and four plants were there in all three
        runs. Each picture took 17 to 19 seconds.
      </P>
      <Figure
        src="/blog/mm-angled-runs.webp"
        alt={
          "Two MeltFlex AI results of the same mural on the slanted white house wall, the first ending at the corner and the second continuing onto the return wall of the porch"
        }
        width={1410}
        height={438}
        caption={
          "Wall B, the same request twice. Run 1 stops at the corner. Run 2 carries on around the corner into the porch, which nobody asked for, and opens a gap between the lowest bird and the sun."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <P>
        That second run is the reason to check edges before you send anything. A
        client could reasonably think the porch is included in the price.
      </P>
      <H3>The free AI option</H3>
      <P>
        <Ext
          href="https://editthispic.com/edit/ai-wall-mural-visualizer"
          nofollow
        >
          EditThisPic
        </Ext>{" "}
        gives one free edit a week with no account, and it accepts a second
        photo. We gave it wall B, the design and the same request, without the
        last sentence.
      </P>
      <Figure
        src="/blog/mm-editthispic.webp"
        alt={
          "EditThisPic with the Grow Wild mural placed on the slanted white wall, a Free preview label and a button to unlock 10 credits for 4.99 dollars"
        }
        width={1440}
        height={900}
        caption={
          "One free run, about 14 seconds. It kept the mural on the front face and left a thin margin. Afterwards the free edit was used up for the week."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <P>
        The result is as convincing as ours. The catch is the file: its pricing
        page says saving takes credits, and 10 credits cost $4.99. We had one
        run, so we cannot say how steady it is.
      </P>
      <H2 id="colors">How far did the AI move the colors?</H2>
      <P>
        This is the part a picture hides. We sampled the same flat patch in four
        areas of the design. Then we measured the distance from the original
        color. A Delta E of 0 means no change.
      </P>
      <Table
        caption={
          "Color shift against the original artwork (CIE 1976 Delta E), own measurements, 1 January 2027"
        }
        head={["Version", "Sky", "Sun", "Teal hill", "Navy hill"]}
        rows={[
          [
            <Strong key="a">Photopea, Normal, wall B</Strong>,
            "0.4",
            "0.5",
            "0.6",
            "0.0",
          ],
          [
            <Strong key="a">Photopea, Multiply, wall B</Strong>,
            "4.6",
            "4.5",
            "4.3",
            "2.7",
          ],
          [
            <Strong key="a">MeltFlex AI, wall B, run 1</Strong>,
            "2.0",
            "2.2",
            "1.8",
            "0.9",
          ],
          [
            <Strong key="a">MeltFlex AI, wall B, run 2</Strong>,
            "2.2",
            "2.3",
            "7.0",
            "3.3",
          ],
          [
            <Strong key="a">MeltFlex AI, wall A, run 1</Strong>,
            "13.7",
            "9.5",
            "12.7",
            "10.2",
          ],
          [
            <Strong key="a">MeltFlex AI, wall A, run 2</Strong>,
            "12.3",
            "5.9",
            "8.7",
            "6.8",
          ],
          [
            <Strong key="a">MeltFlex AI, wall A, run 3</Strong>,
            "17.4",
            "12.6",
            "14.6",
            "12.3",
          ],
        ]}
      />
      <Figure
        src="/blog/mm-color-shift.webp"
        alt={
          "Color swatches of the artwork next to three darker versions measured in MeltFlex AI results, with Delta E values from 5.9 to 17.4"
        }
        width={1300}
        height={640}
        caption={
          "Wall A is dark and softly lit, so MeltFlex AI darkened the paint to match. That is believable light. It is also a different color in each run."
        }
      />
      <P>
        On the bright outdoor wall the shift was mostly small. In the dim room
        it was large, and it changed from run to run. Send real paint chips with
        any AI picture, and name the paint colors in writing.
      </P>
      <H2 id="step-5">Step 5: Show a concept before you draw</H2>
      <P>
        The AI route has a second use: testing a direction before you spend a
        day on artwork. Here we attached no design and only described one. Each
        picture below was the first attempt.
      </P>
      <Figure
        src="/blog/mm-f1.webp"
        alt={
          "Cafe corner with a tall blank white wall, and the same wall with large orange slices, lemons and green leaves above the bench"
        }
        width={1130}
        height={884}
        caption={
          "Request: giant orange slices, lemons and leaves in flat shapes above the bench. MeltFlex AI kept the light strip and the orange chairs, and added small blossoms we did not ask for."
        }
        credit={"ABBOCCA / BISTRO by RAMOPRIMO STUDIO on Behance"}
        creditUrl="https://www.behance.net/gallery/160849967/ABBOCCA-BISTRO"
      />
      <Figure
        src="/blog/mm-e1.webp"
        alt={
          "Tall olive gray lobby wall with two lamps, and the same wall covered in magnolia branches with cream flowers"
        }
        width={1210}
        height={844}
        caption={
          "Request: oversized magnolia branches on the existing wall color, lamps and chairs in front. A quick way to ask a client how dense the pattern should be."
        }
        credit={"Voloska_detal clinic by Olga Protsenko on Behance"}
        creditUrl="https://www.behance.net/gallery/250400475/Voloska_detal-clinic"
      />
      <Figure
        src="/blog/mm-d1.webp"
        alt={
          "Waiting area with three blue chairs and a plain gray wall, and the same wall with overlapping hills in navy, blue, sand and coral"
        }
        width={1290}
        height={684}
        caption={
          "Request: overlapping hills with a pale sun behind the chairs. The hanging lamps stay in front. The sun came out so faint that it is easy to miss."
        }
        credit={"Dental clinic reception by Mélissa Aouali on Behance"}
        creditUrl="https://www.behance.net/gallery/234165839/Dental-clinic-reception"
      />
      <Figure
        src="/blog/mm-h1.webp"
        alt={
          "Hotel bed against oak panels, and the same bed with a desert mural painted on the panels behind it"
        }
        width={1410}
        height={534}
        caption={
          "Request: a desert scene only between the two dark joints beside the bed. It stayed inside them, and the wood grain still shows."
        }
        credit={"RED ROOM BOUTIQUE HOTEL by ALINA MACHIN on Behance"}
        creditUrl="https://www.behance.net/gallery/231695085/RED-ROOM-BOUTIQUE-HOTEL"
      />
      <Figure
        src="/blog/mm-g1.webp"
        alt={
          "Bright cafe corner with round white columns, and the same wall with loose waves in terracotta, mustard and pink"
        }
        width={1290}
        height={684}
        caption={
          "Request: abstract waves behind the columns. They pass behind both columns as they should. Above the bench the top edge fades out, so agree the real edge in the quote."
        }
        credit={"ABBOCCA / BISTRO by RAMOPRIMO STUDIO on Behance"}
        creditUrl="https://www.behance.net/gallery/160849967/ABBOCCA-BISTRO"
      />
      <Figure
        src="/blog/mm-c1.webp"
        alt={
          "White house corner with a shaded gable wall, and the same gable covered in pine branches and herons"
        }
        width={1410}
        height={438}
        caption={
          "Request: two large herons and pine branches on the gable. At this angle the birds are hard to find, which is worth learning before anyone rents a lift."
        }
        credit={
          "Single-family house in Gdynia, Poland by Natallia Mironchyk on Behance"
        }
        creditUrl="https://www.behance.net/gallery/182131771/Single-family-house-in-Gdynia-Poland"
      />
      <P>
        Treat these as mood pictures. The final design should be your own
        drawing. Orlando, for one, wants a unique, hand-rendered work of art and
        suggests the painting artist prepares the concept.
      </P>
      <H2 id="step-6">Step 6: Turn the picture into a proposal</H2>
      <P>
        A picture sells the idea. The proposal also needs size, paint and
        paperwork. None of the tools we used put a measurement on the picture.
      </P>
      <Table
        caption={"Our 2.6 to 1 design at four wall heights"}
        head={[
          "Mural height",
          "Width",
          "Area",
          "Paint for two coats",
          "Budget at $15 to $25 per sq ft",
        ]}
        rows={[
          [
            <Strong key="a">8 ft</Strong>,
            "20.8 ft",
            "166 sq ft",
            "1.0 to 1.4 gal",
            "$2,500 to $4,200",
          ],
          [
            <Strong key="a">10 ft</Strong>,
            "26 ft",
            "260 sq ft",
            "1.6 to 2.2 gal",
            "$3,900 to $6,500",
          ],
          [
            <Strong key="a">12 ft</Strong>,
            "31.2 ft",
            "374 sq ft",
            "2.3 to 3.1 gal",
            "$5,600 to $9,400",
          ],
          [
            <Strong key="a">20 ft</Strong>,
            "52 ft",
            "1,040 sq ft",
            "6.5 to 8.7 gal",
            "$15,600 to $26,000",
          ],
        ]}
      />
      <P>
        Paint is our math from Nova Color&apos;s coverage of 240 to 320 square
        feet per gallon, all colors together. The budget uses the rough estimate
        in Minneapolis&apos;s mural guidelines. Your own rate comes first.
      </P>
      <Table
        caption={
          "What four cities ask for or warn about, read on 1 January 2027"
        }
        head={["City", "What its page says", "What that means for the picture"]}
        rows={[
          [
            <Strong key="a">Orlando, FL</Strong>,
            "Upload a JPG or PDF of the concept, the owner's written approval and a picture of the location. Text up to 5 percent. $50 permit fee",
            "Send the concept and the untouched wall photo",
          ],
          [
            <Strong key="a">Ojai, CA</Strong>,
            "A full-color, to scale rendering, site photographs and a list of materials",
            "An AI picture is not to scale. Send the flat design with dimensions too",
          ],
          [
            <Strong key="a">Portland, OR</Strong>,
            "The neighborhood meeting notice needs building elevations or photographs showing the proposed location",
            "Mark the mural's outline on the wall photo",
          ],
          [
            <Strong key="a">Boise, ID</Strong>,
            "Murals should avoid creating harsh edges where no architectural features are present",
            "Check where the design stops, as in our run 2",
          ],
        ]}
      />
      <P>
        So one clean package covers most of it. Put these four things in one
        PDF:
      </P>
      <UL>
        <LI>the untouched wall photo</LI>
        <LI>the placed version from step 3</LI>
        <LI>the flat design with width and height in feet</LI>
        <LI>the paint list, with real color names</LI>
      </UL>
      <Callout>
        <Strong>A line for the quote:</Strong>{" "}&quot;Illustration only. Painted
        colors follow the approved paint chips, and the mural covers only the
        area marked with dimensions.&quot;
      </Callout>
      <H2 id="how-we-tested">How we tested</H2>
      <P>
        All tests ran on 1 January 2027 in desktop Chrome, driven by script and
        checked by eye. We created no accounts and bought nothing for it.
        Photopea, Mockups Design and EditThisPic were used logged out.
      </P>
      <UL>
        <LI>
          <Strong>MeltFlex AI:</Strong>{" "}11 pictures shown, one attempt each,
          sent from our own script to its photo workspace. Five used the
          attached design, six only a description.
        </LI>
        <LI>
          <Strong>Left out:</Strong>{" "}10 earlier runs with a first version of the
          design in which a bird overlapped the lettering. We fixed our drawing
          and ran those requests again.
        </LI>
        <LI>
          <Strong>Measuring:</Strong>{" "}corners were read by hand, each mural was
          straightened to the flat artwork, and colors are medians of flat
          patches. On wall B the left edge runs out of frame, so we give no
          position figures there.
        </LI>
      </UL>
      <P>
        Limits: the walls are 3D renders or studio photos from Behance, not
        phone snapshots. Two walls and one simple design are a small sample.
        Fine detail, faces and small text would be a harder test.
      </P>
      <P>
        For other jobs where the customer wants to see it first, we ran similar
        tests on{" "}
        <Internal href="/blog/awning-visualizer">awning visualizers</Internal>{" "}
        and{" "}
        <Internal href="/blog/best-retail-store-design-software">
          retail store design software
        </Internal>
        . If you would rather pay someone for the picture, see{" "}
        <Internal href="/blog/interior-rendering-cost">
          interior rendering cost
        </Internal>
        . The AI editor we used is{" "}
        <Ext href="/go/ai-interior-design" nofollow>
          MeltFlex AI
        </Ext>
        .
      </P>
      <FAQList items={meta.faqs} />
      <Sources sources={sources} />
    </>
  );
}
