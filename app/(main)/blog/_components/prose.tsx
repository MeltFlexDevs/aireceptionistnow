import type { ReactNode } from "react";
import Image from "next/image";
import { YouTubeFacade } from "./youtube-facade";
import { PreferredSource, preferredSourceEnabled } from "./preferred-source";

/**
 * The opening paragraph of an article — and, under it, the Google
 * "preferred source" card.
 *
 * Every post in ../_posts opens with exactly one `<Lead>`, so this is the one
 * edit that places the card under the first paragraph of every article, present
 * and future. The card only prints where a template asked for it: the localized
 * twins in content/i18n/{locale}/blog import this same `Lead`, and the card's
 * copy is English. See ./preferred-source.
 */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <>
      <p className="mb-8 text-[18px] leading-[1.7] text-[#333]">{children}</p>
      {preferredSourceEnabled() && <PreferredSource />}
    </>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mb-5 text-[16px] leading-[1.85] font-light text-[#444]">
      {children}
    </p>
  );
}

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-12 mb-4 scroll-mt-24 text-[26px] font-medium tracking-[-0.01em] text-[#1D1D1D] sm:text-[28px]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-8 mb-3 text-[20px] font-medium tracking-[-0.01em] text-[#1D1D1D]">
      {children}
    </h3>
  );
}

export function UL({ children }: { children: ReactNode }) {
  return (
    <ul className="mb-5 list-disc space-y-2 pl-6 text-[16px] leading-[1.7] font-light text-[#444] marker:text-[#bbb]">
      {children}
    </ul>
  );
}

export function OL({ children }: { children: ReactNode }) {
  return (
    <ol className="mb-5 list-decimal space-y-2 pl-6 text-[16px] leading-[1.7] font-light text-[#444] marker:text-[#999]">
      {children}
    </ol>
  );
}

export function LI({ children }: { children: ReactNode }) {
  return <li>{children}</li>;
}

export function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-medium text-[#1D1D1D]">{children}</strong>;
}

// Links to our own products (MeltFlex AI, TechDraw AI, AIBIM Tool) never pass link equity.
export const OWN_PRODUCT = /^https?:\/\/(www\.)?(meltflexai|techdrawai|aibimtool)\.com/i;

export function Ext({
  href,
  children,
  nofollow,
  sponsored,
}: {
  href: string;
  children: ReactNode;
  nofollow?: boolean;
  sponsored?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel={sponsored ? "noopener noreferrer sponsored" : nofollow || OWN_PRODUCT.test(href) ? "noopener noreferrer nofollow" : "noopener noreferrer"}
      className="text-[#1D1D1D] underline decoration-black/25 underline-offset-2 transition-colors hover:decoration-[#1D1D1D]"
    >
      {children}
    </a>
  );
}

