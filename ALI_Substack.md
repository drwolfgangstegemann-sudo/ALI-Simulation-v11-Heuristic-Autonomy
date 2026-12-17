# When Should an Autonomous Agent Change Its Mind?

*Artificial Local Intelligence, a geometry of thought and an experiment that turned out differently from what I expected*

Wolfgang Stegemann, Dr. phil. · Independent Philosopher

At the ninth step of a little experiment, two agents need water. Both have visited the same spring. One returns to it and gets ten units of water. The other tries a spring it has never visited and gets sixteen.

Which of the two made the better decision?

If the question is how much water each obtained, the answer is obvious. If I want to know what each agent was able to do with the time and resources at its disposal, I have to follow its subsequent history. After 300 steps, the agent that obtained less water on this occasion had completed more work. It would be equally premature to attribute its success to that one decision.

What interests me about autonomy is precisely this temporal relationship. Every action changes the conditions under which the next decision has to be made.

## What does an agent have to preserve?

A human being can cope with a largely unfamiliar environment, draw the wrong conclusions, correct some of them and live for years with others. The consequences of an error depend in part on what one can still do after making it.

I use the following working definition in my project *Artificial Local Intelligence*, or ALI.

**Autonomy is the capacity of a system to preserve and extend its own ability to act under changing and incompletely known conditions.**

The word *local* refers to the particular circumstances in which an agent acts. A bridge may be perfectly safe to cross. Whether I should cross it depends, among other things, on where I am going, how much time I have and whether I can get back.

For a living organism, the conditions of its continued existence have an elementary significance. In a simulation I have to specify which conditions matter. I can arrange for a shortage of water to limit what an artificial agent can do next. Whether anything matters to the agent in the sense in which thirst matters to me is a different question. My account of consciousness as a vital function of living organisms remains unchanged.

## A geometry of thought

Suppose I see an animal I cannot identify. I may know enough about animals in general to decide how to behave. If my question is what this particular animal can eat, the category *living organism* will hardly help me. A more general concept gives me access to a wider range of experience at the cost of distinctions that may be decisive.

The transition from dog to animal to living organism is a familiar form of conceptual abstraction. What I have in mind when I speak of a geometry of thought goes further. Consider the spring again.

**D1. The line.** I go to the spring and find very little water. At the level of immediate experience I have a sequence of events. What happened on my last visit?

**D2. The plane.** I compare several visits. I can relate the amount of water I found to the time that elapsed between visits. What regularity can I establish?

**D3. Space.** I examine the way I arrived at my conclusion. I visited the most productive spring more often than any other. In doing so I may have depleted it. What part did my own conduct play in producing the evidence on which I now rely?

**D4. Metaspace.** I consider the conditions under which my explanation applies. If springs I have left untouched are also drying up, the relevant unit of inquiry may be the entire region. Which of my previous comparisons still make sense under the new conditions?

The four questions illustrate the phenomenal, formal, reflexive and contextual perspectives respectively. The geometry is an analogy. I use the expression *topological abstraction* provisionally for a change in the relationships one can consider from a given standpoint.

There is no logical necessity to proceed through the four perspectives in numerical order. If I arrive in the middle of a drought, I may begin with the region. I still have to decide where to get water today.

## A revision of an earlier idea

In [ALI Simulation v10](https://github.com/drwolfgangstegemann-sudo/ALI-Simulation-v10-Dimensional-Logic/blob/main/README_v10_EN.md), I asked whether a decision remained stable across four dimensions. I now think there is a prior question. How does an agent determine when to change the perspective from which it poses a problem?

The distinction matters for the design of an experiment. If I instruct an agent to go through four stages every time it makes a decision, I have already decided when it should change perspectives. I would like it to have that possibility available from the outset and to learn when it is useful.

I began with a much narrower question. Can an agent benefit from consulting a wider body of experience when it lacks information about a particular place?

## The experiment

The agent has access to six sources of water and six sources of energy. Each action costs two units of both resources. It can replenish one reserve or complete a survey. Surveys count as useful work. They provide no additional information. If either reserve runs out, the experiment ends.

All three agents follow the same rule for deciding when to work. They differ in how they choose a source.

* **Cycle** visits the source of the required resource that it has left alone the longest.
* **Local** estimates what a site will yield from its own visits there. It assigns an unfamiliar site a fixed initial estimate.
* **ALI** can estimate the yield of an unfamiliar site from other sites in the same region, then from sources of the same resource, and finally from all sources.

These are four scopes of evidence. Equating them with the four dimensions of thought would confuse a classification of observations with a change of perspective.

In the first environment the regions retain their relative productivity. In the second, productive and unproductive regions exchange roles after 100 steps and revert after another 100. In the third, water yields also fall by 84 percent for 25 steps before rounding. The agents receive no warning.

I ran each strategy on the same 200 fresh starting conditions per environment after the development runs. Each episode lasted at most 300 steps.

**Average number of completed surveys, including runs that ended early**

| Environment | ALI | Local | Cycle |
| --- | ---: | ---: | ---: |
| Stable | 211.0 | 212.0 | 164.9 |
| Shift | 198.1 | 203.3 | 167.4 |
| Drought | 173.4 | 180.6 | 142.0 |

All three agents survived every run in the first two environments. In the drought, ALI survived 193 of 200 runs, Local 199 and Cycle 178.

I expected ALI to benefit from the additional information. Local completed more work on average in all three environments.

## The difference between ignorance and error

I had given ALI a rule for what to do when it knew nothing about a particular spring. Once it had visited that spring, even once, its own observations there took precedence. It could update the estimate on subsequent visits. It could never again consult the other springs to estimate the yield of that particular one.

I went back to the 200 runs in the changing environment without drought. In 47 of them ALI had already visited all twelve sources before the first change. In those runs, the very moment at which a wider perspective might have become useful found the agent with no way of invoking it.

This observation does not explain the entire difference in performance. It does identify a limitation of my experiment.

**Having no experience of a situation and having experience that has lost its relevance are two different problems.** The second may be considerably more difficult. How is an agent to discover that it has encountered a new situation if it continues to interpret every observation in terms of the old one?

## Where the ego and the superego come in

In the [ALI reference implementation](https://github.com/drwolfgangstegemann-sudo/ali-reference-implementation) I separated the generation of possible actions from their normative evaluation. I borrowed the terms *ego* and *superego* from Freud for these two functions. The small simulation described here isolates a different question and omits that architecture.

I would like to bring the two lines of inquiry together. An agent may have good reason to reconsider its goals and the means it uses to pursue them. Should it also be able to suspend a prohibition against harming a human being when that prohibition limits its own chances of survival?

My proposal is to keep fundamental constraints outside the authority of the component that proposes actions. That still leaves the difficult problem of recognizing when an action would violate a constraint. An immutable rule offers little protection if the agent misunderstands the circumstances in which it applies.

## An invitation to try it

The [v11 project](https://github.com/drwolfgangstegemann-sudo/ALI-Simulation-v11-Heuristic-Autonomy) contains the simulation, a short research note, the code and the data. The simulation runs locally without a language model. To reproduce the opening example, open ALI_Demo.html, choose *Shift*, enter 42 as the seed and compare *ALI* with *Local* at step nine.

I would particularly like to hear from people who combine an interest in cognitive science with experience in software development. Here is a small experiment we could carry out together.

Take a spring ALI has already visited. Let the agent decide when to consult the other springs again. Give it no information about when the environment changes. Then see whether the same rule that helps during a drought also causes it to abandon reliable experience too readily in a stable environment.

What would you accept as sufficient reason to reconsider what you think you know about that spring?
