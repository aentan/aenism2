---
title: "Inside the workspace"
description: "One folder per feature, with code in the middle. Part 2 of taking a design org AI-first."
date: 2026-11-23T20:04:17+08:00
topic: work
client: "Infinni"
tags: ["ai", "design leadership", "design systems"]
---

*Part 2 of taking a design org AI-first*

In [Part 1](/there-was-no-plan-b/) I said design tools were always proxies. This part is about what we design in instead. A workspace is one folder per feature, and everything about that feature lives in it: the brief, the inspiration, every decision, the flows, the prototype, the copy and the handoff. Code sits in the middle, and everything else points at it.

## Six places, six truths

Think about where a feature lives today. There's the design file, the PRD, the specs and the tickets, a moodboard somewhere, and the Slack threads where the real decisions got made. That's six places and six versions of the truth, plus someone whose actual job is keeping them in sync, which nobody ever fully does. It isn't a tooling problem. It's a structure problem: as long as the work is split across artefacts, it drifts.

{{%figure src="https://media.aenism.com/workspace-one-place-pixel2.png" alt="Before: a design file, PRD, specs, tickets, Slack threads and a moodboard, scattered. Now: one workspace holding the brief, inspiration, provenance, flows, copy and handoff around the prototype, which is the code and the source of truth."%}}

So we put it all in one place and made code the thing in the middle. The engine starts every workspace with the same shape:

```text
link-in-bio/
├─ .claude/           shared skills, hooks and settings
├─ .infinni/          engine settings and waivers
├─ brief/             problem, requirements, acceptance
├─ context/           decisions, research, glossary
├─ crit/              the latest crit of each screen
├─ design/            inspiration, input from any tool
├─ feedback/          reviewers' comments
├─ flows/             every screen, and the ways between
├─ prototype/         the code: the source of truth
├─ provenance/        every choice, and why
├─ reports/           check results
├─ specs/             the handoff, generated
├─ CLAUDE.md          points Claude at CONTEXT.md
├─ CONTEXT.md         where Claude starts reading
└─ workspace.yaml     type, status, owners, pins
```

## One engine

Game studios worked this out long ago. To make a big game, they first make the tools that make it. Artists, designers and programmers all work inside the studio's own editor, built for the kind of game they make, and what they build there is the game.

