/* Blog posts, from the client's Google Docs (December 2026).
 * Inside strings, [label](href) is a link and **text** is bold (see
 * app/blog/Rich.tsx). Bracketed placeholders in the docs (instructor name,
 * reviewer, instructor notes) are left out until the client supplies them. */
type Faq = { q: string; a: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "summary"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  /** Title tag, used as is (no site suffix). */
  seoTitle: string;
  description: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  image: string;
  imageAlt: string;
  readMinutes: number;
  body: Block[];
  faqs: Faq[];
};

const AHA_BLS = "https://cpr.heart.org/en/cpr-courses-and-kits/healthcare-professional/basic-life-support-bls-training";

export const POSTS: Post[] = [
  {
    slug: "cpr-for-nursing-students-bls-before-clinicals",
    title: "CPR for Nursing Students: What Your Program Requires Before Clinicals",
    seoTitle: "CPR for Nursing Students: What Your Program Requires | DRZ",
    description:
      "Nursing students usually need AHA BLS Provider before clinicals. See what programs require, when to book, and BLS class options in LA County.",
    excerpt:
      "Most nursing programs require the AHA BLS Provider card before clinicals. Here is what programs ask for, which formats count and when to book.",
    category: "Nursing & Healthcare",
    date: "2026-12-09",
    image: "/images/cpr-practice.webp",
    imageAlt: "Nursing students practicing CPR compressions on manikins in a BLS class",
    readMinutes: 7,
    body: [
      { type: "note", text: "Disclosure: DRZ teaches AHA BLS classes in Los Angeles County. Every program rule below links to the school's own page, so you can check it yourself." },
      { type: "p", text: "Most nursing programs require the American Heart Association (AHA) BLS Provider card before you start clinicals. It is the healthcare-provider CPR course, and it includes a hands-on skills test. A general CPR or Heartsaver card usually will not count, and an online-only card is often rejected. Your program handbook has the final word, so read its exact wording before you book a class." },
      {
        type: "summary",
        items: [
          "**Usual requirement:** AHA BLS Provider (also called BLS for Healthcare Providers).",
          "**Format:** classroom, or blended with an in-person skills session. Online-only is often rejected.",
          "**Validity:** two years, so check that it covers your whole program.",
          "**Timing:** deadlines vary, from two months before the semester to day one.",
        ],
      },
      { type: "h2", text: "What nursing programs usually require" },
      { type: "p", text: "Programs publish the card they accept, who must issue it and when it is due. The examples below are the ones we could read directly. Policies change, so treat these as examples and confirm yours." },
      {
        type: "table",
        head: ["Program", "What it says", "Source"],
        rows: [
          ["University of Pittsburgh School of Nursing", "AHA BLS for Healthcare Providers before clinicals; Heartsaver and online-only courses not accepted; Red Cross BLS accepted", "[CPR requirements](https://www.nursing.pitt.edu/sites/default/files/cpr_requirements.pdf)"],
          ["Mt. San Antonio College, ADN", "BLS Health Care Provider card from the AHA only, valid two years, submitted two months before the semester", "[BLS information](https://www.mtsac.edu/nursing/pdf/ADA-BLS-Info.pdf)"],
          ["Cerritos College, RN", "CPR for the healthcare provider backed by the AHA, current by day one, cannot be fully online", "[CPR and LA Fire Card](https://www.cerritos.edu/academics/divisions/health-occupations/registered-nurse/la-fire-card.htm)"],
          ["Glendale-area nursing page (glendale.edu)", "AHA BLS Provider card plus the LA County blue Fire Card", "[Health requirements](https://glendale.edu/academics/academic-divisions/health-sciences-division/nursing/nursing-resource-lab/health-requirements)"],
        ],
      },
      { type: "p", text: "The pattern is consistent: a healthcare-provider card, usually AHA, usually with a hands-on component. The details are not. Some programs accept Red Cross, others name the AHA only. Your handbook or clinical compliance checklist is the document to follow." },
      { type: "h2", text: "Why BLS and not Heartsaver" },
      { type: "p", text: "Heartsaver is the AHA course for people with little or no medical training. BLS is built for healthcare professionals and teaches two-rescuer team CPR and bag-mask ventilation, which patient care requires. Pitt's policy names Heartsaver as not accepted. We explain the skills difference in [CPR for Nurses: Why You Need AHA BLS, Not Heartsaver](/blog/cpr-for-nurses-aha-bls-vs-heartsaver)." },
      { type: "h2", text: "Online, blended or classroom: what counts" },
      { type: "p", text: `The AHA offers BLS as a [full classroom course or as blended learning](${AHA_BLS}), which pairs the online HeartCode BLS portion with a hands-on skills session. Programs that publish a rule on this, such as Pitt and Cerritos, do not accept courses completed entirely online. For the blended path:` },
      {
        type: "ol",
        items: [
          "Complete the online HeartCode BLS portion and keep the completion certificate.",
          "Book an in-person skills session with an authorized AHA instructor.",
          "Practice and pass the skills test, and bring photo ID.",
          "Receive your AHA course completion card (eCard) and submit it the way your program asks.",
        ],
      },
      { type: "p", text: "If you are not sure which format your school accepts, ask the clinical coordinator before you pay for either one." },
      { type: "h2", text: "When to get certified" },
      { type: "p", text: "Deadlines differ, so work backward from yours. Cerritos asks for a current card by day one of the program. Mt. SAC asks for it two months before the semester starts." },
      {
        type: "ol",
        items: [
          "Find the exact wording in your handbook or compliance checklist: card name, accepted issuers, format and due date.",
          "Book your class a few weeks before the deadline, which leaves room for a retake or a rescheduled session.",
          "Submit the card through the system your program uses.",
          "Note the expiration date. A two-year card can lapse before you graduate, and you may need to renew mid-program.",
        ],
      },
      { type: "h3", text: "The LA County Fire Card is a separate requirement" },
      { type: "p", text: "Los Angeles-area programs often list a second card next to BLS. The Cerritos page describes the LA Fire Card as a four-year blue card, certified by the Los Angeles Fire Department, from a hospital fire and life safety class for healthcare providers working in Los Angeles County. The Glendale-area page also lists the blue card. It is not the same as BLS, and a BLS class does not replace it. Ask your program where to take it. This post covers BLS only." },
      { type: "h3", text: "How to choose a BLS class" },
      {
        type: "ul",
        items: [
          "The instructor teaches through an authorized AHA training center, and you receive an AHA eCard.",
          "The course name matches your program's wording, such as BLS Provider or BLS for Healthcare Providers.",
          "The class includes an in-person skills test.",
          "A card issued on that date stays valid through your program dates.",
          "The class date lets you submit the card before your deadline.",
        ],
      },
      { type: "h2", text: "BLS for nursing students in Los Angeles County" },
      { type: "p", text: "DRZ Emergency Response Training teaches official AHA BLS Provider classes across Los Angeles County. You can choose a classroom class of about 3 to 4 hours, or a blended option that pairs the online portion with a shorter hands-on skills session. You pass a skills test with an AHA-certified instructor and receive an AHA course completion card. Nursing cohorts and student groups can ask us about group sessions, and we will confirm what is possible for your size and location." },
      {
        type: "ul",
        items: [
          "See the [BLS Provider course](/courses/bls) and the [class schedule](/schedule)",
          "Ask about [group training](/group-training) for your cohort",
          "Send your program's requirement through the [contact page](/contact) or call [(626) 786-3632](tel:+16267863632), and we will confirm the course that matches",
        ],
      },
    ],
    faqs: [
      { q: "Do nursing students need BLS or just CPR?", a: "Most programs name a healthcare-provider card, usually AHA BLS Provider. A general CPR card may not be accepted, so check your handbook for the exact course name." },
      { q: "Is Heartsaver accepted for nursing school?", a: "Often not. Pitt's School of Nursing says it will not accept AHA Heartsaver. Programs usually ask for a BLS card, so confirm with your clinical coordinator." },
      { q: "Can I take BLS online?", a: "Programs that publish a rule on this, such as Pitt and Cerritos, do not accept courses completed entirely online. The AHA's blended option includes an in-person skills session, which is the usual way to combine online learning with a valid card." },
      { q: "When should I get my BLS card?", a: "Before your first clinical rotation, and by your program's deadline. Cerritos asks for a current card by day one, and Mt. SAC asks for it two months before the semester. Check your own date." },
      { q: "Does Red Cross BLS count?", a: "It depends on the program. Pitt accepts American Red Cross BLS, and Mt. SAC accepts the AHA only. Ask which issuers your program lists." },
      { q: "Is the LA County Fire Card the same as BLS?", a: "No. The Fire Card is a separate card from a hospital fire and life safety class. Programs that require it list it separately from the BLS card." },
    ],
  },
  {
    slug: "cpr-for-nurses-aha-bls-vs-heartsaver",
    title: "CPR for Nurses: Why You Need AHA BLS, Not Heartsaver",
    seoTitle: "CPR for Nurses: Why You Need AHA BLS, Not Heartsaver | DRZ",
    description:
      "Nurses need AHA BLS Provider, not Heartsaver. See the skills difference, who requires it, renewal rules and LA County class options.",
    excerpt:
      "Nurses need the AHA BLS Provider course, not Heartsaver. See how the two differ, who actually requires BLS and how renewal works.",
    category: "Nursing & Healthcare",
    date: "2026-12-09",
    image: "/images/bls.webp",
    imageAlt: "A nurse practicing bag-mask ventilation on a manikin in an AHA BLS class",
    readMinutes: 8,
    body: [
      { type: "note", text: "Disclosure: DRZ teaches AHA BLS classes in Los Angeles County. We link every requirement below to its source so you can check it yourself." },
      { type: "p", text: "Nurses need the American Heart Association (AHA) BLS Provider course, not Heartsaver CPR. BLS is the AHA's course for healthcare professionals. Heartsaver is built for people with little or no medical training, such as teachers, coaches and office staff. When an employer, clinic or nursing program asks for \"CPR\" or \"BLS,\" a current AHA BLS Provider card is the safest answer. Confirm the exact wording with whoever asked for it." },
      {
        type: "summary",
        items: [
          "**Take:** AHA BLS Provider, with an in-person hands-on skills session (classroom or blended).",
          "**Valid for:** two years.",
          "**Heartsaver:** meant for the public, and some nursing programs reject it.",
          "**Who decides:** your employer, school or facility. The BRN's renewal requirements do not list the card.",
        ],
      },
      { type: "h2", text: "BLS vs Heartsaver: what nurses need to know" },
      { type: "p", text: `Both courses teach high-quality CPR and AED use, and both cards last two years. The difference is the audience and the depth. The AHA describes its [BLS course](${AHA_BLS}) as training for healthcare professionals, and its [Heartsaver CPR AED course](https://cpr.heart.org/en/cpr-courses-and-kits/heartsaver/heartsaver-cpr-aed-training) as training for people with limited or no medical training who need a card for work or other requirements.` },
      {
        type: "table",
        head: ["", "AHA BLS Provider", "AHA Heartsaver CPR AED"],
        rows: [
          ["Built for", "Nurses and other healthcare providers", "Teachers, coaches, workplace responders, the public"],
          ["Rescuer model", "Single rescuer and two-rescuer team CPR", "Mainly single rescuer"],
          ["Pulse check", "Taught as a healthcare-provider skill", "Not part of the lay-rescuer approach"],
          ["Bag-mask ventilation", "Yes", "No"],
          ["AED use", "Yes, in a healthcare setting", "Yes"],
          ["Accepted by nursing programs", "The usual standard", "Often rejected"],
          ["Card validity", "2 years", "2 years"],
        ],
        caption: "Course details can change with each AHA update, so check the current course description with your instructor.",
      },
      { type: "h2", text: "Who actually requires BLS for nurses" },
      { type: "p", text: "Many articles say the California Board of Registered Nursing (BRN) requires a BLS card. We could not find that in the Board's own rules. The BRN's [renewal page](https://www.rn.ca.gov/licensees/lic-renewal) lists 30 contact hours of continuing education, a fee, fingerprints and discipline reporting, and it does not mention a CPR or BLS card. The Washington State nursing board [says](https://nursing.wa.gov/node/729) its rules do not require RNs to hold CPR certification, and that employers and facilities decide. In practice, the requirement comes from three places:" },
      {
        type: "ul",
        items: [
          "**Your employer.** Hospitals, clinics and staffing agencies usually make a current BLS card a condition of hire. Read the exact wording in the job posting.",
          "**Your nursing program.** Programs name the card they accept. The University of Pittsburgh School of Nursing, for example, [accepts](https://www.nursing.pitt.edu/?p=99740) AHA BLS for Healthcare Providers and rejects Heartsaver and online-only courses.",
          "**Facility rules.** Licensing and accreditation rules for hospitals and surgical facilities can require CPR or ACLS training in specific units.",
        ],
      },
      { type: "p", text: "If your school gave you a CPR/AED card and a job posting asks for BLS, ask HR for the exact course name before you book a class. This is general information, not licensing advice. For questions about your California license, contact the BRN." },
      { type: "h2", text: "When Heartsaver can be enough" },
      { type: "p", text: "Some nurses hold roles that are not patient-facing, such as administration or education. If the job description does not mention BLS and the employer confirms that a CPR/AED card is enough, Heartsaver may be accepted. Get that in writing. If anyone says \"BLS,\" a Heartsaver card will not substitute." },
      { type: "h2", text: "What the AHA BLS class covers" },
      { type: "p", text: "The AHA BLS Provider course teaches you to work as a single rescuer and as part of a team. At DRZ, the [BLS course](/courses/bls) covers:" },
      {
        type: "ul",
        items: [
          "High-quality CPR for adults, children and infants",
          "AED use in a healthcare setting",
          "Bag-mask ventilation",
          "Two-rescuer and team-based resuscitation",
          "Choking relief for all ages",
          "Opioid-associated emergencies",
        ],
      },
      { type: "p", text: "The AHA updated the BLS course to reflect its [2025 guidelines](https://cpr.heart.org/-/media/CPR-Files/2025-documents-for-cpr-heart-edits-posting/Resources/2025-BLS-PI-Sheet-(1).pdf?sc_lang=en), so ask any provider which course version they teach." },
      { type: "h2", text: "Classroom or blended: both need hands-on skills" },
      { type: "p", text: "The AHA offers BLS as a full classroom course or as blended learning, which pairs the online HeartCode BLS portion with a hands-on skills session. Either way, you practice and prove your skills in person. Many employers and nursing programs reject cards earned entirely online, and the Pitt policy above is one example. DRZ offers BLS in the classroom (about 3 to 4 hours) and as a blended option that shortens your time in the room." },
      { type: "h2", text: "How long BLS lasts and when to renew" },
      { type: "p", text: `An AHA BLS card is [valid for two years](${AHA_BLS}). Book your renewal a month or two before it expires so a full shift schedule does not push you past the date. If your card has already lapsed, ask the training center whether it offers a renewal class or requires the full course, because policies vary.` },
      { type: "h2", text: "Does BLS count toward California RN continuing education?" },
      { type: "p", text: "Don't assume it does. California RNs need 30 contact hours of continuing education to renew. The BRN's [continuing education provider page](https://rn.ca.gov/applicants/cep-lic.shtml) lists basic CPR and BLS courses as unacceptable content, and it lists CPR and BLS instructor courses as acceptable. The AHA says CE credit may be available for some course options, but that does not mean the BRN accepts it for your license. Check with the Board before you count any hours." },
      { type: "h2", text: "BLS for nurses in Los Angeles County" },
      { type: "p", text: "DRZ Emergency Response Training teaches official AHA BLS Provider classes across Los Angeles County and neighboring counties. You complete a hands-on skills session with an AHA-certified instructor, and you receive an AHA course completion card when you pass. Clinics, dental offices and home-health teams can book onsite training for up to 18 people in a day, and we bring the manikins and AED trainers." },
      {
        type: "ul",
        items: [
          "See the [BLS Provider course](/courses/bls) and the [class schedule](/schedule)",
          "Ask about [onsite group training](/group-training) for your team",
          "Not sure which course your employer wants? Send us the requirement through the [contact page](/contact) or call [(626) 786-3632](tel:+16267863632), and we will confirm the match",
        ],
      },
    ],
    faqs: [
      { q: "Do nurses need BLS or just CPR?", a: "Nurses should take the AHA BLS Provider course. A general CPR or Heartsaver card does not cover the healthcare-provider skills that hospitals and nursing programs ask for, and some programs reject it outright." },
      { q: "Is Heartsaver CPR accepted for nursing school?", a: "Usually not. Programs commonly name AHA BLS for Healthcare Providers, and some, such as the University of Pittsburgh School of Nursing, say they will not accept Heartsaver. Check your program handbook before you book." },
      { q: "Does the California BRN require BLS to renew my RN license?", a: "The BRN's published renewal requirements list 30 hours of continuing education, a fee, fingerprints and discipline reporting, and they do not mention a BLS card. Your employer or school will usually be the one that requires it. Confirm with the Board for your own situation." },
      { q: "How long is an AHA BLS card valid?", a: "Two years. Plan your renewal before the expiration date." },
      { q: "Can I take BLS completely online?", a: "The AHA's blended option puts the online lesson together with an in-person skills session. A card earned with no hands-on component is rejected by many employers and nursing programs." },
      { q: "Does BLS count as continuing education for my RN license?", a: "The BRN lists basic CPR and BLS courses as unacceptable for continuing education, so do not count them toward your 30 hours unless the Board confirms." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
