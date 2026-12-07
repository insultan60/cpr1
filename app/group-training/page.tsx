import { SCHEMA } from "@/lib/schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { COURSES } from "@/lib/courses";
import { SITE } from "@/lib/site";
import EnquiryForm from "../components/EnquiryForm";
import { BuildingIcon, CheckIcon, ShieldIcon, TruckIcon, UsersIcon } from "../components/Icons";
import type { Faq } from "@/lib/faqs";
import { ButtonLink, Container, CtaBand, FaqList, JsonLd, PageHero, SectionHead, faqSchema } from "../components/ui";

export const metadata: Metadata = {
  title: { absolute: "Corporate CPR Training Los Angeles | Group Classes | DRZ" },
  description:
    "AHA group CPR and first aid training at your workplace in Los Angeles County. Up to 18 people a day, written quotes, per-person pricing. Request a quote.",
  alternates: { canonical: "/group-training" },
};

/** [industry, text, course page the text links to]. */
const INDUSTRIES: [string, string, string?][] = [
  ["Healthcare & clinics", "BLS for nurses, medical assistants and front-desk staff. Onsite BLS training for clinics and practices.", "/courses/bls"],
  ["Schools & childcare", "Pediatric First Aid, CPR & AED for teachers and caregivers. CPR training in schools and childcare centers.", "/courses/pediatric-first-aid-cpr-aed"],
  ["Construction & trades", "First aid, CPR and AED for crews and site supervisors."],
  ["Gyms & fitness", "CPR and AED certification for personal trainers, plus CPR training for coaches and front-desk staff.", "/courses/heartsaver-cpr-first-aid-aed"],
  ["Corporate offices", "Heartsaver first aid and CPR for designated responders and safety teams.", "/courses/heartsaver-cpr-first-aid-aed"],
  ["Restaurants & hospitality", "Choking, burns and cardiac emergencies for front and back of house."],
  ["Manufacturing & warehouses", "First aid and CPR for shift leads and floor staff."],
  ["Government & municipal", "Training for staff, volunteers and public-facing teams."],
];

const GROUP_FOR: Record<string, string> = {
  "heartsaver-cpr-first-aid-aed": "Workplaces, offices, trades and fitness teams",
  bls: "Healthcare teams and clinics",
  "pediatric-first-aid-cpr-aed": "Schools, daycares and childcare teams",
};

const STEPS = [
  ["Tell us about your group", "Course, number of people, location and a few dates that work."],
  ["Get a written quote", "Per-person pricing, any group discount and travel, in one clear number."],
  ["We train onsite", `We bring every manikin, AED trainer and supply, and train up to ${SITE.maxGroupPerDay} people in a day. A simple way to book group CPR training for your company.`],
  ["Your team is certified", "Everyone who passes receives an AHA course completion card."],
];

const GROUP_FAQS: Faq[] = [
  ["How does onsite group CPR training work?", "You tell us the course, the number of people, your location and a few dates. We send a written quote, bring every manikin, AED trainer and supply to your site, and train your team. Everyone who passes receives an AHA course completion card."],
  ["How many people can you train in one day?", "Up to 18 people a day, so everyone gets time on the manikins. Larger teams train over several sessions."],
  ["How much does group CPR training cost?", "Group training is priced per person, with discounts for larger groups. Travel within Los Angeles County is included, and training outside the county may add a travel fee. Every quote is in writing before you book. Call (626) 786-3632 or send the quote form."],
  ["Which course does my team need?", "Healthcare teams usually need BLS. Most workplaces ask for Heartsaver CPR, First Aid and AED. Schools and childcare teams usually take Pediatric First Aid, CPR and AED. If your licensing agency or insurer gave you a requirement, send it to us and we will match the course."],
  ["Do you bring the equipment?", "Yes. We bring the manikins, AED trainers and supplies. You provide a conference room, classroom or break room."],
  ["How do we pay?", "You can pay by card, and businesses can be invoiced. One contact at your office handles scheduling, rosters and cards."],
].map(([q, a]) => ({ q, a, topic: "Group & Onsite Training" as const }));

