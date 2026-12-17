# Testing a change of perspective

A useful first contribution is a trace that exposes a poor decision. Report the scenario, seed, policy and step. Save the log before resetting. What evidence was available at that step? Which alternative would you have chosen?

## First experiment

In a new policy, allow a previously visited site to draw on other observations again. Consider an unexpectedly low yield after enough recovery time. Compare an isolated shortfall with simultaneous shortfalls at several sites. Estimate the regional yield without counting the target site twice. Report the rule before examining your final test results.

Keep the original three policies and the environment intact for comparison. Add a separate runner or a new policy selector. Only use observations provided through decide and learn. The agent should have no access to the scenario, random seed, switch dates, simulator internals or future observations.

1. Use seeds 1 through 200 for development. The published holdout has already been inspected.
2. Reserve a fresh set such as 2001 through 2200 for your comparison. Use the same seeds for every policy.
3. Report survival and surveys including early terminations. Also count switches to wider evidence and any cost during stable conditions.
4. Include the code, a command that reproduces your results, and one example where your rule failed. Please distinguish changes of policy from changes to the task.

## Research roadmap

* Test when local estimates should be reconsidered. Compare against simply forgetting older visits.
* Separate evidence about source recovery from evidence about regional change. Test whether the agent can recognize its own influence on the observations.
* Revisit the ego and superego architecture in a separate experiment. Specify which action proposals an independent evaluator can reject and what happens if every proposal is rejected.
* Compare a future language model interface with the same observation and action limits. Keep the current offline simulation as a baseline.

These are proposed studies. The present code implements only the initial comparison.
