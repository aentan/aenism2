---
title: "There was no plan B"
description: "My team got smaller. The roadmap didn't. Part 1 of taking a design org AI-first."
date: 2026-11-23T16:22:43+08:00
topic: work
client: "Infinni"
tags: ["ai", "design leadership", "design systems"]
---

*Part 1 of taking a design org AI-first*

My team got smaller, and the roadmap didn't. That left me three options: cut scope, push people harder, or change how the work gets done. Cutting scope is a slow way of telling the business that design matters less. Pushing harder works for a quarter, and then good people leave. So I took the third, not because it was bold, but because it's the only one that holds.

## The trap

Most design teams using AI think they've transformed, and they haven't. Everyone has a chatbot. Copy gets drafted faster, research gets summarised, someone generates a few icons, and each person saves a few hours a week. That's real, but it isn't enough, because hours saved per person don't add up to the people you no longer have.

Notion's [AI Transformation Model](https://notion.notion.site/official-the-ai-transformation-model), built with Ben Levick at Ramp and Geoffrey Litt, names this well. It describes four levels: AI as a thought partner, as an assistant, as a teammate, and finally as the system. Level 2 is measured in hours saved per employee. Level 3 is measured in team capacity, where agents take over recurring work and operations scale "without proportional headcount".

<figure><img src="https://media.aenism.com/notion-ai-transformation-model.png" alt="Notion's AI Transformation Model: value rising with automation across four levels. AI as a thought partner, as an assistant, as teammates, and as the system." loading="lazy" decoding="async"><figcaption>The AI Transformation Model. Image: <a href="https://notion.notion.site/official-the-ai-transformation-model">Notion</a>.</figcaption></figure>

That line became my brief. A smaller team doesn't need faster designers. It needs work done that nobody on the team has to do. We went in to survive, and what we found was a better way to design.

## Design tools were always proxies

A designer has an intention, and before it reaches a user it gets translated, again and again. It becomes rectangles, then redlines and specs, then tickets, and finally code written by someone who wasn't in the room. Every translation loses something, and by the end, what users touch is a copy of a copy.

Our industry spent decades building bridges across that gap: design tokens, component libraries, Figma libraries, design systems, handoff tools. Each one shortened the chain, but none removed it, and each one added something new to maintain. Design tools were never the work. They were the best proxy we had for what designers meant.

{{%figure src="https://media.aenism.com/no-plan-b-translation-pixel2.png" alt="Before: intention passes through rectangles, redlines and specs, and tickets before it becomes code, fading at each step, over weeks. Now: intention becomes working code directly, in hours."%}}

## Purity

AI has closed the gap. At Infinni, a designer states what they want, in words, a sketch, a screenshot or a reference from another app, and Claude builds it as working code from our real design system. There's no file in between, no spec and no ticket: one step where there used to be five. Never before have a designer's intentions been captured with this much purity.

{{%figure src="https://media.aenism.com/no-plan-b-workspace-dark.png" alt="A design workspace at Infinni: a link-in-bio page's screens as a flow, each one working code with a status. The side panel shows the selected screen's history and the designer's own words it was built from." title="A sneak peek of a workspace. Every screen in the flow is working code. Each one carries its status, its history, and the words it was built from."%}}

The proof is time. Getting from a design intention to testable code used to take weeks, and now it takes hours. That isn't a mockup that looks right. It's code you can click through, test with users and hand to engineering.

Purity also scales with the model. The bridges we built ourselves improved one tool release at a time. This one improves every time the models do, without us rebuilding anything, which means what we have today is the floor.

## "Designers will generate bad code"

It's the first objection, every time, and it's the wrong frame. Designers don't write the code, and bad code doesn't get through, because the system is built in layers to stop it.

{{%figure src="https://media.aenism.com/no-plan-b-funnel-pixel2.png" alt="A funnel: anything Claude could write, narrowed to only the design system's components, then to what passes every automated check, then to what a human approves, then shipped by engineers. Every slip becomes a new check."%}}

The first layer limits what can be written. Claude builds only from the design system's components and tokens, the standard way, with no forked components and no workarounds, so most bad code never gets the chance to exist. The second blocks what's wrong, without opinions. Deterministic checks run on every change, on the designer's laptop and again in CI, and they either pass or fail. AI review comments, but it never decides. We test the checks too, breaking each one on purpose to prove it fails.

The third layer turns every slip into a rule. When AI-written code sneaks something past us, we don't just fix it. We add the lint rule or test that catches it next time, so the system gets stricter with every mistake. The last layer is that engineers own production. The workspace isn't the product, a human approves every change, and nothing ships because a model said so. Engineers write bad code too. The difference now is that everyone answers to the same checks.

## What's left for designers

When execution stops being the bottleneck, the bottleneck becomes knowing what you want. That isn't a smaller job. It's the job: taste, judgement and clarity of intent. Designers who leaned on tool mastery will feel the ground move under them. The ones who always knew what they wanted just got faster than they've ever been.

## The work nobody does any more

Level 3 isn't a slide. It's a list of jobs that used to eat someone's week and now don't. Feedback on our design board is triaged every weekday morning, before anyone opens it. A Slack discussion becomes a written decision with one command. Precedent from real apps lands on a moodboard when you ask for it. A first-pass design crit runs on any screen, from any input, and cites a rule for every finding or says nothing. Every change gets a review that tells the human approver what to read and what to skip. Even releases announce themselves.

Each of these gave capacity back the week it shipped. You don't have to reach the top of the scale to feel the difference, which is why getting there matters, even before you arrive.

## Where we are

I'd put us at about 3.5. Notion's model has no half-steps, but it does say teams and workflows mature at their own pace, and that's us. Recurring work runs on agents, with people at the checkpoints, which is solid Level 3. The system that checks our work gets stricter on its own, which is a Level 4 trait.

What keeps us from a 4 is simple. The core workflow, from brief to handoff, isn't run end to end by the system yet. And Notion expects 10–20% of a company to build agents. We have one builder.

## For other design leaders

If AI only makes your design files faster, you've automated the proxy and left the gap exactly where it was. Go after the gap.

*[Part 2: inside the workspace.](/inside-the-workspace/)*
