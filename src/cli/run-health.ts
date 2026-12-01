import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { HealthScoreService } from "../health-score/health-score.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.get(HealthScoreService).run();
  await app.close();
}

void main();