---
title: Fleet telemetry extraction on Databricks
summary: A Python package, run as a Databricks job, that extracts telemetry from thousands of vehicles to partitioned Parquet, with built-in data quality checks.
category: work
skills: [Python, Databricks, Parquet, Data quality]
cover: partitions
order: 2
isDraft: true
---

## Problem

Fleet analytics and model development across several projects require telemetry with a consistent data layout, file naming and set of metrics.

## Approach

I designed and built a single extraction system for vehicle telemetry. It is packaged as a Python wheel, runs as a Databricks job and writes Parquet files partitioned by vehicle. Data quality checks are built into the extraction.

## Outcome

The system covers telemetry from thousands of vehicles. It is one component of a wider upgrade of the internal data infrastructure, which reduced storage requirements and improved ingestion speed.
