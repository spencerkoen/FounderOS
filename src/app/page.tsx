import { getDemoHomeBrief } from "@/server/home-brief";

export default function HomePage() {
  const brief = getDemoHomeBrief();

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-800 bg-panel p-5">
        <h2 className="text-xl font-semibold">Daily Merchant Brief</h2>
        <p className="mt-1 text-sm text-slate-400">Generated from Shopify events + internal activity timeline.</p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm">
          {brief.priorities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Revenue Risks" items={brief.revenueRisks} />
        <Card title="Ops Risks" items={brief.opsRisks} />
        <Card title="Cash Watch" items={brief.cashSignals} />
      </div>

      <section className="rounded-xl border border-slate-800 bg-panel p-5">
        <h3 className="text-lg font-semibold">Milestone 1 Status</h3>
        <p className="mt-2 text-sm text-slate-300">
          App shell, workspace role model, webhook endpoint, and event logging foundations are in place.
        </p>
      </section>
    </div>
  );
}

function Card({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-xl border border-slate-800 bg-panel p-4">
      <h3 className="font-medium">{title}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
