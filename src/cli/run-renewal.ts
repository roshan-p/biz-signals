import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "../app.module";
import { RenewalRiskService } from "../renewal-risk/renewal-risk.service";

async function main() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.get(RenewalRiskService).run();
  await app.close();
}

void main();