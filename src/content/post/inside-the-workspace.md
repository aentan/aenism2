---
title: "Inside the workspace"
description: "One folder per feature, with code in the middle. Part 2 of taking a design org AI-first."
date: 2026-11-23
topic: work
client: "Infinni"
tags: ["ai", "design leadership", "design systems"]
---

*Part 2 of taking a design org AI-first*

In [Part 1](/there-was-no-plan-b/) I said design tools were always proxies. This is what we design in instead.

A workspace is one folder per feature. Everything about that feature lives in it: the brief, the inspiration, every decision, the flows, the prototype, the copy and the handoff. Code sits in the middle. Everything else points at it.

## Six places, six truths

Think about where a feature lives today. The design file. The PRD. The specs. The tickets. A moodboard somewhere. And the Slack threads where the real decisions got made.

Six places. Six versions of the truth. And someone whose actual job is keeping them in sync, which nobody ever fully does.

That's not a tooling problem. It's a structure problem. As long as the work is split across artefacts, it drifts.

{{%figure src="https://media.aenism.com/workspace-one-place-pixel2.png" alt="Before: a design file, PRD, specs, tickets, Slack threads and a moodboard, scattered. Now: one workspace holding the brief, inspiration, provenance, flows, copy and handoff around the prototype, which is the code and the source of truth."%}}

So we put it all in one place, and made code the thing in the middle. The engine starts every workspace with the same shape:

```text
link-in-bio/
├─ .claude/        shared skills, rules and hooks
├─ .infinni/       engine settings and waivers
├─ brief/          problem, requirements, acceptance
├─ context/        decisions, research, glossary
├─ crit/           the latest crit of each screen
├─ design/         inspiration, input from any tool
├─ feedback/       reviewers' comments
├─ flows/          every screen, and the ways between
├─ prototype/      the code: the source of truth
├─ provenance/     every choice, and why
├─ reports/        check results
├─ specs/          the handoff, generated
├─ CLAUDE.md       points Claude at CONTEXT.md
├─ CONTEXT.md      where Claude starts reading
└─ workspace.yaml  type, status, owners, pins
```

## One engine

Game studios worked this out long ago. To make a big game, they first make the tools that make it. Artists, designers and programmers all work inside the studio's own editor, built for the kind of game they make. What they build there is the game.

