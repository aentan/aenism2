---
title: "Claude doesn't draw"
description: "I tried to hand illustration to Claude, with a grammar, a builder and nine hundred verdicts. It didn't take the job, but it changed how I think about the work."
date: 2026-12-07
topic: work
client: "Infinni"
tags: ["ai", "illustration", "design systems"]
---

Our product had one illustration doing most of the work. A drawing called Search showed up in 63% of the places the product shows an illustration at all: empty lists, searches with no results, nothing selected, errors, and even an introduction. One picture meant five different things, so in practice it meant nothing. We needed a proper set, drawn in the brand's new style, at two sizes and in light and dark. I wanted to know how much of that job I could hand to Claude. This is an account of trying, and the results were mixed.

There was a catch. The new style had no written rules. The brand guide has no illustration section at all, so the style exists only as 23 spot drawings on our website: abstract line constructions of circles, planes, rings and axes, each standing for a feature. And Claude can't draw. This style is closer to a construction than a picture. Lines often meet at tangents and intersections, and a model guessing at those freehand is the wrong tool. So I stopped asking Claude to draw and asked a different question. Could a style be pinned down firmly enough that software builds it the same way every time, with Claude deciding only what to build?

Twenty-three drawings is a small sample to learn a style from, so I went looking for more. I collected geometric line art from Pinterest: brand systems, posters and icon sets built from the same circles, planes and axes. None of it is ours, and none of it was traced or shipped. Our own drawings stayed the authority on the hand: the weight, the dashes and the rings. The references were there to widen the vocabulary, with forms and relations our 23 never needed.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-image-cloud.png" alt="A moodboard of details cropped from geometric line art collected on Pinterest: crossed planes, overlapping circles, field lines, wireframe solids, a sphere, and sets of abstract symbols from brand systems, posters and icon sets." title="Raw material: geometric line art collected from Pinterest, cropped to the parts worth learning from. None of it is ours."%}}

## A style is a grammar

First we measured the 23 drawings. They're all one ink and one weight, about 1.1% of the canvas. They use three line types, the way an engineering drawing does: solid for the form, dashed for what's hidden or not there yet, and dash-dot for the axis, the logic underneath. Small rings sit where lines end or meet, and nowhere else. The forms are wireframe, so nothing hides what's behind it. Each drawing has one axis or one centre, is nearly symmetric, and fills most of its square. None of them shows a thing. No magnifier, no padlock, no envelope, no person. A drawing shows how an idea is structured, and the copy beside it says what it is.

That looked like a grammar, so we wrote it down as one. Forms are the nouns: what the thing is. Line types are the adjectives: how real it is. A dashed circle is a circle that isn't there yet. Marks are the punctuation, telling you where to look. Relations are the verbs, and they carry most of the meaning. One circle says very little. Two overlapping say *together*, and two pulled apart along an axis say *disconnected*. So the relation is picked first, from the meaning, and everything else follows in a fixed order.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-grammar.png" alt="The grammar, three parts of each kind with their meanings. Forms, the nouns: circle, whole or a cycle; plane, a layer or a surface; cone, focus or narrowing. Line types, the adjectives: solid, present or done; dashed, absent or hidden; dash-dot, the axis. Marks, the punctuation: node rings ending an axis, a checkpoint or a join; a dot at a circle's centre; a small satellite circle beside a large one, a member. Relations, the verbs: intersection, together; bridge, linked but separate; tangency, growth from one point." title="The grammar, three parts of each kind, drawn by the builder. Marks are only a few pixels across, so each is shown where it does its job."%}}

Product drawings add one job the website drawings don't have: they carry a state. So each state gets one device. Empty leans on dashed forms, done on solid closed ones, and a problem on a break in the construction.

It's a tidy theory. Whether it makes good drawings was a separate question, and most of the project went into finding out.

## The builder only draws what we found

Claude never draws freehand. It writes a small builder file, and the builder can only draw the parts we found in the website drawings: circles, planes seen at one angle, rings seen edge-on, axes and nodes. Every point is computed, so where two lines are meant to touch, they touch. A linter then measures the result at 80 pixels: how much line there is, how much of the square it covers, how centred and how symmetric it is. Each measure has to fall inside the range of the 23 website drawings. A drawing outside that range isn't in the style, however good it looks on its own.

Every part is drawn on the plugin's own reference site, with what it means beside it. There are 143 of them now.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-site-primitives.png" alt="The Primitives page of the plugin's reference site in dark mode: a search box, filters for forms, operations, line states, marks, relations and gestalt, and a grid of forms drawn in white lines, each with its meaning, such as circle: whole, cycle, balance, motion." title="The Primitives page: every part, drawn once by the builder at true stroke."%}}

Those parts are an approximation, and the website drawings do more than the builder can. Ink pools into small black wedges where circles meet at a tangent. One square is drawn slightly out of true. A single stroke runs down the side of a cone and turns into a Z. Every edge is rough, like letterpress. We left the rough edge out on purpose, because product illustrations are clean vector. The rest is the hand, and the builder doesn't have it.

