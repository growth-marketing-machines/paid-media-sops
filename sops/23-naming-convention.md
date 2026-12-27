# 23: Naming Convention

## One Name That Works on Every Platform

If ads are named "Video 3 - Copy", nobody can say which persona is working. A good name lets you group results by any part of the idea, on any platform, and lets the [creative map](../tools/creative-map.html) draw itself.

---

## The Ad Name

```
persona_angle_circumstance_format_stage_version
```

```
runner_knee-pain_race-signup_talking-demo_early_v1
```

| Part | Question | Examples |
|---|---|---|
| **persona** | Who is it for? | `runner`, `gift-buyer`, `new-parent` |
| **angle** | Why would they buy? | `knee-pain`, `saves-time` |
| **circumstance** | What is happening right now? | `race-signup`, `just-moved` |
| **format** | What does it look like? | A code from `22-format-library.md` |
| **stage** | How much do they know? | `early` (problem-aware or unaware), `middle` (solution-aware) or `late` (brand-aware). Use only the one word. See Step 5 of SOP 14 |
| **version** | Which cut? | `v1`, `v2` |

You can add more after the version, and the map will ignore it. A useful order is length, talent, then launch date: `..._early_v1_30s_jo_270105`.

### The Rules

1. **Underscore between parts. Dash inside a part.** `knee-pain`, never `knee_pain`. One stray underscore shifts everything after it.
2. **Lowercase only.** Some analytics tools count `Runner` and `runner` as two things.
3. **No spaces, no "&", no emoji.** They turn into codes inside links.
4. **Always fill all six parts.** Use `any` when a part truly does not apply. If half your names say `any`, the ads are too general.
5. **Dates are YYMMDD,** so they sort.
6. **Never leave "- Copy".** A real change gets a new version. A new idea gets a new name.
7. **Same word every time.** Keep one list of allowed words, and add to the list before you use a new one. The Options tab of the creative map works for this.

**When is it a new version?** Same five parts, small change: `v2`. If any of the five parts changes, it has a new name already.

---

## Campaigns and Ad Sets

Go from broad to narrow. Do not repeat what the level above already says.

| Level | Pattern | Example |
|---|---|---|
| **Campaign** | `channel_type_market_product_YYMMDD` | `meta_abo-test_us_lamp_270105` |
| **Ad set or ad group** | `audience_theme_YYMMDD` | `broad_new-remote-job_270105` |
| **Ad** | the ad name above | `home-worker_better-on-calls_new-remote-job_talking-demo_early_v1` |

---

## Where the Name Goes on Each Platform

| Platform | Put the ad name on | Watch for |
|---|---|---|
| **Meta** | The ad | Names in links lock when you publish. See below |
| **TikTok** | The ad | If you run a creator's post, still name the ad, not only the video |
| **Pinterest** | The ad | Pins have their own titles that people can see. Keep the code out of those |
| **YouTube and Demand Gen** | The ad | Name the video file the same way so the two match |
| **Performance Max** | The asset group | Use `mixed` as the format, since one group holds many |
| **Google Search** | The ad group | The person typed the angle. Use `text` as the format |
| **LinkedIn, Reddit, AppLovin, Snapchat** | The ad or creative set | Same name, no changes |

**Performance Max has one more rule.** Google mixes the headlines, images and descriptions inside a group, so every asset must make sense beside every other one. If one headline is for gift buyers and another is for students, that is two asset groups. A group that cannot share one name should be split.

---

## Links and Tracking

Pass the name so your analytics can use it, and pass the ID so you can always match it later. **Names can change. IDs do not.**

| Platform | Add to the link |
|---|---|
| **Meta** | `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_id={{ad.id}}` |
| **TikTok** | `utm_source=tiktok&utm_medium=paid&utm_campaign=__CAMPAIGN_NAME__&utm_content=__CID_NAME__&utm_id=__CID__` |
| **Pinterest** | `utm_source=pinterest&utm_medium=paid&utm_campaign={campaign_name}&utm_term={ad_group_name}&utm_id={adid}` |
| **Google** | `utm_source=google&utm_medium=paid&utm_campaign={campaignid}&utm_content={creative}` |
| **LinkedIn** | `utm_source=linkedin&utm_medium=paid&utm_campaign={{CAMPAIGN_NAME}}&utm_id={{CREATIVE_ID}}` |

Things to know:

- **Meta locks names at first publish.** If you rename an ad later, Ads Manager shows the new name while the link [keeps sending the old one](https://www.facebook.com/business/help/2360940870872492). Name it correctly before it goes live. Editing the link settings afterward [may restart learning](https://www.facebook.com/business/help/2360940870872492).
- **Google sends IDs, not names.** Its standard [link parameters](https://support.google.com/google-ads/answer/6305348?hl=en) include the campaign, ad group and ad ID. Match them to names in a sheet, or type the name into a custom parameter.
- **TikTok's codes** use [two underscores on each side](https://ads.tiktok.com/help/article/track-offsite-web-events-with-utm-parameters).
- **Pinterest** fills in [names and IDs](https://help.pinterest.com/en/business/article/third-party-and-dynamic-tracking) only when the ad is live, so previews look broken.
- **LinkedIn** [needs capitals](https://www.linkedin.com/help/lms/answer/a5968064) inside double brackets.

Click one live ad per platform and read the address bar before you trust any of it. If your store or measurement tool already sets its own link rules, follow those and keep the ad name.

---

## Fixing an Account That Is Already Messy

1. **Do not rename everything today.** Start with the next ad you launch.
2. **Rename the live ads that get most of the spend.** Often that is under 20 ads. Reports and the map will use the new name. Links on Meta will keep the old one.
3. **Write down the date and the old names** in a sheet, so old reports still make sense.
4. **Leave paused ads alone** unless you bring them back.
5. **Paste the names into the creative map.** It lists every name it cannot read and every word that is not on your list. You can tag an old name there instead of renaming the ad.

---

## Then Use It

Once a month, group spend and results by each part of the name.

| Question | Group by |
|---|---|
| Are we talking to one person? | persona |
| Are we saying one thing? | angle |
| Does the money follow the plan? | stage |
| Do all our ads look alike? | format |

**Read these as clues.** One persona may look better only because it got your best video. If a pattern matters, test it: same everything else, one part changed.
