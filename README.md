# ALI Simulation v11 | Heuristic Autonomy

Wolfgang Stegemann, Dr. phil. · Independent Philosopher

When should a familiar observation cease to count as evidence for the next decision?

[Essay](ALI_Substack.md) · [Research note](ALI_Research_Note.pdf) · [Experiment proposals](CONTRIBUTING.md) · [Results](holdout.csv)

This is the eleventh study in the Artificial Local Intelligence series. The standalone lab is version 0.1. It is an independent JavaScript experiment. [Simulation v10](https://github.com/drwolfgangstegemann-sudo/ALI-Simulation-v10-Dimensional-Logic/blob/main/README_v10_EN.md) examined stability across perspectives. Here the question is when an agent can use a broader set of observations. See also the [reference implementation](https://github.com/drwolfgangstegemann-sudo/ali-reference-implementation) and [architecture paper](https://doi.org/10.5281/zenodo.21631699).

## Try it

Download [ALI_Demo.html](ALI_Demo.html) using the raw file download button and open it in a modern browser. It works offline, with no installation or account. Choose Shift, seed 42. Press Step nine times. ALI visits site 8. Repeat with Local, which visits site 7. Run to end gives 203 surveys for ALI, 205 for Local and 169 for Cycle. Save the JSON log before changing settings. No results are sent anywhere.

## What is being tested?

Each step consumes two units each of water and energy. A source visit replenishes one resource. A survey represents productive work and reveals no information. At 24 units or more of both reserves the agent surveys. Otherwise it seeks the scarcer resource. The episode ends after 300 steps or when a reserve is exhausted after the action.

ALI uses local evidence first. For an unvisited site it tries region, resource type and all sources in order. A group needs two observations. The default yield is nine. The most recent observation receives weight 0.48 after the first. Local has the same scoring rule without group estimates. Cycle chooses the least recently visited eligible site.

These four levels are predefined groups. The simulation tests a limited generalization heuristic. It does not implement the full four-dimensional theory of thought, an ego and superego architecture, an LLM or independent goal formation. Memory resets each run.

## Findings

Mean completed surveys and survival over 200 matched seeds per condition in holdout.csv

| World | ALI | Local | Cycle |
| --- | ---: | ---: | ---: |
| Stable | 211.0 (100%) | 212.0 (100%) | 164.9 (100%) |
| Shift | 198.1 (100%) | 203.3 (100%) | 167.4 (100%) |
| Drought | 173.4 (96.5%) | 180.6 (99.5%) | 142.0 (89%) |

In Shift, rich and poor regions swap at step 101 and revert at 201. Drought adds a water yield multiplier of 0.16 during steps 131 through 155. Source recovery takes five steps. Inventories start at 26 and are capped at 36. Exhaustion is checked after gathering.

The local baseline completed more work on average. In 47 of 200 Shift runs ALI had already visited every site before the change. It could then update local estimates but could no longer consult broader sources. This diagnostic is exploratory. It does not establish causality.

## Reproduce the results

Use Node.js 22 or later. No additional packages are needed.

    node test.js
    node audit.js
    node compare.js
    node verify.js
    node build.js
    node ui-test.js

The comparison scripts overwrite results.csv (development seeds 1 through 200) and holdout.csv (fresh seeds 1001 through 1200). Each contains 1800 runs. The research note uses holdout.csv. Each row gives the world, seed, policy, steps, survival flag, survey count, steps with either reserve below eight, harvests below four units and surveys during steps 101 through 150. Means include early failures. The same seeds are shared across policies. The second sample uses the same world generator.

build.js embeds agent.js and world.js into index.html to produce ALI_Demo.html. The UI test uses simulated browser controls and does not check visual rendering.

## An invitation to experiment

When should a disappointing yield prompt an agent to reconsider its past experience? Try changing estimate() in agent.js. Keep world.js unchanged and use the same seeds across policies. Compare survival and work after a shift. Test any revised policy on additional seeds.

The decide method receives the step, energy, water and site descriptors. Return an id from 0 to 11 for a source, or -1 for a survey, plus goal, level and reason for the display. The learn method receives step, site and gain. Displayed site numbers start at one.

Please share observations in a GitHub issue. Include the scenario, seed, policy, step and the decision you would change.

## Attribution

Wolfgang Stegemann (2026). *ALI Simulation v11. Heuristic Autonomy*. Laboratory version 0.1. No public reuse license has yet been selected for this version.
