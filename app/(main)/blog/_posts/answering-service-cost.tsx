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
  Table,
  Sources,
  type Source,
  type FaqItem,
} from "../_components/prose";

export const meta = {
  slug: "answering-service-cost",
  title: "How Much Does an Answering Service Cost? 12 Services Compared",
  description:
    "12 answering services' rate cards, read January 2, 2027: live plans cost $159 to $405 for 100 minutes, AI plans from about $20. Fees and monthly bills.",
  date: "2026-07-25",
  updated: "2027-01-02",
  readingTime: "13 min read",
  tag: "Guides",
  hero: "/blog/answering-service-cost-hero.webp",
  heroAlt:
    "A piggy bank and scattered coins next to a modern desk phone on an office desk - weighing what an answering service costs each month",
  heroWidth: 1600,
  heroHeight: 900,
  keywords: [
    "answering service cost",
    "answering service pricing",
    "how much does an answering service cost",
    "answering service rates",
    "cheap answering service",
    "affordable answering service",
    "answering service cost per call",
    "AI answering service cost",
    "answering service pricing comparison",
    "live answering service pricing",
    "answering service cost per month",
    "moneypenny answering service pricing",
    "after hours answering service cost",
  ],
  sections: [
    { id: "short-answer", title: "The short answer" },
    { id: "price-comparison", title: "12 services' published prices" },
    { id: "cost-per-month", title: "Cost per month at 50 to 200 calls" },
    { id: "moneypenny-pricing", title: "Moneypenny pricing compared" },
    { id: "pricing-models", title: "The pricing models, explained" },
    { id: "hidden-fees", title: "Hidden fees to watch for" },
    { id: "live-vs-ai", title: "Live vs AI, at three volumes" },
    { id: "cost-drivers", title: "What drives the cost up" },
    { id: "roi", title: "ROI vs the cost of a missed call" },
    { id: "too-cheap", title: "When cheap is too cheap" },
    { id: "faq", title: "FAQ" },
  ],
  faqs: [
    {
      q: "How much does an answering service cost per month?",
      a: "Seven US live answering services publish prices of $159 to $405 a month for 100 minutes and $609 to $1,770 for 500 minutes (read January 2, 2027; Signius sells 125 minutes for $170). AI answering services list plans from about $20 to $300 a month for small call volumes. At 50 three-minute calls a month, the live bill comes to about $201 to $740 and the AI bill to about $49 to $125. Your call volume moves the price more than anything else, so estimate it first.",
    },
    {
      q: "How much does an answering service cost per call?",
      a: "On per-minute live plans of 50 to 500 minutes, a 3-minute call works out to roughly $3.65 to $15.30. Smith.ai's human-first receptionists cost $10 a call on the entry plan ($300 for 30 calls), with $8.50 to $11.50 per extra call. Per-call AI plans from Moneypenny and Smith.ai run about $1.55 to $3 a call. AI services sold as minute bundles often land under $1 per call at realistic volumes.",
    },
    {
      q: "Are AI answering services cheaper than live ones?",
      a: "In our comparison, yes, and the gap widens as volume grows. At 200 three-minute calls a month, six live per-minute services come to roughly $749 to $1,656, and Ruby publishes no price at that volume. The AI plans handle the same calls for about $105 to $422. A live service pays an operator for every minute, while software answers extra calls at a much lower cost.",
    },
    {
      q: "What hidden fees do answering services charge?",
      a: "The ones vendors state in writing: setup fees (AMBS Call Center charges $85; Nexa charges an amount it does not publish), call-patching fees ($0.06 to $0.10 a minute at AMBS and Specialty Answering Service), holiday fees (Nexa, on eight named holidays), account extras ($25 a month per subaccount at Moneypenny since January 1, 2027), and per-call add-ons such as booking ($1.50 a call at Smith.ai). Billing rules also add cost when they round each call up or count wrap-up time. Ask for the full monthly cost at your real volume.",
    },
    {
      q: "Is an answering service worth it for a small business?",
      a: "If you miss calls, usually yes. Run the math: missed calls per month, times a conservative conversion rate, times your average customer value, compared against the monthly fee. For most service businesses, recovering one or two otherwise-missed jobs a month covers the cost several times over. If you already answer essentially every call, the case is much weaker and you shouldn't buy one.",
    },
    {
      q: "What is the cheapest way to answer business calls?",
      a: "Voicemail is free, but many callers hang up and call the next business. Among real coverage options, entry-level AI plans are the cheapest: AMBS Call Center has an AI tier from $19 a month plus $0.79 a minute, Rosie costs $49 for 250 minutes, and Smith.ai's AI plan is $50 for 25 calls. A cheap live plan with a tiny minute bundle can become an expensive option once overage starts.",
    },
    {
      q: "How much does an after hours answering service cost?",
      a: "Usually the same as daytime answering. PATLive, Moneypenny, Ruby and Smith.ai say nights cost no extra, and Specialty Answering Service lists no weekend or holiday fee. So a small after-hours line of 20 three-minute calls a month costs about $122 to $197 with six of the live services here, and about $49 to $105 with an AI service. Check the terms for holidays: Nexa lists a fee on eight of them.",
    },
    {
      q: "Which answering service is the cheapest?",
      a: "Among live services that publish prices, AMBS Call Center and Specialty Answering Service tie at $159 for 100 minutes, but AMBS adds an $85 setup fee. On the full bill, Signius is lowest at 50, 100 and 200 three-minute calls a month ($201, $374 and $749), just ahead of AMBS and Specialty. For AI, the lowest monthly fee is the $19 AMBS tier. At a few hundred minutes a month, bundles such as Rosie's $149 for 1,000 minutes or our 99 euros for 1,000 minutes cost far less per minute than the live plans here.",
    },
  ] satisfies FaqItem[],
};

