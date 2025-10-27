import { planSections } from "@/data/plan";
import { Section } from "@/components/Section";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-24 pt-20 text-slate-100 md:px-10">
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-storm-800/90 via-storm-600/40 to-storm-800/90 p-10 shadow-glow">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_55%)]" />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-storm-300">
              Project Blueprint
            </span>
            <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
              NimbusSense: Hyperlocal IoT Weather Intelligence Network
            </h1>
            <p className="mt-5 text-base leading-relaxed text-storm-200 md:text-lg">
              A full-stack execution plan for deploying a resilient IoT microclimate prediction system
              covering a 5–6 km radius. This blueprint spans ruggedized hardware, mesh networking, data
              engineering, machine learning, and operational readiness for production launch.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-white/5 p-6 text-sm text-storm-200">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-storm-300">Fact Sheet</p>
              <ul className="mt-2 space-y-1 text-sm">
                <li>Coverage Radius: 6 km</li>
                <li>Sensors: 45 nodes (pilot 20)</li>
                <li>Update Cadence: 60 sec telemetry</li>
                <li>Forecast Horizon: 90 minutes</li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-storm-300">Deployment Stack</p>
              <ul className="mt-2 space-y-1 text-sm">
                <li>Hardware: ESP32-S3, LoRaWAN, LTE-M</li>
                <li>Cloud: AWS IoT Core, Kinesis, Timestream</li>
                <li>ML: GNN + TFT ensemble, WRF-Lite</li>
                <li>Frontend: Next.js 14, Mapbox GL, Recharts</li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-storm-300">Primary Outcomes</p>
              <ul className="mt-2 space-y-1 text-sm">
                <li>85% precipitation precision</li>
                <li>&lt;15 s alert propagation</li>
                <li>98% network uptime</li>
                <li>Actionable dashboards & APIs</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 text-sm text-storm-200">
          <Link
            href="#plan"
            className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-medium text-white transition hover:bg-white/20"
          >
            View Execution Plan
          </Link>
          <Link
            href="#deliverables"
            className="rounded-full border border-white/10 px-4 py-2 font-medium text-storm-200 transition hover:border-white/30 hover:text-white"
          >
            Deliverables
          </Link>
        </div>
      </header>

      <section
        id="deliverables"
        className="mt-16 grid gap-6 rounded-3xl border border-white/10 bg-storm-800/70 p-10 shadow-glow md:grid-cols-3"
      >
        {[
          {
            title: "Hardware & Firmware",
            description: "Rugged sensor mesh with OTA updates, calibration workflows, and secure comms."
          },
          {
            title: "Data & ML Platform",
            description: "Cloud ingestion, feature store, automated training pipelines, and inference APIs."
          },
          {
            title: "Operations Suite",
            description: "Dashboard, alerting channels, devops playbooks, and customer enablement assets."
          }
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-white/5 bg-white/5 p-6 text-sm leading-relaxed text-storm-200"
          >
            <h3 className="text-lg font-semibold text-white">{card.title}</h3>
            <p className="mt-2 text-sm">{card.description}</p>
          </div>
        ))}
      </section>

      <section id="plan" className="mt-16 grid gap-10">
        {planSections.map((section, index) => (
          <Section
            key={section.title}
            eyebrow={section.eyebrow}
            title={section.title}
            description={section.description}
            index={index + 1}
          >
            {section.actions.map((action) => (
              <div key={action.title}>
                <h3 className="text-base font-semibold text-white">{action.title}</h3>
                <ul className="mt-2 space-y-1 text-sm text-storm-200/90">
                  {action.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        ))}
      </section>

      <footer className="mt-20 rounded-3xl border border-white/10 bg-storm-800/60 p-10 text-sm text-storm-200">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-storm-300">
              Launch Checklist
            </h4>
            <ul className="mt-3 space-y-2">
              <li>✅ Site survey & permitting complete</li>
              <li>✅ Pilot hardware batch certified</li>
              <li>⏳ Model validation on holdout set</li>
              <li>⏳ Ops runbooks rehearsal</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-storm-300">
              Collaboration Toolkit
            </h4>
            <ul className="mt-3 space-y-2">
              <li>Confluence playbooks & architecture diagrams</li>
              <li>Jira program board aligned with 3 tracks</li>
              <li>Notion knowledge base for field engineers</li>
              <li>FleetOps mobile app (Flutter) for maintenance</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-storm-300">
              Next Iterations
            </h4>
            <ul className="mt-3 space-y-2">
              <li>Integrate citizen weather stations with QC filters</li>
              <li>Deploy reinforcement learning for adaptive alert thresholds</li>
              <li>Add edge carbon footprint analytics</li>
              <li>Expand coverage to 12 km with mesh relays</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-storm-300">
          NimbusSense accelerates community resilience with hyperlocal weather intelligence and IoT-driven
          foresight.
        </p>
      </footer>
    </main>
  );
}
