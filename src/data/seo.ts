// SEO <title> and meta description for every indexable page, keyed by URL path.
// Edit page metadata here. Guidelines used:
//   - title: aim for 60 characters or fewer (Google truncates at ~580px), main
//     keyword first, brand last
//   - description: about 140–155 characters, plain sentence(s) with a reason to
//     click; it is not a ranking factor but drives click-through
//   - local intent pages name "Cagayan de Oro" (or "CDO" where space is tight)
import { routes } from './site';

export type PageSeo = { title: string; description: string };

export const seo: Record<string, PageSeo> = {
  [routes.home]: {
    title: 'Pediatrician & Neonatologist Cagayan de Oro | Dr. Vira Bolok',
    description: 'Board-certified pediatrician and neonatologist Dr. Vira Bolok cares for newborns and children at CUMC and Maria Reyna–XU Hospital in Cagayan de Oro.',
  },
  [routes.about]: {
    title: 'About Dr. Vira Bolok, MD | Pediatrician in Cagayan de Oro',
    description: 'Meet Dr. Viraliza June Abejuela Bolok, a board-certified pediatrician with a sub-specialty in neonatology, caring for Cagayan de Oro families since 2014.',
  },
  [routes.services]: {
    title: 'Pediatric & Newborn Care Services | Dr. Vira Bolok, CDO',
    description: 'Newborn care, NICU follow-up, well-baby checkups, vaccinations and treatment for childhood illnesses with Dr. Vira Bolok in Cagayan de Oro. Book online.',
  },
  [routes.svcNewborn]: {
    title: 'Newborn & Neonatal Care in Cagayan de Oro | Dr. Vira Bolok',
    description: 'Expert care from your baby’s first day, including premature and high-risk newborns, from board-certified neonatologist Dr. Vira Bolok in Cagayan de Oro.',
  },
  [routes.svcWellBaby]: {
    title: 'Well-Baby Checkups & Growth Monitoring | Dr. Vira Bolok',
    description: 'Regular checkups tracking your child’s weight, height and developmental milestones, plus feeding and sleep advice, from Dr. Vira Bolok in Cagayan de Oro.',
  },
  [routes.svcVaccines]: {
    title: 'Child Vaccinations in Cagayan de Oro | Dr. Vira Bolok',
    description: 'Complete childhood immunizations, vaccine schedule reviews and catch-up plans for babies and kids, from pediatrician Dr. Vira Bolok in Cagayan de Oro.',
  },
  [routes.svcIllnesses]: {
    title: 'Childhood Illness & Fever Care in CDO | Dr. Vira Bolok',
    description: 'Fever, coughs, colds and common infections: careful diagnosis, treatment and clear home-care advice for your child from Dr. Vira Bolok in Cagayan de Oro.',
  },
  [routes.svcHighRisk]: {
    title: 'NICU & High-Risk Infant Follow-up | Dr. Vira Bolok, CDO',
    description: 'Specialized follow-up for premature babies and NICU graduates, closely tracking growth and development, from neonatologist Dr. Vira Bolok in Cagayan de Oro.',
  },
  [routes.book]: {
    title: 'Book a Pediatrician in Cagayan de Oro | Dr. Vira Bolok',
    description: 'Book online with Dr. Vira Bolok at Capitol University Medical Center or Maria Reyna–XU Hospital. Pick a clinic, see open times and request your slot.',
  },
  [routes.faq]: {
    title: 'Pediatric Clinic FAQs | Dr. Vira Bolok, Cagayan de Oro',
    description: 'Walk-ins, what to bring, newborn first visits, vaccines and NICU follow-up: answers to the questions parents ask most before visiting Dr. Vira Bolok.',
  },
  [routes.blog]: {
    title: 'Child Health Tips for Parents | Dr. Vira Bolok Blog',
    description: 'Practical guides for parents from a pediatrician: your baby’s vaccination schedule, first-year milestones, and when a child’s fever needs a doctor.',
  },
  [routes.contact]: {
    title: 'Contact Dr. Vira Bolok | Pediatric Clinics in Cagayan de Oro',
    description: 'Call or text the clinic: CUMC 0927 428 6149 or Maria Reyna–XU 0935 289 4650. Clinic hours, addresses and directions for Dr. Vira Bolok’s clinics.',
  },
  [routes.postVaccines]: {
    title: 'Baby & Infant Vaccine Schedule: A Simple Guide | Dr. Vira',
    description: 'Confused by your newborn’s vaccine schedule? A pediatrician explains which shots babies get and when, common side effects, and catching up on missed doses.',
  },
  [routes.postFever]: {
    title: 'When Does a Child’s Fever Need a Doctor? | Dr. Vira Bolok',
    description: 'Most fevers can be managed at home. Learn the warning signs, like high fever, lethargy or dehydration, that mean your child should see a pediatrician.',
  },
  [routes.postMilestones]: {
    title: 'Baby Milestones: Your Child’s First Year | Dr. Vira Bolok',
    description: 'From tummy time to first steps: a month-by-month guide to your baby’s first-year milestones, and when to mention a possible delay to your pediatrician.',
  },
};

/** Look up SEO metadata for a route; fails the build if a page is missing. */
export function seoFor(path: string): PageSeo {
  const entry = seo[path];
  if (!entry) throw new Error(`Missing SEO title/description for ${path} in src/data/seo.ts`);
  return entry;
}
