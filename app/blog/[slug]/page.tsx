import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, formatDate, getPost, type Block } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { ArrowRightIcon, CheckIcon, PhoneIcon } from "../../components/Icons";
import { ButtonLink, Container, CtaBand, FaqList, JsonLd, PageHero, faqSchema } from "../../components/ui";
import { Rich } from "../Rich";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seoTitle,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: post.image, width: 1600, height: 1067, alt: post.imageAlt }],
    },
  };
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p><Rich text={b.text} /></p>;
    case "h2":
      return <h2>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul className="!list-none !pl-0">
          {b.items.map((t) => (
            <li key={t} className="relative pl-8">
              <CheckIcon className="absolute left-0 top-1 size-5 text-brand-red" />
              <Rich text={t} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="!list-none !pl-0">
          {b.items.map((t, i) => (
            <li key={t} className="relative pl-11">
              <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-full bg-navy-900 font-heading text-sm font-bold text-white">{i + 1}</span>
              <Rich text={t} />
            </li>
          ))}
        </ol>
      );
    case "summary":
      return (
        <div className="not-prose my-8 rounded-3xl border border-brand-red/20 bg-brand-red-50 p-6 sm:p-8">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-brand-red">The short answer</p>
          <ul className="mt-4 space-y-3 text-[16px] leading-relaxed text-navy-900">
            {b.items.map((t) => (
              <li key={t} className="relative pl-7">
                <CheckIcon className="absolute left-0 top-1 size-5 text-brand-red" />
                <Rich text={t} />
              </li>
            ))}
          </ul>
        </div>
      );
    case "note":
      return <p className="not-prose rounded-2xl bg-navy-50 px-5 py-4 text-sm leading-relaxed text-slate-600"><Rich text={b.text} /></p>;
    case "table":
      return (
        <figure className="not-prose my-8">
          <div className="overflow-x-auto rounded-2xl border border-navy-100">
            <table className="w-full min-w-[560px] text-left text-[14.5px]">
              <thead className="bg-navy-900 text-white">
                <tr>{b.head.map((h, i) => <th key={i} className="px-4 py-3 font-heading font-bold">{h}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-navy-100 odd:bg-white even:bg-navy-50/60">
                    {r.map((c, j) => (
                      <td key={j} className={`px-4 py-3 align-top leading-relaxed ${j === 0 ? "font-semibold text-navy-900" : "text-slate-600"}`}><Rich text={c} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="mt-3 text-sm text-slate-500">{b.caption}</figcaption>}
        </figure>
      );
  }
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE.url}/blog/${post.slug}`;
  const others = POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              "@id": `${url}#article`,
              headline: post.title,
              description: post.description,
              image: `${SITE.url}${post.image}`,
              datePublished: post.date,
              dateModified: post.date,
              mainEntityOfPage: url,
              author: { "@id": `${SITE.url}/#organization` },
              publisher: { "@id": `${SITE.url}/#organization` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />
      <JsonLd data={faqSchema(post.faqs.map((f) => ({ ...f, topic: "Courses & Certification" as const })))} />

      <PageHero eyebrow={post.category} title={post.title} intro={post.excerpt} image={post.image} imageAlt={post.imageAlt}>
        <p className="text-sm text-white/75">
          By {SITE.name} · <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
        </p>
      </PageHero>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="prose-blog max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
              <Link href="/" className="hover:text-brand-red">Home</Link> / <Link href="/blog" className="hover:text-brand-red">Blog</Link>
            </nav>
            {post.body.map((b, i) => <BlockView key={i} b={b} />)}

            <h2 id="faq">Frequently asked questions</h2>
            <div className="not-prose mt-6">
              <FaqList items={post.faqs.map((f) => ({ ...f, topic: "Courses & Certification" as const }))} openFirst />
            </div>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-navy-900 text-white">
              <div className="relative aspect-[16/10]">
                <Image src="/images/bls.webp" alt="AHA BLS Provider class with DRZ" fill sizes="320px" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="font-heading text-xl font-extrabold">AHA BLS Provider class</p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">Classroom or blended, with a hands-on skills test and an AHA eCard. Across Los Angeles County.</p>
                <div className="mt-5 flex flex-col gap-3">
                  <ButtonLink href="/courses/bls" variant="white">See the BLS course</ButtonLink>
                  <ButtonLink href={SITE.phoneHref} variant="outline-light"><PhoneIcon className="size-4" />{SITE.phone}</ButtonLink>
                </div>
              </div>
            </div>
            {others.length > 0 && (
              <div className="rounded-3xl bg-navy-50 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">More guides</p>
                <ul className="mt-4 space-y-4">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/blog/${o.slug}`} className="group flex items-start gap-2 font-heading font-bold leading-snug text-navy-900 hover:text-brand-red">
                        <span className="flex-1">{o.title}</span>
                        <ArrowRightIcon className="mt-1 size-4 shrink-0 text-brand-red" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </Container>
      </section>
      <CtaBand title="Need your BLS card before clinicals?" text="Book a seat in an upcoming AHA BLS class, or ask about a group session for your cohort or team." />
    </>
  );
}
