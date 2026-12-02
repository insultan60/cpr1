/**
 * SEO copy for the three course pages, from the SEO team's content docs
 * (2 December 2026, Semrush US data). CoursePage renders these blocks in the
 * order the docs set out:
 *
 *   hero → quick facts → intro → story → learn / who → formats + reserve →
 *   compare → FAQ → areas → other courses → call to action
 *
 * Text may hold [label](/path) links; CoursePage turns them into <Link>s.
 * Prices stay "Call for price" (see lib/courses.ts).
 */
import type { Faq } from "./faqs";

export type CourseSeo = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Small line under the H1. */
  subtitle?: string;
  heroText: string;
  heroAlt: string;
  introTitle: string;
  intro: string[];
  storyTitle: string;
  learnTitle: string;
  learnIntro: string;
  whoTitle: string;
  whoNote?: string;
  formatsTitle: string;
  formatsIntro: string;
  blended: string;
  onsite: string;
  reserveTitle: string;
  compareTitle: string;
  /** Either a paragraph… */
  compareText?: string;
  /** …or a list of [lead, rest] rows, with a closing note. */
  compareRows?: [string, string][];
  compareNote?: string;
  faqTitle: string;
  faqs: Faq[];
  areas: string;
  ctaTitle: string;
};

const f = (q: string, a: string): Faq => ({ q, a, topic: "Courses & Certification" });

const ONSITE_FAQ_A =
  "We bring the manikins, AED trainers and materials to your site and can train up to 18 people in a day across Los Angeles County and neighboring counties. Travel outside Los Angeles County may include a travel fee.";
const AHA_A =
  "Yes. Our instructor is certified through the American Heart Association, and every course we teach is an official AHA course. You receive an AHA course completion card when you pass.";

