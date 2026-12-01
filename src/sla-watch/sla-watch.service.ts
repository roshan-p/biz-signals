import { Injectable } from "@nestjs/common";
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Ticket = {
  id: string;
  subject: string;
  priority: "P1" | "P2" | "P3";
  ageHours: number;
  status: string;
};

type SlaVerdict = "ok" | "at_risk" | "breach";

const SLA_HOURS: Record<Ticket["priority"], number> = {
  P1: 4,
  P2: 8,
  P3: 24,
};

@Injectable()
export class SlaWatchService {
  loadTickets(): Ticket[] {
    const path = join(__dirname, "../../data/tickets.json");
    return JSON.parse(readFileSync(path, "utf8")) as Ticket[];
  }

  verdict(t: Ticket): SlaVerdict {
    const budget = SLA_HOURS[t.priority];
    const used = t.ageHours / budget;
    if (used >= 1) return "breach";
    if (used >= 0.75) return "at_risk";
    return "ok";
  }

  run(): void {
    console.log("SLA watch — pain: silent breaches until customers escalate\n");
    for (const t of this.loadTickets()) {
      const v = this.verdict(t);
      const budget = SLA_HOURS[t.priority];
      const tag = v === "breach" ? "!!" : v === "at_risk" ? "!" : " ";
      console.log(
        `  ${tag} ${t.id} ${t.priority} ${t.ageHours}h / ${budget}h — ${v.toUpperCase()} — ${t.subject}`,
      );
    }
  }
}