import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Account = {
  id: string;
  name: string;
  renewalInDays: number;
  mauThisMonth: number;
  mauLastMonth: number;
  openP1: number;
  nps: number;
};

type RenewalTier = "low" | "medium" | "high";

@Injectable()
export class RenewalRiskService {
  loadAccounts(): Account[] {
    const path = join(__dirname, "../../data/accounts.json");
    return JSON.parse(readFileSync(path, "utf8")) as Account[];
  }

  tier(a: Account): { tier: RenewalTier; reasons: string[] } {
    const reasons: string[] = [];
    let risk = 0;
    if (a.renewalInDays <= 60) {
      risk += 1;
      reasons.push(`Renewal in ${a.renewalInDays} days`);
    }
    const drop = (a.mauLastMonth - a.mauThisMonth) / Math.max(1, a.mauLastMonth);
    if (drop >= 0.25) {
      risk += 2;
      reasons.push(`MAU down ${Math.round(drop * 100)}%`);
    }
    if (a.openP1 > 0) {
      risk += 1;
      reasons.push(`${a.openP1} open P1 ticket(s)`);
    }
    if (a.nps <= 6) {
      risk += 1;
      reasons.push(`NPS ${a.nps}`);
    }
    let tier: RenewalTier = "low";
    if (risk >= 4) tier = "high";
    else if (risk >= 2) tier = "medium";
    return { tier, reasons };
  }

  run(): void {
    console.log("Renewal risk — pain: save-the-deal starts the week before contract end\n");
    const soon = this.loadAccounts()
      .filter((a) => a.renewalInDays <= 90)
      .sort((a, b) => a.renewalInDays - b.renewalInDays);
    for (const a of soon) {
      const { tier, reasons } = this.tier(a);
      const why = reasons.length ? reasons.join("; ") : "No flags";
      console.log(`  ${a.id}: ${tier.toUpperCase()} risk (renew ${a.renewalInDays}d) — ${why}`);
    }
  }
}