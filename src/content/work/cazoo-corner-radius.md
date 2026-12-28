---
layout: layouts/causeway-case.liquid
tags: case
devOnly: true # draft: dev server only. Remove once the decision is Agreed and the images are in.
group: ds
order: 4
short: cazoo corner radius
topics: ["design-system", "governance", "visual-foundations"]
date: 2026-12-16 # decision made — used only to place this case chronologically on tag pages
title: "Cazoo — one corner-radius rule for three products"
kicker: "design system · visual foundations · decision-making"
lede: "Our website, app and dealer product each rounded corners their own way, and the design system had a scale but no rule for when to use it. In under two weeks I took the team from a deliberately vague brief to a decision and a rule a designer can apply without looking anything up: if it does something now, it's a pill; if it holds a value, it's 8."
meta:
  - { label: "ROLE", value: "Senior Design Engineer, Design System · across all three products" }
  - { label: "TEAM", value: "Three product designers · app, website, dealer product" }
  - { label: "TIMEFRAME", value: "4–17 Dec 2026 · decided 16 Dec" }
  - { label: "TOOLS", value: "Figma variables · Claude", mono: "mono" }
card:
  image: "/uploads/cazoo-radius-card.png"
  n: "04"
  kicker: "design system · visual foundations · decision-making"
  title: "Cazoo — one corner-radius rule for three products"
  blurb: "Turned three products' radius habits into one switchable set of real screens, changed my own decision twice on evidence, and ended with a rule designers already half-followed."
  metric: "9 options · 3 products · 1 rule"
  role: "Senior Design Engineer, Design System"
next:
  label: "next case"
  title: "Cazoo — planning Product Design's Q1 2027"
  url: "/work/cazoo-q1-planning/"
results:
  - { label: "Products on one scale", now: "3" }
  - { label: "Rule for choosing a radius", now: "1" }
  - { label: "From brief to decision", now: "Under 2 weeks" }
toc:
  - { id: "brief", label: "In brief" }
  - { id: "problem", label: "The problem" }
  - { id: "approach", label: "Approach" }
  - { id: "options", label: "The options" }
  - { id: "changing", label: "Changing my mind" }
  - { id: "deciding", label: "Deciding" }
  - { id: "rule", label: "The rule" }
  - { id: "changed", label: "What changed" }
  - { id: "learned", label: "What I learned" }
  - { id: "next", label: "What's next" }
