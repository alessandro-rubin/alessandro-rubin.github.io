---
title: Neural networks on constrained hardware
summary: Diagnostic and prognostic models that run on board vehicles and satellites, within real-time and memory limits.
category: work
skills: [Neural networks, MATLAB, Embedded Coder, On-board deployment]
cover: steps
order: 3
isDraft: false
---

## Problem

On board a vehicle or a satellite, inference has to run in real time and within a strict memory budget. A network designed on a workstation has neither constraint, so good offline accuracy does not make it deployable. The design problem is a trade-off between accuracy, latency and memory footprint.

## Approach

I develop and test diagnostic and prognostic neural networks for vehicle powertrains and satellite systems, through to on-board deployment. I use compact architectures, sized for the latency and memory limits of the target hardware.

The embedded code is generated with Embedded Coder. Equivalence tests then check that it reproduces the output of the original model.

## Outcome

My algorithms cover thousands of vehicles, running both on board and in the cloud. It is the same fleet as in the [predictive maintenance project](/projects/fleet-predictive-maintenance/).