export const COURSE_SEO: Record<string, CourseSeo> = {
  bls: {
    metaTitle: "AHA BLS Certification Los Angeles | BLS Provider Class | DRZ",
    metaDescription:
      "AHA BLS certification in Los Angeles County for nurses, medical staff and students. Classroom, blended or onsite BLS Provider classes. Call for price.",
    h1: "AHA BLS Certification in Los Angeles County",
    subtitle: "BLS Provider (Basic Life Support) for healthcare providers",
    heroText:
      "The American Heart Association BLS course for nurses, medical staff and healthcare students. Practice high-quality CPR, AED use and bag-mask ventilation, alone and as part of a team.",
    heroAlt: "Healthcare students practicing CPR on manikins during an AHA BLS Provider class in Los Angeles County",
    introTitle: "BLS Provider Class for Healthcare Professionals",
    intro: [
      "Our AHA BLS certification class in Los Angeles County is the American Heart Association BLS Provider course, taught hands-on by an AHA-certified instructor. It is the AHA certified BLS card that employers and schools commonly ask nurses, medical staff and healthcare students for. If you are searching for BLS classes near you, we teach small groups so everyone practices on the manikins, and we also train at your clinic or workplace.",
      "You earn an official AHA BLS Provider card when you pass. Not sure BLS is the right course? Send us your employer or school requirement and we will confirm it before you book.",
    ],
    storyTitle: "Why BLS Matters",
    learnTitle: "What You Learn in Our AHA BLS Training",
    learnIntro: "The class combines AHA video instruction, hands-on practice on manikins and AED trainers, and a skills test.",
    whoTitle: "Who Needs BLS Certification",
    whoNote:
      "BLS is the standard course for healthcare providers. If you work outside healthcare, you may need [Heartsaver CPR, First Aid & AED](/courses/heartsaver-cpr-first-aid-aed) instead.",
    formatsTitle: "BLS Classes: Classroom, Blended or Onsite",
    formatsIntro: "All three end with the same hands-on skills test and the same AHA BLS Provider card.",
    blended: "Finish the AHA online portion first, then attend a shorter in-person BLS skills session with us.",
    onsite:
      "We bring the manikins, AED trainers and supplies and train your clinic, office or school team at your location. Up to 18 people a day.",
    reserveTitle: "Reserve Your BLS Seat",
    compareTitle: "BLS vs CPR: Which Class Do You Need?",
    compareText:
      "BLS is for healthcare providers. It covers team-based CPR, bag-mask ventilation and advanced airway basics for professional settings. CPR and AED classes for workplaces, teachers and the public, such as [Heartsaver](/courses/heartsaver-cpr-first-aid-aed), cover the essentials without the healthcare provider skills. If your job or school says \"BLS,\" take this course. If it says \"CPR and first aid,\" Heartsaver is usually the right class.",
    faqTitle: "BLS Certification FAQ",
    faqs: [
      f("How long is AHA BLS certification valid?", "Your AHA BLS Provider card is valid for two years. We recommend booking your BLS renewal a month or two before your card expires so you stay current."),
      f("How long is the BLS class?", "About 3 to 4 hours. In the blended format you complete the AHA online portion first, then attend a shorter in-person skills session."),
      f("Is this an official AHA BLS Provider class?", AHA_A),
      f("What is the difference between BLS and CPR?", "BLS is the AHA course for healthcare providers and includes team-based CPR and bag-mask ventilation. CPR and AED classes for the public cover the basics for workplaces and everyday emergencies."),
      f("I am a nursing student. Do I need BLS?", "Most nursing and healthcare programs require a current BLS Provider card before clinical work. Check with your school, or send us the requirement and we will confirm."),
      f("Can you teach BLS at our clinic or office?", `Yes. ${ONSITE_FAQ_A.replace("the manikins, AED trainers and materials to your site and", "everything needed and")}`),
    ],
    areas:
      "We teach AHA BLS certification classes for students in Los Angeles, Pasadena, Glendale, Burbank, Long Beach, Torrance and across Los Angeles County, and travel to Orange, Ventura, San Bernardino and Riverside counties.",
    ctaTitle: "Ready to Get Your AHA BLS Card?",
  },

  "heartsaver-cpr-first-aid-aed": {
    metaTitle: "CPR & First Aid Class Los Angeles | AHA Heartsaver | DRZ",
    metaDescription:
      "AHA Heartsaver CPR, First Aid and AED classes in Los Angeles County. First aid and CPR training in the classroom, blended or onsite. Call for price.",
    h1: "Heartsaver CPR, First Aid & AED Training in Los Angeles",
    heroText:
      "Our most popular course. Learn to recognize an emergency, give CPR and use an AED on adults, children and infants, and handle the first aid problems that happen at work and at home. Taught hands-on by an AHA-certified instructor.",
    heroAlt: "Student practicing chest compressions on a CPR manikin next to a training AED in a Heartsaver class in Los Angeles County",
    introTitle: "First Aid and CPR Training for Work and Everyday Emergencies",
    intro: [
      "Our AHA Heartsaver CPR, First Aid and AED class is first aid and CPR training in Los Angeles County for people who need a card for work, school or volunteering, and for anyone who wants to be ready at home. You learn CPR and AED use for adults, children and infants, plus first aid for the emergencies that happen every day, in a small hands-on class taught by an AHA-certified instructor.",
      "Looking for first aid and CPR classes near you? Choose a classroom class, a blended class, or have us bring the Heartsaver CPR AED training to your workplace. Everyone practices on the manikins and AED trainers, and you receive an official AHA Heartsaver card when you pass.",
      "Not sure Heartsaver is the right class? Healthcare workers usually need [BLS](/courses/bls), and childcare providers usually take [Pediatric First Aid, CPR & AED](/courses/pediatric-first-aid-cpr-aed). Send us your employer or school requirement and we will confirm the right course before you book.",
    ],
    storyTitle: "Why CPR and First Aid Training Matters",
    learnTitle: "What You Learn in Our CPR and First Aid Class",
    learnIntro: "This CPR first aid training class combines AHA video instruction, hands-on practice and a skills test.",
    whoTitle: "Who Takes Heartsaver CPR and First Aid",
    formatsTitle: "Heartsaver Classes: Classroom, Blended or Onsite",
    formatsIntro: "All three end with the same hands-on skills test and the same AHA Heartsaver card.",
    blended: "Finish the AHA online portion first, then attend a shorter in-person skills session.",
    onsite: "We train your group at your workplace, up to 18 people in a day.",
    reserveTitle: "Reserve Your Heartsaver Seat",
    compareTitle: "Which First Aid and CPR Class Is Right for You?",
    compareRows: [
      ["Most workplaces:", "Heartsaver CPR, First Aid & AED is for workplaces, teachers, coaches, fitness professionals and the public."],
      ["Healthcare:", "Healthcare workers and students usually need [BLS Provider](/courses/bls)."],
      ["Children:", "Childcare providers, nannies and parents usually take [Pediatric First Aid, CPR & AED](/courses/pediatric-first-aid-cpr-aed)."],
    ],
    compareNote: "Your employer, school or licensing board decides the course you need. Send us the requirement and we will confirm it before you book.",
    faqTitle: "Heartsaver CPR and First Aid FAQ",
    faqs: [
      f("How long is the Heartsaver CPR, First Aid & AED class?", "About 4 to 6 hours. In the blended format you complete the AHA online portion first, then attend a shorter in-person skills session."),
      f("How long is first aid and CPR certification valid?", "Your AHA Heartsaver card is valid for two years. We recommend booking your renewal a month or two before it expires."),
      f("Is first aid the same as CPR?", "No. CPR is the emergency skill used when someone is not breathing normally and their heart has stopped. First aid covers other emergencies such as bleeding, burns, choking, allergic reactions and seizures. The Heartsaver class teaches both, plus AED use."),
      f("Does the class cover adults, children and infants?", "Yes. You learn CPR and AED use for adults, children and infants, along with first aid for both work and home."),
      f("Is this an official AHA course?", AHA_A),
      f("Can you teach first aid and CPR at our workplace?", `Yes. ${ONSITE_FAQ_A}`),
    ],
    areas:
      "We teach AHA Heartsaver CPR and first aid classes for students in Los Angeles, Pasadena, Glendale, Burbank, Long Beach, Torrance and across Los Angeles County, and travel to Orange, Ventura, San Bernardino and Riverside counties.",
    ctaTitle: "Ready to Get Your CPR and First Aid Card?",
  },

  "pediatric-first-aid-cpr-aed": {
    metaTitle: "Infant CPR & Pediatric First Aid Class Los Angeles | DRZ",
    metaDescription:
      "AHA Pediatric First Aid, CPR and AED class in Los Angeles County for childcare providers, nannies, babysitters and parents. Infant CPR. Call for price.",
    h1: "Pediatric First Aid, CPR & AED Class in Los Angeles",
    heroText:
      "Pediatric first aid, infant CPR and child CPR with AED training. Built for people who care for kids every day and want to know exactly what to do. Taught hands-on by an AHA-certified instructor.",
    heroAlt: "Infant CPR training manikin on a mat during a pediatric first aid class in Los Angeles County",
    introTitle: "Infant and Child CPR Training for Childcare Providers and Families",
    intro: [
      "Our AHA Pediatric First Aid, CPR and AED class is infant CPR and child first aid training in Los Angeles County. It is built for the people who care for kids every day, including childcare providers, daycare and preschool staff, teachers, nannies, babysitters, parents and grandparents. You practice infant CPR, child CPR and AED use hands-on in a small class taught by an AHA-certified instructor, and you earn an official AHA Pediatric First Aid CPR AED card when you pass.",
      "Looking for baby CPR classes or pediatric first aid and CPR classes near you? Choose a classroom class, a blended class with a shorter skills session, or have us teach your whole daycare or preschool team at your site.",
      "Not sure this is the right class? Workplaces and the general public often take [Heartsaver CPR, First Aid & AED](/courses/heartsaver-cpr-first-aid-aed), and healthcare workers take [BLS](/courses/bls). Send us your employer, school or licensing requirement and we will confirm the right course before you book.",
    ],
    storyTitle: "Why Pediatric First Aid and CPR Training Matters",
    learnTitle: "What You Learn in Our Infant and Child CPR Class",
    learnIntro: "The class combines AHA video instruction, hands-on practice on infant and child manikins and AED trainers, and a skills test.",
    whoTitle: "Who Takes Pediatric First Aid and CPR",
    formatsTitle: "Pediatric CPR and First Aid Classes: Classroom, Blended or Onsite",
    formatsIntro: "All three end with the same hands-on skills test and the same AHA Pediatric First Aid CPR AED card.",
    blended: "Finish the AHA online portion first, then attend a shorter in-person skills session.",
    onsite: "We train your group at your daycare, preschool or workplace, up to 18 people in a day.",
    reserveTitle: "Reserve Your Pediatric Class Seat",
    compareTitle: "Which Children's CPR Class Is Right for You?",
    compareRows: [
      ["Pediatric First Aid, CPR & AED:", "Choose this class if you care for infants and children every day and want first aid and CPR focused on kids."],
      ["Heartsaver CPR, First Aid & AED:", "Choose [Heartsaver](/courses/heartsaver-cpr-first-aid-aed) if you need a general workplace or community card that covers adults, children and infants."],
      ["BLS Provider:", "Healthcare workers and students usually need [BLS Provider](/courses/bls)."],
    ],
    compareNote:
      "Childcare providers are often asked to hold current pediatric first aid and CPR training. Check the requirement from your employer or licensing agency, or send it to us and we will confirm the right course.",
    faqTitle: "Pediatric First Aid and Infant CPR FAQ",
    faqs: [
      f("Who should take a pediatric first aid and CPR class?", "This class is for childcare providers, daycare and preschool staff, teachers, nannies, babysitters, parents, grandparents and anyone who cares for infants and children."),
      f("Is this a good infant CPR class for new parents?", "Yes. Parents and caregivers are welcome. You practice infant CPR and choking relief hands-on, and learn first aid for common childhood emergencies such as fever, burns and allergic reactions."),
      f("How long is the class and how long is the card valid?", "The class takes about 5 to 7 hours. Your AHA Pediatric First Aid CPR AED card is valid for two years. We recommend booking your renewal a month or two before it expires."),
      f("Does the class cover infants and newborns as well as children?", "Yes. You learn CPR, AED use and choking relief for infants and children, along with first aid for common childhood injuries and illnesses."),
      f("What is the difference between Pediatric and Heartsaver?", "Pediatric First Aid, CPR & AED focuses on infants and children. Heartsaver CPR, First Aid & AED covers adults, children and infants for workplaces and the general public."),
      f("Can you teach at our daycare or preschool?", `Yes. ${ONSITE_FAQ_A}`),
    ],
    areas:
      "We teach AHA infant CPR and pediatric first aid classes for families and childcare teams in Los Angeles, Pasadena, Glendale, Burbank, Long Beach, Torrance and across Los Angeles County, and travel to Orange, Ventura, San Bernardino and Riverside counties.",
    ctaTitle: "Ready to Get Your Pediatric CPR Card?",
  },
};
