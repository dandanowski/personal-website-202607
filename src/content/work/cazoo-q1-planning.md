---
layout: layouts/causeway-case.liquid
tags: case
group: craft
order: 7
short: cazoo q1 planning
topics: ["process", "ai", "product-design"]
date: 2026-12-10 # plan agreed — used only to place this case chronologically on tag pages
title: "Cazoo — planning Product Design's Q1 2027"
kicker: "design leadership · capacity planning · AI-assisted design"
lede: "In two days of Q1 planning, I turned “Design is needed” into a number: how many design days each of our three product designers had, and how far over Q1 the work ran. The plan was agreed on 10 December 2026. Within a day, the work was on its way into Jira, with Claude skills to keep it up to date."
meta:
  - { label: "ROLE", value: "Senior Design Engineer, Design System · across all three products" }
  - { label: "TEAM", value: "Three product designers · app, website, dealer product" }
  - { label: "TIMEFRAME", value: "Two days of planning · agreed 10 Dec 2026" }
  - { label: "TOOLS", value: "Claude · Jira", mono: "mono" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/cazoo-q1-planning.jpg"
  alt: "A timeline of design work for the first quarter of 2027, by designer"
card:
  image: "/uploads/cazoo-plan-chart.png"
  n: "03"
  kicker: "design leadership · capacity planning · AI-assisted design"
  title: "Cazoo — planning Product Design's Q1 2027"
  blurb: "Turned “design is needed” into design days per designer, built a live plan with Claude during planning, and showed AI's effect on the quarter task by task."
  role: "Senior Design Engineer, Design System"
next:
  label: "back to the work"
  title: "See all case studies"
  url: "/#work"
results: # from the plan's summary cards
  - { label: "App designer, days over Q1", was: "7.8", now: "0" }
  - { label: "Dealer designer, days over Q1", was: "8.5", now: "0" }
  - { label: "Web designer, days over Q1", was: "19.5", now: "2.4" }
outcome: "What the plan showed without AI, then with today's Claude skills. The savings are first guesses, not measurements."
toc:
  - { id: "brief", label: "In brief" }
  - { id: "problem", label: "The problem" }
  - { id: "approach", label: "Approach" }
  - { id: "capacity", label: "Capacity rules" }
  - { id: "sequencing", label: "Sequencing" }
  - { id: "grouping", label: "Grouping" }
  - { id: "ai", label: "AI, task by task" }
  - { id: "after", label: "After the plan" }
  - { id: "changed", label: "What changed" }
  - { id: "learned", label: "What I learned" }
  - { id: "next", label: "What's next" }
---
<section class="part" id="brief"><h2>In brief</h2>
<p>The part that landed hardest wasn't the Gantt chart. It was a toggle that showed the same plan with AI-assisted design. Our CPO was surprised by how much specific design tasks could be sped up.</p>
<h3>Three things I'd tell another design lead</h3>
<ul class="cols c3"><li><h4>Make capacity a rule, not a feeling.</h4>
<p>Agree what a design week holds before anyone sizes anything.</p></li><li><h4>Put the plan where planning happens.</h4>
<p>A live page that changes in the room beats a deck that's out of date by lunch.</p></li><li><h4>Show AI's effect task by task.</h4>
<p>“AI makes us faster” is a claim. “Design QA takes 60% less time” is a number people can argue with.</p></li></ul>
</section>
<section class="part" id="problem"><h2>Design was a dependency with no size</h2>
<p>We have three product designers: one each for the app, the website and our product for car dealers. I lead the design system and work across all three.</p>
<p>Q1 2027 planning started from a backlog of opportunities. Each row said whether it needed design, but not how much. In the first session, a designer was noting “design dependency” against items as they came up. Nobody could say whether the designers could do it all, or which items would be late for engineering.</p>
<p>I'd seen planning on a bigger scale at AVEVA, which followed Scaled Agile, over several quarterly planning events. So I asked the team, mid-session, for t-shirt sizes. Then I needed somewhere to add them up.</p>
</section>
<section class="part" id="approach"><h2>A live plan, built with Claude during planning</h2>
<p>I built the plan as a web page with Claude, while planning was still going on. I set the rules and made the calls. Claude turned them into charts, and kept the page up to date as the room changed its mind. The page went through more than 70 versions in two days.</p>
</section>
<section class="part" id="capacity"><h2>Agree what a design week holds</h2>
<p>Before any sizing, I set the capacity rules:</p>
<ul>
<li><strong>3.5 design days a week.</strong> Half a day each for meetings, professional development, and a holistic design review: time to step back and look at the product as a whole, including design system work.</li>
<li><strong>A one-week ad-hoc bucket</strong> per designer for unplanned requests, and a week of leave each.</li>
<li><strong>One size key for everyone:</strong> S is half a day, M is 2 to 3 days, L is 1 to 2 weeks, XL is 2 weeks or more. Items are planned at the top of their size. No ranges: if you're unsure between two sizes, pick the bigger one.</li>
</ul>
<p>The rules were simple on purpose. Every later argument was about the work, not the arithmetic.</p>
<figure><img src="/uploads/cazoo-sizing-key.png" width="1120" height="745" loading="lazy" alt="Size key table: XS 1 to 2 hours, S half a day, M 2 to 3 days, L 1 to 2 weeks, XL 2 weeks or more, each with the time it is planned as"><figcaption>The size key on the plan, the same for every designer.</figcaption></figure>
</section>
<section class="part" id="sequencing"><h2>Draw it in engineering's order</h2>
<p>Each designer's items were laid out in the order their squads would build them, taken from the engineering roadmaps on the planning boards. A toggle overlaid the engineering dates on each item. A red outline meant design would finish after the build started.</p>
<p>That made the problem visible in a way a list couldn't. On the first day, the web plan was far over Q1. Once that was on screen, many web initiatives were cut. Even after the changes, the dealer product designer's plan ran about three weeks past the end of Q1.</p>
<figure><img src="/uploads/cazoo-plan-chart.png" width="2256" height="4072" loading="lazy" alt="Gantt chart of each designer's Q1 items in engineering's build order, with engineering dates drawn behind each item and red outlines where design ends after the build starts"><figcaption>The plan on day two, by designer, with engineering's dates shown. A red outline means design ends after the build starts. Names replaced with roles and item titles blurred.</figcaption></figure>
</section>
<section class="part" id="grouping"><h2>Look for work that belongs together</h2>
<p>The designers raised it first: many items changed the same screen, and nobody wanted to design a screen twice. More than ten items each added a badge to the same search-results card, each sized as if it had the card to itself.</p>
<p>I worked with Claude to find the groups. It had the context to do it: our design system, the codebase and the planning docs. We came up with twelve groups, each with a “frame” to design first and a suggested owner. The designers checked each group on the page, and agreed eleven. Two alternative schedules showed what grouping could save, and what sharing work across platforms would do.</p>
<figure class="narrow"><img src="/uploads/cazoo-related-group.png" width="1088" height="1210" loading="lazy" alt="A group card: the vehicle card on search results, agreed at planning, with a suggested owner, what to design first, and the backlog items in the group"><figcaption>One of the twelve groups: a suggested owner, the frame to design first, and the items it pulls together. Item titles blurred.</figcaption></figure>
<p>In the end, Q1 kept engineering's order and didn't use the groups. In my presentation back to the planning attendees, I made them the preferred order for Q2. They'll be part of the prep for next quarter's planning.</p>
</section>
<section class="part" id="ai"><h2>Show the effect of AI, task by task</h2>
<p>I split each item into the stages of our design process, gave each stage a share of the item's time, and named the Claude skill that covers it: one that exists, one to extend, or one to build. Then I set an assumed saving for each stage. Those savings are ambitious first guesses, not measurements.</p>
<p>A toggle on every chart replayed the whole plan three ways: without AI, with the skills we have today, and with the skills I'd proposed.</p>
<table class="was-now wide"><thead><tr><th scope="col">Item type</th><th scope="col">Today's skills</th><th scope="col">With proposed skills</th></tr></thead><tbody><tr><th scope="row">Delivery (design to handover and QA)</th><td>33% faster</td><td>38% faster</td></tr><tr><th scope="row">Discovery (research to recommendation)</th><td>23% faster</td><td>36% faster</td></tr></tbody></table>
<h3>The steps, and where the skills help</h3>
<h4>Discovery items: the result is a decision on what to build</h4>
<table class="was-now wide"><thead><tr><th scope="col">Step, share and skill</th><th scope="col">Today's skills</th><th scope="col">With proposed skills</th></tr></thead><tbody><tr><th scope="row">Kick off and frame the problem<span><span class="vh">. </span>fixed half day · readiness check [exists]</span></th><td>50% saved</td><td>50% saved</td></tr><tr><th scope="row">Gather evidence<span><span class="vh">. </span>20% of the item · capture today's UI; gather research and data [exists; new, on hold]</span></th><td>20% saved</td><td>20% saved</td></tr><tr><th scope="row">Explore 2 or 3 directions as prototypes<span><span class="vh">. </span>40% · prototype and propose a solution [extend]</span></th><td>40% saved</td><td>60% saved</td></tr><tr><th scope="row">Test the directions with buyers or dealers<span><span class="vh">. </span>25% · plan and synthesise research [new]</span></th><td>none</td><td>10% saved</td></tr><tr><th scope="row">Recommend: write up, crit, agree with the squad<span><span class="vh">. </span>10% · write a recommendation [new]</span></th><td>none</td><td>30% saved</td></tr></tbody></table>
<h4>Delivery items: the result is a design ready to build, checked before release</h4>
<table class="was-now wide"><thead><tr><th scope="col">Step, share and skill</th><th scope="col">Today's skills</th><th scope="col">With proposed skills</th></tr></thead><tbody><tr><th scope="row">Kick off: readiness check and a starting point in Figma<span><span class="vh">. </span>fixed 1 to 2 hours · delivery skill [exists]</span></th><td>not counted</td><td>not counted</td></tr><tr><th scope="row">Design the solution: flow, states, copy, accessibility<span><span class="vh">. </span>55% of the item · propose a solution; rebuild in and align to the design system [exists]</span></th><td>45% saved</td><td>45% saved</td></tr><tr><th scope="row">Review: crit, PM and engineering<span><span class="vh">. </span>15% · build a crit pack from the decision record [new]</span></th><td>none</td><td>10% saved</td></tr><tr><th scope="row">Usability check, only where the risk is high<span><span class="vh">. </span>10% · plan and synthesise research [new]</span></th><td>none</td><td>10% saved</td></tr><tr><th scope="row">Hand over: ready for dev, design system candidates<span><span class="vh">. </span>10% · record design system candidates; one handover shared with prototyping [exists; extend]</span></th><td>25% saved</td><td>50% saved</td></tr><tr><th scope="row">Design QA against the build<span><span class="vh">. </span>10% · UI QA against the build [exists]</span></th><td>60% saved</td><td>60% saved</td></tr></tbody></table>
<p class="note">Savings are assumed first guesses, not measured. Each item’s saving is the stages’ savings weighted by their shares, which gives the totals above. Skill names are generalised.</p>
<h3>The same plan, three ways</h3>
<h4>Without AI</h4>
<figure class="tight"><img src="/uploads/cazoo-plan-cards-no-ai.png" width="2256" height="598" loading="lazy" alt="Without AI: the app designer is 7.8 days over Q1, the dealer designer 8.5 days over, the web designer 19.5 days over"></figure>
<h4>AI assisted: today's skills</h4>
<figure class="tight"><img src="/uploads/cazoo-plan-cards-today.png" width="2256" height="598" loading="lazy" alt="With today's skills: the app and dealer designers fit in Q1, the web designer is 2.4 days over"></figure>
<h4>AI assisted: with proposed skills</h4>
<figure class="tight"><img src="/uploads/cazoo-plan-cards-proposed.png" width="2256" height="598" loading="lazy" alt="With proposed skills: all three designers fit in Q1"></figure>
<p class="note">The summary cards at the top of the plan, under each setting of the AI toggle. Names replaced with roles.</p>
<figure class="narrow"><img src="/uploads/cazoo-sizing-ai-designers.png" width="1120" height="736" loading="lazy" alt="Table of design days for each designer without AI, with today's skills and with proposed skills"><figcaption>The same savings applied to each designer's items, in design days.</figcaption></figure>
<p>The biggest savings were in specific tasks: 60% off design QA against the build, and 45% off designing the solution. With today's skills, only one designer still ran over Q1, by about two days. With the proposed skills, all three fitted.</p>
<p>Our CPO wasn't in the room when I presented the plan back to the attendees. Afterwards, the dealer product designer and I walked the CPO through it, to show how much the skills I'd built could speed up product design. What surprised the CPO wasn't “AI will help”. It was which tasks, by how much, and what that does to the quarter.</p>
<p>The plan was agreed on 10 December 2026.</p>
</section>
<section class="part" id="after"><h2>Making the work trackable</h2>
<p>An agreed plan is only useful if you can see it happening. The day after, I started moving all product design work into one Jira project.</p>
<ul>
<li><strong>One project, not a new one.</strong> The dealer product designer had already set up a design project. They agreed to open it up to all product design, and reviewed it first, closing issues that recorded an older process.</li>
<li><strong>One workflow:</strong> Backlog, To Do, Designing, In Review, Ready for dev, Design QA, Done. Design QA gets its own status because the plan counts it as design time.</li>
<li><strong>Fields that measure what the plan assumed:</strong> which design library a design used, whether it was built with design system code, which AI skills were used, whether their output was kept, and the time saved. Q2 planning can then use measured savings, not my guesses.</li>
<li><strong>A link from each design issue to the product team's ticket,</strong> so PMs and engineers see design work from their own tickets.</li>
</ul>
<p>I wrote a proposal with a tab for each audience: designers, PMs and the Jira admin. Then I built a Claude plugin so the designers don't have to keep Jira up to date by hand:</p>
<ul>
<li><strong>design-today</strong>, a daily to-do list from Jira: what to act on today, what's up next, and what changed on linked tickets. It recommends issues that are ready for an AI-assisted delivery run.</li>
<li><strong>design-comments</strong>, which drafts replies to comments waiting on the designer.</li>
<li><strong>design-move</strong>, which moves an issue on and asks for the new fields at the right step.</li>
</ul>
<p>The skills ask before every write, and never edit the product teams' tickets. A dry run on real issues found two bugs before anyone else saw them: no issue had a due date, and a link to a shared Figma file hid every issue from the “ready to start” list.</p>
</section>
<section class="part" id="changed"><h2>What changed</h2>
<ul>
<li><strong>Overcommitment showed up on day one.</strong> The web plan was far over Q1, and many web initiatives were cut because the plan made it plain.</li>
<li><strong>Design capacity became part of the plan.</strong> Each designer's work was sized, ordered against engineering, and agreed on 10 December 2026, instead of being noted as a dependency.</li>
<li><strong>The room could see trade-offs.</strong> Late designs showed up as red outlines, so moves were agreed with engineering on the spot. One discovery moved to late February; two builds moved to the end of March.</li>
<li><strong>AI-assisted design got a business case.</strong> Seeing savings by task, rather than a general promise, surprised our CPO, and made the proposed skills part of the conversation about capacity.</li>
<li><strong>Q2 planning has a starting order.</strong> The groups of related work are the preferred order for next quarter.</li>
<li><strong>The plan has a way to be checked.</strong> The Jira fields record what AI actually saved, so next quarter's plan can replace my guesses with data.</li>
</ul>
<p>The Jira setup isn't finished. The designers and PMs are reviewing the proposal, and the project changes need a Jira administrator's time.</p>
</section>
<section class="part" id="learned"><h2>What I learned</h2>
<p><strong>Directing beats drafting.</strong> My job was the rules and the decisions: what a design week holds, one size per item, where design can come after the build. Claude did the building and the redrawing. That split let the plan keep up with a room that changed its mind every hour.</p>
<p><strong>Label every assumption where people will see it.</strong> The AI savings are guesses, and the page said so next to the numbers. The plan stayed credible because nobody mistook a guess for a measurement.</p>
<p><strong>Back the designers' instinct with evidence.</strong> The designers knew the same screen would get designed twice. Grouping the work with the design system, codebase and planning docs as context turned that instinct into twelve groups they could check. Q1 didn't use them, but they set the order for Q2.</p>
<p><strong>Measure the claim you made.</strong> If you plan with AI savings, set up a way to record what you actually save. That's why the Jira fields exist.</p>
</section>
<section class="part" id="next"><h2>What's next</h2>
<ul class="cols c2"><li>Finish the Jira setup and switch the designers to the new workflow.</li><li>Build the proposed skills, starting with the ones the plan leans on most.</li><li>Bring the groups of related work into the prep for Q2 planning, as the preferred order.</li><li>At the end of Q1, compare the measured savings with the assumed ones, and plan Q2 with real numbers.</li></ul>
</section>
