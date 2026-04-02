export type HomeBrief = {
  priorities: string[];
  revenueRisks: string[];
  opsRisks: string[];
  cashSignals: string[];
};

export function getDemoHomeBrief(): HomeBrief {
  return {
    priorities: [
      "Recover checkout #2001 ($89)",
      "Resolve delayed fulfillment for order #1001",
      "Approve replenishment task for Ethiopia Single-Origin"
    ],
    revenueRisks: ["1 high-value abandoned checkout > 12h"],
    opsRisks: ["2 SKUs projected to stock out in < 5 days"],
    cashSignals: ["$3.4k payout expected Friday; $2.7k obligations due Thursday"]
  };
}
