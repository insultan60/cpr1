import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { POSTS, formatDate } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { ArrowRightIcon } from "../components/Icons";
import { Container, CtaBand, JsonLd, PageHero } from "../components/ui";

export const metadata: Metadata = {
  title: "CPR & BLS Blog",
  description:
    "Guides on AHA CPR, BLS and first aid certification: which course you need, what nursing programs and employers require, and how to renew.",
  alternates: { canonical: "/blog" },
};

const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${SITE.url}/blog#blog`,
          url: `${SITE.url}/blog`,
          name: "DRZ CPR & BLS Blog",
          publisher: { "@id": `${SITE.url}/#organization` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
      <PageHero
        eyebrow="Blog"
        title="CPR, BLS & first aid guides"
        intro="Plain answers on which course you need, what schools and employers ask for, and how to stay certified."
        image="/images/cpr-hands.webp"
      />

      <section className="bg-navy-50 py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((p) => (
              <article key={p.slug} data-reveal className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition-shadow hover:shadow-xl">
                <Link href={`/blog/${p.slug}`} className="relative block aspect-[16/9] overflow-hidden">
                  <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </Link>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                    {p.category} · {p.readMinutes} min read
                  </p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug text-navy-900">
                    <Link href={`/blog/${p.slug}`} className="hover:text-brand-red">{p.title}</Link>
                  </h2>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{p.excerpt}</p>
                  <div className="mt-6 flex items-center justify-between text-sm">
                    <time dateTime={p.date} className="text-slate-500">{formatDate(p.date)}</time>
                    <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-red">
                      Read the guide <ArrowRightIcon className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