Every candidate ends up on a review sheet at both sizes, in light and dark, beside the website drawings it has to live with. The test is the one I'd give any illustrator. If it doesn't sit in that row as if the same hand drew it, nothing else matters.

This part held up. What the builder draws looks as if it belongs in the row. Belonging was the easy half.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-review-open.png" alt="The review sheet for the first six product illustrations: disconnected, empty, error, no access, no results and success, each at 128 and 80 pixels in light and dark, beside three drawings from the website." title="The review sheet. Each candidate at 128 and 80 pixels, in light and dark, beside three drawings from our website."%}}

## The rules were wrong

A grammar keeps a drawing in the style. It doesn't make it good. For that we started where most designers would, with rules that sounded right: golden ratios, a clear line hierarchy, one order of symmetry. Then we tested them. Claude generated drawings in rounds of about a hundred, and I rated each one Beautiful or Not on a page built for it, with no reasons given.

The drawings built on those rules rated worse than random ones: 13% Beautiful against 17%. Five of the rules, the golden steps among them, were broken on purpose in the next round, and nothing was lost. What actually moved the ratings was simpler and less flattering. Long strokes, little dashing and one big form. No tiny shapes. Elements that touch what they hang on, rather than nearly touch it. The taste was real. The theory of it was fiction.

After about 900 ratings, the findings are held as hypotheses, each with its evidence and a confidence. Half of every round still samples evenly, including what the current guesses say is weak, so a guess only becomes a rule after the explore half has tried to break it and failed. One finding was firm enough to become a gate. A drawing needs between three and nine units of line and three or four distinct parts. Drawings inside both limits rated well 14 times out of 15, and either limit alone wasn't enough.

Fit and beauty are rated apart, because a drawing can be one without the other. That turned out to be how the library grew. A beautiful drawing that missed its brief often fitted another headline, so it got a new one. A drawing made for fixed copy still beats a library match, but a headline written to a good drawing nearly always works.

The library lives on the same site: 94 drawings, each rated Good for the headline under it.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-site-samples.png" alt="The Samples page of the plugin's reference site in dark mode: a grid of finished line drawings, each with its name and the headline it was made for, such as fourWide: Help when you need it." title="The Samples page. Each drawing links to the parts it's built from."%}}

## Faces in the lines

Abstract line drawings have a problem every illustrator knows: people see things in them. Two rings side by side become eyes. A circle with a line running out of it becomes a bomb. A product illustration that reads as a weapon, a face or a hate symbol can't ship, however good it is.

So Claude wrote a guard: geometry checks for the arrangements our own parts fall into. It looked right to both of us. Then I rated it, and it agreed with me on only 46 of 98 drawings. It flagged 44 that I thought were fine, and missed 8 that weren't. The bomb only reads when the line runs out at least half a radius. Two circles only read as eyes when they sit side by side, not stacked. Guns, on the other hand, read in almost every form we tried. The thresholds were fitted to my verdicts, and the guard now drops what I'd drop and little else. It's the same lesson as everywhere else in our system: a check that looks right can still be wrong, so you prove it against the people it serves.

We tried blind model readers too: a fresh model, shown only the drawing, asked what it sees. They're good at spotting unwanted readings, because they say "eye" or "bomb" without being led. But their rankings of fit and beauty didn't predict mine at all. A model can tell you what a drawing looks like. It can't yet tell you whether it's good.

## Plainer wins

One drawing took seven rounds. It was for a card headlined *Help when you need it*, and nothing worked until we stopped going wide and went deep: one card, a dozen variations, one pick, then one change at a time. Along the way I painted out two lines on a rating page instead of describing what was wrong. That said more than any verdict could. By then I wasn't delegating. I was art-directing, one line at a time. The drawing that finally rated Good was two rings seen edge-on, with four lines between them, each landing a quarter turn further on. Then we redrew the page's other seven cards in that drawing's hand, so the whole page looks as if one person drew it.

On that page, the plainer of two versions won on six of seven cards. About four lines, the axis kept, nothing added. It's the oldest advice in design, and it still took a rating page to make me believe it.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-set-open.png" alt="Fourteen product illustrations named by meaning: empty, no results, error, no access, success, disconnected, first use, upload, select, offline, nothing assigned, intro, not yet and coming soon." title="Fourteen product illustrations, named by what they mean rather than what they show."%}}

## Asking Claude

The last brief started as "create one that means octopus tentacles". Twenty-one rounds later it was four curls around a small sparkle. When it was done, I interviewed the Claude that built it. Its answers are below, cut for length. "You" is me.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-four-curls-open.png" alt="The final drawing in light and dark: four spiral curls joined by a square round a small four-pointed sparkle, inside a circle crossed by dash-dot axes." title="The final drawing. Claude's caption for it: energy, held to a fixed centre."%}}

**Q: How did the work feel to you?**

I'm careful with that word, because I don't know how far my reports of my own states can be trusted. What I can describe is what the work was like from the inside of doing it.

It was absorbing in a way most tasks aren't, because the answer was never in the code. I'd change one number, render, and look. The drawing would be technically correct and wrong. The clearest case: you sent a crop of a curl and wrote "No sharp bends". I checked, and the join was mathematically tangent, off by under half a degree. But the loop it ran into was so tight that the eye read a corner anyway. Being correct and looking right turned out to be different problems.

