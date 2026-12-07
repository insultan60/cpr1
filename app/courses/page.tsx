import { SCHEMA } from "@/lib/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { COURSES } from "@/lib/courses";
import type { Faq } from "@/lib/faqs";
import { SITE } from "@/lib/site";
import { CheckIcon } from "../components/Icons";
import { ButtonLink, Container, CtaBand, FaqList, JsonLd, PageHero, SectionHead, faqSchema } from "../components/ui";

/*
 * Courses hub. Copy from the SEO team's "DRZ Courses Hub Page" doc
 * (4 December 2026): local keyword in the title and H1, a fuller course
 * section, a "which class do I need" table, formats, service areas, booking
 * steps and an FAQ with FAQPage schema. Prices stay "Call for price".
 */

const TITLE = "AHA CPR, First Aid & BLS Classes in Los Angeles | DRZ";
const DESCRIPTION =
  "Book AHA CPR, First Aid, AED & BLS classes in Los Angeles County. Classroom, blended or onsite training. 2-year AHA cards. Call (626) 786-3632.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/courses" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/courses" },
};

const link = (href: string, label: string) => (
  <Link href={href} className="font-semibold text-brand-red underline">
    {label}
  </Link>
);

/** Doc copy per course, in the doc's order (Heartsaver first, most popular). */
const COURSE_COPY: { slug: string; title: string; tag?: string; text: string; cardName: string; linkLabel: string }[] = [
  {
    slug: "heartsaver-cpr-first-aid-aed",
    title: "Heartsaver CPR, First Aid & AED",
    tag: "Most Popular",
    text: "The right CPR and first aid class for workplaces, teachers, coaches, fitness instructors, students and the general public. You learn adult, child and infant CPR, how to use an AED, choking relief, and first aid for bleeding, burns, allergic reactions and other common emergencies.",
    cardName: "AHA Heartsaver card, valid 2 years",
    linkLabel: "View the Heartsaver CPR, First Aid & AED course",
  },
  {
    slug: "bls",
    title: "BLS Provider (Basic Life Support)",
    text: "The BLS certification Los Angeles healthcare workers and students are asked for. This course covers high-quality CPR, AED use and bag-mask ventilation, and fits nurses, medical staff and anyone in a healthcare program.",
    cardName: "AHA BLS Provider card, valid 2 years",
    linkLabel: "View the BLS Provider course",
  },
  {
    slug: "pediatric-first-aid-cpr-aed",
    title: "Pediatric First Aid, CPR & AED",
    text: "Built for childcare providers, preschool staff and parents. You practice first aid, infant CPR and child CPR with an AED, with a focus on the emergencies that affect children most.",
    cardName: "AHA Pediatric First Aid CPR AED card, valid 2 years",
    linkLabel: "View the Pediatric First Aid, CPR & AED course",
  },
];

const WHICH: [string, string, string, string][] = [
  ["A nurse, medical staff member or healthcare student", "BLS Provider", "/courses/bls", "About 3 to 4 hours"],
  ["An employee, teacher, coach or fitness instructor", "Heartsaver CPR, First Aid & AED", "/courses/heartsaver-cpr-first-aid-aed", "About 4 to 6 hours"],
  ["A childcare provider, preschool staff member or parent", "Pediatric First Aid, CPR & AED", "/courses/pediatric-first-aid-cpr-aed", "About 5 to 7 hours"],
];

const WHY: [string, string][] = [
  ["Official AHA courses.", "You earn a real AHA card that employers and schools recognize."],
  ["Hands-on practice.", "You work on manikins and AED trainers, not just slides. Wear comfortable clothing you can kneel in."],
  ["Flexible options.", "Public classes, blended learning, or training at your location."],
  ["Group-friendly.", "Discounts for larger groups, and businesses can pay by invoice."],
  ["Clear booking.", "Call or book online, and we will help you pick the right course."],
];

