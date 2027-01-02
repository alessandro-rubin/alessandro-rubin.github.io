---
title: Predictive maintenance for vehicle fleets and satellite constellations
summary: I combine telemetry, maintenance records and engineering knowledge to spot anomalies before they lead to failures.
category: work
skills: [Python, Databricks, PySpark, SQL, Neural networks]
cover: fleet
order: 1
isDraft: false
---

## Problem

Each vehicle or satellite produces multivariate time series, and at fleet level the telemetry reaches billions of samples. The problem breaks down into three tasks: anomaly detection, root cause identification and time-to-failure estimation.

Confirmed failures are few, and maintenance records and warranty claims are noisy labels: they can be incomplete, or dated later than the fault. Signals also vary with operating conditions and vehicle configuration, so a deviation is not necessarily a fault. At fleet scale, even a low false positive rate would produce too many alerts.

## Approach

I develop diagnostic and prognostic models with machine learning and deep learning. With so few reliable labels, most of them are unsupervised. They account for operating conditions and configuration, to separate faults from normal variation.

Anomaly detection is residual-based. Autoencoders and neural networks, including autoregressive models, estimate the expected value of each signal, and calibrated thresholds on the residuals flag anomalies.

On Databricks, I analyze the telemetry jointly with maintenance records and warranty claims, to support product and business decisions. I also developed a tool that automates the validation of the algorithms.

## Outcome

My algorithms are deployed on thousands of vehicles, with a precision above 90%: fewer than one alert in ten is a false positive. The work has revealed failures that were not covered before. The validation tool greatly shortened validation time and model iteration across the team.
