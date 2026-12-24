---
title: Predictive maintenance for a vehicle fleet
summary: Telemetry from a vehicle fleet, used to spot vehicles that stop behaving as expected.
category: work
skills: [Python, Databricks, PySpark, SQL, Neural networks]
cover: fleet
order: 1
---

## Problem

Each vehicle records many signals, and across a fleet that becomes a large volume of data. The task is to find the vehicles whose behavior is no longer normal.

## Approach

Models estimate the value a signal should have, and the estimate is compared with the value measured on the vehicle. A large difference between the two points to an anomaly. The models include neural networks and autoencoders, and were developed with powertrain engineers who know the physics behind the signals.

On Databricks, the telemetry is analyzed together with maintenance records and warranty claims to support product and business decisions.

## Outcome

An internal framework that validates diagnostic algorithms automatically shortened validation time across the team. Changes to the local data infrastructure reduced storage requirements.

To write: figures that can be shared publicly.
