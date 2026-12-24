---
title: subreddit-lens
summary: A Python package that shows when the users of a subreddit are active and who replies to whom.
category: personal
skills: [Python, DuckDB, NetworkX, Kernel density estimation, MCP]
cover: network
repoUrl: https://github.com/alessandro-rubin/subreddit-lens
isDraft: false
order: 1
---

## Problem

Public archives store Reddit comments as compressed files, one record per comment. The raw records do not show at a glance when a community is active, or who talks to whom.

## Approach

The package, subreddit-lens, converts an archive to Parquet in fixed-size chunks, so memory use does not grow with the size of the archive.

Posting habits are estimated with a kernel density that wraps around midnight. Users are then compared by the Jensen-Shannon distance between their daily patterns. Replies become a weighted graph of users, ranked with PageRank.

The data can be explored from Python, from the command line or with SQL. A read-only MCP server lets an AI assistant answer questions about it.

I chose the algorithms and outlined the structure of the package. Claude, an AI assistant, did the software engineering and the MCP integration.

## Outcome

Version 0.1.0 is an alpha release, published on [PyPI](https://pypi.org/project/subreddit-lens/). Linting, strict type checks and tests run on GitHub Actions for every pull request.
