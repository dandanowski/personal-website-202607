---
layout: layouts/case.liquid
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
  - { label: "ROLE", value: "Design system lead, across all three products" }
  - { label: "TEAM", value: "Three product designers · app, website, dealer product" }
  - { label: "TIMEFRAME", value: "4–17 Dec 2026 · decided 16 Dec" }
  - { label: "TOOLS", value: "Figma variables · Claude", mono: "mono" }
card:
  n: "04"
  kicker: "design system · visual foundations · decision-making"
  title: "Cazoo — one corner-radius rule for three products"
  blurb: "Turned three products' radius habits into one switchable set of real screens, changed my own decision twice on evidence, and ended with a rule designers already half-followed."
  metric: "5 options · 3 products · 1 rule"
  role: "Design system lead"
next:
  label: "next case"
  title: "Cazoo — planning Product Design's Q1 2027"
  url: "/work/cazoo-q1-planning/"
---
<div class="case-sec"><div class="si">00 / in brief</div><div class="case-body" style="max-width:none">
<div style="max-width:64ch"><p>Corner radius looks like a small decision. It isn't, because it touches every component on every screen, and everyone has an opinion about it. The work that mattered wasn't picking a number. It was making the options easy to compare on real screens, deciding, and then writing down why, so that the next new component doesn't need another debate.</p></div>
<h3>Three things I'd tell another design system lead</h3>
<div class="trio"><div><div class="n">01</div><h4>Compare options on real screens, with a switch.</h4><p>A scale on a swatch page tells you nothing. The same search results page in five radius options tells you a lot.</p></div><div><div class="n">02</div><h4>Decide, then let people object.</h4><p>Consensus voting stalled. A decision with a five-day objection window moved, and still gave everyone a place to disagree.</p></div><div><div class="n">03</div><h4>Write the rule as a behaviour.</h4><p>“Radius follows what an element does” covers components that don't exist yet. A table of values doesn't.</p></div></div>
</div></div>

<div class="case-sec"><div class="si">01 / the problem</div><div class="case-body">
<h3 style="margin-top:0">Three products, three habits, no rule</h3>
<p>Cazoo has three products: a website for car buyers, an app, and a product for car dealers. We have three product designers, one for each, and I lead the design system across all three.</p>
<p>Each product rounded corners its own way. In the dealer product's code alone, buttons were pills, fields 16, cards 12, dialogs 20 and badges 4. The new design system library had a radius scale, but nothing said which size went where. New designs were picking values by eye.</p>
<p class="muted">I kept the brief vague on purpose: “how should corner radius work across our components?” I expected a lot of back and forth, so the first job was to build somewhere to have it.</p>
</div></div>

<div class="case-sec"><div class="si">02 / approach</div><div class="case-body" style="max-width:none"><div style="max-width:64ch">
<h3 style="margin-top:0">Real screens, every radius on a switch</h3>
<p>I used copies of screens we had already rebuilt in the new library: search results and the vehicle page on desktop and iPhone, and the app's filters sheet. With Claude, I rebound every corner radius on them to a local set of Figma variables named by role: button, chip, field, card, media, dialog, checkbox and so on.</p>
<p>Each option was a mode of that set. One row of screens per option, and changing a value in one place updated every screen in that row. Adding a new option meant adding a mode, so we could follow an idea as soon as someone had it.</p>
<p>I set the scope early:</p>
<ul>
<li><span><strong>Scale first,</strong> then a component-by-component table for the direction we chose.</span></li>
<li><span><strong>One scale for the website and the app,</strong> not one each.</span></li>
<li><span><strong>Focus where radius shows most:</strong> the vehicle card and its photos, and the controls.</span></li>
</ul>
</div>
<!-- TODO image: T1 options strip, whole section. Save as /uploads/cazoo-radius-rows.png -->
<figure style="margin:28px 0 8px"><div style="border:1px solid var(--line2);border-radius:8px;overflow:hidden"><img src="/uploads/cazoo-radius-rows.png" alt="Rows of the same search results and vehicle pages, one row per corner radius option, from today's live code to the pill-for-interactive options" loading="lazy" style="display:block;width:100%"></div><figcaption style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:var(--mute);letter-spacing:0.02em;margin-top:13px;line-height:1.5">The exploration page: the same screens once per option. Each row is a mode of one set of radius variables.</figcaption></figure>
</div></div>

