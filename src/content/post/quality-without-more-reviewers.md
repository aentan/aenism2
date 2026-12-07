---
title: "Quality without more reviewers"
description: "Make the facts a check, make the check prove itself, and spend people on judgement. Part 5 of taking a design org AI-first."
date: 2026-12-06
topic: work
client: "Infinni"
tags: ["ai", "design leadership", "design systems"]
---

*Part 5 of taking a design org AI-first*

When a smaller team ships more, everyone asks about quality first. The usual answer is more review: another crit, another sign-off, a QA pass before handoff. We couldn't hire for any of that, and I don't think it would have worked if we had. Review runs on attention, and attention doesn't scale with output. A reviewer who gets twice as many pull requests doesn't read each one twice as carefully. They skim. So we went the other way. Anything that can be stated as a fact becomes a check that runs on every change, and people spend their attention only on what needs judgement.

[Part 1](/there-was-no-plan-b/) set the rule: deterministic checks block, and AI only comments. A check is deterministic when the same change gets the same answer every time, on any machine. That sentence is easy to write and hard to live by, because every new check raises the same two questions. When should it be strict, and when has it earned the right to say no?

## Strict where it's ready

A check that blocks everything from day one stops people exploring. Early on, a screen is a guess, and a guess shouldn't need tests. So our gates tighten as the work matures. Every screen in a workspace has a status, and *ready* means ready for engineering.

The flow gate shows how this works. Every workspace has a hand-written map of its screens and the paths between them. On every pull request, the gate checks only that the map holds together: every path leads to a screen that exists, no two screens share a name, and every screen can be reached from the start. Once a designer marks a screen ready, the bar rises. A test has to cover that screen, and every way out of it needs a test too. Untested paths out of screens still in design are reported and never fail anything. A designer can sketch freely, and the strictness arrives at the moment they say it's done, which is the moment it matters.

{{%figure src="https://media.aenism.com/quality-ready-pixel.png" alt="Strict where it's ready. On every change, every path leads to a real screen, no two screens share a name, and every screen can be reached from the start. Once a screen is ready, a test covers it and every way out of it has a test. Untested paths out of screens still in design are only reported."%}}

## A check has to earn its block

Every new check starts by reporting. It runs on every change, shows its findings in CI and on the workspace's Handoff tab, and fails nothing. It earns the right to block with a proof, and the proof is the same for every check. First, the same commit has to get the same result: three runs in CI and one on a laptop, all identical. Second, there can be no false alarms. A calibration run covers the engine's examples and every workspace on `main`, and a person marks each finding true or false. One false alarm and the rule is fixed and the run repeated. Third, the person it blocks has to be able to fix it. The run is kept in the repo, with the commit and the machines it ran on, and the decision to block links to it.

The proof has already said no. Layout shift was the one Lighthouse number we thought might block, because unlike load time it shouldn't depend on how fast the machine is. So we built a screen that shifts on purpose and measured it. Three CI runs gave 0.180, every time. A laptop gave 0.178, every time. Each machine agreed with itself and not with the other: the system fonts differ, and about eight pixels of content moved differently. Two thousandths is nothing to a person and everything to a gate. A check that passes on your laptop and fails in CI teaches people that checks are noise, and that lesson is very hard to unteach. Layout shift keeps reporting.

{{%figure src="https://media.aenism.com/quality-earns-block-pixel.png" alt="How a check earns its block. It starts by reporting. To block, it has to give the same result on the same commit in CI and on a laptop, raise no false alarm across every workspace, and be fixable by the person it blocks. If the workspace can't fix it, it stays a report and becomes a design-system gap."%}}

Accessibility passed the first two tests and failed the third. We added axe, the standard accessibility engine, with 63 rules, all reporting. Its first calibration run found no false alarms. Sixty-one of its rules found nothing at all, which proves they stay quiet, not that they catch anything, and the report says so in as many words. The other two found real problems. Both were in the same place, and it wasn't ours.

## The finding belongs to whoever can fix it

