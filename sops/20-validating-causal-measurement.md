# 20: Validating Causal Measurement

## How Much Should You Trust That Holdout or MMM?

This is not a guide to running a holdout or building a media mix model (MMM). It is for people who already have one, whether they built it, bought it or got it from an agency.

A causal study always gives you a number. It gives you one when the study is good, and it gives you one when the study is broken. **Your job is to find out which kind you have before you move money.**

If you run causal measurement, you should be able to do these checks, or ask someone to show you the results.

---

## The Five Checks

| Check | The question it answers |
|---|---|
| **1. Correlation and fit** | Did the control regions track the test regions before the test? |
| **2. Placebo tests** | Does the method find lift where nothing happened? |
| **3. Synthetic data** | If we hide a known answer in the data, does the method find it? |
| **4. Compare methods** | Do reasonable models agree? |
| **5. The iROAS range** | Is the answer precise enough to act on? |

Do checks 1 to 3, and choose your main method in check 4, **before** you look at the result. Once you have seen a number you like, it is hard to be fair to the method.

---

## Check 1: Correlation and Fit

Control regions stand in for what would have happened without the ads. If they did not move with the test regions before the test, they cannot do that job.

**Look at correlation in changes, not only levels.** Two regions that are both growing will look closely related even if they have nothing to do with each other. We simulated pairs of unrelated regions with steady growth. Their weekly sales showed a typical correlation of 0.88. Their week-to-week *changes* showed about zero.

- [ ] Plot test and control together over the pre-period. Do the peaks and dips line up?
- [ ] Check correlation on weekly sales *and* on week-to-week changes
- [ ] Check that no single control region carries most of the weight
- [ ] Look for anything that hit only one side: a store opening, a storm, a local promotion, a stock-out
- [ ] Check for spillover, where people in control regions still see the ads

---

## Check 2: Placebo Tests

**This is the most useful check on the list.** Run the same analysis where you *know* nothing happened. The right answer is zero lift. See how far off it gets.

| Type | How it works |
|---|---|
| **Placebo in time** | Pretend the test started on an earlier date, before anything changed |
| **Placebo in space** | Pretend a control region was the test region. Repeat for each control |

Run many of them, then look at three things:

1. **Is the average close to zero?** If fake tests average +4%, the method leans high. Your real result probably does too
2. **How wide is the spread?** This is your **placebo error**. If fake tests often land between -6% and +6%, you cannot trust a real 5% lift
3. **How often does it claim significance?** At 95% confidence, false alarms should show up about 5% of the time. If you see 20%, the reported ranges are too narrow

**Turn it into a p-value.** Count the placebo runs with an effect at least as large as yours:

```
p = (placebo runs as large as the real result + 1) / (total placebo runs + 1)
```

With 39 placebo runs and 1 as large as your real result, p = 2 / 40 = 5%.

This works best with separate regions as the placebos. Overlapping time windows share the same days, so 40 of them are not 40 independent tests. Leave out placebo regions the method could not match well, and say that you did.

**Few regions means weak proof.** With 9 control regions, the best p-value this method can give you is 1 / 10 = 10%, however large the lift.

---

## Check 3: Synthetic Data

Placebo tests show what happens when the true answer is zero. Synthetic data shows what happens when it is not.

**For a holdout:** take real history from before the test. Add a lift you choose, such as 10%, to the test regions. Run the analysis. Repeat with different dates, regions and lift sizes.

