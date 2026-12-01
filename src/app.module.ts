import { Module } from "@nestjs/common";
import { HealthScoreModule } from "./health-score/health-score.module";
import { RenewalRiskModule } from "./renewal-risk/renewal-risk.module";
import { SlaWatchModule } from "./sla-watch/sla-watch.module";

@Module({
  imports: [SlaWatchModule, HealthScoreModule, RenewalRiskModule],
})
export class AppModule {}