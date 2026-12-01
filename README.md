# Biz Signals

**NestJS** playbooks for **early warning** before customers churn, SLAs slip, or renewals fail. Each signal ships as a Nest module with a CLI runner and sample JSON — no paid APIs required.

Companion idea to [painpoint-ai](https://github.com/roshan-p/painpoint-ai) (reactive pain points); **biz-signals** is proactive risk detection.

## Signals

| Stakeholder | Pain | Module | Command |
|-------------|------|--------|---------|
| Support lead | Tickets breach SLA without anyone noticing in time | `SlaWatchModule` | `npm run demo:sla` |
| Customer success | At-risk accounts surface too late in the quarter | `HealthScoreModule` | `npm run demo:health` |
| Sales / CS | Renewals slip when usage quietly drops | `RenewalRiskModule` | `npm run demo:renewal` |

## Quick start

```bash
npm install
npm run demo:all
```

Requires **Node 20+**.

## Layout

```
src/
  app.module.ts
  sla-watch/
  health-score/
  renewal-risk/
  cli/
data/
  tickets.json
  accounts.json
```

## License

MIT