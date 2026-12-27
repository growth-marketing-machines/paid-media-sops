---
name: static-ad
description: Write a one-page brief for a static image ad that fills a gap in the brand's creative map. Use when someone asks for a static ad, an image ad, a static brief, or a new ad idea to add variety. Picks an unused persona, angle, circumstance and journey stage, adds a random format, and writes the ad from the brand's real proof.
argument-hint: "[persona_angle_circumstance_format_stage] (optional, use any to leave a part open)"
---

# Static ad brief

This is one way to add variety to an account, not the only way to make an ad. Make one brief, show it, and stop.

## 1. Get the brand

Read `my-brand/brand.md`. Ask for anything below that is missing, in one message, and save the answers there:

- What you sell, the price, and the page the ad will send people to
- Who buys, and what they say about it (reviews, survey answers or support tickets, pasted in)
- Claims you can prove, and anything legal says you cannot say
- Look: colors, fonts, logo, product photos, or a link to a brand kit
- Any current offer

`my-brand/` is ignored by git, so it stays off GitHub. Never fill a blank with a guess.

## 2. Find the gap

Use the first of these that works:

1. **Saved map:** `my-brand/creative-map.json`, made by `/build-matrix`, or saved from the Ads tab of `tools/creative-map.html`.
2. **Live account:** if an ad account tool is connected, ask which account, then read ad names and the last 7 days of spend. Read only. Put them in a new `my-brand/creative-map.json` shaped like `tools/example-map.json`.
3. **Ask:** who it is for, why they would buy, what is happening in their life, and how much they already know. Save those as the map.

Then run this. Add `--name <argument>` if the user gave one.

```bash
node tools/pick.js my-brand/creative-map.json --type static
```

It draws from the best gaps, adds a random format, and skips ideas already in `my-brand/briefs/`. Show the seed so the pick can be repeated. Without Node, choose by hand: a pairing no live ad uses, at least two variables away from every live ad, in a format from `tools/formats.json` that is not live.

**Sense check.** Would this person really be in this situation, wanting this? Is there a real customer line that supports it? Stars in the map belong to single options, so they do not prove the pairing. Does the format suit the brand image in `brand.md`? If it fails, say why and run the picker again with a new seed and `--avoid <the rejected name>` (commas between several). After three misses, ask the user.

If `open_slots` is 0, say the budget is full, so this ad should replace one.

## 3. Decide what it looks like

The map gives you the idea, not the picture. Read what customers said about this persona and circumstance (`my-brand/customers.md`, if it exists), the product facts, the brand image in `brand.md`, and the briefs already in `my-brand/briefs/`. Then write three visual directions, one sentence each. They must differ from each other in at least three of these:

- **Place:** where are we? Use the circumstance, not a studio by default
- **Subject:** a person, a hand, the product, an object that stands for the problem, or only words
- **Moment:** before, during or after the problem
- **Framing:** extreme close-up, flat from above, wide, or seen through something
- **Color and light:** what fills most of the frame
- **Words:** none, one line, or most of the image

Drop any direction that a competitor could run with their logo, or that shares three or more of these with a live ad or an earlier brief. Show what is left, say which you would pick and why, and let the user choose. All three must still look like the brand.

## 4. Write the brief

Follow `format_guide`, including `careful`. The sketch in `tools/formats/` only shows how the format is laid out. Never copy it as a design. Check every claim against the "cannot say" list in `brand.md`, including what the picture implies. Read `sops/14-creative-strategy-briefing-copywriting.md` if you need more on angles. Keep it to one page:

```
NAME        the name from the picker
THE IDEA    One sentence a stranger would understand.
WHO         Persona, circumstance, journey stage, in plain words.
ON THE AD   Every word on the image, in reading order. Mark the headline.
LOOK        Place, subject, moment, framing, color and words, in one line, so the next brief can avoid repeating it.
PICTURE     What we see, where it sits, what is biggest, which colors. Enough to draw it.
AROUND IT   Primary text, headline, button, landing page.
SIZES       4:5 and 9:16. Keep words clear of the top and bottom of 9:16.
PROOF       The real review, number or fact behind each claim, where it came from, and any permission or disclosure needed.
WHY THIS    Which gap it fills, and what would show the idea is wrong.
```

## 5. Check it before you show it

- **Two seconds:** cover everything but the headline and picture. Is the point clear?
- **Right stage:** read `stage_guide`. Cut anything that explains what this person already knows. A middle ad does not teach the problem.
- **One idea:** cut anything that supports a second one.
- **Different:** name the closest live ad or earlier brief, and say what a stranger would see that is different. Two split-screen ads look alike even with different names. If you only have ad names, ask for a screenshot.
- **True:** remove any review, number, quote, deadline or stock count without a source. Write `[need: real review about X]` instead.
- **Human:** check the words against "Tells to Look For" in Part 1 of `sops/16-de-slop.md`. For a real launch, have someone else read it.

Save it to `my-brand/briefs/<name>.md`.

## 6. Offer the image

If an image tool is connected, offer to make a draft. Put only the picture in the prompt, and add the words afterward so they are spelled correctly. Use the real product photo, because a generated product will be wrong in small ways. Do not generate a person as if they were a customer. If there is no image tool, the brief is the finished work.

Never upload or launch anything from this skill.
