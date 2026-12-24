# AI Sovereignty Lab

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

**Who can change course when an AI system starts missing urgent referrals?** Two hospital networks have the same opportunities to learn. Change how they preserve evidence, share methods, hear objections and act on them. Follow a hypothetical incident from detection to a safe switch.

**[Run the simulation](https://kimphuctran.github.io/ai-sovereignty-lab/)** · [Read the paper](https://arxiv.org/abs/2606.00729)

[![AI Sovereignty Lab showing the coordinated learning scenario at month 18, capability trajectories and four stages of action](assets/ai-sovereignty-lab.jpg)](https://kimphuctran.github.io/ai-sovereignty-lab/)

**Reading the dashboard.** The solid teal curve tracks procedures the network can reuse. The dashed amber curve tracks the reference. Move the month slider to choose when the incident occurs. The bars below show how many of 100 incidents would reach each stage. In the example above, the network detects 94.3 cases and safely switches in 64.9. The gap shows where evidence fails to translate into action.

The 44.8 percentage point advantage in this screenshot combines changes to learning, governance and fallback readiness. The first experiment below isolates retention and sharing.

## Offline use

Download [index.html](https://github.com/kimphuctran/ai-sovereignty-lab/raw/refs/heads/master/index.html) and open it in a browser. The standard link always opens in English. Use the menu to switch between English, Français, Nederlands and Tiếng Việt. To share a particular language, use `?lang=en`, `?lang=fr`, `?lang=nl` or `?lang=vi`. The scenario, sliders, chart and month stay in place. The same four languages work offline. CSV column names remain in English for reproducibility. No installation, data collection or external libraries are required.

## Try three experiments

1. Select **Retention and sharing only** at month 18. Both networks start with four usable procedures, receive four opportunities per month and lose 5% of their capability each month. Increasing retention and sharing from 50% each to 80% and 85% raises the expected stock from 13.6 to 34.4 procedures. With the same governance, the simulated chance of a safe switch within 30 days rises from 20.1% to 27.9%.
2. Select **Authority without a fallback**. Detection remains high, but the network has no way to carry out an approved switch. Raise the fallback slider and watch the final stage.
3. Select **Fallback without authority**. A working alternative cannot be activated. Restore decision authority, then reduce protection for challenges. Which step now limits action?

The chart evaluates a fresh incident at each month. Export CSV to compare both trajectories across months 0–24. Stage columns give cumulative probabilities on a 0–1 scale.

## Model and interpretation

The capability balance in Equation (2) and the procurement scenarios in Section 4.2 of the [paper](https://arxiv.org/abs/2606.00729) motivate this teaching model. All numerical assumptions, the referral incident and the probability model are illustrative extensions. The results are synthetic and have no clinical or policy calibration.

With percentages converted to fractions, the monthly update is

    C(t+1) = (1 − loss) C(t) + opportunities × retention × sharing
    P(detection) = 1 − exp(−C(t)/12)
    P(safe switch) = P(detection) × voice × authority × fallback

C is an expected count. Detection assumes Poisson coverage with mean C/12. Each subsequent factor is conditional on reaching that stage. The scale of 12, the 30-day window and the requirement that every gate must pass are modelling choices. Alternative routes to correction could change the conclusions. The default coordinated profile changes several factors at once.

## Reproduce

Edit model.js for equations, ui.js for scenarios or template.html for layout. Run these commands from this directory.

    python3 build.py
    node test.js
    node test-ui.js

The build embeds both scripts in index.html. The tests cover the closed form, identical profiles, blocked stages and 128 boundary combinations.

## Reference

Kim Phuc Tran. [Who Can Change Course? An Integrative Review of AI Sovereignty and Collective Learning Capacity](https://arxiv.org/abs/2606.00729). *AI & Society*, in press.

[Research website](https://sites.google.com/view/kim-phuc-tran)

## AI sovereignty · A proposition for empirical testing

**AI sovereignty = information flow + entropy control + incentive alignment**

[Equation (1), Section 6.1](https://arxiv.org/abs/2606.00729) describes how institutions learn collectively. Evidence must reach the people who can use it (*information flow*). Teams must preserve what they learn across staff changes (*entropy control*). Institutions must give people reasons to share findings, challenge decisions and correct errors (*incentive alignment*).

The plus signs connect complementary mechanisms. They imply neither a numerical score nor that strength in one area can compensate for a missing decision right.

**What would count as evidence?** Compare hospital networks with similar resources, authority and fallback options. Do those that circulate incident reports, retain procedures through staff turnover and reward justified challenges complete safe corrections more often within 30 days? Independent incident records could test this prediction. The simulation illustrates the mechanism and leaves empirical validation open.
