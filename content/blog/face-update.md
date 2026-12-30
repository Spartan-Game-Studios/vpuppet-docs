---
title: A simpler FACE window
description: Moods, one strength slider, both sides of your face in step, and CHECK MY FACE to fit every shape to you.
date: '2026-12-20'
---

<div class="vp-date"><a href="/blog/">← Blog</a>December 20, 2026</div>

Your avatar's face is only as good as its tuning. Until now, tuning it in VPuppet meant the FACE window's table: 52 ARKit blendshapes, each with a gain and a curve, and the left and right sides set separately. Powerful, but a lot to take in when all you want is a bigger smile.

This update rebuilds the FACE window (`F`) around a simple view and a guided check. The full table is still there for when you want it.

![The FACE window's SIMPLE view: face map, moods, strength and features](/blog/face-update/en/simple.webp)

## Start with a mood

**MOOD** sets the character of the whole face in one click:

- **CALM**: softer everything, for a relaxed look.
- **NATURAL**: your face as the camera sees it. This is the default.
- **CHEERFUL**: bigger smiles and lifted brows, softer frowns.
- **MOODY**: stronger frowns, softer smiles.
- **ANIME**: big eyes, brows and mouth, for stylised models.

Below it, **STRENGTH** turns the whole face up or down, from SUBTLE to BIG. It leaves blinks alone, so even a subtle face still closes its eyes fully.

## Then fine-tune features

**FEATURES** lists six things your face does: blink, smile, brows up, frown, mouth open and pucker. **MORE FEATURES** adds seven more: eyes wide, squint, sad mouth, teeth, lips in, cheeks and sneer.

Each feature has a live meter, so you can see it react as you move, and a − / + slider of up to three steps either way. A feature drives both sides of your face together: one smile control, not a left and a right one that drift apart.

Point at a feature and the face map above lights up the part of your face it reads. The map can show a **MESH** or **DOTS**.

**RESET** goes back to NATURAL, middle strength and no trims.

## CHECK MY FACE

Everyone's face moves differently, and webcams see some expressions better than others. **CHECK MY FACE** measures yours:

1. Sit as you usually do, in your usual light.
2. Press **CHECK MY FACE**. The window shows one instruction at a time above the face map.
3. Hold a neutral face, then each expression as it asks: blink, eyes wide, brows up, frown, a big smile and so on. Each step gives you a moment to get ready, then a few seconds to hold it.

![A step of CHECK MY FACE](/blog/face-update/en/check.webp)

When it finishes, VPuppet fits every shape to how far your face really moves, so your biggest smile becomes a full smile on your avatar. It also stores your neutral face, as [CALIBRATE](../docs/getting-started.md#calibrate) does.

- The result applies at once, with an **UNDO** button in case you liked it better before.
- Not every face does everything. If the camera barely saw an expression, that feature gets a note with **CHECK IT**, which checks just that expression again.
- **SKIP** passes over an expression you can't make. **STOP**, or closing the window, cancels with nothing changed.

![The result, with UNDO and a feature the camera barely saw](/blog/face-update/en/result.webp)

Your mood and strength still apply on top of the check, so you can check once and then switch between CHEERFUL and MOODY as you like.

## ADVANCED

Prefer the knobs? **ADVANCED** has the full table of shapes, with each one's gain, curve and live output. **CHANGE LEFT AND RIGHT TOGETHER** is on by default, so editing `eyeBlinkLeft` changes `eyeBlinkRight` too. Untick it to tune the sides separately. You can also save your own presets here.

![ADVANCED: every shape, with left and right linked](/blog/face-update/en/advanced.webp)

Editing the table makes your gains custom: the SIMPLE view says so and shows no mood picked. Pick a mood to go back to the simple settings. Your hand-set gains are saved first, as a preset called **MY GAINS**.

## If you tuned your face before

Nothing changes on its own. If you set gains by hand before this update, VPuppet keeps them and opens with them as custom. Pick a mood whenever you're ready; your old gains stay saved as MY GAINS.

## Get it

The update is out now on Steam for macOS, Windows and Linux, in the full app and in the free demo. Questions or problems? **HELP** (`F1`) has links to our Discord and to bug reports.