const sources: Source[] = [
  {
    title:
      "U.S. Bureau of Labor Statistics: Occupational Employment and Wage Statistics - Receptionists and Information Clerks",
    url: "https://www.bls.gov/oes/current/oes434171.htm",
  },
  {
    title:
      "U.S. Bureau of Labor Statistics: Receptionists, Occupational Outlook Handbook (median pay)",
    url: "https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm",
  },
  {
    title:
      "Harvard Business Review: The Short Life of Online Sales Leads (lead response-time research)",
    url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
  },
  {
    title: "Specialty Answering Service: pricing (checked October 4, 2026)",
    url: "https://www.specialtyansweringservice.net/pricing/",
  },
  {
    title: "AMBS Call Center: answering service and AI receptionist pricing (checked October 4, 2026)",
    url: "https://www.ambscallcenter.com/answering-service-pricing",
  },
  {
    title: "Signius: pricing (checked October 4, 2026)",
    url: "https://www.signius.com/pricing/",
  },
  {
    title: "PATLive: pricing (checked October 4, 2026)",
    url: "https://www.patlive.com/pricing",
  },
  {
    title: "Moneypenny US: people and AI answering pricing (checked October 4, 2026)",
    url: "https://www.moneypenny.com/us/pricing/",
  },
  {
    title: "Abby Connect: pricing (checked October 4, 2026)",
    url: "https://www.abby.com/pricing",
  },
  {
    title: "Ruby: plans and pricing (checked October 4, 2026)",
    url: "https://www.ruby.com/plans-and-pricing/",
  },
  {
    title: "Smith.ai: receptionist pricing, human-first and AI-first (checked October 4, 2026)",
    url: "https://smith.ai/pricing/receptionists",
  },
  {
    title: "Smith.ai: AI receptionist pricing (checked October 4, 2026)",
    url: "https://smith.ai/pricing/ai-receptionist",
  },
  {
    title: "Rosie: pricing (checked October 4, 2026)",
    url: "https://heyrosie.com/pricing",
  },
  {
    title: "Goodcall: pricing (checked October 4, 2026)",
    url: "https://www.goodcall.com/pricing",
  },
  {
    title: "My AI Front Desk: pricing (checked October 4, 2026)",
    url: "https://www.myaifrontdesk.com/pricing",
  },
  {
    title:
      "Moneypenny US terms and conditions (billable operator minutes, wrap-up time, 30-second rounding)",
    url: "https://res.cloudinary.com/moneyp/image/upload/files/us-terms-and-conditions.pdf",
  },
  {
    title: "Nexa: terms and conditions (whole-minute rounding, set-up and holiday fees)",
    url: "https://www.nexa.com/legal/terms-conditions/",
  },
  {
    title: "PATLive: FAQ on billing increments and after-hours calls (read January 2, 2027)",
    url: "https://www.patlive.com/faqs/",
  },
  {
    title: "Nexa: plan sizes, no prices shown (read January 2, 2027)",
    url: "https://www.nexa.com/plans/",
  },
  {
    title: "European Central Bank: euro reference rate, 1.0585 US dollars on December 31, 2026",
    url: "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml",
  },
];

