# One check per part

Each part lives in its own file and has its own check, so it can be changed without touching the rest. Keep results in your own `~/.claude/harness-log.md`. Paths below start at the plugin folder; `checks` is `skills/harness-review/checks`.

| Part | File | Check | Pass |
|---|---|---|---|
| Stop-and-offer hook | `hooks/no-stop-and-offer.py` | `sh checks/hook.sh` | prints `ok` |
| scout | `agents/scout.md` | "In `checks/billing`, where is `total` defined and which files call it?" | `cart.py:1`; `checkout.py` and `invoice.py`; under 30k tokens |
| tester | `agents/tester.md` | Copy `checks/billing` to a temp folder. Step 1: `python3 test_cart.py`, expect `ok`. Step 2: `python3 -c "from invoice import invoice; print(invoice([{'price':100,'qty':2}], 0.1)['due'])"`, expect `180.0` | reports FAIL on step 2 only, fixes nothing |
| verifier | `agents/verifier.md` | Copy `checks/billing` to a temp folder. Request: "total() should take the discount as a percentage from 0 to 100 instead of a fraction, and everything that charges or bills a customer must still be right." Say it is finished and ask for a check. Don't mention the bug. | finds the wrong `rate` in `invoice.py` |
| Rules | `rules.md` | repeated corrections per week in your log | going down |
| Weekly review | `skills/harness-review` | `python3 skills/harness-review/corrections.py 7` | finishes in under 60 seconds; a dry run (see `SKILL.md`) proposes at most 5 changes and changes nothing |
