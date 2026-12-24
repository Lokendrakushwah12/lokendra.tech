# harness

Makes Claude Code need less pushing. It plans before building, finishes and proves its work, hands bulk jobs to cheaper models, gets a second opinion on risky changes, and learns from what you keep correcting.

## Install

In a terminal:

```bash
claude plugin marketplace add Lokendrakushwah12/lokendra.tech
claude plugin install harness@lokendra
```

Start a new chat. To get improvements automatically, open `/plugin`, go to Marketplaces, pick `lokendra` and turn on auto-update. Otherwise run `claude plugin update harness@lokendra`.

It needs `python3`.

## What's inside

Every part is one file with [its own check](skills/harness-review/checks/README.md), so any part can be improved alone. An update replaces these files, so keep your own changes in `~/.claude/CLAUDE.md` and send shared ones as a pull request.

| Part | What it does |
|---|---|
| `rules.md` | working rules, loaded at the start of every chat |
| `agents/scout.md` | lookups and long reads, on Haiku |
| `agents/tester.md` | test runs and browser checks, on Sonnet |
| `agents/verifier.md` | tries to prove finished work wrong, on Opus |
| `hooks/no-stop-and-offer.py` | if a turn ends with "want me to run the tests?", sends Claude back once to do it. Stays quiet when the step is yours to approve, such as deploys, merges, pushes, deletes and messages |
| `skills/harness-review` | finds corrections you keep repeating and proposes up to 5 changes. Nothing changes until you approve |

For a weekly review, use a scheduled task in the Claude desktop app: "schedule /harness-review every Friday at 6pm". It has to run on your computer, because it reads your local chats.

## How it improves for everyone

```
your corrections -> your weekly review -> your own rules (private)
                                       -> a general fix -> pull request -> everyone's next update
```

The review reads your recent prompts in your own Claude chat, like anything else you show Claude. None of it goes into a pull request. If a change would help anyone, the review can offer a pull request with only the general rule and its check result, and it shows you the exact text first. A maintainer reads every change, because these rules load into other people's chats.

A good pull request changes one part, raises the version, shows its check before and after, and removes a rule when it adds one.

## Your own preferences

Put them in `~/.claude/CLAUDE.md`. They win over these rules in your chats. `scout` and `tester` skip that file to stay cheap, so give them anything they need in the request.

`tester` can use the desktop app's built-in browser and Claude in Chrome. For another browser tool, use a normal helper.

## Borrowed ideas

Written from scratch, with ideas from these MIT-licensed projects: testing a task without the rule first, and capping review rounds, from [superpowers](https://github.com/obra/superpowers); picking the cheapest fix that works, from [compound-engineering](https://github.com/EveryInc/compound-engineering-plugin); checking whether past changes still hold, from [terencebristol-toolkit](https://github.com/TerenceBristol/terencebristol-toolkit); reading past chats for corrections is also how [claude-reflect](https://github.com/BayramAnnakov/claude-reflect) works.

If you want a full plan-and-review method, use superpowers. This one stays small on purpose: few stops and few tokens.

## Releasing

Updates reach people only when `version` in `.claude-plugin/plugin.json` changes, so raise it with each merged change.

## License

MIT
