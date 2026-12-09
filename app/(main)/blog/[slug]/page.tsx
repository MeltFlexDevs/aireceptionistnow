import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import SiteHeader from "@/app/components/SiteHeader";
import SiteFooter from "@/app/components/SiteFooter";
import { siteUrl, siteName, getAuthor, authorId } from "@/lib/site";
import {
  blogAlternatesFor,
  blogLocaleOptions,
} from "@/lib/i18n/marketing/blog-nav";
import { INDUSTRY_MENU } from "@/lib/marketing/industries";
import { posts, getPost, relatedPosts, formatDate } from "../_posts";
import { PostToc } from "../_components/post-toc";
import { BlogCtaCard } from "../_components/blog-cta";
import { enablePreferredSource } from "../_components/preferred-source";

// Only the listed slugs exist - unknown ones 404 statically, no function invocation.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${siteUrl}/blog/${post.slug}`;
  // Social crawlers don't render SVG - prefer the raster ogImage when the hero is vector.
  const shareImage = post.ogImage ?? post.hero;
  return {
    // absolute: keep the brand suffix off so the title fits Google's ~60 char limit
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: getAuthor(post.author).name }],
    // Canonical alone until this article is translated somewhere; the cluster
    // appears by itself once it is. Built from the registry, not the manifest -
    // see lib/i18n/marketing/blog-nav.ts.
    alternates: blogAlternatesFor(post.slug, "en"),
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url,
      siteName,
      publishedTime: post.date,
      modifiedTime: post.updated,
      images: [
        {
          url: shareImage,
          width: post.heroWidth,
          height: post.heroHeight,
          alt: post.heroAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [shareImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { Body } = post;

  // English articles carry the "add us as a preferred source" card under their
  // opening paragraph; the localized twins render the same <Body /> and must
  // not. Flipped here, read by Lead. See ../_components/preferred-source.
  enablePreferredSource();

  const a = getAuthor(post.author);
  const others = relatedPosts(post.slug, 3);
  const url = `${siteUrl}/blog/${post.slug}`;
  const industry = post.industry
    ? INDUSTRY_MENU.find((i) => i.slug === post.industry)
    : undefined;

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: `${siteUrl}${post.ogImage ?? post.hero}`,
      datePublished: post.date,
      dateModified: post.updated,
      keywords: post.keywords.join(", "),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      // Same @id as the author page's Person and the Organization's founder
      // entry, so 29 bylines reconcile to one entity instead of 29 duplicates.
      // url points at our author page; LinkedIn stays in sameAs.
      author: {
        "@type": "Person",
        "@id": authorId(a),
        name: a.name,
        jobTitle: a.role,
        url: `${siteUrl}/authors/${a.slug}`,
        image: `${siteUrl}${a.image}`,
        sameAs: [a.linkedin],
      },
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  // Ranking posts carry the shortlist as ItemList so answer engines can lift the
  // picks without re-parsing the prose. Ordered, because the article ranks.
  if (post.itemList?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: post.title,
      description: post.description,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: post.itemList.length,
      itemListElement: post.itemList.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        description: item.description,
        ...(item.url ? { url: item.url } : {}),
      })),
    });
  }

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader localeOptions={blogLocaleOptions(post.slug, "en")} />
      <main className="flex-1 pt-14">
    <div className="min-h-screen bg-white font-light text-[#1D1D1D]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1040px] px-6 pt-16 pb-20 sm:px-10">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
          <div className="min-w-0 lg:max-w-[720px]">
            <Link
              href="/blog"
              className="mb-12 inline-flex items-center gap-1.5 text-[14px] text-[#666] transition-colors hover:text-[#1D1D1D]"
            >
              <span aria-hidden="true">←</span> All articles
            </Link>

            <span className="mb-4 block text-[11px] font-medium tracking-[0.06em] text-[#1D1D1D] uppercase">
              {post.tag}
            </span>
            <h1 className="text-[32px] leading-[1.2] font-light tracking-[-0.02em] text-[#1D1D1D] sm:text-[42px]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[14px] text-[#666]">
              {/* Byline points at our own author page, not straight out to
                  LinkedIn: it keeps the link internal and gives every post a
                  crawlable path to the Person entity behind the byline. */}
              <Link
                href={`/authors/${a.slug}`}
                className="flex items-center gap-3 transition-opacity hover:opacity-80"
              >
                <Image
                  src={a.image}
                  alt={a.name}
                  width={36}
                  height={36}
                  className="size-9 rounded-full object-cover"
                />
                <span>
                  By <span className="text-[#1D1D1D]">{a.name}</span>
                  <span className="block text-[12px] text-[#6f6f6f]">{a.role}</span>
                </span>
              </Link>
              <span aria-hidden="true" className="size-[3px] rounded-full bg-[#ccc]" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.updated !== post.date && (
                <>
                  <span aria-hidden="true" className="size-[3px] rounded-full bg-[#ccc]" />
                  <span>
                    Updated{" "}
                    <time dateTime={post.updated}>
                      {formatDate(post.updated)}
                    </time>
                  </span>
                </>
              )}
              <span aria-hidden="true" className="size-[3px] rounded-full bg-[#ccc]" />
              <span>{post.readingTime}</span>
            </div>

            <figure className="mt-8 mb-10">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#f5f5f5]">
                <Image
                  src={post.hero}
                  alt={post.heroAlt}
                  width={post.heroWidth}
                  height={post.heroHeight}
                  preload
                  className="h-full w-full object-cover"
                  sizes="(min-width: 768px) 720px, 100vw"
                />
              </div>
              {post.heroCredit && (
                <figcaption className="mt-3 text-[13px] leading-6 text-[#6f6f6f]">
                  {post.heroCreditUrl ? (
                    <a
                      href={post.heroCreditUrl}
                      target="_blank"
                      rel={/(meltflexai|techdrawai|aibimtool)\.com|behance\.net/i.test(post.heroCreditUrl) ? "noopener noreferrer nofollow" : "noopener noreferrer"}
                      className="underline decoration-[#ddd] underline-offset-2 hover:text-[#1D1D1D]"
                    >
                      {post.heroCredit}
                    </a>
                  ) : (
                    post.heroCredit
                  )}
                </figcaption>
              )}
            </figure>

            {post.sections.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="mb-10 border-y border-[#e5e5e5] py-5 lg:hidden"
              >
                <p className="mb-3 text-[10px] font-semibold tracking-[0.08em] text-[#6f6f6f] uppercase">
                  On this page
                </p>
                <ol className="space-y-1.5 text-[13px]">
                  {post.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block py-2 text-[#666] transition-colors hover:text-[#1D1D1D]"
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <article>
              <Body />
            </article>

            {industry && (
              <aside className="mt-14">
                <Link
                  href={`/${industry.slug}`}
                  className="flex items-center justify-between gap-4 border border-[#1D1D1D] bg-[#1D1D1D] px-6 py-5 text-white transition-opacity hover:opacity-90"
                >
                  <span>
                    <span className="block text-[11px] font-medium tracking-[0.06em] text-white/60 uppercase">
                      Built for {industry.label.toLowerCase()}?
                    </span>
                    <span className="mt-1 block text-[16px]">
                      See the AI receptionist tuned for{" "}
                      {industry.label.toLowerCase()}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-[18px]">
                    →
                  </span>
                </Link>
              </aside>
            )}

            {others.length > 0 && (
              <aside className="mt-16 border-t border-[#e5e5e5] pt-10">
                <p className="mb-5 text-[11px] font-medium tracking-[0.06em] text-[#1D1D1D] uppercase">
                  Keep reading
                </p>
                <div className="flex flex-col gap-3">
                  {others.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/blog/${other.slug}`}
                      className="flex items-center justify-between gap-3 border border-[#e5e5e5] px-[18px] py-3.5 transition-colors hover:border-[#1D1D1D] hover:bg-[#fafafa]"
                    >
                      <span className="text-[15px] text-[#1D1D1D]">
                        {other.title}
                      </span>
                      <span className="shrink-0 text-[11px] font-medium tracking-[0.06em] text-[#6f6f6f] uppercase">
                        {other.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <PostToc sections={post.sections} />

              <BlogCtaCard />
            </div>
          </aside>
        </div>
      </div>
    </div>
      </main>
      <SiteFooter />
    </div>
  );
}
