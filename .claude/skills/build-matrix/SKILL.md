---
name: build-matrix
description: Build a brand's creative matrix (personas, angles, circumstances, formats, journey stages) from real customer evidence, export every combination to a spreadsheet, and draw them on the creative map. Works without an ad account. Live ads can be added to show the gaps, even with messy names. Use when someone asks to build a matrix, find what their ads are missing, check creative diversity, or says "we have plenty of variety but the account is not working".
argument-hint: "[brand name or website] (optional)"
---

# Build the matrix

Most brands think their ads are diverse because the model or the setting changed. This finds the people, reasons and moments they have not thought of. Your job is to push, not to agree.

## 1. Ask what they have

Read `my-brand/brand.md` if it exists. Then ask for this in one message, and take whatever they have:

- **Customer evidence:** post-purchase surveys, reviews, customer interviews, support tickets, demographic data. Files or pasted text. Ask them to remove names, emails and addresses first.
- **Product:** what it is, the price, what it replaces, what they can prove, and what they cannot say.
- **Brand image:** how should it feel, and what must it never look like? Ask for one brand they admire and one they would hate to be mistaken for. A luxury toothbrush should not get a silly ad.

No evidence? Say the matrix will be built on assumptions, then ask, one at a time: Who bought most recently, and why that week? What did they use before? What nearly stopped them? Who buys it that you did not expect?

Save brand answers to `my-brand/brand.md`. Save the useful customer lines, word for word with their source, to `my-brand/customers.md`. The ad skills write from both.

## 2. Draft the options

Aim for 6 to 10 of each. Use short codes like `new-remote-job`, with a note after `|` in the customer's words.

| Part | The question | Weak | Strong |
|---|---|---|---|
| Persona | Whose life is this? | women-25-34 | night-shift-nurse |
| Angle | Why would they buy? | high-quality | stops-the-green-ear |
| Circumstance | What happened that makes them buy **now**? | wants-earrings | lost-one-at-a-wedding |
| Format | What does it look like? | video | codes from `tools/formats.json` |

Stage is always one of these. Explain them to the user the first time you use them:

| Stage | What they know | The ad should | Skip |
|---|---|---|---|
| `early` (unaware or problem-aware) | They feel the problem, or have not noticed it yet | Name the problem better than they can | Discounts and the hard sell |
| `middle` (solution-aware) | The problem, and that solutions exist. They have not picked one | Show why your kind of solution wins | Explaining the problem |
| `late` (brand-aware) | They know you, but have not bought | Remove the last doubt, give a reason to buy now | Introducing the problem or the type of product |

**Mark the evidence.** `***` many customers said it, `**` several did, `*` one did or you saw one sign. No star means it is an assumption. Never star a guess.

**Circumstance is where most brands go blank.** Look for events: a move, a breakup, a new job, a season, a deadline, something that broke, a gift that is due. If it is true all year, it is an angle or a persona.

**Go past the obvious.** At least three personas and three circumstances should be ones they did not mention. Try the person who buys it for someone else, the one who swore they never would, the one using it for the wrong job, and the one replacing a competitor.

**Formats must suit the brand image.** Leave out any that break it, and tell them which and why. Everything else stays, even if they have never tried it. "On brand" limits how an ad looks, not who it is for.

**Never pair these.** List pairs that make no sense, such as `gift-buyer + new-remote-job`.

Show the lists. Point out which are assumptions, and ask what is wrong and what is missing. Get a yes before you go on.

## 3. Build the map

Save `my-brand/creative-map.json`, shaped like `tools/example-map.json`, with one option per line. Leave `ads` empty for now, and leave out `budget` and `cpa` if you do not know them. Then run:

```bash
node tools/matrix.js my-brand/creative-map.json
```

It writes two files:

- **`creative-matrix.xlsx`:** all the options, every combination in random order, and the evidence behind each option. It opens in Google Sheets. If they edit the Options tab, save that tab as CSV and run it again with `--options <file.csv>`.
- **`creative-map.html`:** a galaxy where every dot is an ad they could make.

Thousands of combinations is normal. It is a map, not a to-do list. Without Node, load the JSON file into `tools/creative-map.html` instead.

**This is a finished result.** Give them both files, and name the two or three ideas with the best evidence that surprised you. Then ask: "Do you want to add your live ads and see what you are missing? You can connect your ad account, export a file or paste a list. You can also skip this."

If they skip it, go to step 6.

## 4. Optional: add their live ads

Read ad names and the last 7 days of spend, from a connected ad account (read only), an export or a pasted list. An ad is live if it spent money in those 7 days.

**Expect messy names.** Most small accounts have "Video 3 - Copy". Do not make them rename anything first.

- **Names that follow `sops/23-naming-convention.md`** match on their own.
- **Names with their own pattern,** such as `Sarah_UGC_Gift_v2`: ask what each part means, then translate it.
- **Names that say nothing:** look at the ad, or ask for a screenshot. Never guess from the name.

Write one line per ad: `real ad name => persona_angle_circumstance_format_stage`. Tag what a stranger would understand, not what the brand meant. Pick the stage from what the ad assumes they already know: if it opens by teaching the problem, it is `early`. If nothing in the ad says why to buy now, the circumstance is `none`. Show the tags and let them correct you before they count.

Put the ads in `ads` as `name, spend`, and the tags in `tags`. Put quotes around a name that has a comma. Run step 3's command again. Each live ad gets the color of its persona, light for early and dark for late. Everything gray has no ad. Fix anything in `not_in_options` (often a typo) and `needs_a_tag`.

Offer a list of new names they can use from the next ad on. They do the renaming themselves.

## 5. Tell them the truth

In under 150 words, using only the numbers the tool printed:

1. How many live ads they have, and how many **different ideas** that is. Two ads for the same person, reason and moment are one idea.
2. Which stage most of them sit in, and how many have no circumstance.
3. The three gaps with the best evidence, and the customer line behind each. If a gap is an assumption, say so.

If they say "but we have variety", name two of their ads that look different and say the same thing. Low variety is one possible reason an account struggles, not proof. Point to `sops/04-diagnostic-engine.md` for the others.

## 6. Hand off

The matrix says who, why, when, what format and what stage. It does not say what the ad looks like. Offer to work that out for one idea with `/static-ad` or `/video-ad`.

Never upload, launch, rename or pause anything from this skill.
