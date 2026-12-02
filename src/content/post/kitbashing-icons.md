---
title: "Kitbashing icons"
description: "How we draw a new icon that looks like the set drew it itself."
date: 2026-12-02
topic: work
client: "Infinni"
tags: ["icons", "design systems", "ai"]
---

{{%figure src="https://media.aenism.com/kitbash-sprue.webp" alt="Nine icon parts moulded on a plastic model-kit sprue, each tagged and named: file page, sun, peak, clock, plus, slash, head, cog and arrow."%}}

Model makers call it kitbashing: building something new from parts of kits that already exist. A tank turret becomes a spaceship engine, and nobody can tell, because every part was made to the same standard.

Our icon set is the kit. This is how we taught Claude to build new icons from it, how the results are checked, and where a designer still has to step in.

## An icon set is a language

Our set has 890 icons. Same stroke, same corners, same spacing. Nobody notices this. They notice when one icon breaks it.

{{%figure src="https://media.aenism.com/kitbash-lineup.png" alt="Eight icons in a row: calendar, chart, image, user, a document, tag, bin and star. The document is the odd one out."%}}

You see the stranger before you can say why. Up close, it's three small disagreements: a thinner stroke, square ends where every end in the set is round, and sharp corners where the set uses one smooth curve.

{{%figure src="https://media.aenism.com/kitbash-up-close.png" alt="The set's file-02 beside the stranger, with its three differences marked: a 1.3 stroke instead of 2, square ends, and sharp corners."%}}

Nobody has to name these to feel them. A set is hundreds of these small agreements.

We found 93 things the product needs that the set doesn't have. A ghost. A handshake. A PDF file. Drawing them by hand is slow, and by the fortieth icon, drift creeps in. So we taught Claude to draw them the way the set would. Not from imagination. By borrowing.

It works through six strategies, in this order:

1. **Kitbash.** Build from parts the set already has.
2. **Make room.** Cut the base so a badge can breathe.
3. **Same icon, filled.** Derive the solid from the line.
4. **Follow the name.** Words like *-off* and *-plus* carry rules.
5. **Draw with the set's shapes.** When there's no family to borrow from.
6. **Start from a sketch.** When the eye beats the rules.

## Measure before you draw

Every set has rules nobody wrote down. The first step is reading them off the icons. Not from a style guide. From the drawings.

{{%figure src="https://media.aenism.com/kitbash-measure.png" alt="A calendar-plus icon on a 24-unit grid, annotated: live area 2 to 22, round ends, one corner curve copied and never redrawn, a 2-unit stroke centred on the line, and a 2-unit gap where the frame stops short of the badge."%}}

For our set, that comes out as:

- **Canvas:** 24 × 24 units.
- **Stroke:** 2 units, round ends, round joins.
- **Live area:** 2 to 22. Nothing touches the edge.
- **Corners:** one smooth curve, reused everywhere.
- **Badge gap:** 2 units between a badge and its base.
- **Floor:** never closer than 1 unit, anywhere.
- **Grid:** points land on whole or half units.

A style guide says what designers meant. The icons say what they did. When the two disagree, the icons win.

## 1. Kitbash

890 icons is a parts bin, and the set already sorts it. It grows in families: one base, many variants. A new icon usually belongs to one, so before any part moves, Claude finds the existing icon most like the new one. That sibling decides where the badge goes, how big things are, and what the solid does.

The set knows things nobody wrote down. Badges go where the base leaves room. A file's badge sits bottom-right. An image's and a bell's sit top-right, because the mountain and the clapper own the bottom.

{{%figure src="https://media.aenism.com/kitbash-four-builds.png" alt="Four builds, parts on the left and the finished icon on the right: file-image from a file page and an image's sun and peak; calendar-clock from calendar-plus and a clock; search-x from zoom-out with x-circle's cross; trash-restore from a bin and folder-move's arrow turned up. Each also shown solid."%}}

Every drawing names the icons it borrowed from, so a reviewer can open the sources and check the parts. Borrow first, draw last. A borrowed part is already right. A drawn part has to prove it.

## 2. Make room

A badge never touches its base. The base gets cut back so there's air between them, and in our set that air is exactly 2 units.

{{%figure src="https://media.aenism.com/kitbash-make-room.png" alt="Four steps on user-cog: the base user icon; the cog placed in the badge slot, colliding with the shoulder; a keep-out circle of the badge plus 2 units of air; and the shoulder cut back to stop at that line."%}}

On the line icon, the stroke breaks where it enters the keep-out and ends with the same round cap as everywhere else. On the solid, the filled shape is cut back by the same 2 units, so the badge reads as its own piece rather than a lump.

Why 2? Any less and the badge fuses with the base at 16 pixels. Any more and it floats away. The set had already settled this. We measured it.

## 3. Same icon, filled

Every icon ships twice, as line and solid. They aren't two drawings. The solid is the line's outside edge, filled in.

{{%figure src="https://media.aenism.com/kitbash-filled.png" alt="Calendar-clock in three steps: the line icon, its outside edge traced 1 unit out, and the solid with the clock's hands cut back out."%}}

