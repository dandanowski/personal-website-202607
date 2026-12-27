---
layout: layouts/causeway-case.liquid
tags: case
group: craft
order: 5
short: northwest vipers
topics: ["product-design", "front-end", "content-strategy"]
date: 2024-09-01 # work date (estimate) — used only to place this case chronologically on tag pages
title: "Northwest Vipers — a website redesign the club can own"
kicker: "product design · front-end · content strategy"
lede: "A broken WordPress site rebuilt from scratch as a static 11ty + Markdown platform non-technical volunteers maintain themselves — and an information architecture that finally represents all four squads equally."
meta:
  - { label: "ROLE", value: "Designer, developer & chairperson" }
  - { label: "SCOPE", value: "Strategy, IA, design, front-end, deploy" }
  - { label: "STACK", value: "11ty · Markdown · GitHub Pages", mono: "mono" }
  - { label: "CONTEXT", value: "Self-directed · volunteer club" }
card:
  image: "/uploads/vipers-new-home.png"
  n: "01"
  kicker: "product design · front-end · content strategy"
  title: "Northwest Vipers — website redesign"
  blurb: "Full ownership end-to-end: rebuilt a broken WordPress site as a static 11ty + Markdown platform non-technical members can maintain, and fixed a four-squad equity problem through information architecture."
  role: "Designer / developer / chairperson"
next:
  label: "next case"
  title: "Cycloid — nested teams & permission inheritance"
  url: "/work/cycloid-nested-teams/"
toc:
  - { id: "before-after", label: "Before and after" }
  - { id: "problem", label: "The problem" }
  - { id: "process", label: "Process" }
  - { id: "technical", label: "Technical decisions" }
  - { id: "outcome", label: "Outcome" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="before-after"><h2>Before and after</h2>
<div class="cols c2 plain"><figure class="browser"><h3>Before: 2024, WordPress</h3><div class="win"><p class="url">northwestvipers.com</p><img src="/uploads/vipers-home.png" width="1284" height="3512" loading="lazy" alt="Old Northwest Vipers homepage"></div><figcaption>Yellow-on-black, all-caps, headline clipped at the edge.</figcaption></figure><figure class="browser"><h3>After: 2026, 11ty rebuild</h3><div class="win"><p class="url">northwestvipers.com</p><img src="/uploads/vipers-new-home.png" width="858" height="4096" loading="lazy" alt="New Northwest Vipers homepage"></div><figcaption>Readable hierarchy, full-bleed hero, news &amp; schedule surfaced.</figcaption></figure></div>
<p>The old WordPress site set yellow text on black in all-caps with no rhythm and copy running to the viewport edge. The rebuild restores hierarchy and margin, leads with match-day photography, and surfaces the content the club actually publishes &mdash; news, schedule, squads.</p>
<p><a href="https://northwestvipers.com">Live at northwestvipers.com</a></p>
<h3 class="sub">The rebuilt site: depth restored</h3>
<div class="cols c3 plain"><figure class="browser"><div class="win"><p class="url">/squads</p><img src="/uploads/vipers-new-squads.png" width="1425" height="3015" loading="lazy" alt="New squads page"></div><figcaption>Squads — all four, equal weight.</figcaption></figure><figure class="browser"><div class="win"><p class="url">/squads/senior-kitted</p><img src="/uploads/vipers-new-squad.png" width="1203" height="4096" loading="lazy" alt="New senior kitted squad page"></div><figcaption>Squad page — history, schedule, gallery.</figcaption></figure><figure class="browser"><div class="win"><p class="url">/news/vipers-vs-giants</p><img src="/uploads/vipers-new-report.png" width="995" height="4096" loading="lazy" alt="New match report page"></div><figcaption>Match report — structured, archiveable.</figcaption></figure></div>
</section>
<section class="part" id="problem"><h2>The problem</h2>
<p>Three compounding issues made the old site useless as a club resource.</p><ul class="cols c3"><li><h3>Visual design broke down</h3><p>Yellow-on-black, all-caps throughout, no rhythm, text running to the viewport edge. The same problems at every screen size.</p></li><li><h3>Content strategy collapsed</h3><p>Years of social-only focus left no archive, no depth, nowhere permanent to send a prospective member. Match reports vanished into a feed.</p></li><li><h3>Only three of four squads</h3><p>One squad was absent entirely and the emphasis tilted toward another — reinforcing real internal tensions about which squads the club valued.</p></li></ul>
</section>
<section class="part" id="process"><h2>Process</h2>
<p>Three years as a club member was the primary research input — I understood the audience, the internal politics, the content needs and the maintenance constraints before a brief existed.</p>
<p>For a volunteer organisation, conventional research would have been friction without value. The right move was to build a demo and show it. Getting visible endorsement from club officers and squad captains before launch mattered for adoption — members look to them for the signal on whether to engage.</p>
</section>
<section class="part" id="technical"><h2>Technical decisions</h2>
<p>I replaced WordPress with <strong>11ty</strong>, a static site generator, hosted free on GitHub Pages. But the maintenance problem mattered as much as the design problem: a site only I could update would fail the same way the old one did.</p><div class="cols c2"><div><h3>Why 11ty over WordPress</h3><ul><li>Full control of layout, no theme constraints</li><li>Static output, zero hosting cost</li><li>No plugins, no update overhead</li><li>Maintainable long after my involvement</li></ul></div><div><h3>Content as Markdown</h3><p>Content lives as plain Markdown files in the repo, with a clear folder structure. I showed non-technical members how to add a match report or photo gallery by editing a text file — no CMS, no editor UI, no WordPress knowledge.</p></div></div>
<p>This reframed the site from a design project into an operational tool the club could actually own.</p>
</section>
<section class="part" id="outcome"><h2>Outcome</h2>
<p>The site launched and has published a match report and photo gallery for every match since. Its first real recruiting test — the Youth Kitted squad launch — worked: social drove awareness, the site provided the depth, and the squad is now training.</p>
<p>The site-to-social coordination still needs work — post timing isn't aligned yet. That's an identified next step, not a design failure.</p>
<p><a href="https://northwestvipers.com">https://northwestvipers.com</a></p>
</section>
<section class="part" id="shows"><h2>What this demonstrates</h2>
<ul class="cols c2"><li>Full ownership end-to-end — brief, strategy, design, front-end, deployment, training others.</li><li>Content strategy as a design problem — the failure wasn't only visual.</li><li>Inclusive organisational thinking — resolving a four-squad equity issue through IA.</li><li>Technical decisions in service of design goals — static + Markdown for sustainability.</li></ul>
</section>
