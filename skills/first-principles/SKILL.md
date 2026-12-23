---
name: first-principles
description: Work a problem from checked facts instead of from the usual solution. Sorts what the user believes about a problem into what has been checked, what a written rule says, what is only habit and what is a guess; checks the few beliefs that decide the outcome at their source; builds routes from the checked ones alone; and ends with a one-page plan and one small test. Use when the user is stuck after the normal approach has failed more than once, is about to give up on a goal because it costs too much, takes too long or needs a permission or qualification they lack, faces a large decision that is hard to undo (rewrite, migrate, build or buy, change jobs, price, hire), asks "why do we do it this way" about a practice nobody can explain, or says "first principles", "question my assumptions" or "what am I assuming". Also use on yourself when the same fix has failed twice. Not for making a task more ambitious, for confirming a status or root-cause claim, or for small everyday choices.
---

# First principles

Most problems should be solved by copying what already works. It is fast, and
other people have already paid for its mistakes. This skill is for the cases
where copying has failed or is too risky to trust: a copied solution carries
beliefs about cost, time, prerequisites and rules, and if one of them is false
here, nothing in the solution says so.

The output is one page and one small test. It is not the work itself.

## First, decide whether to use it

Use it only when at least one of these is true:

- **Stuck.** The usual approach has been tried more than once and has not worked.
- **High stakes.** The decision is large and hard to reverse.
- **Unexplained custom.** Everyone does it one way and nobody can say why.

If none applies, say in one line that the standard solution is the right call
here and why, then help in the normal way. Running this on a small choice wastes
the user's time, and that is a failure of the skill, not thoroughness.

Take one problem at a time. If the problem would take a year to change, find
the part that is blocking this month and work on that.

## What counts as checked

This is where an agent goes wrong, so it comes before the steps.

- A line is **checked** only with its source written next to it: a file and
  line you read this turn, the output of a command you ran, a page you fetched,
  a number you measured. Or the user tells you they checked it, and how.
- **Your own recall is a guess**, however sure it feels. So is a number that
  many sources repeat, since they may all have copied one origin. Go to the
  origin.
- A **rule** counts only when the actual text has been read. What people say a
  contract, licence or policy requires is often more than it says.
- Some things only the user can check: what another person will accept, what
  they themselves can do, what they want. Mark these **open**, with who will
  check, how, and by when. Do not answer them on the user's behalf.
- Beliefs and goals are the user's. Take them from their words, the repo and
  the documents. Anything you add is labelled **proposed** until they confirm it.

## The steps

### 1. Write the goal with no solution in it

People mix up what they want with the first way they pictured getting it, and
then only see solutions shaped like that picture. Take the problem as stated and
ask what it is for, then what that is for, a few times. Stop at the last answer
that still says what success would look like; one more round usually ends at
something true and useless.

Check the goal line two ways. It names no product, method, place, qualification
or person. And the user would still want it if their first idea turned out to be
impossible. Mark the line **proposed** and carry on with it. The user confirms it
along with the other open lines; if they change it, redo the steps that used it.

### 2. List every belief, one per line

Write down everything believed about the problem, including what seems too
obvious to write. Cover cost, time, what must happen first, who has to agree,
what is not allowed, what happens if it fails, what people in this position
usually do, and what the user believes about their own ability.

A line like "it can't be done" is a conclusion. Replace it with the beliefs
that make it seem true.

### 3. Label each line

- **checked**, with the source
- **rule**, with the text that was read
- **habit**: it is how people do it, and that is the only reason to believe it
- **guess**: probably true, not checked

Real limits come from three places only: what nature fixes, what a written rule
says, and what the user wants. Anything else is custom, and custom can change,
however old it is.

Do not drop a habit just because no reason is visible. Find out who set it up
and why. If that reason is gone, the habit can go. If it still holds, it becomes
a checked line.

### 4. Check the few that decide

Most lines would change nothing if they were wrong. Pick up to three that would
change what the user does, usually about cost, permission, or what someone else
will accept. Check each at its source:

- a number: where the number comes from, or measure it
- a rule: the text
- what someone will accept: that person, asked directly (the user does this)
- what the user can do: a small part of it, tried and timed
- why a problem keeps returning: ask why, then why of the answer, until you
  reach a cause the user can change. Do not stop at a person or at something too
  large to change. Read the chain backwards with "therefore" between the links;
  a link that does not follow is the wrong one.

Lines that check out are not wasted. They are now real limits every route must
respect.

### 5. Price the standard solution and the smallest version

List the standard solution's parts with what each costs in money or hours,
sourced, or marked "?" when it is a guess. Then list the fewest parts that still
reach the goal. The gap between the totals shows how much may be custom. If the
gap is small, cost is not the obstacle; look at the other lines.

### 6. Build routes from the checked lines alone

Put the standard solution out of view. With only the goal and the checked and
rule lines, write at least three routes. The first two are usually what the user
already had in mind. For each, ask whether someone who had never seen the
standard solution could have reached it from these lines; if not, it is the
standard solution with edits, so write another.

Prefer the route with fewer steps. Uncertainty multiplies: ten steps at 90
percent each succeed together about a third of the time.

Pick one and state it in two or three plain sentences. Anything you cannot
explain plainly is not worked out yet; say so.

### 7. Compare with the standard solution

Bring the standard solution back. For each place the route differs, ask what
the standard solution is protecting against.

- The reason still applies: add it as a checked line and change the route.
- The reason is gone: keep the route.
- No reason found: do not assume there is none. Record it as a risk for the test.

### 8. Design one small test, then stop

Find the belief the route depends on most, usually the one the user would least
like to be wrong about. Design a test of that belief itself that costs days, not
savings. Asking whether people would pay is not a test of whether they pay.

Write down, before the test runs, which result means go and which means drop.
Afterwards it is too easy to read an unclear result as a good one.

If the key belief can only be tested by doing the whole plan, the route is
riskier than it looked. Do not test an easier belief in its place; look at the
other routes.

**Stop here.** Do not start carrying out the route. It waits for the test.

## The page

Give the result as one page, dated, because checked lines go stale.

```
First principles: <problem in one line>          <date>
Why this needed it: stuck | high stakes | unexplained custom

Goal                 1 line
Checked              up to 5 lines, one line each, source at the end
Open                 up to 3 lines: who checks, how, by when
Custom, not a limit  up to 3 lines
Cost                 the usual way, the bare minimum, the gap: 3 lines
Routes               3 lines, the chosen one marked, plus 1 line of why
Where the usual way is right     1 or 2 lines
Riskiest assumption  1 line
Test                 what, by when, go if ..., drop if ...: 4 lines
```

The whole page stays under 40 lines. If more than five lines were checked, keep
the five the route rests on and give the count of the rest.

Sometimes the page shows the standard solution was right. That is a result: the
user now knows which facts it rests on and what would have to change.

## Running it in a conversation

Do the work, do not interview. Read what can be read, check what tools can
check, and draft the page. Ask the user only for what only they know, in one
batch: confirm the goal, and the lines about themselves and other people.

Open the reply with the conclusion in two or three lines, then the page. The
page has to fit on one screen to be acted on: list only the checked lines the
chosen route rests on and say how many others were checked, give each route one
line, and leave out findings that do not bear on the decision.

## When you are the one who is stuck

If the same fix has failed twice, do not try a third variation. Run steps 2 to 4
on your own assumptions about the problem: list them, label which you checked
this session, and check the ones the fix depends on.

---

The method follows BookNote's article
[How to use First Principles Thinking to solve any problem](https://x.com/BookNoteApp/status/2135364763454456047).
The wording and the rules for agents are this skill's own.
