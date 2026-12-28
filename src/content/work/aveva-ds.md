---
layout: layouts/causeway-case.liquid
tags: case
group: ds
order: 2
short: aveva
topics: ["design-system", "governance", "enterprise"]
date: 2022-02-01 # work end date — used only to place this case chronologically on tag pages
title: "Unifying 150+ products across five tech stacks"
kicker: "enterprise design system · programme"
lede: "A board mandate to unify a product suite grown mostly through acquisition. No single component library could span .NET, AngularJS, Angular, React and Bootstrap — so the system's authority had to live in the spec, not the code."
meta:
  - { label: "ROLE", value: "Senior UX Engineer / DS Lead" }
  - { label: "SCOPE", value: "Strategy, programme management, adoption" }
  - { label: "FOUNDATION", value: "Material Design v2 · design tokens · Azure DevOps · SAFe", mono: "mono" }
  - { label: "PERIOD", value: "2015 – Feb 2022" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/aveva-ds.jpg"
  alt: "Four dense AVEVA control-room screens with charts, maps and status boards"
card:
  image: "/uploads/aveva-ds-control-room-extensions.png"
  n: "02"
  kicker: "enterprise design system · programme"
  title: "Unifying 150+ products across five tech stacks"
  blurb: "A spec-first, stack-agnostic system on a governed Material foundation with an industrial extension layer, tiered adoption tracked at programme level, and a dedicated engineer + QA I made the case to hire."
  metric: "150+ products · 5 stacks · 40+ components"
  role: "Senior UX Eng / DS Lead"
next:
  label: "next case — 03"
  title: "Machine-readable token architecture & an AI sync pipeline"
  url: "/work/cycloid-ds/"
results: # from the card metric
  - { label: "Products", now: "150+" }
  - { label: "Tech stacks", now: "5" }
  - { label: "Components", now: "40+" }
toc:
  - { id: "documented", label: "The documented system" }
  - { id: "problem", label: "The problem" }
  - { id: "spec", label: "Spec-first, stack-agnostic" }
  - { id: "material", label: "Extending Material" }
  - { id: "tangible", label: "Spec made tangible" }
  - { id: "adoption", label: "Tiered adoption" }
  - { id: "team", label: "Building the team" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="documented"><h2>The documented system</h2>
<div class="side"><figure><img src="/uploads/aveva_ds-home.png" width="1247" height="782" loading="lazy" alt="AVEVA Design System Build — home"><figcaption>design.aveva.com/build</figcaption></figure><div><h3>&ldquo;Design, Prototype, Build&rdquo;</h3><p>The guidelines site was the single source of truth &mdash; tokens, components, patterns and documented behaviours. Teams on .NET, AngularJS, Angular, React and Bootstrap each implemented the same spec in their own stack.</p></div></div>
</section>
<section class="part" id="problem"><h2>The problem</h2>
<p>150+ products, accumulated through acquisition, with no shared visual language and no shared implementation. The suite looked and behaved like products from different companies — because it was.</p>
<p>Engineering ran on five different stacks. Several teams had independently adopted Material Design v2 as a reference — but without governance, the same spec produced different results in different products.</p>
</section>
<section class="part" id="spec"><h2>Spec-first, stack-agnostic</h2>
<p>The structural decision: make the system agnostic to any one technology. Not a React library — a <strong>specification</strong> of tokens, guidelines, patterns and behaviours each team implements in their own stack. Authority in the spec, not the code.</p>
<figure><div class="footing"><p>The spec <span>tokens, guidelines, patterns, behaviours</span></p><ul><li>.NET</li><li>AngularJS</li><li>Angular</li><li>React</li><li>Bootstrap</li></ul></div><figcaption>Five stacks — no single component library spans them. Teams implementing the same spec independently converge on the same result.</figcaption></figure>
<blockquote><p>A spec-first system that works across five tech stacks is already platform-agnostic by necessity — adding AI tools as a sixth consumer is an extension, not a reinvention.</p></blockquote>
</section>
<section class="part" id="material"><h2>Extending Material</h2>
<p>Material Design was built for consumer apps. AVEVA's products are operational software — engineers and operators in high-stakes, industrial environments. I governed the Material foundation and added a documented extension layer for what it didn't cover:</p><ul><li>Alarm states and operational status indicators</li><li>High-density data displays for control-room contexts</li><li>Safety-critical interaction and visual conventions</li></ul>
<figure><img src="/uploads/aveva-ds-control-room-photo.png" width="1008" height="756" loading="lazy" alt="A control-room demo space with wall-mounted monitors — the operational context AVEVA's products run in"><figcaption>The context these products run in — control rooms, not consumer screens.</figcaption></figure>
<figure><img src="/uploads/aveva-ds-control-room-extensions.png" width="1608" height="904" loading="lazy" alt="Real AVEVA product dashboards — high-density data, incident maps, asset monitoring, production line status"><figcaption>The extension layer in production — high-density dashboards, incident maps and status boards Material alone didn't cover.</figcaption></figure>
<p>The layer said clearly which patterns were Material-standard and which were AVEVA-specific — so teams knew what they were working with, and why.</p>
</section>
<section class="part" id="tangible"><h2>Spec made tangible</h2>
<section class="cols c2 plain"><figure><img src="/uploads/aveva_ds-adobe_xd_plugin.png" width="1245" height="1050" loading="lazy" alt="AVEVA Design System Adobe XD plugin"><figcaption>The Adobe XD plugin — a stack-agnostic component &amp; icon library (141 icons) designers pulled from.</figcaption></figure><figure><img src="/uploads/aveva_ds-component_button.png" width="1247" height="781" loading="lazy" alt="AVEVA Design System Button guidance"><figcaption>Per-component guidance — usage, behaviour and states documented for every team to implement.</figcaption></figure></section>
</section>
<section class="part" id="adoption"><h2>Tiered adoption</h2>
<p>Asking 150+ products to hit full compliance at once wasn't realistic. Teams worked through defined tiers at a pace their delivery schedule could absorb — every team showing measurable progress, none blocked by a single deadline. Progress was tracked at programme level in Azure DevOps.</p>
<ol class="flow"><li><span>Tier 1<span class="vh">: </span></span>Visual alignment<span><span class="vh">, </span>foundational colour &amp; type</span></li><li><span>Tier 2<span class="vh">: </span></span>Component standard<span><span class="vh">, </span>shared components adopted</span></li><li><span>Tier 3<span class="vh">: </span></span>Full compliance<span><span class="vh">, </span>pattern &amp; interaction parity</span></li></ol>
<div class="side"><figure><img src="/uploads/aveva_ds-adoption.png" width="1247" height="782" loading="lazy" alt="AVEVA Design System adoption levels"><figcaption>/build/overview/adoption</figcaption></figure><div><h3>Published, measurable compliance</h3><p>The adoption levels were documented and split for browser-based and desktop/native applications — so every team knew the next tier to reach, and each product's progress could be tracked at programme level.</p></div></div>
</section>
<section class="part" id="team"><h2>Building the team</h2>
<p>The system started as a UX initiative with no dedicated engineering resource. I made the case for a permanent <strong>design system engineer</strong> to own the implementation infrastructure and bridge spec to code. The role was approved and filled; a dedicated <strong>QA</strong> resource followed.</p>
<p>The design system moved from a project with UX ownership to a cross-functional team with its own delivery capacity — the organisational foundation that sustained it at scale.</p>
</section>
<section class="part" id="shows"><h2>What this demonstrates</h2>
<ul class="cols c2"><li>Leading a board-mandated initiative inside a 20-person UX org.</li><li>Programme-scale structural thinking: spec-first made the system buildable at all.</li><li>Extending a general-purpose system for the demands of industrial software.</li><li>Making the case for investment — turning an initiative into a funded team.</li></ul>
</section>