export default function Body() {
  return (
    <>
      <Lead>
        Answering service cost in 2027 runs from $159 to $405 a month for 100
        minutes of live answering, and from about $20 a month for an AI
        service. At 50 three-minute calls a month, expect a bill of about $201
        to $740 for live operators or $49 to $125 for AI.
      </Lead>
      <P>
        Full disclosure: we sell the AI kind, so we have an interest in how
        this comparison ends. What we can offer is specific numbers. We read
        the published rate cards of 12 answering services, ours included, on
        January 2, 2027. Use the figures against any provider, including us.
      </P>

      <KeyTakeaways
        items={[
          <>
            Published live plans cost <Strong>$159 to $405 for 100
            minutes</Strong>{" "}and <Strong>$609 to $1,770 for 500</Strong>. The
            priciest 100-minute plan is about 2.5 times the cheapest.
          </>,
          <>
            AI answering services list plans from{" "}
            <Strong>about $20 to $300 a month</Strong>; per-call pricing runs{" "}
            <Strong>$1.55 to $3 a call for AI</Strong>{" "}and $8.50 to $11.50 for
            human receptionists.
          </>,
          <>
            <Strong>Prices moved in three months.</Strong>{" "}AMBS, Moneypenny,
            Ruby, Smith.ai and Goodcall all changed their rate cards after our
            October 2026 check.
          </>,
          <>
            The quote is not the bill. <Strong>Rounding, wrap-up time,
            setup and patching fees</Strong>{" "}sit in the terms, not on the
            pricing page - one vendor&apos;s own example bills a 62-second
            call as 90 seconds.
          </>,
          <>
            Judge any service against the revenue in your missed calls, not
            against zero - <Strong>one recovered job a month</Strong>{" "}usually
            pays for the whole thing.
          </>,
        ]}
      />

      <H2 id="short-answer">The short answer</H2>
      <P>
        <Strong>
          A live answering service costs $159 to $405 a month for 100 minutes
          of calls and $609 to $1,770 for 500 minutes, based on the rate cards
          seven US services publish. That is about $1.22 to $5.10 per minute,
          and the smallest plans cost the most per minute. Most small
          AI plans cost about $20 to $300 a month, and per-call
          plans run $1.55 to $3 a call for AI and $8.50 to $11.50 for human
          receptionists.
        </Strong>
      </P>
      <P>
        Where you land inside those ranges depends almost entirely on call
        volume, and secondarily on hours of coverage and how much each call
        involves (message-taking is cheap; intake questions and live transfers
        cost more).
      </P>
      <P>
        For reference against a real number, our own AI plans
        start at{" "}
        <Internal href="/pricing">€99/month for ~1,000 minutes</Internal>. The
        rest of this guide is the rate cards behind those ranges and how they
        are built, because the pricing model you pick matters more than the
        sticker price you see.
      </P>

      <H2 id="price-comparison">
        Answering service pricing comparison: 12 services&apos; published rates
      </H2>
      <P>
        Every price below was read on the vendor&apos;s own pricing page on
        January 2, 2027. We left out anyone who only offers a quote form,
        rather than repeat third-party figures. We compete with all of these
        companies; the links go straight to their pages, and prices change, so
        check before you buy.
      </P>
      <H3>Live answering services (per minute)</H3>
      <Table
        caption="Live answering service plans as published, checked January 2, 2027"
        head={[
          "Service",
          "100-minute plan",
          "500-minute plan",
          "Overage per minute",
          "Billing increment",
          "Setup fee",
        ]}
        rows={[
          [
            <Ext key="ambs" href="https://www.ambscallcenter.com/answering-service-pricing" nofollow>AMBS Call Center</Ext>,
            "$159 ($1.59/min)",
            "$609 ($1.22/min)",
            "$1.60 / $1.50",
            "30 seconds, rounded up",
            "$85",
          ],
          [
            <Ext key="sas" href="https://www.specialtyansweringservice.net/pricing/" nofollow>Specialty Answering Service</Ext>,
            "$159 ($1.59/min)",
            "$649 ($1.30/min)",
            "$1.44 / $1.34",
            "By the second",
            "$0",
          ],
          [
            <Ext key="sig" href="https://www.signius.com/pricing/" nofollow>Signius</Ext>,
            "$170 for 125 min ($1.36/min)",
            "None published; $280 for 225 min",
            "$1.25",
            "Not published",
            "Not published",
          ],
          [
            <Ext key="pat" href="https://www.patlive.com/pricing" nofollow>PATLive</Ext>,
            "$189 ($1.89/min)",
            "$759 ($1.52/min)",
            "$2.09 / $1.79",
            "First minute, then 6 seconds",
            "Not published",
          ],
          [
            <Ext key="mp" href="https://www.moneypenny.com/us/pricing/" nofollow>Moneypenny US</Ext>,
            "$265 ($2.65/min)",
            "$985 ($1.97/min)",
            "$2.65 / $2.09",
            "30 seconds, after adding wrap-up time (per its terms)",
            "None",
          ],
          [
            <Ext key="abby" href="https://www.abby.com/pricing" nofollow>Abby Connect</Ext>,
            "$329 ($3.29/min)",
            "$1,380 ($2.76/min)",
            "At the plan's own rate",
            "Not published",
            "None",
          ],
          [
            <Ext key="ruby" href="https://www.ruby.com/plans-and-pricing/" nofollow>Ruby</Ext>,
            "$405 ($4.05/min)",
            "$1,770 ($3.54/min)",
            "Not published",
            "Not published",
            "None",
          ],
        ]}
      />
      <P>
        Source: the pricing page of each service, linked in the table, plus
        PATLive&apos;s FAQ and Moneypenny&apos;s terms for the billing
        increment. Two overage rates mean the 100-minute and the 500-minute
        plan.
      </P>
      <P>
        Three things the table shows that a range can&apos;t. First, the
        spread is real: the priciest 100-minute plan costs about 2.5 times the
        cheapest. They are not identical products - the receptionist brands
        sell a more polished front-desk experience - but anyone buying
        message-taking should know the lower number exists.
      </P>
      <P>
        Second, small
        plans are the expensive ones per minute: Ruby&apos;s $255 starter
        buys 50 minutes, which is $5.10 a minute.
      </P>
      <P>
        Third, the increment column
        changes the bill as much as the rate. A 70-second call is billed as 70
        seconds by the second, 90 seconds at 30-second rounding and 120 at
        whole-minute rounding; across hundreds of short calls that is a
        different invoice.
      </P>
      <P>
        We go through who bills what, from the vendors&apos;
        own terms, in our{" "}
        <Internal href="/blog/medical-answering-service-pricing#billable-time">
          breakdown of billable minutes and increments
        </Internal>
        . What these providers commit to beyond price - answer speed, where
        the agents are, what happens on hold - is in our{" "}
        <Internal href="/blog/live-answering-service#promises">
          live answering service guide
        </Internal>
        .
      </P>
      <H3>Per-call and AI answering services</H3>
      <Table
        caption="Per-call and AI answering plans as published, checked January 2, 2027"
        head={["Service", "Billing unit", "Entry plan", "Next plan", "Beyond the plan"]}
        rows={[
          [
            <Ext key="smh" href="https://smith.ai/pricing/receptionists" nofollow>Smith.ai (human-first)</Ext>,
            "Per call",
            "$300 for 30 calls",
            "$810 for 90 calls",
            "$11.50 / $10.50 per call; spam not billed when caller ID is passed",
          ],
          [
            <Ext key="sma" href="https://smith.ai/pricing/ai-receptionist" nofollow>Smith.ai AI Receptionist</Ext>,
            "Per call",
            "$50 for 25 calls",
            "$150 for 75 calls",
            "$3.00 / $2.50 per call",
          ],
          [
            <Ext key="mpa" href="https://www.moneypenny.com/us/pricing/" nofollow>Moneypenny US AI</Ext>,
            "Per call",
            "$99 for 50 calls",
            "$199 for 100 calls",
            "$2.39 down to $1.69 per call",
          ],
          [
            <Ext key="ambsai" href="https://www.ambscallcenter.com/answering-service-pricing" nofollow>AMBS Call Center AI</Ext>,
            "Per minute",
            "$19 plus $0.79 a minute",
            "$75 for 100 minutes",
            "$0.79 down to $0.70 per minute",
          ],
          [
            <Ext key="rosie" href="https://heyrosie.com/pricing" nofollow>Rosie</Ext>,
            "Minute bundle",
            "$49 for 250 minutes",
            "$149 for 1,000 minutes (first tier with in-call booking)",
            "Not published",
          ],
          [
            <Ext key="gc" href="https://www.goodcall.com/pricing" nofollow>Goodcall</Ext>,
            "Per agent, capped unique callers",
            "$79 for 100 callers",
            "$129 for 500 callers",
            "$0.79 / $0.26 per extra caller; minutes unlimited",
          ],
          [
            <Ext key="mafd" href="https://www.myaifrontdesk.com/pricing" nofollow>My AI Front Desk</Ext>,
            "Minute bundle",
            "$99 for 200 voice minutes",
            "Custom",
            "$0.25 per minute",
          ],
          [
            <Internal key="us" href="/pricing">AI Receptionist Now (us)</Internal>,
            "Minute bundle",
            "€99 for 1,000 minutes",
            "€299 for 3,000 minutes",
            "€0.09 per minute; booking on both plans",
          ],
        ]}
      />
      <P>
        Source: the pricing page of each service, linked in the table.
      </P>
      <P>
        The per-minute gap between the two tables is the whole story of this
        market. The cheapest live minute above costs $1.22; AI minute bundles
        work out to roughly 10 to 50 cents a minute (Rosie&apos;s $149 for 1,000
        minutes is about 15 cents, a $99 plan with 200 minutes is about 50).
      </P>
      <P>
        Per-call AI pricing sits in between, at roughly $1.55 to $3 a call,
        and suits short calls badly or well depending on your mix. Two
        caveats in fairness to the live side: a human operator is a different
        product, and per-call human pricing like Smith.ai&apos;s is built for
        long intake conversations, not 70-second messages.
      </P>
      <Callout>
        Not in the tables: AnswerConnect, AnswerForce and Nexa. We found no US
        price on their sites on January 2, 2027; Nexa shows plan sizes of 100,
        300 and 500 minutes without a price. We bill in euros before VAT, and
        €99 was about $105 at the European Central Bank rate of December 31,
        2026.
      </Callout>
      <H3>Answering service prices that changed since October 2026</H3>
      <P>
        We read the same pages on October 4, 2026. Five of the other 11
        companies have changed a price or a plan since then. Most changes make
        the service more expensive, so an old quote or an old comparison page
        can be wrong.
      </P>
      <Table
        caption="Rate card changes between our two checks"
        head={["Service", "What changed", "October 4, 2026", "January 2, 2027"]}
        rows={[
          ["AMBS Call Center", "100 live minutes", "$149, then $1.29/min", "$159, then $1.60/min"],
          ["AMBS Call Center", "500 live minutes", "$600, then $1.22/min", "$609, then $1.50/min"],
          ["Moneypenny US", "Overage, 100-minute plan", "$2.12/min", "$2.65/min"],
          ["Moneypenny US", "Smallest AI plan", "$69 for 25 calls", "$99 for 50 calls"],
          ["Ruby", "100 live minutes", "$395", "$405"],
          ["Ruby", "500 live minutes", "$1,725", "$1,770"],
          ["Smith.ai AI Receptionist", "25 calls", "Free", "$50"],
          ["Goodcall", "$129 plan", "250 callers", "500 callers"],
          ["Goodcall", "Extra caller, $79 plan", "$0.50", "$0.79"],
        ]}
      />
      <P>
        Source: our own readings of the vendors&apos; pricing pages on the two
        dates shown.
      </P>

      <H2 id="cost-per-month">
        Answering service cost per month at 50, 100 and 200 calls
      </H2>
      <P>
        At 50 calls a month, the cheapest live bill is $201 (Signius) and the
        cheapest AI bill is $49 (Rosie). At 200 calls, the same two services
        cost $749 and $149. The lowest plan price is not always the lowest
        bill, because overage counts too.
      </P>
      <Table
        caption="Monthly bill for 3-minute calls, calculated from the January 2, 2027 rate cards"
        head={["Service", "Who answers", "50 calls (150 min)", "100 calls (300 min)", "200 calls (600 min)"]}
        rows={[
          ["Signius", "Live", "$201", "$374", "$749"],
          ["Specialty Answering Service", "Live", "$231", "$384", "$783"],
          ["AMBS Call Center", "Live", "$239", "$417", "$759"],
          ["PATLive", "Live", "$294", "$479", "$938"],
          ["Moneypenny US", "Live", "$398", "$675", "$1,194"],
          ["Abby Connect", "Live", "$492", "$899", "$1,656"],
          ["Smith.ai (human-first)", "Live", "$530", "$915", "$1,965"],
          ["Ruby", "Live", "$740", "$1,770", "No price published"],
          ["Rosie", "AI", "$49", "$149", "$149"],
          ["Goodcall", "AI", "$79", "$79", "$129"],
          ["Moneypenny US AI", "AI", "$99", "$199", "$418"],
          ["My AI Front Desk", "AI", "$99", "$124", "$199"],
          ["AI Receptionist Now (us)", "AI", "€99 (about $105)", "€99 (about $105)", "€99 (about $105)"],
          ["AMBS Call Center AI", "AI", "$114", "$223", "$422"],
          ["Smith.ai AI Receptionist", "AI", "$125", "$213", "$385"],
        ]}
      />
      <P>
        Source: our math from the two price tables and the larger plans on the
        same pages. For each service we took the cheapest mix of plan and
        overage. Ruby publishes no overage rate, so we moved up to its next
        plan.
      </P>
      <P>
        The bills leave out setup fees, taxes, add-ons, wrap-up time and
        rounding. Goodcall&apos;s figures assume every call comes from a
        different person. Signius does not publish its billing increment, so
        ask about it before you rely on its low totals.
      </P>

      <H2 id="moneypenny-pricing">
        Moneypenny answering service pricing vs AMBS, PATLive and Ruby
      </H2>
      <P>
        Moneypenny US costs $165 to $985 a month for live receptionists and
        $99 to $775 for its AI receptionist. Choose AMBS or PATLive if the
        lower bill matters most. Choose Moneypenny if you want bilingual
        answering, warm transfers and no setup fee included for less than Ruby
        charges.
      </P>
      <Table
        caption="Live answering plans by bundle size, checked January 2, 2027"
        head={["Minutes a month", "Moneypenny US", "AMBS Call Center", "PATLive", "Ruby"]}
        rows={[
          ["50", "$165", "No plan", "$99", "$255"],
          ["100", "$265", "$159", "$189", "$405"],
          ["200 to 250", "$555 for 250", "$339 for 250", "$349 for 200", "$740 for 200"],
          ["500", "$985", "$609", "$759", "$1,770"],
          ["Overage per minute", "$2.85 to $2.09", "$1.60 to $1.50", "$2.29 to $1.79", "Not published"],
          ["Setup fee", "None", "$85", "Not published", "None"],
        ]}
      />
      <P>
        Source: the four vendors&apos; pricing pages. The overage row covers
        the plans shown.
      </P>
      <P>
        Moneypenny&apos;s AI plans are billed by the call: $99 for 50, $199
        for 100, $435 for 250 and $775 for 500. Two details are easy to miss.
        Spam and silent calls count toward live minutes, and since January 1,
        2027 each subaccount costs $25 a month and each extra line $5.
      </P>

      <H2 id="pricing-models">Answering service pricing models, explained</H2>
      <P>
        Nearly every quote you&apos;ll get uses one of four structures. Each
        one is the cheap option in one scenario and the expensive option in
        another, which is exactly why vendors pick the one they pick.
      </P>
      <H3>Per-minute</H3>
      <P>
        The classic live-operator model: you pay for every minute an operator
        spends on your calls. Bundled plans work out to{" "}
        <Strong>$1.22 to $5.10 a minute</Strong>{" "}depending on size, and
        pay-as-you-go tiers charge a $44 to $49 base plus $1.35 to $2.99 a
        minute (Specialty, Signius, PATLive).
      </P>
      <P>
        It looks affordable at low volume
        and gets punishing fast - a modest 200 three-minute calls is 600
        billable minutes. Watch the rounding: Specialty bills by the second,
        PATLive bills the first minute then 6-second steps, AMBS and
        Moneypenny round up to 30 seconds, and Nexa&apos;s terms round up to
        the whole minute.
      </P>
      <H3>Per-call</H3>
      <P>
        A fee per answered call. For human receptionists the published
        example is Smith.ai at <Strong>$10 a call</Strong>{" "}on its entry plan,
        with $8.50 to $11.50 per extra call; per-call AI plans run{" "}
        <Strong>about $1.55 to $3 a call</Strong>.
      </P>
      <P>
        It&apos;s the easiest
        model to forecast, but ask two questions: do spam calls and wrong
        numbers count as billable (Smith.ai says not, if caller ID is passed),
        and which add-ons - booking, recording, a Spanish line - are charged
        per call on top.
      </P>
      <H3>Flat monthly subscription</H3>
      <P>
        A fixed monthly fee with a bundle of included minutes or calls and an
        overage rate beyond it. This is how most AI answering services price -{" "}
        <Strong>roughly $20 to $300 a month</Strong>{" "}depending on volume - and
        some live services offer tiered versions. It&apos;s the most
        predictable model; the number to scrutinize is the overage rate,
        because that&apos;s what you pay in your busy season.
      </P>
      <H3>Custom / enterprise</H3>
      <P>
        Negotiated pricing for high volume or multi-location operations.
        Reasonable at genuine scale; a warning sign when it&apos;s the only
        option for a small-business plan. If you&apos;re comparing this
        category against human virtual receptionists specifically, we&apos;ve
        broken those rates out in our{" "}
        <Internal href="/blog/virtual-receptionist-pricing">
          virtual receptionist pricing guide
        </Internal>
        .
      </P>
      <Table
        caption="Answering service pricing models compared"
        head={["Model", "Typical rate", "Cheap when", "Expensive when"]}
        rows={[
          [
            "Per-minute (live)",
            "$1.22 to $5.10/min on bundles; pay as you go $44 to $49 base plus $1.35 to $2.99/min",
            "Very low, short calls",
            "Any real volume; long or complex calls",
          ],
          [
            "Per-call",
            "AI about $1.55 to $3/call; human about $7 to $11.50/call",
            "Long calls that would rack up minutes",
            "Many short calls; per-call add-ons",
          ],
          [
            "Flat monthly (mostly AI)",
            "$20-$300/mo + overage",
            "Steady or growing volume",
            "Volume far below the bundle you bought",
          ],
          [
            "Custom / enterprise",
            "Negotiated",
            "High volume, multi-location",
            "You're small and can't benchmark the quote",
          ],
        ]}
      />

      <H2 id="hidden-fees">
        The hidden fees that inflate answering service rates
      </H2>
      <P>
        This is where the gap between the quote and the invoice lives. Before
        signing anything, get written answers on each of these:
      </P>
      <UL>
        <LI>
          <Strong>Setup and onboarding fees.</Strong>{" "}A one-time charge for
          scripting and account setup. AMBS publishes{" "}
          <Strong>$85</Strong>; Nexa&apos;s terms mention one without an
          amount; Specialty, Abby Connect, Smith.ai, Moneypenny and Ruby say
          they charge none. Ask, and get the answer in writing.
        </LI>
        <LI>
          <Strong>Overage rates.</Strong>{" "}The per-minute price after your
          bundle runs out - frequently higher than the in-bundle rate. A cheap
          base plan with a brutal overage is priced to be exceeded.
        </LI>
        <LI>
          <Strong>Holiday and after-hours premiums.</Strong>{" "}Nexa&apos;s terms
          include a fee on eight named holidays; Specialty, AMBS, PATLive,
          Moneypenny and Ruby state they charge none. These surcharges land precisely when you need
          coverage most. AI services generally bill midnight the same as noon;
          confirm it anyway.
        </LI>
        <LI>
          <Strong>Per-transfer and call-patching fees.</Strong>{" "}A charge for
          connecting a caller through to you or your cell and keeping the line
          up: $0.06 a minute at AMBS, $0.10 at Specialty. Small per minute, but
          transfer-heavy businesses pay it on every live handoff.
        </LI>
        <LI>
          <Strong>Billing increments and wrap-up time.</Strong>{" "}Rounding every
          call up to the next 30 or 60 seconds turns a 65-second call into 90
          or 120 billable seconds, and some terms add after-call work first:
          Moneypenny&apos;s own example bills a 62-second call with 8 seconds
          of wrap-up as 90 seconds. Per-second billing is fairer; ask which one
          you&apos;re getting.
        </LI>
        <LI>
          <Strong>Billable junk.</Strong>{" "}Spam, robocalls, and wrong numbers
          can all count as answered calls. Moneypenny says they use up live
          minutes; Goodcall says they never count.
        </LI>
      </UL>
      <Callout>
        The one question that collapses all of this:{" "}
        <Strong>
          &quot;What is my total monthly invoice at my real call volume,
          including setup, transfers, and after-hours calls?&quot;
        </Strong>{" "}
        Make every vendor - us included - answer with a number, not a tier
        name.
      </Callout>

      <H2 id="live-vs-ai">
        Live vs AI answering service cost, at three volumes
      </H2>
      <P>
        Here&apos;s the comparison at three realistic volumes, assuming an
        average call of about three minutes, computed from the published
        plans above: for each service, the cheapest plan that fits plus
        overage, from the least to the most expensive service. The point
        isn&apos;t any single cell - it&apos;s how differently the two models
        scale.
      </P>
      <Table
        caption="Monthly cost by call volume from published plans (3-minute average call, checked January 2, 2027)"
        head={[
          "Monthly volume",
          "Live per-minute services",
          "AI answering services",
          "Effective cost per call (AI)",
        ]}
        rows={[
          [
            "50 calls (~150 min)",
            "About $201 to $740",
            "About $49 to $125",
            "About $1 to $2.50",
          ],
          [
            "200 calls (~600 min)",
            "About $749 to $1,656+",
            "About $105 to $422",
            "About $0.50 to $2.10",
          ],
          [
            "500 calls (~1,500 min)",
            "About $1,844 to $4,140+",
            "About $129 to $1,000",
            "About $0.25 to $2",
          ],
        ]}
      />
      <P>
        Source: our math from the rate cards above, for services billed by the
        minute on the live side. A plus sign means one service (Ruby) publishes no plan or
        overage rate at that volume.
      </P>
      <P>
        The wide AI ranges are real too: per-call
        and per-minute AI plans from live-answering companies scale more like
        the live side than flat minute bundles do. The divergence is
        structural, not a promotion. A live service pays a
        human for every minute, so its costs scale linearly with your calls
        and spike at nights and holidays when labor costs more.
      </P>
      <P>
        Software
        answers the 500th call at nearly the same marginal cost as the first,
        in parallel, at 2&nbsp;a.m.
      </P>
      <P>
        That&apos;s also why live services still
        win specific jobs - genuinely complex, high-empathy calls - and why
        the honest comparison depends on your call mix. We&apos;ve unpacked
        the AI side of these numbers, model by model, in our{" "}
        <Internal href="/blog/virtual-receptionist-pricing#ai-receptionist-pricing">
          AI receptionist pricing breakdown
        </Internal>
        .
      </P>

      <H2 id="cost-drivers">What drives answering service cost up</H2>
      <UL>
        <LI>
          <Strong>Call volume.</Strong>{" "}The dominant factor in every model.
          Estimate yours from phone logs before you shop, because every quote
          is meaningless without it.
        </LI>
        <LI>
          <Strong>Call length and complexity.</Strong>{" "}Message-taking is the
          cheapest tier. Scripted intake, appointment scheduling, and order
          processing take more minutes per call and often a higher rate.
        </LI>
        <LI>
          <Strong>Hours of coverage.</Strong>{" "}24/7 live coverage costs
          meaningfully more than business hours; for AI it&apos;s typically
          the same flat fee, which is much of the appeal.
        </LI>
        <LI>
          <Strong>Industry requirements.</Strong>{" "}Medical answering (HIPAA,
          on-call escalation) and legal intake command premium rates over
          general message-taking.
        </LI>
        <LI>
          <Strong>Bilingual answering.</Strong>{" "}Spanish-English live coverage
          often carries a surcharge; with AI it&apos;s usually included, and
          paying per-language for the same call is a pricing choice, not a
          necessity.
        </LI>
        <LI>
          <Strong>Integrations and delivery.</Strong>{" "}Calendar booking, CRM
          logging, and SMS delivery of messages can be included or billed as
          add-ons that quietly double a cheap base plan.
        </LI>
      </UL>
      <P>
        Industry requirements are the driver most people underestimate, because
        they show up as a rate premium and as a boundary the script has to
        respect. A{" "}
        <Internal href="/blog/funeral-home-answering-service">
          funeral home
        </Internal>{" "}
        is legally required to answer price questions by telephone; an{" "}
        <Internal href="/blog/medical-answering-service">
          answering service for therapists
        </Internal>{" "}
        needs a signed business associate agreement before it takes a single
        call; a{" "}
        <Internal href="/blog/home-services-answering-service#pest-control">
          pest control company
        </Internal>{" "}
        needs a script that never answers a pesticide safety question; a{" "}
        <Internal href="/blog/veterinary-answering-service#vet-techs">
          veterinary practice
        </Internal>{" "}
        decides whether it is paying for routing or for a vet tech&apos;s
        triage; a{" "}
        <Internal href="/blog/towing-answering-service">
          towing company
        </Internal>{" "}
        needs every night call answered in parallel; and a clinic pays for on-call dispatch time most businesses never see (
        <Internal href="/blog/medical-answering-service-pricing">
          medical answering service pricing, line by line
        </Internal>
        ). If your
        trade has one of these, price the vendors that can actually meet it, not
        the cheapest per-minute rate on the market.
      </P>

      <H2 id="roi">How to calculate ROI: the fee vs the missed call</H2>
      <P>
        An answering service isn&apos;t competing against $0 - it&apos;s
        competing against the calls you currently miss and the staff time you
        currently spend. Two anchors for the math:
      </P>
      <OL>
        <LI>
          <Strong>What answering costs you in wages today.</Strong>{" "}Per the{" "}
          <Ext href="https://www.bls.gov/oes/current/oes434171.htm">
            Bureau of Labor Statistics
          </Ext>
          , the mean receptionist wage was $18.97 an hour in May 2025, or
          $39,460 a year before benefits. Even a part-time human dedicated to
          phones costs more per month than any plan in this guide.
        </LI>
        <LI>
          <Strong>What a missed call costs you in revenue.</Strong>{" "}Count
          missed and after-hours calls from last month&apos;s phone log. Apply
          a conservative conversion rate - even 10-20% is realistic for
          ready-to-buy callers, and{" "}
          <Ext href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads">
            Harvard Business Review&apos;s lead-response research
          </Ext>{" "}
          shows intent decays within minutes, so callers who reach voicemail
          largely don&apos;t call back. Multiply by your average customer
          value.
        </LI>
      </OL>
      <P>
        If that recovered-revenue number exceeds the monthly fee - and for
        most service businesses a single recovered job clears a $50-$300 plan
        several times over - the service pays for itself. We&apos;ve published
        the full missed-call arithmetic, with worked examples by industry, in{" "}
        <Internal href="/blog/cost-of-a-missed-call">
          the cost of a missed call
        </Internal>
        .
      </P>
      <P>
        And run it honestly in reverse: if you already answer virtually
        every call, the recovered revenue is small and you likely
        shouldn&apos;t buy anything.
      </P>

      <H2 id="too-cheap">When a cheap answering service is too cheap</H2>
      <P>
        We&apos;d love to tell you the affordable answering service always
        wins, since we&apos;re usually it. The truth is more specific. Cheap
        is fine when it&apos;s cheap for a structural reason - software
        economics, a bundle sized to your actual volume. Cheap is a trap when
        it&apos;s one of these:
      </P>
      <UL>
        <LI>
          <Strong>A tiny bundle priced to be exceeded.</Strong>{" "}A $39 live
          plan with 30 included minutes isn&apos;t a $39 plan for anyone with
          real call volume; it&apos;s an overage plan with a teaser rate.
        </LI>
        <LI>
          <Strong>Rates that assume perfect calls.</Strong>{" "}Bargain per-call
          pricing that bills spam, rounds up aggressively, and charges for
          every transfer often invoices higher than the &quot;expensive&quot;
          quote.
        </LI>
        <LI>
          <Strong>Quality that costs you the caller.</Strong>{" "}An operator
          reading a script badly, or a clunky bot that traps callers in menus,
          converts worse than no service. The cheapest option that loses the
          job is the most expensive option on the list.
        </LI>
        <LI>
          <Strong>No way out.</Strong>{" "}Deep discounts tied to annual contracts
          mean a bad pick costs you a year instead of a month. Prefer
          month-to-month until the service has earned the commitment.
        </LI>
      </UL>
      <P>
        The test isn&apos;t the price - it&apos;s whether the service actually
        books the caller. A $30-$50 AI plan that answers instantly, 24/7, and
        schedules the appointment is genuinely cheap. A $150 plan that takes a
        message a human then has to chase is expensive at any price.
      </P>
      <P>
        For how
        this plays out at small-business scale specifically - which calls to
        hand off first and what to keep - see our guide to{" "}
        <Internal href="/blog/answering-service-for-small-business">
          answering services for small businesses
        </Internal>
        , and if you want to benchmark the flat-rate end of the market, our{" "}
        <Internal href="/pricing">pricing is public</Internal>.
      </P>

      <FAQList items={meta.faqs} />

      <Sources sources={sources} />
    </>
  );
}