Measured across 812 pairs in our set, the solid's edge sits 1 unit outside the line's centre: half the stroke, every time. Details survive as cut-outs. A clock filled solid would lose its hands, so the hands come back as cuts, 2 units wide. The same goes for eyes, windows and wheels.

The solid is assembled from its own parts too, rather than traced from the finished line. Tracing copies every flaw. Building lets each piece follow its own family.

## 4. Follow the name

Names carry rules. Anything ending in *-off* gets a slash. Anything ending in *-plus* gets a plus badge. Claude reads every pair in the set, bell next to bell-off, and measures what the word does.

{{%figure src="https://media.aenism.com/kitbash-off.png" alt="eye-off, bell-off, cloud-off and the new filter-off, each with its slash on the same 45-degree line from corner to corner."%}}

We ran the same measuring on other public icon sets. The words match, but the rules don't. In Material, a *-circle* glyph sits at about 64% inside its ring, and its *-off* slash runs 0.6 units off centre. Tabler and Phosphor put the slash on the centre line. So nothing is assumed. Rules are measured per set, with their spread. A tight spread is a rule. A loose one is a habit, and the closest sibling wins.

## 5. Draw with the set's shapes

Some icons have no family. A ghost isn't a file with a badge. When there's nothing to borrow whole, Claude borrows the shapes instead.

{{%figure src="https://media.aenism.com/kitbash-ghost.png" alt="The ghost on a grid: a 14-unit circle cut at its middle for the dome, straight sides the width of the dome, a hem of two 3.5-unit notches, and eyes taken from face-smile's dots, with no mouth."%}}

The ghost's eyes are face-smile's dots, and it has no mouth on purpose: a ghost with a face is a mascot. Objects with no family are built from circles, the set's corner curve, the 2-unit stroke and its round ends. This is where a designer's eye matters most.

{{%figure src="https://media.aenism.com/kitbash-no-family.png" alt="Fourteen icons with no family in the set: coffee, bird, sailboat, tent, pizza, guitar, chess-knight, cat, fish, flower, helicopter, piano, crown and leaf."%}}

## 6. Start from a sketch

A handshake isn't a part. It's two hands meeting at an angle that has to read at 24 pixels, and it took four rounds.

{{%figure src="https://media.aenism.com/kitbash-handshake.png" alt="Four handshake attempts: round 2 with sleeves as loose lines, sent back; round 4A with blocky sleeves; round 4B, withdrawn; and round 4C, from the designer's drawing, shipped."%}}

What fixed it was the designer drawing it. Not on the diagonal, but upright, on whole units, and then rotated. Claude rebuilt that method, not just the outline: build it square to the grid, where straight edges stay crisp, and turn it last, so nothing drifts.

{{%figure src="https://media.aenism.com/kitbash-upright.png" alt="The handshake built upright on the grid, turned 45 degrees, then filled as a solid; below, the designer's drawing beside the version rebuilt on the grid."%}}

A folder-open icon went the other way. It was right from the first trace of a sketch, with two nudges after: the hinge 2 units left, and more skew so the flap reads open.

## Nothing ships on vibes

Every drawing passes the same inspection before a person sees it.

{{%figure src="https://media.aenism.com/kitbash-checks.png" alt="Four checks: gap, grid, overlap and lint, then a table of blind-redraw overlap with the real icon: Tabler 99.8%, Phosphor 94.2%, Infinni 94.1%, Material 84 to 87%."%}}

- **Gap.** At least 2 units between badge and base, and at least 1 between anything else. On file-pdf, the P sits 0.5 from the D. It was flagged, and the designer looked and kept it. Checks inform. People decide.
- **Grid.** Every point lands on a whole or half unit. 10.37 renders soft; 10.5 renders crisp.
- **Overlap.** Claude redraws icons the set already has, blind, and lays each attempt over the real one. The first clock-plus borrowed clock-out's short hand, but the real one keeps the full hand. The next round knew.
- **Lint.** The icon package's own rules, the same ones every hand-drawn icon passes. All 180 files pass.

## Draw, judge, redraw

Each icon goes from a brief to two or three options, through the checks, onto a shared judging page. A designer picks an option and leaves a note, and the notes go straight into the next round. Final solids are rebuilt in Figma for true curves, then checked against the draft.

93 gaps went in. After four rounds, 90 icons came out, each in line and solid: 180 files. Three were left out. A store icon wasn't needed, because building-02 already does the job, and payout and user-headset were dropped.

## What it can't do

- **Decide meaning.** It matches the set. It doesn't know a handshake should feel friendly, or that a ghost with a mouth turns into a mascot.
- **Hands and gestures.** The handshake took four rounds. A designer's sketch fixed it in one.
- **Sets drawn by rule.** Material redraws each concept on its own, so there are fewer parts to borrow. Overlap there plateaued at 84 to 87%.
- **The final call.** Every icon here was picked by a designer. Claude drafts. People choose.

## How to ask for an icon

Five lines. The more you know about meaning, the less anyone has to guess.

```text
NAME     file-pdf
MEANS    PDF, export, report, contract, statement
CLOSEST  file-04, file-lock-02
SKETCH   optional; a phone photo of a napkin is fine
USED IN  export menu, 16 px
```

Bring the meaning. The set brings the parts.
