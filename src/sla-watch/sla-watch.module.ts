import { Module } from "@nestjs/common";
import { SlaWatchService } from "./sla-watch.service";

@Module({
  providers: [SlaWatchService],
  exports: [SlaWatchService],
})
export class SlaWatchModule {}