<div class="case-sec"><div class="si">03 / the options</div><div class="case-body">
<h3 style="margin-top:0">From crisp to soft, then a split</h3>
<p>The first options were a straight scale: the library as it was, then crisp, balanced and soft. The one that caught on was different. Option E made only interactive elements pills, and kept everything else on a smaller radius. Checkboxes got their own role so they could stay square.</p>
<p>On the first day the team liked “pill only for interactive elements”. Variations E2 and E3 then tried 8 and 4 for everything that isn't interactive.</p>
<p>To test it beyond my own screens, I brought in the designers' new work: the web designer's new-car layouts and the app designer's layouts, each rebuilt in E3. That's where a convention came out: large tappable tiles, like category tiles, follow the card, not the button. Pill is for controls.</p>
</div></div>

<div class="case-sec"><div class="si">04 / changing my mind</div><div class="case-body" style="max-width:none"><div style="max-width:64ch">
<h3 style="margin-top:0">Two decisions in two days, both on evidence</h3>
<p><strong>E3 to E4.</strong> On 15 December I looked at the live “Message the dealer” form and pill text fields looked wrong. E4 kept pill buttons and chips, and gave fields and dropdowns 8. I decided on E4 that day.</p>
<p><strong>Adding the dealer product.</strong> Then I noticed the dealer product was missing from the comparison. I added its stock list and pricing screens, and a mode for what its code does today.</p>
<p><strong>E4 to E5.</strong> The dealer product designer had built a prototype for the next version of their product. It took a different line on dense screens: larger cards and dialogs, pill tags and badges. I added it as E5, and the next day moved the decision to E5.</p>
</div>
<div class="otable" style="margin:8px 0 28px"><div class="h"><div>ROLE</div><div>E4 · 15 DEC</div><div class="acc">E5 · DECIDED 16 DEC</div></div><div class="r"><div class="lbl">Buttons, chips</div><div class="b" data-label="E4">pill</div><div class="a" data-label="E5">pill</div></div><div class="r"><div class="lbl">Tags, badges</div><div class="b" data-label="E4">4</div><div class="a" data-label="E5">pill</div></div><div class="r"><div class="lbl">Text fields, dropdowns</div><div class="b" data-label="E4">8</div><div class="a" data-label="E5">8</div></div><div class="r"><div class="lbl">Photos</div><div class="b" data-label="E4">4</div><div class="a" data-label="E5">8</div></div><div class="r"><div class="lbl">Cards, panels, tiles</div><div class="b" data-label="E4">4</div><div class="a" data-label="E5">12</div></div><div class="r"><div class="lbl">Dialogs</div><div class="b" data-label="E4">4</div><div class="a" data-label="E5">24</div></div><div class="r"><div class="lbl">Checkboxes</div><div class="b" data-label="E4">6</div><div class="a" data-label="E5">6</div></div></div>
<!-- TODO check E4's tag/badge, photo and dialog values against mode 450:0 before publishing; the notes only say "4 static". -->
<div style="max-width:64ch">
<p>Along the way came a small rule that I added to the Button component: no button is ever narrower than it is tall. A one-digit page number in pagination becomes a near-circle, not a sliver.</p>
<p class="muted">Changing my own decision twice in two days showed the team that a decision here could still move on evidence.</p>
</div>
<!-- TODO image: Dealer Centre stock list, E4 next to E5. Save as /uploads/cazoo-radius-e4-e5.png -->
<figure style="margin:28px 0 8px"><div style="border:1px solid var(--line2);border-radius:8px;overflow:hidden"><img src="/uploads/cazoo-radius-e4-e5.png" alt="The same website, app and dealer product screens in today's code, option E4 and option E5" loading="lazy" style="display:block;width:100%"></div><figcaption style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:var(--mute);letter-spacing:0.02em;margin-top:13px;line-height:1.5">The decision board: website, app and dealer product screens in today's code, E4 and E5.</figcaption></figure>
</div></div>

<div class="case-sec"><div class="si">05 / deciding</div><div class="case-body">
<h3 style="margin-top:0">Decide, then let people object</h3>
<p>Our component review used to run on votes, and a single “hold” could stall an item. In December we changed how it works. Each item now starts as my decision, with a one-line reason. It becomes agreed after five working days, unless someone objects and I haven't answered.</p>
<ul>
<li><span><strong>Alternatives stay visible.</strong> E4 sits under “also considered”, with a way to say “prefer this”.</span></li>
<li><span><strong>An objection needs a note:</strong> what breaks, and what to do instead.</span></li>
<li><span><strong>I answer every objection in writing.</strong> I either change the decision, which starts a new round on that change only, or keep it and say why. An answer is enough; consensus isn't needed.</span></li>
</ul>
<p class="muted">Moving from E4 to E5 restarted the window, as it should. <!-- TODO update when the window closes on 23 Dec: agreed, or what the objections were and how I answered them. --></p>
</div></div>