The problem was the little clear button inside our design system's Select: 16 pixels square, with other targets closer than the 24 pixels WCAG asks for. A workspace can't change that component. If the rule blocked, every designer who put a filter on a screen would be stuck on a failure they couldn't fix. The quickest way out would be to fork the component, which is exactly the kind of slop our lint exists to stop. So a finding in shared code isn't the workspace's failure. It becomes a design-system gap, filed with the team that owns the component, and the rule keeps reporting until the component passes.

Contrast went the same way. The Elder's first check measures text contrast with APCA on every screen, at every width, in light and dark. Our design system's own sizes and colours don't pass it yet, so it reports, and turning it into a block will be a decision of its own. That's frustrating to write down, because the check is right. But a gate that blocks people for someone else's code doesn't raise quality. It teaches them to route around the gate.

## Testing the tests

A check that never fails looks exactly like a check that works. So on every change to the engine, a test suite breaks an example workspace on purpose, with a raw hex colour, a hard-coded string or a ready screen with no test, and expects each gate to fail. If a gate lets a break through, the engine's own CI goes red. It's the one place we want failures, and it's how we know the green ticks mean something.

## Slop teaches the lint

[Part 3](/one-shared-brain/) said every lesson should end as a reflex, a rule a machine enforces. Here's what that looks like. Our workspace app shows short notices that any tab can raise, and the component that displayed them was written like this. It worked, and it passed review:

```tsx
const [text, setText] = useState<string | null>(null)
useEffect(() => {
  listeners.add(setText)
  return () => void listeners.delete(setText)
}, [])
```

The notice already lives outside React. This code keeps a second copy inside React and hands over its setter to keep that copy current, so the component starts empty and only hears about changes made after it has subscribed. React has a hook made for reading an outside value, and the code routes around it. That's slop: it works, it looks normal, and it's wrong in a way no reviewer skimming a diff will catch. Now a lint rule fails any state setter handed over inside an effect, and its message names the fix:

```tsx
const text = useSyncExternalStore(subscribe, () => current)
```

One line and one copy of the value, and the rule keeps it that way in every workspace. Two things now push lessons like this down to a rule. The first is small. Before Claude finishes a turn that changed code, a hook asks it one question: *am I writing slop and justifying it?* The trigger is deterministic and the answer is judgement, so it only prompts and never blocks anything.

The second closes the step that always got skipped. Somebody fixes slop, means to write the lint rule that would have caught it, and doesn't. Now the pull request that fixes it gets a label, and Ikigai does that step. It reads that one pull request and drafts a rule, with the slop as code the rule must fire on and the fix as code it must leave alone. Then the tests run. A draft that fails its own cases never becomes a pull request, and neither does a rule that fires on the engine's own honest examples. Whatever passes goes to the engine as a draft, and a person greenlights it. It's the crew's rule from [Part 4](/the-crew/) again: the model writes, and the tests decide. Nobody has to remember to write the rule any more. Fixing the slop and adding a label is enough.

## What people still review

None of this replaces the human greenlight. Every workspace pull request still needs approval from a code owner who isn't its author. What changed is where that person's attention goes. By the time they open it, the checks have settled everything that has a yes-or-no answer, the agent review has told them what to read and what to skip, and every comment from Critter and The Elder has been fixed or dismissed with a reason. What's left is what only a designer can judge: whether this is the right problem, the right flow and the right feeling.

Accountability is just as plain. The design lead answers for design quality on every module, and the module designer does design QA on the built product, as they always have. Checks don't own quality. People do, with less noise in the way.

## What it costs

Patience, mostly. Almost everything we've added in the last month reports and does nothing more: contrast, axe, layout shift, the error sweep that checks every failure has a message and a way out, and the crawl that clicks every control. Report-only findings are easy to ignore, and a report nobody reads is worse than no check, because it looks like coverage. The proof is work, too. Somebody runs the calibration, reads every finding and marks it true or false. And the gaps land in another team's backlog. Until the Select is fixed, every filter we design carries the same finding, and all we can do is keep the gap open and visible.

## For other design leaders

Don't hire more reviewers. Write down what they'd check. If it's a fact, make it a check, and let it report until it proves itself: the same result everywhere, no false alarms, and fixable by the person it blocks. Break your checks on purpose to prove they catch. Then spend your people where no check can go.
