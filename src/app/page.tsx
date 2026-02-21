import Link from "next/link";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Footer from "@/components/Footer";
import CopyButton from "@/components/CopyButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="glow">
        <Navbar />
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:px-8">
          <section id="top" className="relative flex flex-col gap-12 pt-10 sm:pt-16">
            <div className="pointer-events-none absolute -left-24 top-12 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-400/10" />
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-400/10" />
            <div className="flex flex-col gap-6 fade-in">
              <p className="text-xs uppercase tracking-[0.32em] text-neutral-500 dark:text-neutral-400">
                Holding company
              </p>
              <h1 className="text-balance text-4xl font-semibold leading-[1.08] text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl lg:text-7xl">
                Applied innovation, built to ship.
              </h1>
              <p className="max-w-2xl text-base text-neutral-700 dark:text-neutral-300 sm:text-lg">
                H INNOV LLC is a US-based holding company operating across industrial engineering,
                digital platforms, and autonomous intelligence systems.
              </p>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Asset-light • Operator-led • Long-term compounding
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                B2B-first • Evidence-driven • Long-term focus
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#contact"
                  className="surface inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-neutral-900 transition hover:border-neutral-300 dark:text-neutral-100 dark:hover:border-neutral-600"
                >
                  Contact
                </Link>
                <Link
                  href="#portfolio"
                  className="text-sm text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  View portfolio
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
              Focus areas
              <span className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Industrial systems",
                  body: "Operational performance, compliance, and durability."
                },
                {
                  title: "Digital platforms",
                  body: "Product foundations designed for scale and trust."
                },
                {
                  title: "Autonomous intelligence",
                  body: "Verified memory, safety, and real-world deployment."
                }
              ].map((item, index) => (
                <div
                  key={item.title}
                  className="surface rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-neutral-300/80 dark:hover:border-neutral-700"
                  style={{ transitionDelay: `${index * 40}ms` }}
                >
                  <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <Section
            id="vision"
            title="Vision"
            subtitle="Principles that guide portfolio selection and execution."
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Real-world impact",
                  body: "Measured outcomes in operations, safety, and efficiency."
                },
                {
                  title: "Systems thinking",
                  body: "End-to-end view across products, people, and governance."
                },
                {
                  title: "Execution over noise",
                  body: "Documentation, milestones, and accountable delivery."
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
            id="portfolio"
            title="Portfolio"
            subtitle="Active ventures and advisory lines with operational depth."
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Card
                label="Industrial"
                title="Floating Covers"
                body="Industrial water management solutions that reduce evaporation, control odors and improve operational efficiency."
              />
              <Card
                label="Digital platform"
                title="Froove"
                body="A real-world activity platform designed to turn time into value through safe, structured experiences."
                href="https://froove.app"
                actionLabel="Visit froove.app ->"
              />
              <Card
                label="Autonomy"
                title="IAG / Memory Harness"
                body="Research into IAG, memory, and truth certification for verifiable autonomy."
                href="#contact"
                actionLabel="Coming soon"
              />
              <Card
                label="Advisory"
                title="Corporate Structuring & Advisory"
                body="Practical advisory for cross-border setup and operations (US / EU), focused on execution and compliance."
                href="https://bridgelycorp.com/"
                actionLabel="Visit bridgelycorp.com ->"
              />
            </div>
          </Section>

          <Section
            id="about"
            title="About"
            subtitle="Small team, high standards, long-term ownership."
          >
            <div className="max-w-3xl space-y-4 text-sm text-neutral-700 dark:text-neutral-300 sm:text-base">
              <p>
                H INNOV LLC builds and supports ventures where engineering, product, and research
                meet. We invest time, capital, and technical leadership to help teams ship durable
                systems.
              </p>
              <p>
                We operate with a small-team, high-standards approach: measurable outcomes,
                documentation, and repeatable processes that compound over the long term.
              </p>
            </div>
          </Section>

          <Section id="contact" title="Contact" subtitle="Direct contact. No gatekeepers.">
            <div className="surface flex flex-col gap-4 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Email
                  </p>
                  <Link
                    href="mailto:hinnovcompamy@gmail.com"
                    className="text-lg font-medium text-neutral-900 hover:text-neutral-950 dark:text-neutral-100 dark:hover:text-neutral-200"
                  >
                    hinnovcompamy@gmail.com
                  </Link>
                </div>
                <CopyButton value="hinnovcompamy@gmail.com" />
              </div>
              <div className="grid gap-4 text-sm text-neutral-600 dark:text-neutral-400 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Phone
                  </p>
                  <Link
                    href="tel:+13024120346"
                    className="text-sm text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
                  >
                    +1 302 412 0346
                  </Link>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
                    Address
                  </p>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">
                    8 The Green, 19901 Dover (DE) USA
                  </p>
                </div>
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Partnerships • Enterprise • Press
              </p>
            </div>
          </Section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
