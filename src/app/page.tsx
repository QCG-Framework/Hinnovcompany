import Link from "next/link";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Footer from "@/components/Footer";
import CopyButton from "@/components/CopyButton";

const CONTACT_EMAIL = "hinnovllc@gmail.com";
const INVESTOR_MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "H INNOV LLC — investor inquiry"
)}`;

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="glow">
        <Navbar />
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:px-8">
          <section id="top" className="relative flex flex-col gap-12 pt-10 sm:pt-16">
            <div className="pointer-events-none absolute -left-24 top-12 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-400/10" />
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-400/10" />
            <div className="flex flex-col gap-6 fade-in">
              <p className="text-xs uppercase tracking-[0.32em] text-neutral-500 dark:text-neutral-400">
                H INNOV LLC · Deep tech · Delaware, USA
              </p>
              <h1 className="text-balance text-4xl font-semibold leading-[1.08] text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl">
                Certification before autonomy.
              </h1>
              <p className="max-w-2xl text-base text-neutral-700 dark:text-neutral-300 sm:text-lg">
                We research Artificial General Intelligence (IAG) and industrialize a
                deterministic certification engine: evidence in, reproducible verdicts out —
                certify, refute, or abstain.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={INVESTOR_MAIL}
                  className="surface inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600"
                >
                  Investor inquiry
                </Link>
                <Link
                  href="https://www.florn.dev"
                  className="text-sm text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  Product: Florn →
                </Link>
              </div>
            </div>

            <div className="grid gap-3 border-t border-neutral-200/80 pt-8 dark:border-neutral-800 sm:grid-cols-3">
              {[
                { k: "Focus", v: "IAG research + certification systems" },
                { k: "Product", v: "Florn — live public interface" },
                { k: "Stance", v: "Abstain over false certainty" }
              ].map((item) => (
                <div key={item.k} className="fade-in-late">
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    {item.k}
                  </p>
                  <p className="mt-2 text-sm text-neutral-800 dark:text-neutral-200">{item.v}</p>
                </div>
              ))}
            </div>
          </section>

          <Section
            id="problem"
            title="The problem"
            subtitle="Autonomy is scaling faster than verifiable judgment."
          >
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div className="max-w-2xl space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                <p>
                  Modern AI systems can generate fluent answers at scale. What they rarely
                  provide is a decision that can be replayed, audited, and defended under fixed
                  rules when the stakes are operational, legal, or safety-critical.
                </p>
                <p>
                  Probabilistic confidence is not certification. A score that cannot be
                  reconstructed is not an institutional fact. As autonomous systems move closer
                  to real decisions, the missing layer is not more generation — it is
                  evidence-gated judgment.
                </p>
              </div>
              <ul className="surface space-y-4 rounded-2xl p-6 text-sm text-neutral-700 dark:text-neutral-300">
                {[
                  "Opaque model scores cannot be audited like a judgment.",
                  "False certainty compounds faster than human review can catch it.",
                  "Enterprises need outcomes they can replay under identical conditions."
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500/80" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section
            id="thesis"
            title="Thesis"
            subtitle="Build the certification layer before autonomy becomes institutional."
          >
            <div className="surface rounded-2xl p-6 sm:p-8">
              <p className="max-w-3xl text-base text-neutral-800 dark:text-neutral-200 sm:text-lg">
                The valuable unit is not a generated answer. It is a certified claim — rare,
                warranted, and reproducible. Our work sits at the intersection of IAG research
                and a production certification engine that treats abstention as a first-class
                outcome.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Evidence-gated",
                    body: "No certification without sufficient warrant."
                  },
                  {
                    title: "Rule-bound",
                    body: "Verdicts follow fixed criteria, not prompt mood."
                  },
                  {
                    title: "Operator-grade",
                    body: "Built for institutional use, not demo theatre."
                  }
                ].map((item) => (
                  <div key={item.title}>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section
            id="research"
            title="Research agenda"
            subtitle="Public lines of inquiry. Methods and internals remain proprietary."
          >
            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "IAG foundations",
                  body: "Long-horizon research on autonomous systems that reason from evidence rather than from probabilistic fluency alone."
                },
                {
                  title: "Deterministic certification",
                  body: "Engines that produce reproducible, auditable verdicts under fixed rules — not opaque model scores."
                },
                {
                  title: "Epistemic discipline",
                  body: "Certification is valuable only when rare and warranted. Abstention protects the meaning of a certified claim."
                }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="engine"
            title="The engine"
            subtitle="What can be stated publicly about the system in production."
          >
            <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
                <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                  <p>
                    The engine examines structured data, identifies candidate relations, and
                    returns decisions that can be replayed under the same inputs and the same
                    rules.
                  </p>
                  <p>
                    Public outcomes are limited to certified, refuted, or abstained judgments.
                    We do not optimize for the volume of certifications. We optimize for the
                    ontological value of a certified claim.
                  </p>
                </div>
                <dl className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      term: "Reproducible",
                      def: "Same evidence, same rules, same verdict."
                    },
                    {
                      term: "Auditable",
                      def: "Decisions can be inspected against stated criteria."
                    },
                    {
                      term: "Conservative",
                      def: "When proof fails, the engine abstains."
                    }
                  ].map((item) => (
                    <div key={item.term}>
                      <dt className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                        {item.term}
                      </dt>
                      <dd className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                        {item.def}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="surface rounded-2xl p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                  Public verdicts
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  {[
                    { label: "Certified", body: "Warranted under the applicable rules." },
                    { label: "Refuted", body: "Contradicted by the available evidence." },
                    { label: "Abstained", body: "Evidence insufficient for a claim." }
                  ].map((item) => (
                    <li key={item.label}>
                      <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                        {item.label}
                      </p>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-400">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          <Section
            id="product"
            title="Product"
            subtitle="Florn is the public interface of the certification engine."
          >
            <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl space-y-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Live
                  </p>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    Florn
                  </h3>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                    Operators upload structured data and receive deterministic certification
                    outcomes. Built for environments where a wrong certification is worse than
                    silence.
                  </p>
                </div>
                <Link
                  href="https://www.florn.dev"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-neutral-700 transition hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                >
                  www.florn.dev →
                </Link>
              </div>
              <div className="grid gap-4 border-t border-neutral-200/80 pt-6 dark:border-neutral-800 sm:grid-cols-3">
                {[
                  "Deterministic decision path",
                  "Evidence-bound outcomes",
                  "No generative speculation as authority"
                ].map((line) => (
                  <p key={line} className="text-sm text-neutral-600 dark:text-neutral-400">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </Section>

          <Section
            id="market"
            title="Where it applies"
            subtitle="B2B contexts where a certified claim must survive scrutiny."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Operational decision systems",
                  body: "Environments where an automated relation or cause claim must be replayable before it enters a process."
                },
                {
                  title: "Audit & compliance-adjacent workflows",
                  body: "Teams that need judgment artifacts stronger than a model score and weaker than a human legal opinion."
                },
                {
                  title: "Research & industrial data programs",
                  body: "Organizations that already hold structured evidence and need certification discipline on top of it."
                },
                {
                  title: "Autonomy under constraint",
                  body: "Any path toward higher autonomy that cannot afford silent false positives."
                }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="signals"
            title="Public signals"
            subtitle="Only what can be stated without disclosing proprietary methods."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Live product",
                  body: "Florn is publicly accessible as the product surface of the engine."
                },
                {
                  title: "Research program",
                  body: "Active IAG and certification research under H INNOV LLC."
                },
                {
                  title: "Production stance",
                  body: "Engineered for conservative certification, not benchmark theatre."
                },
                {
                  title: "Disclosure boundary",
                  body: "Core methods remain closed. Serious diligence under NDA."
                }
              ].map((item) => (
                <div key={item.title} className="surface rounded-2xl p-5">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="about"
            title="Company"
            subtitle="Founder-led deep-tech operator. Delaware, United States."
          >
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="max-w-3xl space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
                <p>
                  H INNOV LLC builds and operates deterministic certification systems while
                  advancing a proprietary IAG research program. The company is intentionally
                  concentrated: research depth, product ownership, and long-term control of the
                  certification stack.
                </p>
                <p>
                  We do not publish core methods, certification law, or implementation detail.
                  Public communication covers principles, product access, and direct contact.
                  Deeper materials are shared selectively with qualified counterparties.
                </p>
              </div>
              <div className="surface rounded-2xl p-6">
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                  Entity
                </p>
                <dl className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">Legal name</dt>
                    <dd className="mt-1 font-medium text-neutral-900 dark:text-neutral-100">
                      H INNOV LLC
                    </dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">Jurisdiction</dt>
                    <dd className="mt-1">Delaware, United States</dd>
                  </div>
                  <div>
                    <dt className="text-neutral-500 dark:text-neutral-400">Address</dt>
                    <dd className="mt-1">8 The Green, Dover, DE 19901</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Section>

          <Section
            id="contact"
            title="Contact"
            subtitle="Investors, enterprise, research, and press."
          >
            <div className="surface flex flex-col gap-6 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Direct
                  </p>
                  <Link
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-2 block text-lg font-medium text-neutral-900 hover:text-neutral-950 dark:text-neutral-100 dark:hover:text-neutral-200"
                  >
                    {CONTACT_EMAIL}
                  </Link>
                  <p className="mt-2 max-w-xl text-sm text-neutral-600 dark:text-neutral-400">
                    For fundraising diligence: request an intro call. Technical internals are
                    discussed only under appropriate confidentiality.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <CopyButton value={CONTACT_EMAIL} />
                  <Link
                    href={INVESTOR_MAIL}
                    className="surface inline-flex items-center rounded-full px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600"
                  >
                    Email investors desk
                  </Link>
                </div>
              </div>
              <div className="grid gap-4 border-t border-neutral-200/80 pt-6 text-sm dark:border-neutral-800 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Phone
                  </p>
                  <Link
                    href="tel:+13024120346"
                    className="mt-2 inline-block text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                  >
                    +1 302 412 0346
                  </Link>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Address
                  </p>
                  <p className="mt-2 text-neutral-700 dark:text-neutral-300">
                    8 The Green, Dover, DE 19901, USA
                  </p>
                </div>
              </div>
            </div>
          </Section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