Guerrilla, the Dutch studio behind Killzone and Horizon, built its own engine. It shipped Killzone Shadow Fall in 2013, then grew into the open worlds of Horizon. In Horizon, artists [paint the rules for a landscape](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanMuijden_GPUBasedProceduralPlacementInHorizonZeroDawn.pdf), and the engine places every tree and bush to match as you play. Even the clouds [have their own tool](https://www.guerrilla-games.com/read/nubis-authoring-real-time-volumetric-cloudscapes-with-the-decima-engine). Guerrilla's technical director [explained why](https://gamingbolt.com/horizon-zero-dawn-developers-explain-why-they-made-their-own-engine) they never licensed one: they want to be in charge of what they do next, and they had seen tools they relied on bought and shut down.

In 2016, after leaving Konami, Hideo Kojima [toured studios](https://www.psu.com/news/29217/Hideo-Kojimas-tech-tour-pays-a-visit-to-Killzone-developer) looking for technology for his next game. Guerrilla shared its engine with him. Death Stranding was built on it, and Death Stranding 2 after it. The engine needed a name, so Guerrilla called it Decima, after Dejima, the island where the Dutch once traded with Japan. What stood out for Kojima's team, [their technical chief says](https://www.psu.com/news/kojima-productions-tech-boss-explains-why-it-picked-decima-engine-for-death-stranding/), are tools made for big teams of different specialists to work in together.

Guerrilla [says it built Decima](https://www.guerrilla-games.com/decima) to depend less on programmers, and to put as much control as it can in the hands of creatives.

<figure><img src="https://media.aenism.com/decima-editor.png" alt="Guerrilla's Decima editor: a live preview of a machine from Horizon beside the node graph that drives its animation, with the asset browser below." loading="lazy" decoding="async"><figcaption>Decima's editor. Image: <a href="https://www.guerrilla-games.com/decima">Guerrilla</a>.</figcaption></figure>

That's what our engine is to a workspace. Every workspace runs on it: the app and its tabs, the checks, the Claude skills. Designers build the real thing in it, the way a level designer builds the real level. When a workspace needs something new, it asks for it in the engine. It never patches its own copy.

Studios have whole teams on their engine. We have one person.

## Designers don't open it

The first thing people assume: designers now live in a code editor. They don't.

A designer opens Claude and says <q class="prompt">start a workspace for the link-in-bio page</q>. Claude sets it up and hands back a link. From then on it's plain language. <q class="prompt">Save my work.</q> <q class="prompt">Send it for review.</q> <q class="prompt">Open the PM's branch.</q> There are no commands to remember.

Under the hood it's all Git. Branches, commits, pull requests. Claude runs it, signed in as the designer. They never clone a repo or type a command.

The workspace app itself has no chat. That's deliberate. You prompt in your own Claude. The workspace is what you build, not where you talk.

## A tour

Every workspace runs the same app. Six tabs.

**Mood.** Inspiration from real products, pulled by an agent on request. Every picture keeps its source.

**Prototype.** Not a mockup. The real UI, in code, built from the design system. It updates live while Claude works.

{{%figure src="https://media.aenism.com/workspace-prototype-dark.png" alt="The Prototype tab: a creator's link-in-bio page running as real code, with the Debug drawer open beside it. It switches state and variant, slows the network, forces errors and goes offline."%}}

The Debug drawer is where it gets interesting. Switch the state. Slow the network to three seconds. Fail a request. Go offline. It's a game's debug menu, for a product. Designers used to skip the unhappy paths because nobody could see them. Now they're two clicks away, so they get designed.

**Flows.** Every screen in the feature, including the ones nobody has designed yet. Those show as placeholders, so the flow is complete from day one. Each screen has a status: Pending, Building, Ready for dev. Ready can't be claimed. A screen only gets there with a story, a test and approved copy, and a check confirms it.

**Provenance.** Every choice, inspiration and decision, in the designer's own words, linked to the screens it shaped.

{{%figure src="https://media.aenism.com/workspace-provenance-dark.png" alt="The Provenance tab: a timeline of design choices and inspiration. The selected choice, a bottom tab bar for the creator, is linked to the three screens it informs."%}}

This is the tab I'm proudest of. "Why does it look like this?" used to live in someone's head, and left when they did. Now it sits beside the screen, for every reviewer and every engineer who comes later.

**Copy.** Every string in the feature, edited in context. Our UX writer works here, with their own Claude, and proposes changes like anyone else. No copy decks. No pasting text into tickets.

**Handoff.** A spec, screen by screen, generated from the code and the flows.

{{%figure src="https://media.aenism.com/workspace-handoff-dark.png" alt="The Handoff tab: a spec generated from code and flows, with screen statuses, requirements and the results of each blocking check."%}}

The page says it best: nothing is hand-written, so it can't drift. A handoff used to be a document someone wrote at the end. Here it's a view of what's already true.

## Sharing is a sentence

<q class="prompt">Save my work</q> pushes a work-in-progress branch. A PM asks their own Claude to open it, and clicks through the real thing on their own machine. No export. No "latest-final-v3". No meeting to walk through it.

When it's ready, <q class="prompt">send it for review</q> opens a pull request. An agent writes the summary, so the reviewer knows what to read and what to skip. The checks run. A person greenlights it. Nothing merges on an agent's say-so.

Next up: comments right on the prototype. Click an element, leave a note, and it's stored with the exact build, screen and state the reviewer saw. Claude can rebuild that view exactly. No more screenshots in threads.

## What it asks of designers

This isn't free. It asks designers to change how they think about the job.

- **You ship code, not pictures.** A design file is input, not the deliverable.
- **You describe and judge. Claude does the typing.**
- **Share early, in small steps.** Save before it's perfect.
- **A red check is a fact about the code, not a verdict on you.**
- **Write down why.** If it shaped the design, it goes in provenance.

The last one is the hardest. Designers are used to the "why" being obvious to everyone in the room. A workspace outlives the room.

## For other design leaders

Don't give your designers a better design tool. Give them one place where the work lives, and put code in the middle of it.

*[Part 3: one shared brain.](/one-shared-brain/)*