<div class="case-sec"><div class="si">06 / the rule</div><div class="case-body" style="max-width:none"><div style="max-width:64ch">
<h3 style="margin-top:0">Radius follows what an element does, not where it sits</h3>
<p>A table of values answers “what radius is a card?”. It doesn't answer the question designers actually hit: the search box in the header, or a sort control in a toolbar. They can look like either a button or a field.</p>
<p>So I wrote the rule as a behaviour:</p>
<ul>
<li><span><strong>Does something straight away</strong>: opens, starts voice search, sorts or filters. <strong>Pill.</strong></span></li>
<li><span><strong>Holds a value</strong> you type or choose, then submit. <strong>8.</strong></span></li>
</ul>
<p>The app's header search opens a search screen, so it's a pill. The field on that search screen, where you type, is 8. The same choice can be a pill button with a chevron in a toolbar, and an 8 dropdown in an edit form.</p>
<p>Each example has a “do” and a “don't” on the same screen. Applying it changed three things in existing designs: the website's header search went from pill to 8, and the website's “Sort by” and the dealer stock list's “Show 20” went from 8 to pill buttons.</p>
<p>When I showed the team, the rule matched what they had been saying in conversation without naming it. That was the best sign it was right: it described a judgement they already made.</p>
</div>
<!-- TODO image: Context rule row 1, search in a header. Save as /uploads/cazoo-radius-rule.png -->
<figure style="margin:28px 0 8px"><div style="border:1px solid var(--line2);border-radius:8px;overflow:hidden"><img src="/uploads/cazoo-radius-rule.png" alt="Do and don't: the app's header search trigger as a pill and the search screen's text field at 8, then the same screens with the radii swapped, marked wrong" loading="lazy" style="display:block;width:100%"></div><figcaption style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:var(--mute);letter-spacing:0.02em;margin-top:13px;line-height:1.5">One of the rule's examples. Purple marks a pill, blue marks 8, red marks a change from the current design.</figcaption></figure>
</div></div>

<div class="case-sec"><div class="si">07 / what changed</div><div class="case-body">
<ul>
<li><span><strong>One radius scale for three products,</strong> decided on 16 December 2026 and checked on website, app and dealer product screens.</span></li>
<li><span><strong>A rule for components that don't exist yet.</strong> “Does something now, or holds a value” settles new cases without another round of review.</span></li>
<li><span><strong>The dealer product's lead was adopted, not overruled.</strong> The best option came from a product designer's prototype, and the process made it easy to take it.</span></li>
<li><span><strong>Decisions moved.</strong> Under the new review process, radius went from a vague brief to a decision in under two weeks.</span></li>
<li><span><strong>Button got a minimum width,</strong> applied to every variant in the library.</span></li>
</ul>
<p class="muted">The decision isn't in the library's tokens yet. That happens once it's agreed.</p>
</div></div>

<div class="case-sec"><div class="si">08 / what I learned</div><div class="case-body">
<p><strong>Build the place to argue first.</strong> Switchable rows of real screens turned opinions into side-by-side comparisons.</p>
<p><strong>Include every product from the start.</strong> I left the dealer product out at first, and it turned out to hold the best answer. Dense screens test a radius scale harder than marketing pages do.</p>
<p><strong>Be willing to move your own decision.</strong> Leading the decision doesn't mean defending it. Changing it openly, with the reason, made the process more trusted, not less.</p>
<p><strong>Name the judgement people already make.</strong> The rule landed because it put words to what the designers already did by instinct.</p>
</div></div>

<div class="case-sec demos-sec" style="border-bottom:0"><div class="si">what's next</div><div class="case-body" style="max-width:none"><div class="demos"><div><div class="a">&rarr;</div><p>Close the objection window and record the decision with its alternatives.</p></div><div><div class="a">&rarr;</div><p>Apply E5 to the library's radius tokens, and update components to match.</p></div><div><div class="a">&rarr;</div><p>Turn the rule and its do/don't examples into the radius guidance.</p></div><div><div class="a">&rarr;</div><p>Ship it in code through the token pipeline, starting with Button in the app.</p></div></div></div></div>