**For an MMM:** build a fake dataset where you set the true return for each channel. Make it look like your business, including channels that rise and fall together. Run the model and see if it finds the returns you set. This is called parameter recovery. If you do not want to build your own, there is a [public synthetic dataset](https://arxiv.org/abs/2608.21130) made for testing MMMs, with the true answers included.

| Ask | Good sign |
|---|---|
| Is the average estimate right? | Close to the number you hid |
| Do the ranges hold the true answer as often as they claim? | A 90% range contains it about 90% of the time |
| How often does it detect a real effect? | At least 80% of the time for the lift you care about |
| Where does it break? | You can name the cases, such as two channels that always move together |

**Run it many times.** One success could be luck. A model that cannot find an answer you planted will not find one you do not know.

---

## Check 4: Compare Methods

A synthetic control is a blend of control regions, built to behave like your test regions. There are several ways to build one:

| Method | What it does | Watch out for |
|---|---|---|
| **Matched markets / difference-in-differences** | Compares the change in test regions with the change in similar controls | Assumes both sides would have moved in parallel |
| **Weighted synthetic control** | Weights the controls so the blend tracks the test regions | Needs a close pre-period match. Can struggle if your test region is the biggest or the most unusual |
| **[Augmented synthetic control](https://arxiv.org/abs/1811.04170)** | Adds a model that corrects for an imperfect match | Can give regions negative weight, so it leans more on the model |
| **[Aggregated synthetic control](https://arxiv.org/abs/2401.12084)** | Combines data before matching, such as days into weeks. This cuts noise and overfitting | Too much combining can hide a real signal |
| **[Synthetic difference-in-differences](https://arxiv.org/abs/1812.09970)** | Blends the first two ideas | Still needs controls that track the test regions |

**No method wins every time.** Try several on *your* data, then:

1. **Choose the one with the lowest placebo error,** on dates it was not fitted to
2. **Choose before you see the test result.** Picking the model with the best iROAS is choosing your answer
3. **Report the others too.** If good methods say 1.9x, 2.1x and 2.2x, you can relax. If they say 0.6x, 2.1x and 4.0x, you do not have an answer yet

---

## The Metrics, in Plain Words

| Metric | What it tells you | How it can fool you |
|---|---|---|
| **Correlation** | Do two regions move together? | Shared growth or season makes strangers look related |
| **R-squared** | How much of the ups and downs the model explains | Can be raised by adding variables or fitting noise |
| **MAPE** | Average miss, in percent | Blows up when daily sales are near zero. Use a weighted version (wMAPE) or weekly data |
| **RMSE** | Typical miss in dollars or orders, with big misses counting more | Cannot be compared between businesses of different sizes |
| **Placebo error** | How much fake lift the method finds when nothing happened | Only useful if you run enough placebos |
| **Statistical significance** | Whether the result is hard to explain by chance | Says nothing about profit |
| **Minimum detectable effect** | The smallest lift the test can reliably see | Often calculated after the test, when it is too late |

**Always ask: was this measured on data the model had not seen?** A model can fit the past almost perfectly and predict badly. Judge R-squared and MAPE on held-back data.

**Good fit is not proof.** Google's own MMM documentation says the model with the best fit is [not always the best one for causal insight](https://developers.google.com/meridian/docs/post-modeling/health-checks).

**MAPE is not the error on your answer.** Daily misses partly cancel out over a test, and how much they cancel depends on your data. In our simulation, two datasets with the same 8% daily MAPE had very different errors over a 28-day test: about 2% and about 4%. Placebo error measures that directly.

**Are there cut-offs?** Few that apply everywhere. Google's GeoX looks for a [pre-test R-squared of at least 0.8](https://developers.google.com/meridian/geox/faqs), and warns that below 0.5 the controls do not predict the test regions well. For the rest, use this rule: **your placebo error should be clearly smaller than the lift you are trying to find.**

---

## Check 5: The iROAS Range

**The range matters more than the number in the middle.** "2.5x" is not a result. "2.5x, with a 90% range of 1.2x to 3.8x" is.

Compare the *whole range* with your breakeven (1 / margin). This example has a 50% margin, so breakeven is 2.0x:

| Result | 90% range | What it means | What to do |
|---|---|---|---|
| 3.0x | 2.4x to 3.6x | The whole range is profitable | Scale in steps |
| 2.5x | 1.2x to 3.8x | The ads work. We cannot tell if they pay | Hold spend. Run a longer or larger test |
| 1.0x | 0.5x to 1.5x | The ads work and lose money on the first order | Cut back, unless repeat orders clearly cover the gap |
| 2.0x | -0.5x to 4.5x | We learned almost nothing | Do not call it a failure or a win. Redesign the test |
| 0.2x | -0.2x to 0.6x | Little or no effect, measured well | Stop, and move the money |

**Two mistakes to avoid:**

- **"It is significant, so scale it."** Significant usually means "not zero." The second and third rows are both significant. Neither is a reason to scale
- **"It is not significant, so it does not work."** The fourth row only says the test was too small to see

**This is an average.** It covers the spend you tested, at that time of year. It does not tell you what the *next* dollar returns. See `18-channel-expansion-and-creators.md`.

---

## Extra Checks for an MMM

An MMM has no control group, so it needs more proof, not less.

- [ ] **Predict the future.** Hide the last 8-12 weeks, let the model forecast them, then compare
- [ ] **Agree with a holdout.** When you have a good test, the model's return for that channel should land in the test's range. Better still, build the test into the model
- [ ] **Stay stable.** Remove a month of data and run it again. If a channel swings from 1x to 4x, do not budget on it
- [ ] **Check for channels that move together.** If Meta and Google always rise in the same weeks, the model is guessing how to split the credit
- [ ] **Check what you told it.** Models start with assumptions. If the answer looks the same as the assumption, the data did not teach it anything
- [ ] **Look for nonsense,** such as negative sales without ads, or ads driving nearly all revenue at a well-known brand

---

## The One-Page Scorecard

Fill this in for every study. Ask your vendor or analyst for it, **including us**.

| Item | Answer |
|---|---|
| Question, and the decision it feeds | |
| Was the method chosen before results were seen? | |
| Test and control correlation (levels / changes) | |
| R-squared and MAPE on data the model had not seen | |
| Placebo tests: how many, average, spread | |
| False alarm rate | |
| Did it recover a planted lift? | |
| Smallest lift it can detect | |
| iROAS range, and breakeven | |
| Results from other methods | |
| Anything unusual during the test | |

**How much weight to give it:**

| Grade | What you see | Use it to |
|---|---|---|
| **Strong** | Placebos centered on zero, planted lift recovered, methods agree, range clear of breakeven | Move real budget, in steps |
| **Directional** | Most checks pass, but the range crosses breakeven or methods differ somewhat | Make small, reversible changes. Plan the next test |
| **Weak** | Placebos find fake lift, or nobody can show you the checks | Make no budget decision from it |

**Disclosure:** we own [Stella](https://www.stellaheystella.com), which runs holdouts and MMMs. Hold it to the same scorecard as any other tool.

---

## How This Connects to the SOP Framework

| SOP | Connection |
|---|---|
| **Philosophy** (01) | These checks are "try to prove yourself wrong" applied to a study |
| **Incrementality Bridge** (09) | Explains the methods. This SOP tells you when to believe them |
| **Three Pillars** (13) | Causal measurement earns its weight only if it passes these checks |
| **AI-Assisted Audits** (17) | "Tested" should mean tested *and* checked |
| **Channel Expansion** (18) | Budget moves between channels depend on these ranges |