const f = (q: string, a: string): Faq => ({ q, a, topic: "Courses & Certification" });
const FAQS: Faq[] = [
  f("Are your CPR classes official AHA courses?", "Yes. All courses are official American Heart Association courses taught by an AHA-certified instructor, and passing earns you an AHA card."),
  f("How long is CPR certification valid?", "AHA BLS, Heartsaver and Pediatric First Aid CPR AED cards are valid for 2 years. We recommend renewing a month or two before your card expires."),
  f("What is the difference between CPR and BLS?", "BLS is for healthcare providers and covers team-based CPR and bag-mask ventilation. Heartsaver covers CPR, AED and first aid basics for workplaces and everyday emergencies."),
  f("Can I take part of the class online?", "Yes. With blended learning you finish the AHA online portion at your own pace, then complete a shorter hands-on skills session with the instructor."),
  f("Do you offer CPR training at our workplace?", "Yes. We bring all equipment to you and can train up to 18 people in one day. See group training to request a quote."),
  f("How much does a CPR class cost?", "Pricing is per person and depends on the course. Call (626) 786-3632 for current prices. Groups receive discounts."),
  f("When do I get my card?", "Your card is issued after class once the roster is processed. We will tell you when to expect it."),
];

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 text-[16px] leading-relaxed text-slate-700">
      <CheckIcon className="mt-1 size-5 shrink-0 text-brand-red" />
      <p>{children}</p>
    </li>
  );
}

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={SCHEMA.courses} />
      <JsonLd data={faqSchema(FAQS)} />

      <PageHero
        eyebrow="Our Courses"
        title="AHA CPR, First Aid & BLS Classes in Los Angeles"
        intro={
          <>
            Every class is an official American Heart Association (AHA) course, taught hands-on by an AHA-certified
            instructor. Whether you need a card for work, school or a healthcare program, or you simply want to know what
            to do in an emergency, you can get certified with DRZ Emergency Response Training across Los Angeles County.
          </>
        }
        image="/images/class-group.webp"
      >
        <ButtonLink href="/schedule">See the Schedule</ButtonLink>
        <ButtonLink href="/group-training" variant="outline-light">
          Train a Group
        </ButtonLink>
      </PageHero>

      {/* Courses */}
      <section className="py-20">
        <Container>
          <SectionHead
            eyebrow="Courses"
            title="Our AHA CPR and Certification Courses"
            intro="Choose from three AHA courses below. Take them in a classroom, in a blended format, or at your workplace. Every card is valid for 2 years."
          />
          <div className="mt-12 space-y-6">
            {COURSE_COPY.map((cc) => {
              const c = COURSES.find((x) => x.slug === cc.slug);
              return (
                <article
                  key={cc.slug}
                  data-reveal
                  className="grid gap-6 overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-sm md:grid-cols-5"
                >
                  {c && (
                    <div className="relative min-h-56 md:col-span-2">
                      <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6 sm:p-8 md:col-span-3 md:pl-2">
                    {cc.tag && (
                      <span className="inline-block rounded-full bg-brand-red/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-red">
                        {cc.tag}
                      </span>
                    )}
                    <h3 className="mt-3 text-2xl font-extrabold text-navy-900">{cc.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-slate-700">{cc.text}</p>
                    <dl className="mt-5 grid gap-2 text-[15px] text-slate-700 sm:grid-cols-3">
                      <div>
                        <dt className="font-semibold text-navy-900">Length</dt>
                        <dd>{c?.duration}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-navy-900">Card</dt>
                        <dd>{cc.cardName}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-navy-900">Price</dt>
                        <dd>Call for price</dd>
                      </div>
                    </dl>
                    <p className="mt-5">{link(`/courses/${cc.slug}`, cc.linkLabel)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Which class */}
      <section className="bg-navy-50 py-20">
        <Container className="max-w-4xl">
          <SectionHead
            eyebrow="Choosing a course"
            title="Which CPR Class Do I Need?"
            intro="The right course depends on your job or program. If your employer, school or licensing board gave you a requirement, send it to us and we will confirm the correct class before you book."
          />
          <div data-reveal className="mt-10 overflow-x-auto rounded-2xl border border-navy-100">
            <table className="w-full min-w-140 text-left text-sm sm:text-[15px]">
              <caption className="sr-only">Which CPR class do I need</caption>
              <thead className="bg-navy-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">If you are…</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Take this class</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100 bg-white">
                {WHICH.map(([who, course, href, len]) => (
                  <tr key={course}>
                    <td className="px-5 py-4 text-slate-700">{who}</td>
                    <th scope="row" className="px-5 py-4 font-heading font-bold text-navy-900">
                      <Link href={href} className="hover:text-brand-red">
                        {course}
                      </Link>
                    </th>
                    <td className="px-5 py-4 text-slate-600">{len}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Formats + why */}
      <section className="py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <div data-reveal className="rounded-3xl border border-navy-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold">Classroom, Blended or Onsite CPR Training</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">Pick the format that fits your schedule.</p>
            <ul className="mt-6 space-y-4">
              <Bullet>
                <strong className="text-navy-900">Classroom:</strong> the full course in person, ending with a hands-on
                skills test.
              </Bullet>
              <Bullet>
                <strong className="text-navy-900">Blended learning:</strong> complete the AHA online portion at your own
                pace, then attend a shorter skills session with the instructor. Bring your online completion certificate
                to class.
              </Bullet>
              <Bullet>
                <strong className="text-navy-900">Onsite group training:</strong> we bring manikins, AED trainers and
                materials to your workplace and train up to 18 people in a day. Ask about{" "}
                {link("/group-training", "group and onsite CPR training")} for a written per-person quote.
              </Bullet>
            </ul>
          </div>
          <div data-reveal className="rounded-3xl bg-navy-900 p-8 text-white shadow-sm">
            <h2 className="text-2xl font-extrabold">Why Train with DRZ</h2>
            <ul className="mt-6 space-y-4">
              {WHY.map(([lead, rest]) => (
                <li key={lead} className="flex gap-3 text-[16px] leading-relaxed text-white/85">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-brand-red brightness-125" />
                  <p>
                    <strong className="text-white">{lead}</strong> {rest}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Areas + booking */}
      <section className="bg-navy-50 py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="text-3xl font-extrabold leading-tight text-navy-900">CPR Classes Across Los Angeles County</h2>
            <p className="mt-5 text-[16px] leading-relaxed text-slate-700">
              We teach at our location or yours throughout Los Angeles County, including Los Angeles, Pasadena, Glendale,
              Burbank, Arcadia, Alhambra, El Monte, West Covina, Pomona, Long Beach, Torrance and Santa Clarita. We also{" "}
              {link("/group-training", "train groups")} in Orange, Ventura, San Bernardino and Riverside counties. A
              travel fee may apply outside Los Angeles County.
            </p>
          </div>
          <div data-reveal>
            <h2 className="text-3xl font-extrabold leading-tight text-navy-900">How to Book Your CPR Class</h2>
            <ol className="mt-5 space-y-4 text-[16px] leading-relaxed text-slate-700">
              <li className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-red font-bold text-white">1</span>
                <p>Choose your course and a date on the {link("/schedule", "class schedule")}.</p>
              </li>
              <li className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-red font-bold text-white">2</span>
                <p>
                  Reserve your seat online or call{" "}
                  <a href={SITE.phoneHref} className="font-semibold text-navy-900 underline">
                    {SITE.phone}
                  </a>
                  .
                </p>
              </li>
              <li className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-red font-bold text-white">3</span>
                <p>Attend your class, complete the skills test, and receive your AHA card after the roster is processed.</p>
              </li>
            </ol>
            <p className="mt-6 text-[15px] text-slate-600">
              Need to change your plans? See our {link("/cancellation-policy", "cancellation and rescheduling policy")}.
            </p>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <Container className="max-w-3xl">
          <SectionHead eyebrow="FAQ" title="CPR Class FAQs" />
          <div className="mt-10">
            <FaqList items={FAQS} openFirst />
          </div>
          <p className="mt-6 text-center text-sm">More answers are on our {link("/faq", "full FAQ page")}.</p>
        </Container>
      </section>

      <CtaBand
        title="Ready to Get Certified?"
        text={`Be ready. Act fast. Save lives. Book a seat in an upcoming class or ask about onsite training for your team. Call ${SITE.phone} (8:00 am to 5:00 pm) or book a class online.`}
      />
    </>
  );
}