---
<section class="part" id="brief"><h2>In brief</h2>
<p>Corner radius looks like a small decision. It isn't, because it touches every component on every screen, and everyone has an opinion about it. The work that mattered wasn't picking a number. It was making the options easy to compare on real screens, deciding, and then writing down why, so that the next new component doesn't need another debate.</p>
<h3>Three things I'd tell another design system lead</h3>
<ul class="cols c3"><li><h4>Compare options on real screens, with a switch.</h4>
<p>A scale on a swatch page tells you nothing. The same search results page in nine radius options tells you a lot.</p></li><li><h4>Decide, then let people object.</h4>
<p>Consensus voting stalled. A decision with a five-day objection window moved, and still gave everyone a place to disagree.</p></li><li><h4>Write the rule as a behaviour.</h4>
<p>“Radius follows what an element does” covers components that don't exist yet. A table of values doesn't.</p></li></ul>
</section>
<section class="part" id="problem"><h2>Three products, three habits, no rule</h2>
<p>Cazoo has three products: a website for car buyers, an app, and a product for car dealers. We have three product designers, one for each, and I lead the design system across all three.</p>
<p>Each product rounded corners its own way. In the dealer product's code alone, buttons were pills, fields 16, cards 12, dialogs 20 and badges 4. The new design system library had a radius scale, but nothing said which size went where. New designs were picking values by eye.</p>
<p>I kept the brief vague on purpose: “how should corner radius work across our components?” I expected a lot of back and forth, so the first job was to build somewhere to have it.</p>
</section>
<section class="part" id="approach"><h2>Real screens, every radius on a switch</h2>
<p>I used copies of screens we had already rebuilt in the new library: search results and the vehicle page on desktop and iPhone, and the app's filters sheet. With Claude, I rebound every corner radius on them to a local set of Figma variables named by role: button, chip, field, card, media, dialog, checkbox and so on.</p>
<p>Each option was a mode of that set. One row of screens per option, and changing a value in one place updated every screen in that row. Adding a new option meant adding a mode, so we could follow an idea as soon as someone had it.</p>
<p>I set the scope early:</p>
<ul>
<li><strong>Scale first,</strong> then a component-by-component table for the direction we chose.</li>
<li><strong>One scale for the website and the app,</strong> not one each.</li>
<li><strong>Focus where radius shows most:</strong> the vehicle card and its photos, and the controls.</li>
</ul>
<p>Here's today's website and five of the nine options, on the same search results. Only the corners change.</p>
<section class="cols c2 plain"><figure><h3>Today's website</h3><img src="/uploads/cazoo-radius-live.png" width="944" height="540" loading="lazy" alt="Filter chips and fields have slightly rounded corners, and the car card has very round ones."></figure><figure><h3>B: Crisp</h3><img src="/uploads/cazoo-radius-b.png" width="944" height="540" loading="lazy" alt="Chips, fields, photos and the save button are all nearly square."></figure><figure><h3>C: Balanced</h3><img src="/uploads/cazoo-radius-c.png" width="944" height="540" loading="lazy" alt="Filter chips are pills, with slightly rounded fields and photos."></figure><figure><h3>D: Soft</h3><img src="/uploads/cazoo-radius-d.png" width="944" height="540" loading="lazy" alt="Filter chips are pills, with rounder fields and photos."></figure><figure><h3>E: Pill for controls, 12 for the rest</h3><img src="/uploads/cazoo-radius-e.png" width="944" height="540" loading="lazy" alt="Search, filter chips and the sort control are pills, and the photos have rounded corners."></figure><figure><h3>E3: Pill for controls, 4 for the rest</h3><img src="/uploads/cazoo-radius-e3.png" width="944" height="540" loading="lazy" alt="Search, filter chips and the sort control are pills, and the photos are nearly square."></figure></section>
</section>
<section class="part" id="options"><h2>From crisp to soft, then a split</h2>
<p>The first options were a straight scale: the library as it was, then crisp, balanced and soft. The one that caught on was different. Option E made only interactive elements pills, and kept everything else on a smaller radius. Checkboxes got their own role so they could stay square.</p>
<p>On the first day the team liked “pill only for interactive elements”. Variations E2 and E3 then tried 8 and 4 for everything that isn't interactive.</p>
<p>To test it beyond my own screens, I brought in the designers' new work: the web designer's new-car layouts and the app designer's layouts, each rebuilt in E3. That's where a convention came out: large tappable tiles, like category tiles, follow the card, not the button. Pill is for controls.</p>
</section>
<section class="part" id="changing"><h2>Two decisions in two days, both on evidence</h2>
<p><strong>E3 to E4.</strong> On 15 December I looked at the live “Message the dealer” form and pill text fields looked wrong. E4 kept pill buttons and chips, and gave fields and dropdowns 8. I decided on E4 that day.</p>
<p><strong>Adding the dealer product.</strong> Then I noticed the dealer product was missing from the comparison. I added its stock list and pricing screens, and a mode for what its code does today.</p>
<p><strong>E4 to E5.</strong> The dealer product designer had built a prototype for the next version of their product. It took a different line on dense screens: larger cards and dialogs, pill tags and badges. I added it as E5, and the next day moved the decision to E5.</p>
<table class="was-now wide"><thead><tr><th scope="col">Role</th><th scope="col">E4, 15 Dec</th><th scope="col">E5, decided 16 Dec</th></tr></thead><tbody><tr><th scope="row">Buttons, chips</th><td>pill</td><td>pill</td></tr><tr><th scope="row">Tags, badges</th><td>4</td><td>pill</td></tr><tr><th scope="row">Text fields, dropdowns</th><td>8</td><td>8</td></tr><tr><th scope="row">Photos</th><td>4</td><td>8</td></tr><tr><th scope="row">Cards, panels, tiles</th><td>4</td><td>12</td></tr><tr><th scope="row">Dialogs</th><td>4</td><td>24</td></tr><tr><th scope="row">Checkboxes</th><td>6</td><td>6</td></tr></tbody></table>
<p>Along the way came a small rule that I added to the Button component: no button is ever narrower than it is tall. A one-digit page number in pagination becomes a near-circle, not a sliver.</p>
<p>Changing my own decision twice in two days showed the team that a decision here could still move on evidence.</p>
<section class="cols c2 plain"><figure><h3>E4, 15 December</h3><img src="/uploads/cazoo-radius-dealer-e4.png" width="448" height="440" loading="lazy" alt="Dealer stock list with pill buttons, a nearly square card and nearly square tags."><figcaption>Tags and cards at 4.</figcaption></figure><figure><h3>E5, decided 16 December</h3><img src="/uploads/cazoo-radius-dealer-e5.png" width="448" height="440" loading="lazy" alt="The same stock list with pill buttons, a rounded card and pill tags."><figcaption>Pill tags, and cards at 12. In both, the pink dashes mark a part the library didn't have yet.</figcaption></figure></section>
</section>
<section class="part" id="deciding"><h2>Decide, then let people object</h2>
<p>Our component review used to run on votes, and a single “hold” could stall an item. In December we changed how it works. Each item now starts as my decision, with a one-line reason. It becomes agreed after five working days, unless someone objects and I haven't answered.</p>
<ul>
<li><strong>Alternatives stay visible.</strong> E4 sits under “also considered”, with a way to say “prefer this”.</li>
<li><strong>An objection needs a note:</strong> what breaks, and what to do instead.</li>
<li><strong>I answer every objection in writing.</strong> I either change the decision, which starts a new round on that change only, or keep it and say why. An answer is enough; consensus isn't needed.</li>
</ul>
<p>Moving from E4 to E5 restarted the window, as it should. <!-- TODO update after 4 Jan 2027, when the team is back: agreed, or what the objections were and how I answered them. --></p>
</section>
<section class="part" id="rule"><h2>Radius follows what an element does, not where it sits</h2>
<p>A table of values answers “what radius is a card?”. It doesn't answer the question designers actually hit: the search box in the header, or a sort control in a toolbar. They can look like either a button or a field.</p>
<p>So I wrote the rule as a behaviour:</p>
<ul>
<li><strong>Does something straight away</strong>: opens, starts voice search, sorts or filters. <strong>Pill.</strong></li>
<li><strong>Holds a value</strong> you type or choose, then submit. <strong>8.</strong></li>
</ul>
<p>The app's header search opens a search screen, so it's a pill. The field on that search screen, where you type, is 8. The same choice can be a pill button with a chevron in a toolbar, and an 8 dropdown in an edit form.</p>
<p>Each example has a “do” and a “don't” on the same screen. Applying it changed three things in existing designs: the website's header search went from pill to 8, and the website's “Sort by” and the dealer stock list's “Show 20” went from 8 to pill buttons.</p>
<p>When I showed the team, the rule matched what they had been saying in conversation without naming it. That was the best sign it was right: it described a judgement they already made.</p>
<section class="cols c2 plain"><figure><h3>Do</h3><img src="/uploads/cazoo-radius-rule-do.png" width="894" height="672" loading="lazy" alt="The app's home search bar is a pill, and the text field on the search screen has corners of 8."><figcaption>The bar on the home screen opens search, so it's a pill. You type in the one on the search screen, so it's 8.</figcaption></figure><figure><h3>Don't</h3><img src="/uploads/cazoo-radius-rule-dont.png" width="894" height="672" loading="lazy" alt="The same two screens with the corners swapped, both marked in red as wrong."><figcaption>The same screens with the shapes swapped.</figcaption></figure></section>
</section>
<section class="part" id="changed"><h2>What changed</h2>
<ul>
<li><strong>One radius scale for three products,</strong> decided on 16 December 2026 and checked on website, app and dealer product screens.</li>
<li><strong>A rule for components that don't exist yet.</strong> “Does something now, or holds a value” settles new cases without another round of review.</li>
<li><strong>The dealer product's lead was adopted, not overruled.</strong> The best option came from a product designer's prototype, and the process made it easy to take it.</li>
<li><strong>Decisions moved.</strong> Under the new review process, radius went from a vague brief to a decision in under two weeks.</li>
<li><strong>Button got a minimum width,</strong> applied to every variant in the library.</li>
</ul>
<p>The decision isn't in the library's tokens yet. That happens once it's agreed.</p>
</section>
<section class="part" id="learned"><h2>What I learned</h2>
<p><strong>Build the place to argue first.</strong> Switchable rows of real screens turned opinions into side-by-side comparisons.</p>
<p><strong>Include every product from the start.</strong> I left the dealer product out at first, and it turned out to hold the best answer. Dense screens test a radius scale harder than marketing pages do.</p>
<p><strong>Be willing to move your own decision.</strong> Leading the decision doesn't mean defending it. Changing it openly, with the reason, made the process more trusted, not less.</p>
<p><strong>Name the judgement people already make.</strong> The rule landed because it put words to what the designers already did by instinct.</p>
</section>
<section class="part" id="next"><h2>What's next</h2>
<ul class="cols c2"><li>Close the objection window and record the decision with its alternatives.</li><li>Apply E5 to the library's radius tokens, and update components to match.</li><li>Turn the rule and its do/don't examples into the radius guidance.</li><li>Ship it in code through the token pipeline, starting with Button in the app.</li></ul>
</section>
