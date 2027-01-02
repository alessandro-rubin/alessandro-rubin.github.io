---
title: LLM agent for simulated options trading
summary: An agent that proposes options trades on a paper account, and feeds the outcome of past trades back into its prompts.
category: personal
skills: [Python, LLM agents, LLM evaluation, MCP, FastAPI, SQLite, Streamlit]
cover: forecast
repoUrl: https://github.com/alessandro-rubin/magpie
isDraft: true
order: 2
---

## Problem

An LLM can argue for almost any trade, so its recommendations have to be measured. Each one needs to be stored with its context and prompt version, then linked to the outcome of the trade.

Options make execution harder. A strategy can have up to four legs, and one wrong strike or expiry changes the risk of the whole position.

## Approach

The agent, called magpie, scans a watchlist at regular intervals. For each symbol it builds a context from the options chain, the implied volatility and a market regime based on the VIX and the trend of the S&P 500. A model from Anthropic or Groq returns a structured recommendation: strategy, legs, confidence and reasoning.

The prices in the answer are not used for execution. Each leg is matched to a quoted contract, and the entry price and the maximum loss are computed from the quotes. If a leg is malformed or has no quote, the trade is discarded.

Limits on position size and daily loss are checked next. By default every order waits for human approval, with an optional exception for small trades that pass.

When a position closes, its profit or loss marks the recommendation as right or wrong. Recent win rates, trading rules and notes are then added to the next prompts, and a dashboard compares accuracy across prompt versions. An MCP server exposes the same journal, rules and context to an AI assistant.

The evaluation has two benchmarks: the options market and a mechanical strategy. For each symbol, the LLM forecasts the probability of a close above three strikes at expiry. The forecasts are scored with the Brier skill score against the market-implied probabilities, which are derived from a fitted implied volatility curve and withheld from the prompt. Confidence intervals are bootstrapped over forecast dates, because forecasts issued on the same day are not independent. The proposed trades are simulated alongside weekly iron condors, under the same fill model and exit rules, and compared on return on risk.

Only forward data is used, since a backtest would be exposed to training data leakage. The minimum sample was fixed in advance: 60 forecast dates, and 30 trades per strategy.

## Outcome

The pipeline runs end to end on an Alpaca paper account, from the market scan to the closed trade. Automated tests cover the parsing of the answers, the matching of the legs, the risk checks and the feedback loop.

The agent is still under testing, so there are no accuracy results to report yet.
