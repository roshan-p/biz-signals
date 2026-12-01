import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { SlaWatchService } from "../sla-watch/sla-watch.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.get(SlaWatchService).run();
  await app.close();
}

void main();