import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Account = {
  id: string;
  name: string;
  loginsLast30d: number;
  openP1: number;
  nps: number;
  renewalInDays: number;
  mauThisMonth: number;
  mauLastMonth: number;
};

type HealthBand = "healthy" | "watch" | "at_risk" | "critical";

@Injectable()
export class HealthScoreService {
  loadAccounts(): Account[] {
    const path = join(__dirname, "../../data/accounts.json");
    return JSON.parse(readFileSync(path, "utf8")) as Account[];
  }

  score(a: Account): { points: number; band: HealthBand } {
    let points = 50;
    if (a.loginsLast30d >= 200) points += 20;
    else if (a.loginsLast30d < 80) points -= 25;
    if (a.openP1 > 0) points -= 15 * a.openP1;
    if (a.nps >= 8) points += 15;
    else if (a.nps <= 5) points -= 20;
    const mauDelta = (a.mauThisMonth - a.mauLastMonth) / Math.max(1, a.mauLastMonth);
    if (mauDelta < -0.2) points -= 25;
    else if (mauDelta > 0.05) points += 10;
    points = Math.max(0, Math.min(100, points));
    let band: HealthBand = "healthy";
    if (points < 35) band = "critical";
    else if (points < 50) band = "at_risk";
    else if (points < 65) band = "watch";
    return { points, band };
  }

  run(): void {
    console.log("Account health — pain: churn surprises at renewal time\n");
    for (const a of this.loadAccounts()) {
      const { points, band } = this.score(a);
      console.log(`  ${a.id} (${a.name}): score ${points} — ${band.toUpperCase()} — renew in ${a.renewalInDays}d`);
    }
  }
}