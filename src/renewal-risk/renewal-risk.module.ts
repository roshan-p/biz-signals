import { Module } from "@nestjs/common";
import { RenewalRiskService } from "./renewal-risk.service";

@Module({
  providers: [RenewalRiskService],
  exports: [RenewalRiskService],
})
export class RenewalRiskModule {}