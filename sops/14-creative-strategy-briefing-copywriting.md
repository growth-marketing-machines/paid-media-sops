# 14: Creative Strategy, Briefing, and Copywriting

## From Messaging Strategy to Ad Production

This document covers everything between "we know who we're targeting" and "the ad is live." It defines how to build a creative strategy, brief new concepts, write ad copy for paid social and paid search, and connect creative decisions back to performance data. It pulls from proven frameworks in the industry and integrates them with our measurement philosophy.

The creative metrics doc (`05-creative-metrics.md`) covers the diagnostic side: hook rate, hold rate, CTR, creative fatigue signals. This doc covers the strategic and production side: what to make, why, and how to write it.

---

## PART 1: THE CREATIVE STRATEGY FRAMEWORK

## The Creative Stack

Every ad is built from layers. Working top-down:

```
Pain/Desire (what problem does the product solve or what desire does it fulfill?)
    ↓
Persona (who specifically experiences this pain/desire, and in what life context?)
    ↓
Messaging Angle (why they would buy: the human truth at this pain × persona intersection)
    ↓
Circumstance (what is happening in their life right now that makes today the day?)
    ↓
Journey Stage (early, middle, or late: how much do they already know?)
    ↓
Creative Mechanic (how does the ad make the viewer arrive at the truth?)
    ↓
Hook (the opening line or visual that stops the scroll)
    ↓
Ad Copy (AIDA framework, structured per platform)
    ↓
Visual Format (the production structure: video, static, carousel, UGC, etc.)
    ↓
Landing Page (the page that keeps the promise: advertorial, listicle, product page, offer page)
```

Most people start at the bottom (picking a format, writing a hook) without defining the layers above it. That produces random ads. This framework produces systematic creative coverage.

### The Five Diversity Variables

Targeting settings do less every year. The ad itself tells the platform who it is for, so the range of your creative sets the range of people you can reach. Most teams stop at persona × angle. That is two variables, and it is why their "20 new ads" all find the same buyers.

| Variable | The question it answers | Examples |
|---|---|---|
| **Persona** | Who is this for? | New mom, marathon runner, night-shift nurse, gift buyer |
| **Angle** | Why would they buy? | Saves time, stops the pain, looks better, costs less over a year |
| **Circumstance** | What is happening right now that makes them act? | Just moved, wedding in 8 weeks, old one broke, first cold week of the year, new job |
| **Format** | What does it look like? | UGC video, polished video, static, carousel, screenshot, meme, founder to camera, text-only |
| **Journey stage** | How much do they already know? | Early, middle, late (see Step 5) |

**Circumstance is the one almost everyone skips.** Persona and angle explain why someone *might* buy. Circumstance explains why they buy *this week*. The same runner with the same knee pain is a different buyer the day after signing up for a race.

**The math.** Four options for each of the first four variables, across three journey stages:

```
4 personas × 4 angles × 4 circumstances × 4 formats × 3 stages = 768 combinations
```

**768 is a map, not a to-do list.** Many cells will make no sense for your product, and you cannot afford to test most of the rest. Use the map to do three things:

1. **See what you have never tried.** Tag every live ad with all five variables. The gaps are usually obvious within ten minutes.
2. **Make each new ad count as new.** Change at least two variables, and make one of them something a viewer can see. Swapping a headline color changes none.
3. **Choose cells with evidence.** Fill them from survey answers, reviews, support tickets and past winners, not from a brainstorm.

**Name ads so the map builds itself:** `persona_angle_circumstance_format_stage_version`, for example `runner_knee-pain_race-signup_talking-demo_early_v1`. You can then report results by variable, not only by ad. The full rules for every platform are in `23-naming-convention.md`.

**See it.** Open the [creative map](../tools/creative-map.html) in a browser. Every combination is a gray dot, and each live ad gets the color of its persona, so a persona with no ads is easy to spot. Aim for color in every slice, and check more than one view: an account can cover every persona and still miss a circumstance. The map shows coverage, not whether the ads work. In Claude Code, [`/build-matrix`](../.claude/skills/build-matrix/SKILL.md) helps you write the options from your own customer evidence. For ideas on what an ad can look like, use `22-format-library.md`. Borrow formats from industries far from yours, and not from your competitors.

---

### The Landing Page Is Part of the Ad

You see the page only after a click, so it is easy to forget it when you plan creative. Treat the page as part of the ad. The same ad sent to a listicle and to a product page is two different experiences.

**Match the page to the journey stage:**

