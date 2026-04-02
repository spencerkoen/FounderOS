import Link from "next/link";
import type { ReactNode } from "react";

const sections = [
  ["Home", "/"],
  ["Sales", "/sales"],
  ["Projects", "/projects"],
  ["Finance", "/finance"],
  ["Docs", "/docs"],
  ["Agents", "/agents"],
  ["Automations", "/automations"],
  ["Insights", "/insights"],
  ["Settings", "/settings"]
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-[220px_1fr]">
        <aside className="border-r border-slate-800 bg-panel p-4">
          <h1 className="mb-6 text-lg font-semibold">FounderOS</h1>
          <p className="mb-4 text-xs uppercase tracking-wide text-slate-400">Shopify Store</p>
          <p className="mb-6 rounded-md bg-slate-900 px-2 py-1 text-sm">northstar-coffee.myshopify.com</p>
          <nav className="space-y-1">
            {sections.map(([label, href]) => (
              <Link key={href} href={href} className="block rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-slate-800">
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="flex flex-col">
          <header className="flex items-center justify-between border-b border-slate-800 bg-panel/60 px-6 py-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Command Bar</p>
              <p className="text-sm text-slate-200">⌘K Create task · Review approvals · Open checkout queue</p>
            </div>
            <button className="rounded-md bg-cyan-300 px-3 py-2 text-sm font-medium text-slate-900">Quick Action</button>
          </header>
          <main className="flex-1 p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