export default function GroupTrainingPage() {
  return (
    <>
      <JsonLd data={SCHEMA.groupTraining} />
      <JsonLd data={faqSchema(GROUP_FAQS)} />
      <PageHero
        eyebrow="Business & Group Training"
        title="Corporate CPR & First Aid Training at Your Workplace"
        intro={`We bring AHA group CPR training to your business, anywhere in ${SITE.serviceArea}. One day, one invoice, and everyone leaves certified.`}
        image="/images/group-cpr.webp"
        imageAlt="Employees practicing CPR on manikins during an onsite group CPR training class at a Los Angeles County workplace"
      >
        <ButtonLink href="#quote">Request a Quote</ButtonLink>
        <ButtonLink href={SITE.phoneHref} variant="outline-light">
          Call {SITE.phone}
        </ButtonLink>
      </PageHero>

      {/* Benefits */}
      <section className="py-16">
        <Container>
          <ul className="grid gap-4 md:grid-cols-3">
            {[
              { icon: TruckIcon, title: "We come to you", text: "Our mobile CPR training comes to you. No travel for your staff. We set up in a conference room, classroom or break room." },
              { icon: UsersIcon, title: `Up to ${SITE.maxGroupPerDay} people a day`, text: "Small enough that everyone practices on the manikins. Larger teams train over several sessions." },
              { icon: BuildingIcon, title: "Easy for your office", text: "Pay by card or invoice. One contact handles scheduling, rosters and cards." },
            ].map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties} className="group rounded-3xl border border-navy-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-red-50 text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h2 className="mt-5 text-xl font-bold">{title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Intro */}
      <section className="pb-20">
        <Container className="max-w-4xl">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Onsite CPR Training for Businesses in Los Angeles County</h2>
          <p className="mt-5 text-[16px] leading-relaxed text-slate-700">
            DRZ delivers corporate CPR training and workplace first aid classes at your site. Our AHA-certified instructor brings
            every manikin, AED trainer and supply, and trains up to {SITE.maxGroupPerDay} employees in a day. It is company CPR
            training that fits your schedule, with simple per-person pricing and invoicing for businesses.
          </p>
          <p className="mt-5 text-[16px] leading-relaxed text-slate-700">
            Whether you need first aid training for employees, employee CPR certification, CPR training for the workplace, or CPR
            and AED cards for a safety team, we match the right AHA course to your people. Every employee who passes receives an
            official AHA course completion card.
          </p>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-navy-50 py-20">
        <Container>
          <SectionHead
            eyebrow="Who We Train"
            title="Training matched to your industry"
            intro="Many workplaces need trained responders on site to meet OSHA, state licensing or insurance requirements. Tell us yours and we will match the course to it."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map(([name, text, href], i) => (
              <li key={name} data-reveal style={{ "--reveal-delay": `${(i % 4) * 80}ms` } as CSSProperties} className="rounded-2xl border border-transparent bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/25 hover:shadow-lg">
                <ShieldIcon className="size-7 text-brand-red" />
                <p className="mt-4 font-heading font-bold">{name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
                {href && (
                  <Link href={href} className="mt-3 inline-block text-sm font-semibold text-brand-red hover:underline">
                    See the course &rarr;
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process */}
      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead center={false} eyebrow="How It Works" title="From Quote to Certified in Four Steps" />
            <ol className="mt-8 space-y-6">
              {STEPS.map(([title, text], i) => (
                <li key={title} data-reveal style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-900 font-heading font-bold text-white">{i + 1}</span>
                  <div>
                    <p className="font-heading text-lg font-bold">{title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
            <Image src="/images/cpr-manikin.webp" alt="Hands giving chest compressions on a CPR training manikin during corporate CPR training" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Container>
      </section>

      {/* Pricing + courses */}
      <section className="px-3 sm:px-4">
        <div className="rounded-3xl bg-navy-900 py-16">
          <Container className="grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHead
                center={false}
                light
                eyebrow="Group Pricing"
                title="Simple Per-Person Pricing"
                intro="Group CPR training cost is per person, with discounts for larger groups. Travel within Los Angeles County is included; training outside the county may add a travel fee. Every quote is in writing before you book."
              />
            </div>
            <ul className="grid gap-3 self-center">
              {COURSES.map((c) => (
                <li key={c.slug} className="flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-4 text-white">
                  <CheckIcon className="size-5 shrink-0 text-brand-red brightness-125" />
                  <span>
                    <Link href={`/courses/${c.slug}`} className="font-heading font-semibold hover:underline">
                      {c.name}
                    </Link>
                    <span className="block text-sm text-white/60">{GROUP_FOR[c.slug]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      {/* Quote form */}
      <section id="quote" className="scroll-mt-32 py-20">
        <Container className="max-w-3xl">
          <SectionHead
            eyebrow="Request a Quote"
            title="Tell Us About Your Group"
            intro="We reply with a written quote within one business day."
          />
          <div data-reveal className="mt-10 rounded-3xl border border-navy-100 bg-white p-6 shadow-sm sm:p-10">
            <EnquiryForm kind="group" />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-navy-50 py-20">
        <Container className="max-w-3xl">
          <SectionHead eyebrow="FAQ" title="Group CPR Training FAQ" />
          <div className="mt-10">
            <FaqList items={GROUP_FAQS} openFirst />
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-slate-600">
            <strong className="text-navy-900">Areas we serve.</strong> Looking for group CPR training near you? We train teams across
            Los Angeles County, including Los Angeles, Pasadena, Glendale, Burbank, Long Beach and Torrance, and travel to Orange,
            Ventura, San Bernardino and Riverside counties.
          </p>
        </Container>
      </section>

      <div className="pt-3 sm:pt-4">
        <CtaBand title="Questions About Training Your Team?" text="Call us and we will talk through the course, the day and the price." />
      </div>
    </>
  );
}