Guerrilla, the Dutch studio behind Killzone and Horizon, built its own engine. It shipped Killzone Shadow Fall in 2013, then grew into the open worlds of Horizon. In Horizon, artists [paint the rules for a landscape](https://www.guerrilla-games.com/media/News/Files/GDC2017_VanMuijden_GPUBasedProceduralPlacementInHorizonZeroDawn.pdf), and the engine places every tree and bush to match as you play; even the clouds [have their own tool](https://www.guerrilla-games.com/read/nubis-authoring-real-time-volumetric-cloudscapes-with-the-decima-engine). Guerrilla's technical director [explained why](https://gamingbolt.com/horizon-zero-dawn-developers-explain-why-they-made-their-own-engine) they never licensed one: they want to be in charge of what they do next, and they had seen tools they relied on bought and shut down.

In 2016, after leaving Konami, Hideo Kojima [toured studios](https://www.psu.com/news/29217/Hideo-Kojimas-tech-tour-pays-a-visit-to-Killzone-developer) looking for technology for his next game. Guerrilla shared its engine with him, and Death Stranding was built on it, with Death Stranding 2 after it. The engine needed a name, so Guerrilla called it Decima, after Dejima, the island where the Dutch once traded with Japan. What stood out for Kojima's team, [their technical chief says](https://www.psu.com/news/kojima-productions-tech-boss-explains-why-it-picked-decima-engine-for-death-stranding/), are tools made for big teams of different specialists to work in together. Guerrilla itself [says it built Decima](https://www.guerrilla-games.com/decima) to depend less on programmers, and to put as much control as it can in the hands of creatives.

<figure><img src="https://media.aenism.com/decima-editor.png" alt="Guerrilla's Decima editor: a live preview of a machine from Horizon beside the node graph that drives its animation, with the asset browser below." loading="lazy" decoding="async"><figcaption>Decima's editor. Image: <a href="https://www.guerrilla-games.com/decima">Guerrilla</a>.</figcaption></figure>

That's what our engine is to a workspace. Every workspace runs on it: the app and its tabs, the checks, the Claude skills. Designers build the real thing in it, the way a level designer builds the real level. When a workspace needs something new, it asks for it in the engine and never patches its own copy. Studios have whole teams on their engine. We have one person.

## Designers don't open it

The first thing people assume is that designers now live in a code editor. They don't. A designer opens Claude and says <q class="prompt">start a workspace for the link-in-bio page</q>, and Claude sets it up and hands back a link. From then on it's plain language, like <q class="prompt">save my work</q>, <q class="prompt">send it for review</q> or <q class="prompt">open the PM's branch</q>, and there are no commands to remember.

Under the hood it's all Git, with branches, commits and pull requests, but Claude runs it, signed in as the designer, so they never clone a repo or type a command. The workspace app itself has no chat, and that's deliberate. You prompt in your own Claude. The workspace is what you build, not where you talk.

## A tour

Every workspace runs the same app, with six tabs. The first is Mood: inspiration from real products, pulled by an agent on request, with every picture keeping its source.

The second is the Prototype. It isn't a mockup but the real UI, in code, built from the design system, and it updates live while Claude works. The Debug drawer beside it is where it gets interesting. You can switch the state, slow the network to three seconds, fail a request or go offline. It's a game's debug menu, for a product. Designers used to skip the unhappy paths because nobody could see them. Now they're two clicks away, so they get designed.

{{%figure src="https://media.aenism.com/workspace-prototype-dark.png" alt="The Prototype tab: a creator's link-in-bio page running as real code, with the Debug drawer open beside it. It switches state and variant, slows the network, forces errors and goes offline."%}}

Flows shows every screen in the feature, including the ones nobody has designed yet. Those appear as placeholders, so the flow is complete from day one. Each screen has a status: Pending, Building or Ready for dev. Ready can't simply be claimed. A screen only gets there with a story, a test and approved copy, and a check confirms it.

Provenance holds every choice, inspiration and decision, in the designer's own words, linked to the screens it shaped. This is the tab I'm proudest of. "Why does it look like this?" used to live in someone's head, and it left when they did. Now it sits beside the screen, for every reviewer and every engineer who comes later.

{{%figure src="https://media.aenism.com/workspace-provenance-dark.png" alt="The Provenance tab: a timeline of design choices and inspiration. The selected choice, a bottom tab bar for the creator, is linked to the three screens it informs."%}}

Copy lists every string in the feature, edited in context. Our UX writer works there with their own Claude and proposes changes like anyone else, so there are no copy decks and no text pasted into tickets. Last comes Handoff, a spec, screen by screen, generated from the code and the flows. The page itself says it best: nothing is hand-written, so it can't drift. A handoff used to be a document someone wrote at the end. Here it's a view of what's already true.

{{%figure src="https://media.aenism.com/workspace-handoff-dark.png" alt="The Handoff tab: a spec generated from code and flows, with screen statuses, requirements and the results of each blocking check."%}}

## Sharing is a sentence

<q class="prompt">Save my work</q> pushes a work-in-progress branch. A PM asks their own Claude to open it and clicks through the real thing on their own machine, with no export, no "latest-final-v3" and no meeting to walk through it. When the work is ready, <q class="prompt">send it for review</q> opens a pull request. An agent writes the summary, so the reviewer knows what to read and what to skip. The checks run, and a person greenlights it. Nothing merges on an agent's say-so.

Next up are comments right on the prototype. You'll click an element and leave a note, and it will be stored with the exact build, screen and state the reviewer saw, so Claude can rebuild that view exactly. No more screenshots in threads.

## What it asks of designers

None of this is free. It asks designers to change how they think about the job. They ship code, not pictures, and a design file becomes input rather than the deliverable. They describe and judge while Claude does the typing. They share early and in small steps, saving before the work is perfect. They learn to read a red check as a fact about the code, not a verdict on them. And they write down why: if something shaped the design, it goes in provenance.

The last one is the hardest. Designers are used to the "why" being obvious to everyone in the room, but a workspace outlives the room.

## For other design leaders

Don't give your designers a better design tool. Give them one place where the work lives, and put code in the middle of it.

*[Part 3: one shared brain.](/one-shared-brain/)*