export function Internal({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-[#1D1D1D] underline decoration-black/25 underline-offset-2 transition-colors hover:decoration-[#1D1D1D]"
    >
      {children}
    </a>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="my-7 border-l-2 border-[#1D1D1D] bg-[#fafafa] px-6 py-[18px] text-[17px] leading-[1.6] font-light text-[#1D1D1D]">
      {children}
    </div>
  );
}

export function Mono({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-[#f0f0f0] px-1.5 py-0.5 font-mono text-[0.875em] text-[#1D1D1D]">
      {children}
    </code>
  );
}

export function Figure({
  src,
  alt,
  width,
  height,
  caption,
  credit,
  creditUrl,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  credit?: string;
  creditUrl?: string;
}) {
  return (
    <figure className="my-9">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full bg-[#f5f5f5]"
        sizes="(min-width: 768px) 720px, 100vw"
      />
      {(caption || credit) && (
        <figcaption className="mt-3 text-[13px] leading-6 text-[#6f6f6f]">
          {caption}
          {credit && (
            <span>
              {caption ? " " : ""}
              {creditUrl ? (
                <a
                  href={creditUrl}
                  target="_blank"
                  rel={OWN_PRODUCT.test(creditUrl) || /behance\.net/.test(creditUrl) ? "noopener noreferrer nofollow" : "noopener noreferrer"}
                  className="underline decoration-[#ddd] underline-offset-2 hover:text-[#1D1D1D]"
                >
                  ({credit})
                </a>
              ) : (
                `(${credit})`
              )}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

/** A short audio clip with its caption - used for recorded examples. */
export function AudioClip({
  src,
  title,
  caption,
}: {
  src: string;
  title: string;
  caption?: ReactNode;
}) {
  return (
    <figure className="my-6">
      <audio
        controls
        preload="none"
        src={src}
        title={title}
        className="w-full"
      >
        <a href={src}>Download the recording: {title}</a>
      </audio>
      {caption && (
        <figcaption className="mt-2 text-[13px] leading-6 text-[#999]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function VideoEmbed({
  id,
  title,
  caption,
}: {
  id: string;
  title: string;
  caption?: ReactNode;
}) {
  return (
    <figure className="my-9">
      <YouTubeFacade id={id} title={title} />
      {caption && (
        <figcaption className="mt-3 text-[13px] leading-6 text-[#6f6f6f]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// `heading` defaults to English so the 36 English posts call these components
// exactly as before. Translated posts under content/i18n/{locale}/blog pass the
// localized heading, injected by scripts/translate-blog.ts from BLOG_COPY.prose
// rather than translated by the model - one table, no drift between articles.
export function KeyTakeaways({
  items,
  heading = "Key takeaways",
}: {
  items: ReactNode[];
  heading?: string;
}) {
  return (
    <aside className="mb-10 border-l-2 border-[#1D1D1D] bg-[#fafafa] px-6 py-5">
      <p className="mb-3 text-[10px] font-semibold tracking-[0.08em] text-[#6f6f6f] uppercase">
        {heading}
      </p>
      <ul className="space-y-2 text-[15px] leading-[1.7] font-light text-[#444]">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="mt-px text-[#1D1D1D]">
              →
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function Table({
  head,
  rows,
  caption,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  caption?: string;
}) {
  return (
    <div className="my-7 overflow-x-auto">
      {caption && (
        <p className="mb-2 text-[12px] font-medium tracking-[0.04em] text-[#6f6f6f] uppercase">
          {caption}
        </p>
      )}
      <table className="w-full border-collapse text-[14px]">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th
                key={i}
                scope="col"
                className="border-b-2 border-[#e5e5e5] px-3.5 py-2.5 text-left text-[12px] font-medium tracking-[0.04em] text-[#6f6f6f] uppercase"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="transition-colors hover:bg-[#fafafa]">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="border-b border-[#f0f0f0] px-3.5 py-3 font-light leading-[1.5] text-[#333]"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type FaqItem = { q: string; a: string };

export function FAQList({
  items,
  heading = "Frequently asked questions",
}: {
  items: FaqItem[];
  heading?: string;
}) {
  return (
    <section className="mt-12">
      <H2 id="faq">{heading}</H2>
      <div className="border-t border-[#e5e5e5]">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-[#e5e5e5] py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium text-[#1D1D1D] [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="text-[#999] transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-[1.7] font-light text-[#444]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export type Source = {
  title: string;
  url: string;
  nofollow?: boolean;
};

export function Sources({
  sources,
  heading = "Sources",
}: {
  sources: Source[];
  heading?: string;
}) {
  return (
    <section className="mt-14 border-t border-[#e5e5e5] pt-8">
      <h2 className="mb-4 text-[11px] font-medium tracking-[0.06em] text-[#6f6f6f] uppercase">
        {heading}
      </h2>
      <ol className="list-decimal space-y-1.5 pl-6 text-[14px] leading-6 font-light text-[#666] marker:text-[#bbb]">
        {sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel={
                s.nofollow || OWN_PRODUCT.test(s.url) ? "noopener noreferrer nofollow" : "noopener noreferrer"
              }
              className="underline decoration-[#ddd] underline-offset-2 transition-colors hover:text-[#1D1D1D]"
            >
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
