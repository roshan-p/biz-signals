# Signal catalog

## SLA watch

**Metric:** % tickets breaching SLA; mean time in "at risk" state.

**Logic:** Compare ticket age and priority against SLA hours (P1=4h, P2=8h, P3=24h). Flag `breach` or `at_risk` when >75% of budget elapsed.

## Account health

**Metric:** % accounts labeled healthy vs at_risk vs critical.

**Logic:** Score from login frequency, open critical tickets, and NPS band. Deterministic weights — easy to swap for ML later.

## Renewal risk

**Metric:** 90-day renewal pipeline with risk tier.

**Logic:** Drop in monthly active users vs prior period, plus support sentiment proxy (open P1 count).

## Production path

1. Replace JSON with Zendesk / HubSpot / product analytics webhooks.
2. Schedule nightly `demo:*` jobs or expose Nest HTTP controllers.
3. Alert Slack when any account hits `critical` or ticket hits `breach`.