| Journey stage | Pages to try | The page's job |
|---|---|---|
| **Early** (problem-aware) | Advertorial, blog article, quiz | Explain the problem and introduce a new way to solve it |
| **Middle** (solution-aware) | Listicle ("7 reasons..."), comparison page, collection page | Help them choose |
| **Late** (brand-aware) | Product page, offer or promotional page | Remove the last doubt and make buying easy |

If every ad goes to the same product page, this is often the cheapest new test you have. The ads already exist.

**Can the page change your CPM?** We have seen CPMs move in our own accounts when we changed the page. Here is what we can and cannot back up:

| Claim | Status |
|---|---|
| Meta measures the visit. Landing page bounce rate and time on page feed into [ad quality](https://www.facebook.com/business/help/1767120243598011), and lower quality makes ads cost more | Meta says so |
| Meta crawls web pages for advertising. Its [Meta-ExternalAds crawler](https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers) exists for uses such as improving ads | Meta says so |
| Meta reads your page's *content* to decide who sees the ad | Plausible. We found no Meta document that says it |

**How to test it:** run the same ad to two pages, in two ad sets with equal budgets or an A/B test. Change only the page. Compare CPM, CVR and **contribution margin per 1,000 impressions**. That last one catches a page that lowers CPM and also lowers sales.

**Keep it honest.** An advertorial must be recognizable as advertising. Do not dress it up as independent news, and do not invent the reviewer or the ranking in a listicle. Meta also marks down thin pages, pages crowded with ads, pop-ups, and articles split across many clicks.

---

## Step 1: Choose Your Primary Anchor (Pain or Desire)

Every product either solves a problem (pain) or fulfills an aspiration (desire). One of these is your primary anchor. It determines how the entire creative strategy is organized.

**Default: Use PAIN as the primary anchor.** Most ecommerce and DTC products solve functional problems. Pain-led messaging is more specific, more searchable, and more directly tied to purchase intent.

**Exception: Use DESIRE for aspirational or luxury products** where there is no acute functional problem. Fashion, luxury goods, status products, and aesthetic-driven categories are often desire-led.

**Why pain/desire is primary and not persona:** Persona alone does not create compelling messaging. "Hey busy mom, buy this water bottle" says nothing. "Hey, need a water bottle that doesn't leak all over your car while you're running errands with your kids?" says everything. The pain is what makes the message relevant. The persona adds context for how that pain is experienced.

**Pain-led examples:**
- Cystic acne, chronic fatigue, poor sleep, bulky wallet, weak WiFi, bland meal prep
- Products with clear before/after states

**Desire-led examples:**
- Timeless elegance, collector credibility, barista-level coffee at home, hotel luxury in your bathroom
- Products where the "problem" is that life could be more aspirational

---

## Step 2: Map Personas to Your Anchor

Personas are secondary. They represent different life contexts in which people experience the same pain or desire.

**The many-to-many relationship:**

One pain maps to multiple personas:
- Cystic acne → Busy Professional (perception of being unprofessional, harsh prescriptions), Stay-at-Home Mom (no time for self-care, persistent insecurity), Bride-to-be (high-stakes timeline, permanent photos)
- Each experiences the SAME pain but in different life contexts, which means different messaging

One persona can experience multiple pains:
- Busy Professional → Cystic acne, chronic fatigue, poor sleep quality
- Different pains, different messaging angles

**This creates a matrix:**

```
                    Busy Pro    Stay-Home Mom    Bride
Cystic Acne            ✓             ✓            ✓
Folliculitis           ✓             ✓           
Boils                                ✓            ✓
```

Each ✓ is a unique messaging angle opportunity. This is the creative strategy landscape.

**Define each persona by:**
- Demographics: age range, gender, role, life stage
- Psychographics: values, challenges, daily context
- Most importantly: how they experience this specific pain/desire differently from other personas

---

## Step 3: Define Messaging Angles

A messaging angle is the core truth for a specific pain × persona intersection. It is not a tagline or slogan. It is a conversational, human statement that captures the insight.

**Examples:**

| Pain/Desire | Persona | Messaging Angle |
|---|---|---|
| Bulky Wallet | Minimalist professional | "Your wallet sucks" |
| Bored Cat (destructive) | Cat owner with shredded furniture | "Your cat isn't broken, they're bored" |
| Poor Sleep | Exhausted professional | "Melatonin stopped working three months ago" |
| Cystic Acne | Professional burned by dermatologist | "Your dermatologist wrecked your skin" |

**Notice:** Same pain, different persona = different angle. That is the power of the intersection.

**For each intersection, define:**
1. **Use case:** How exactly does THIS person experience THIS pain?
2. **Deepest desire:** What do they really want (beyond the surface)?
3. **Feature/benefit priorities:** Which product aspects matter most to THEM specifically?
4. **Top objections:** What would make THEM specifically hesitate?

**The messaging angle statement should be:**
- Conversational, not corporate ("Your dermatologist wrecked your skin" not "Professional-grade natural healing")
- Something a real person would say or think
- Specific to the intersection, not generic to the product

---

## Step 4: Add the Circumstance

A circumstance is an event or condition that turns "someday" into "today." To find yours, read what customers say about the moment they bought (Bucket 2 in Part 4), and add this to your post-purchase survey: "What was going on that made you buy today?"

| Type | Examples |
|---|---|
| Life event | New baby, new home, engagement, diagnosis, graduation |
| Deadline | Wedding, race, vacation, guests arriving, tax date |
| Breaking point | The old one failed, the third product that did not work, an embarrassing moment |
| Season or environment | First cold week, allergy season, back to school |
| Social trigger | A friend has one, a compliment, a comment that stung |

**Same persona, same angle, different circumstance:**
- Runner, knee pain, *just signed up for a first half marathon*: "16 weeks to race day. Your knees get a vote."
- Runner, knee pain, *coming back after an injury*: "The first run back is the scary one."
- Runner, knee pain, *shoes just wore out*: "Same shoes again? Or the ones that don't hurt?"

Those are three different ads for three different moments, even though a targeting brief would call them one audience.

---

## Step 5: Match the Journey Stage

Plan and grade creative in three stages. They fold neatly over the five classic awareness stages:

| Journey stage | What they know | Classic awareness stages | The ad's job | Skip |
|---|---|---|---|---|
| **Early** | They feel the problem, or have not noticed it yet. They may not know anything fixes it. | Unaware, Problem-Aware | Name the problem better than they can | Discounts and the hard sell |
| **Middle** | They know the problem and that solutions exist. They have not picked one. | Solution-Aware | Show why your kind of solution wins | Explaining the problem |
| **Late** | They know you, but have not bought. | Product-Aware, Most-Aware | Remove the last doubt and give a reason to buy now | Introducing the problem or the type of product |

**Never explain what they already know.** A middle-stage ad can mention the problem in passing, but if its first line teaches the problem, it is an early-stage ad.

**Decide the stage before launch, because the stage decides how you grade the ad.** Holding an early-stage ad to a late-stage standard is how good prospecting gets killed. See the grading table in `08-attribution-windows.md`.

### The Five Awareness Stages in Detail

Every messaging angle deploys across all five stages. The angle stays the same. What changes is how you express it based on where the person is in their journey.

**Stage 1: Unaware:** Does not know they have a problem
- Goal: Make them aware the problem exists
- Approach: Education, revelation, relatable scenarios
- Do not mention the product

**Stage 2: Problem-Aware:** Knows the problem, has not found a solution
- Goal: Agitate the pain, validate their experience
- Approach: Empathy, pain callouts, "tired of...?" framing

**Stage 3: Solution-Aware:** Knows solutions exist, exploring options
- Goal: Position your solution, differentiate from alternatives
- Approach: Category education, comparison, "there's a better way"

**Stage 4: Product-Aware:** Knows your product, considering it vs. alternatives
- Goal: Overcome objections, prove superiority
- Approach: Proof, comparisons, guarantees, reviews

**Stage 5: Most-Aware:** Ready to purchase, needs a final push
- Goal: Close the sale
- Approach: Urgency, guarantees, direct CTA, limited offers

**Example: "Your dermatologist wrecked your skin" across all 5 stages:**
- Unaware: "If your skin is worse after seeing the dermatologist..."
- Problem-Aware: "Why does your prescription burn more than your acne?"
- Solution-Aware: "Natural treatments that heal without destroying your skin barrier"
- Product-Aware: "[Brand] vs your dermatologist's prescription: 847 five-star reviews"
- Most-Aware: "Get [Brand] with our 30-day guarantee. If it doesn't work, keep it free."

**Budget determines stage priority:**
- Lower budgets ($3K-$10K/month): Start with Problem-Aware and Solution-Aware. Find people already looking.
- Scaling budgets ($10K+/month): Invest in Unaware content. Grow the top of the funnel.
- The key to scaling is locking in diverse early-stage messaging across multiple pain × persona intersections.

---

## Step 6: Choose the Creative Mechanic

Before writing the hook, define the creative mechanic. This is the structural mechanism by which the ad makes the viewer arrive at the truth. The mechanic is not what you say (hook) or what it looks like (format). It is the cognitive or emotional move the ad makes.

### The Mechanic Library

**Implied Answer**
The hook poses a question. The visuals silently answer it. No one states the answer. The viewer concludes it themselves.

Why it works: Self-conclusions bypass ad skepticism. The insight lands as the viewer's own thought, not a brand claim.

Example: Hook: "Why does she always stay home?" Visual: Woman in an incredible living room with beautiful decor. Implied truth: Her home is so good she does not need to leave. Brand: Home decor.

Best for: Unaware, Problem-Aware

---

**Social Witness**
Someone other than the customer notices the change. A compliment, a double-take, an unsolicited "what are you doing differently?" The product's impact is validated through a third party.

Why it works: Third-party validation is more believable than self-reported results. It implies the change is visible enough that other people notice.

Example: Woman at work, colleague stops her: "Wait, did you do something different? Your hair looks incredible." She just smiles. Product shown at end, no voiceover.

Best for: Problem-Aware, Product-Aware

---

**Overheard Conversation**
The ad is framed as something you were not supposed to see: a text thread, a DM, a group chat. It feels like eavesdropping, not advertising.

Why it works: Removes the "this is an ad" filter entirely. Viewers process it as social content. Informal framing makes claims more credible.

Example: iMessage thread. Friend 1: "okay don't judge me but I've been using this probiotic." Friend 2: "omg which one." Friend 1 screenshots the product. Ad ends.

Best for: Unaware, Problem-Aware

---

**The Reframe**
Opens by validating a belief the viewer already holds. Then flips the frame entirely. The product is not the hero. The new perspective is.

Why it works: People share things that changed how they think. The Reframe manufactures the "I never thought about it that way" moment, which drives both conversion and organic sharing.

Example: "You've been told you just need 8 hours of sleep." Shows person doing everything right. Flip: "The problem was never the hours. It was the quality." Product: the thing that explains why they are still exhausted.

Best for: Problem-Aware, Solution-Aware

---

**Borrowed Enemy**
Describes a problem obviously caused by a specific competitor without ever naming them. The viewer makes the connection.

Why it works: Naming a competitor triggers defensiveness and legal risk. Not naming them but making the reference unmistakable lets the viewer do the conquesting themselves.

Example: "You waited in all day. They came at 5:55. Then they told you it needs a part." Everyone who has booked a big repair company knows exactly who this is about. The local company with one-hour arrival windows is the obvious alternative.

Best for: Solution-Aware, Product-Aware

---

**Trojan Horse**
The ad looks like educational content, entertainment, or a personal story until the final 20%, where the product appears naturally. The viewer is emotionally invested before they realize it is an ad.

Why it works: Ad avoidance is highest at the moment of recognition. The Trojan Horse delays recognition until the viewer is already engaged.

Example: Opens as a genuine cooking tutorial on how to properly dice an onion. Full technique breakdown, genuinely useful. Two minutes in: "and obviously it helps that this knife actually holds an edge." Product was barely the point.

Best for: Unaware audiences who would scroll past a traditional ad

---

**Contrast Without Comment**
Shows two realities side by side (before/after, with/without) but never editorially tells the viewer which is better. The visual makes it obvious.

Why it works: Stating the obvious feels like an ad. Showing it and letting the viewer conclude feels like evidence. The absence of editorializing is a credibility signal.

Example: Split screen, no voiceover. Left: groggy wake-up, hitting snooze. Right: waking up naturally before the alarm, stretching, looking rested. Nothing said. Everything communicated.

Best for: Problem-Aware, Solution-Aware

---

### Mechanic Selection Guide

| If you want the viewer to... | Use this mechanic |
|---|---|
| Conclude the truth themselves from a visual | Implied Answer |
| Believe results through someone else's reaction | Social Witness |
| Lower their ad guard completely | Overheard Conversation |
| Have a "I never thought about it that way" moment | Reframe |
| Recognize a competitor without you naming them | Borrowed Enemy |
| Engage before they realize it is an ad | Trojan Horse |
| Feel the gap without being told what to think | Contrast Without Comment |

**Mechanics can be layered.** A primary mechanic shapes the concept architecture. A secondary adds depth. Common pairings: Implied Answer + Social Witness, Trojan Horse + Reframe, Overheard Conversation + Social Witness.

---

## Step 7: Write the Hook

The hook is the opening 1-3 seconds that stops the scroll. It is a tactical expression of the messaging angle at a specific awareness stage, using a specific psychological trigger.

### The 8 Psychological Triggers

Every effective hook leverages at least one. The best combine two.

**1. Pattern Interrupt:** Break mental autopilot. Say something unexpected or counterintuitive.
"Stop moisturizing your face."

**2. Identity Call-Out:** Make the right people self-select immediately.
"If you're a bride with cystic acne, watch this."

**3. Pain Agitation:** Mirror their internal monologue. Make the pain feel acute.
"You've tried everything and your skin is still breaking out."

**4. Curiosity Gap:** Create an open loop they need to close.
"The ingredient on your label that nobody explains."

**5. Social Proof / Credibility:** Real people, real results, real specificity.
"I've been breaking out since I was 12. Here's what finally worked at 29."

**6. Contrarian / Myth-Busting:** Challenge a belief they hold.
"Retinol is the reason your skin keeps purging."

**7. Aspiration / Desire:** Show them what is possible on the other side.
"You're 6 weeks away from not thinking about your skin anymore."

**8. Urgency / Stakes:** Make inaction feel costly.
"Your wedding is in 8 weeks. What are you doing about your skin?"

### Hook Tactics Reference

Beyond the 8 psychological triggers, there are specific tactical frames for hooks. Tactics are the frame. Triggers are the mechanism inside the frame. A few high-value tactics worth knowing:

| Tactic | What it is | Best for |
|---|---|---|
| Contrarian | Goes against conventional wisdom | Educated, skeptical audiences |
| Confession | Candid admission that builds credibility through vulnerability | Rebuilding trust, countering skepticism |
| Contrast | Juxtaposes two things to highlight a mismatch | Price-sensitive, competitive conquesting |
| Borrowed Enemy | Describes a competitor's problem without naming them | Solution-Aware, Product-Aware |
| Reframe | Opens by validating then flipping a belief | Problem-Aware who have tried and failed |
| Social Proof | Leverages reviews, testimonials, or popularity | Product-Aware with hesitation |
| Warning | Issues a sincere caution | Problem-Aware about to make a mistake |
| Price Anchor | Frames cost against a familiar benchmark | Mid-to-high ticket, price-sensitive |
| Reverse Psychology | Tells the viewer NOT to act to trigger reactance | Ad-fatigued, contrarian personas |
| Demographic Callout | Names a specific audience to force self-selection | Niche products, segmented audiences |
| Storytelling | Drops mid-moment into a personal story | Any stage, especially emotional products |

**Check the policy before you fall in love with the hook.** Several examples above are deliberately sharp. Meta does not allow ads that assert or imply personal attributes, including a medical condition, so "If you're a bride with cystic acne" can be rejected where "Clear skin before the wedding photos" would run. Any health, results or comparison claim needs proof you already hold. The numbers and reviews in this document are placeholders. Never ship one you cannot back up.

**Hook writing standards:**
- Write in the reader's voice, not the brand's voice
- Lead with the pain/desire, not the product
- Use specific numbers, timeframes, and details
- Read it out loud. If it sounds like an ad, rewrite it.
- Vary the psychological trigger across your hook set. Do not write 5 hooks that all use the same trigger.

---

## PART 2: THE AIDA COPYWRITING FRAMEWORK

Once the creative strategy is defined (pain, persona, messaging angle, awareness stage, mechanic, hook), the next step is writing the actual ad copy. We use AIDA (Attention, Interest, Desire, Action) for the whole ad, and nest PAS (Problem, Agitate, Solution) inside the Interest step. Both are old. Both still work, because they follow the order in which people decide. What changes by platform is which field does which job.

For the persuasion principles underneath the structure, see `15-persuasion-and-copywriting.md`. Before anything ships, run it through `16-de-slop.md`.

---

## Paid Social Copy (Meta, TikTok, etc.)

Paid social ads have four distinct text fields, and each maps to a specific AIDA element:

### The Structure

**1. In-Ad Creative Text (Big Headline on the creative itself) → ATTENTION**
- Bold, short, eye-catching
- Think of it like a billboard headline
- Maximum 7 words
- This is the visual hook that stops the scroll alongside the image or video

**2. Primary Text (above the ad in the feed) → INTEREST**
- Can be longer (2-4 sentences typical)
- The first sentence must also serve as an attention grabber (because some users read this first)
- Speak directly to the user with "you" language
- This is where the messaging angle and the circumstance come through most clearly
- **Nest PAS here:** name the problem, make the cost of leaving it alone feel real, then introduce the solution. One sentence each is often enough.

**3. Headline (below the ad creative) → DESIRE**
- Short, powerful, outcome-focused
- Begin with a verb: Get, Stop, Start, Feel, Wear, Sleep, Cook, etc.
- Describe "what could be" if the user clicks (pleasure vs. pain framing)
- Examples: "Get Faster Shipping", "Stop Guessing What Works", "Feel the Difference in 7 Days"

**4. Description Text (optional supporting copy below headline) → SUPPORTING**
- Simple supporting statement
- Highlight a feature ("Made with organic ingredients") or a benefit ("Free shipping over $45")
- Does not need to follow AIDA. Just adds context.

**5. Call to Action Button → ACTION**
- Choose from Meta's preset CTA options (Shop Now, Learn More, Get Offer, Sign Up)
- Must match the funnel stage:
  - Awareness campaigns = Learn More
  - Consideration campaigns = Learn More or Sign Up
  - Conversion campaigns = Shop Now or Get Offer

### Paid Social Copy Rules

- Direct, persuasive, conversion-focused tone
- No fluff, no filler
- Short, punchy sentences
- Always produce 3 variations unless instructed otherwise
- Never use em dashes
- Never use: Boost, Elevate, Revolutionize, Streamline, Unlock, or any word that sounds like a SaaS landing page wrote it

### Example Output Format

```
VARIATION 1

Primary Text (Interest):
[Problem]  Meta says 4x. Google says 6x. Your bank account says neither.
[Agitate]  Every month you pick a number to believe and move budget on it.
[Solution] Run one holdout test and see which sales your ads actually caused.

Big Creative Headline (Attention):
Your ROAS Is Lying to You

Headline Below Ad (Desire):
See What Your Ads Really Drive

Description (Supporting Text):
Incrementality testing for ecommerce brands.

CTA: Learn More
```

---

## Paid Search Copy (Google Ads RSAs)

Paid search copy follows AIDA but in a fundamentally different way than social. The searcher has declared intent through their query. Your job is to match that intent, not interrupt a scroll.

### The Structure

Google assembles the ad. You supply up to 15 headlines and 4 descriptions for a Responsive Search Ad, and Google picks the combination. You do not control which headline appears with which description. So **write every asset to do a full job alone:**

| Asset | AIDA job | Rule |
|---|---|---|
| **Headlines** | Attention + Interest | About a third match the search intent. The rest add a feature, benefit, proof point or offer. |
| **Every description** | Desire + Action | Starts with a verb, describes the outcome, ends with a 3-4 word CTA. |

Whichever pieces Google combines, the searcher gets attention and interest from the headlines, then desire and action from the description. If only one of your descriptions carries the CTA, most of your impressions will run without one.

**Limits:** Google allows 30 characters per headline and 90 per description. Write to 28 and 85 to leave room for edits. Performance Max uses the same logic, with 90-character long headlines added.

**The swap test.** Read every headline next to every description. If any pair contradicts, repeats itself or stops making sense, rewrite one of them. Two headlines that name different ages, occasions or audiences will eventually appear together. Put those in separate ad groups or asset groups.

**On pinning:** pinning fixes an asset in place and reduces the combinations Google can test. Use it when legal or brand rules require it, not as a habit.

### Paid Search Copy Generation

For every ad group, draft more than you need, then keep the best 15 headlines and 4 descriptions:

- 5 headlines that match intent (Attention)
- 10 headlines across features, benefits, proof and offers (Interest)
- 4 descriptions, each with a different outcome and a different CTA (Desire + Action)

### Example Output Format

For keyword: "best running shoes for women". Items in brackets must be replaced with facts you can prove.

```
HEADLINES: ATTENTION (match intent)
1. Women's Running Shoes
2. Best Women's Running Shoes
3. Running Shoes for Women
4. Top-Rated Women's Runners
5. Women's Road Running Shoes

HEADLINES: INTEREST (features, benefits, proof)
6. Light, Breathable Upper
7. Cushioned for Long Runs
8. Available in Wide Widths
9. No Break-In Period
10. Comfort Mile After Mile
11. Fewer Blisters, More Miles
12. Your Best Run Is Next
13. [X,XXX] Five-Star Reviews
14. [Real Award or Rating]
15. Worn by [X] Runners

DESCRIPTIONS: DESIRE + ACTION (verb first, CTA last)
1. Run farther in shoes shaped for a woman's stride. Find your pair now.
2. Feel cushioning that adapts to your gait from step one. Shop the collection.
3. Stop settling for shoes built around a man's foot. Try yours today.
4. Skip the break-in and stay comfortable mile after mile. See your size.
```

"Best" and "Top-Rated" are claims. Use them only if a real ranking or rating supports them on the landing page.

### Key Differences: Paid Social vs. Paid Search Copy

| Dimension | Paid Social | Paid Search |
|---|---|---|
| User state | Interrupting a scroll (no intent) | Responding to declared intent |
| ATTENTION job | Stop the scroll, pattern interrupt | Match the searcher's intent |
| Interest lives in | Primary text, using PAS | Headlines (features, benefits, proof) |
| Desire lives in | Headline below the ad, starting with a verb | Every description, starting with a verb |
| Action lives in | The preset CTA button | The last 3-4 words of every description |
| Tone | Conversational, native to feed | Concise, keyword-rich, direct |
| Character limits | Flexible (primary text can be long) | Strict (28 char headlines, 85 char descriptions) |
| CTA matching | Funnel stage determines CTA | Always action-oriented |

---

## PART 3: CONNECTING CREATIVE TO MEASUREMENT

This is the part most creative frameworks leave out, and it matters most. Creative strategy without a measurement feedback loop is flying blind.

### The Creative Feedback Loop

```
Creative Strategy (this doc)
    ↓ produces
Ads in the account
    ↓ generates
Performance data (05-creative-metrics.md)
    ↓ analyzed during
Weekly optimization (12-weekly-optimization-cadence.md)
    ↓ validated by
Three pillars of measurement (13-three-pillars-of-measurement.md)
    ↓ feeds back into
Creative Strategy (this doc)
```

### How Each Measurement Pillar Informs Creative

**Pillar 1: MTA (platform data) → Operational creative decisions**
- Hook rate tells you if the opening is working (see `05-creative-metrics.md`)
- Hold rate tells you if the body content is engaging
- CTR tells you if the CTA is compelling
- CVR tells you if the message-to-landing-page handoff is coherent
- Creative fatigue signals tell you when to refresh
- MTA is useful for comparing ad A vs. ad B within a platform

**Pillar 2: Post-purchase surveys → Strategic creative decisions**
- "How did you first hear about us?" reveals which channels and messaging angles are actually resonating (often different from what MTA shows)
- "What convinced you to buy today?" reveals which messaging angles are driving the final purchase decision. If customers keep saying "I saw the video about X," that is your winning angle.
- "What almost stopped you from purchasing?" reveals which objections your creative needs to address. This feeds directly into Product-Aware and Most-Aware hooks.
- Keep raw survey responses in one place your whole team can search, with the date range on each export

**Pillar 3: Causal measurement → Channel and budget allocation**
- Incrementality tests reveal whether a creative approach (or channel) is actually driving conversions that would not have happened otherwise
- This is especially critical for upper-funnel creative (Unaware, Problem-Aware stages) that MTA systematically under-credits
- If a Trojan Horse or Overheard Conversation mechanic has low platform ROAS but causal testing shows high incrementality, that is a winning creative you should scale, not cut

### What to Track by Creative Element

| Element | Metric to Watch | Where to Find It |
|---|---|---|
| Hook (first 3 seconds) | Hook rate, thumb stop rate | Platform metrics (Pillar 1) |
| Body content | Hold rate, retention curve | Platform metrics (Pillar 1) |
| CTA | Outbound CTR | Platform metrics (Pillar 1) |
| Messaging angle | Survey responses ("what convinced you?") | Post-purchase surveys (Pillar 2) |
| Overall creative approach | iROAS, incremental CM | Causal measurement (Pillar 3) |
| Creative fatigue | Hook rate decline, CTR decline, frequency rise | Platform metrics (Pillar 1) |

### Using Data to Prioritize the Creative Matrix

The creative strategy framework above can produce dozens or hundreds of possible messaging angles (every persona × angle × circumstance × format × journey stage). You cannot make all of them. Data tells you which to prioritize:

**If you have survey data:** Prioritize messaging angles that align with what customers say convinced them. If 30% of survey respondents mention a specific pain point, that pain bucket gets more creative investment.

**If you have platform data:** Look at hook rate and hold rate by messaging angle. If "Your dermatologist wrecked your skin" hooks consistently get 35%+ hook rates while "Natural healing for sensitive skin" hooks get 18%, invest more creative volume in the winning angle.

**If you have causal data:** Allocate creative production budget toward the channels and awareness stages that are proven incremental. If a geo-lift test shows YouTube awareness creative is driving $3 incremental revenue per $1 spent, invest in more Unaware and Problem-Aware creative for YouTube even if MTA says it is underperforming.

**If you have nothing yet:** Start with 3-5 messaging angles covering different pains and personas. Run them for 2-4 weeks. Let the data tell you where to go deeper.

---

## PART 4: REVIEW MINING. TURNING CUSTOMER LANGUAGE INTO AD COPY

Before writing any creative, mine customer reviews. Customers describe their pain, their trigger moment, their objections, and their transformation in language no copywriter can invent. This is the qualitative input that makes ad copy feel real.

### The Five Buckets

**Bucket 1: Pain Points:** What problem were they experiencing before the product?
Look for: descriptions of the problem, how long they had it, what they tried before, how it affected their life, the emotional weight of living with it.

**Bucket 2: Trigger Moments:** What finally made them buy?
Look for: the specific moment, event, or realization that turned a maybe into a purchase. A life event, a recommendation, hitting a breaking point, running out of patience with other solutions.

**Bucket 3: Objections Before Purchasing:** What almost stopped them?
Look for: skepticism mentioned in past tense ("I was skeptical but..."), comparisons to products that failed, price hesitation, disbelief that it would work. These are gold for Product-Aware and Most-Aware ad copy.

**Bucket 4: Transformations:** What changed after using the product?
Look for: specific results, how their life is different, the emotional shift (confidence, relief, freedom), and how they describe the change in their own words.

**Bucket 5: Standout Language:** Exact phrases worth stealing
The most vivid, emotionally charged, specific lines from across all buckets. Lines that could be a hook with zero editing. Phrases that capture an emotion in a way you could not have written yourself.

### How Review Data Feeds the Creative Stack

- Pain Points → Define pain buckets for Step 1
- Trigger Moments → Powerful hook material (the exact moment of emotional readiness)
- Objections → Feed Product-Aware hooks, Borrowed Enemy mechanic, Risk Reversal tactics
- Transformations → Feed Social Proof hooks, Social Witness mechanic, Aspiration triggers
- Standout Language → Direct input for ad copy that mirrors how customers actually talk

---

## PART 5: PUTTING IT ALL TOGETHER

### The Creative Briefing Workflow

For each client, the full workflow is:

1. **Define the anchor** (pain or desire) and map personas to it
2. **Mine reviews and survey answers** to extract the five buckets of customer language
3. **Define 3-5 messaging angles** at the highest-priority pain × persona intersections
4. **Add the circumstance** that makes each one urgent now
5. **Choose the journey stage** and write down how the ad will be graded before it launches
6. **Select a creative mechanic** for each concept
7. **Write hooks** using the psychological triggers, varying triggers across the set
8. **Write ad copy** using AIDA and PAS (social or search, platform-specific)
9. **Choose visual formats** and produce the creative
10. **De-slop it** with `16-de-slop.md`: copy, layout and image
11. **Launch, measure, and iterate.** Weekly optimization feeds back into the next round

### Priority Order for Smaller Clients ($3-5M revenue)

Not every client needs 50 messaging angles and full-funnel coverage. For smaller brands:

1. Start with 2-3 pain buckets with 2 personas each = 4-6 messaging angles
2. Focus on Problem-Aware and Solution-Aware stages first (most efficient at lower budgets)
3. Use 2-3 creative mechanics max (Reframe and Social Witness are the most versatile)
4. Write 3-5 hooks per angle, varying psychological triggers
5. Run for 2-4 weeks, review performance data, then expand the angles and stages that are working

### The Strategic Gap Analysis

Once you have creative running, audit the matrix quarterly:

- Which pain × persona intersections have not been tested?
- Which circumstances have never appeared in an ad?
- Which formats are missing? (If everything is UGC, that is a gap too)
- Which journey stages are under-represented? (Most brands over-index on Product-Aware and Most-Aware)
- Which creative mechanics have not been tried?
- Are there new personas emerging from survey data?
- Is the creative winning on MTA also winning on causal measurement?

---

## How This Connects to the SOP Framework

| SOP | Connection to Creative Strategy |
|---|---|
| **Philosophy** (01) | Creative is in service of incremental contribution margin. Every ad decision ties back to profit. |
| **Creative Metrics** (05) | The diagnostic layer. Hook rate, hold rate, CTR tell you whether the creative is working. This doc tells you what to make. 05 tells you if it worked. |
| **Attribution Windows** (08) | View-through can give early-stage creative too much credit, and click-only can give it too little. Use causal measurement (Pillar 3) to settle it. |
| **Incrementality Bridge** (09) | Upper-funnel creative (Unaware, Problem-Aware stages, Trojan Horse and Overheard Conversation mechanics) is often the most incremental and the most under-credited by MTA. |
| **Contribution Margin** (10) | The ultimate test of any creative strategy: did it produce incremental CM? |
| **Creative Volume** (11) | How many ads to run based on budget and CPA. This doc tells you what to make. 11 tells you how many you can afford to test. |
| **Weekly Optimization** (12) | Creative decisions happen during the weekly optimization. One variable at a time. Do not launch new creative AND change budget in the same week. |
| **Three Pillars** (13) | All three pillars inform creative decisions. MTA for operational, surveys for strategic, causal for validation. |
