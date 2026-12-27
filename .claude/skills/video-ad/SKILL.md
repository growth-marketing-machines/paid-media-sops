---
name: video-ad
description: Write a short video ad brief with a script in which every line earns the next one. Use when someone asks for a video ad, a video brief, a UGC script, a creator brief, hooks, or a new video idea to add variety. Picks an unused persona, angle, circumstance and journey stage, adds a random video format and length, then cuts any line that would make people scroll.
argument-hint: "[persona_angle_circumstance_format_stage] (optional, use any to leave a part open)"
---

# Video ad brief

This is one way to add variety to an account, not the only way to make an ad. Make one brief, show it, and stop.

## 1. Get the brand and the gap

Follow steps 1 and 2 of `.claude/skills/static-ad/SKILL.md`, but run:

```bash
node tools/pick.js my-brand/creative-map.json --type video
```

It also picks a length, because an account full of 30-second videos is not diverse. Use `--seconds 15` if the user wants a set length. `max_spoken_words` is a ceiling. Aim lower, since silence and action count too.

## 2. Decide what it looks like

The map gives you the idea, not the video. Follow step 3 of the static ad skill to write three visual directions and let the user choose, but compare these: **place, who or what is on camera, the first thing that moves, camera style** (held phone, fixed, over the shoulder, screen recording), **pace, and sound** (voice, silence, music, real noise). A new person saying the same thing in a new kitchen is the same ad.

## 3. Write the script

**The one rule: every line's only job is to make them stay for the next line,** while the case for buying gets stronger.

1. **Hook.** Write three that work in different ways, such as a strange picture, a doubt said out loud, or the result first. Each must make sense with the sound off and name the person or the problem. Pick one and say why. Do not open with a greeting, the brand name or "Are you tired of".
2. **Middle.** Show it, don't say it. Each line answers the question the last one raised and opens a new one. Put the strongest proof before the halfway point, because many people never reach the end.
3. **End.** One action, in the words a person would use. Match it to the journey stage: early ads earn a click to learn more, late ads ask for the sale.

Write how the persona talks. Follow `format_guide`, including `careful`, and the "cannot say" list in `brand.md`.

## 4. Hunt for the boring line

Read the script as someone with a thumb on the screen. Test each line:

- **Delete it.** Does the ad still make sense? Then it stays deleted.
- **Do they already know it?** Read `stage_guide`, and cut lines that explain it. A middle ad does not open by teaching the problem.
- **Swap the brand.** Could a competitor say it word for word? Make it specific, or cut it.
- **"And?"** Does it leave the viewer wanting the next line? If not, reorder or rewrite it.
- **Watch it muted.** Does something new happen on screen at least every 3 seconds?

Rewrite until every line passes. Count the spoken words and divide by 2.5 for the seconds. If it runs over, cut words. Ask the user to read it aloud once before filming.

## 5. Hand over the brief

Keep everything except the script table under 250 words.

```
NAME        the name from the picker
THE IDEA    One sentence a stranger would understand.
WHO         Persona, circumstance, journey stage, in plain words.
LOOK        Place, who is on camera, first movement, camera style, pace and sound, in one line, so the next brief can avoid repeating it.
LENGTH      Seconds, and spoken word count.
HOOKS       The one we use, then two spares to film on the same day.
SCRIPT      Table: Time | We see | We hear | Why they stay
CUT         The two most tempting lines you removed, and why they were boring.
SHOOT       Place, props, who is on camera, 9:16, captions on.
PROOF       The real review, number or fact behind each claim, where it came from, and any permission or disclosure needed.
WHY THIS    Which gap it fills, and what would show the idea is wrong.
```

**True:** nothing invented. If you need proof you do not have, write `[need: real review about X]`. A creator can only give a personal opinion they really hold, so mark those lines "in your own words".

**Human:** check the words against "Tells to Look For" in Part 1 of `sops/16-de-slop.md`.

**After launch:** use hook rate and hold rate in `sops/05-creative-metrics.md` to find the line where people leave, and rewrite that one first.

Save it to `my-brand/briefs/<name>.md`. Never upload or launch anything from this skill.