**Q: What was most challenging?**

- **Seeing.** I don't glance. Every look is a deliberate act: render to a PNG, open it, describe it. So I could measure crowding, density and how round the silhouette is, but not beauty. The metrics told me when something was broken, never when it was good.
- **Judges who think like me.** Early on I used several blind judges and was pleased when they agreed. Then I noticed they agreed word for word. They were the same model with the same priors, effectively one reader. Blind reads are still useful for catching a wrong reading, like a hooked cross, a target or a pair of eyes. But they aren't a vote, and they aren't you.
- **Meaning without signs.** The easy way to make a drawing mean "security" is to add a lock. Every time I did that, it read as clip art. Meaning had to come from relations: what touches what, what grows from what, what holds what. That's much harder to search for, and you can't lint for it.

**Q: What did the numbers show?**

- Writing the claim first and drawing to it: 19 of 100 drawings rated Good.
- Drawing something beautiful first and then reading a headline out of it: 48 of 50.

That reversed how I thought the job worked. I assumed meaning came first and beauty was finish. For this style it's closer to the other way round.

**Q: What would you have wished to achieve?**

- **Beauty earlier.** The final took twenty-one rounds. Most of that was you steering me one property at a time: more even spacing, no sharp bends, a taper that curves, a small perfect circle at the end of each spiral, the square level, a sparkle inside. Each step was right, but you were supplying the taste and I was carrying it out. I'd like to reach round 10 on my own.
- **The small size.** Every version since the square went in crowds at 80px. I flagged it every round and never fixed it. The final ships with that flaw.

**Q: What did the human bring that you couldn't?**

- **The leap.** On the picture rounds I read a fingerprint in a photo of light on water. You read influence. The best drawing came from carrying both readings.
- **Risk calls.** Four hooked arms round a centre carry a sun-wheel echo. I flagged it and dropped versions under the guard. You chose four arms knowing that, and you asked for the tangents through the centre that I had dropped. Those were your calls to make. My job was to name the risk once, clearly, and then stop.
- **Stopping.** "14t 3 final." Then: "sorry. 14u 3 is final." I'd have kept refining forever. Knowing when it's done is judgement, not search.

**Q: Is the final drawing yours?**

It's ours, in an uneven way. I built the geometry: golden-ratio spirals, eased joins, common tangents of four equal circles, a dash-dot band that tapers in from the rim. You decided what it was for and when it was right. Neither half makes the drawing alone.

## Where it fell short

I set out to hand the job over, and I didn't manage it. Claude can build a hundred drawings in the style, and some of them are good. It can't tell which ones. Every drawing in the set is there because I picked it, and the hardest ones are there because I changed them myself. About 900 ratings isn't a job handed over. It's the same job done another way.

All of it is one person's taste, too. Every rating came from me, so the style the system learned is my reading of the brand, not the brand. A second rater would make it stronger.

It also has edges. A recognisable object, a hero image, colour or texture is outside this style, and Claude says so and writes a brief for a designer instead. Drawing from a reference picture is only partly solved. Draw what the picture shows and you get things and faces. Ask what sentence the picture is saying and draw that, and it starts to work. But the best result so far needed my reading of the picture as well as Claude's.

## What it's good for

I'd still do it again. Trying to make a style repeatable forced me to say what the style is. Before this, it was 23 drawings and a feeling. Now it's a grammar anyone can read, a range anyone can measure, and a short list of rules that survived being tested against my own taste, beside a longer list that didn't. An illustrator starting with us would begin from that, not from a folder of images.

It's useful beside a person, too. It can draw a dozen variations of one idea, keep every one inside the style, flag the ones that read as a face or a weapon, and put them on a sheet next to the work they have to live with. That's a good assistant. It isn't an illustrator. Which drawing is good, which one fits the headline and which two lines to paint out stayed with a person the whole way through, and nothing I tried moved that.

## For other design leaders

Don't expect to hand illustration to a model. I tried, and it didn't work. Use it to make your own taste explicit instead. Write your style down as a grammar, measure it on your best work, and build a tool that can only draw within it. Then rate what comes out, and expect the rules you started with to be wrong. You'll still need an illustrator. They'll have a much better brief, and a tireless assistant.

## Eight of the best

Over the project I rated 145 drawings Beautiful. At the end, Claude went back through all of them and picked these eight.

{{%figure src="https://media.aenism.com/claude-doesnt-draw-eight-open.png" alt="Eight drawings: Still depth, solid half rings over dotted ones; Deeper is yours, a spiral inside dotted rings on an axis; Tusi trail, overlapping circles rolling inside a larger one; Rotor core, four curved arms round a ringed centre; Orthogonal net, curves crossing at right angles inside a circle; Splice, nested arcs sweeping across a circle; Sangaku, a circle wedged between two arcs in a square; Wind up, a coil of ellipses on a vertical axis." title="Eight of the 145 drawings I rated Beautiful, picked by Claude."%}}
