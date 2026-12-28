---
layout: layouts/causeway-case.liquid
tags: case
group: craft
order: 5
short: northwest vipers
topics: ["product-design", "front-end", "content-strategy"]
date: 2026-12-20 # latest release — used only to place this case chronologically on tag pages
title: "Northwest Vipers — a website redesign the club can own"
kicker: "product design · front-end · content strategy"
lede: "A broken WordPress site, rebuilt from scratch so that all four squads get equal space. Then, after a full season of use, refined: clearer match reports and fixtures, much lighter pages, and an editor that volunteers can use without touching code."
meta:
  - { label: "ROLE", value: "Designer, developer & chairperson" }
  - { label: "SCOPE", value: "Strategy, IA, design, front-end, deploy" }
  - { label: "STACK", value: "11ty · Markdown · Pages CMS · GitHub Pages · Claude", mono: "mono" }
  - { label: "CONTEXT", value: "Self-directed · volunteer club" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/northwest-vipers-website.jpg"
  alt: "The Northwest Vipers homepage: players in red helmets lined up before a play"
card:
  image: "/uploads/vipers-2026-home.webp"
  n: "01"
  kicker: "product design · front-end · content strategy"
  title: "Northwest Vipers — website redesign"
  blurb: "Rebuilt a broken WordPress site around four equal squads, ran it for a season, then fixed what the season showed up: clearer reports and fixtures, lighter pages, and an editor for volunteers who don't write code."
  role: "Designer / developer / chairperson"
next:
  label: "next case"
  title: "Cycloid — nested teams & permission inheritance"
  url: "/work/cycloid-nested-teams/"
results: # counted on the live site, 28 Dec 2026
  - { label: "Squads with their own page", was: "3", now: "4" }
  - { label: "2026 games with a match report", now: "39 of 45" }
  - { label: "Page weight, after the December update", now: "About 90% less" }
toc:
  - { id: "before-after", label: "Before and after" }
  - { id: "problem", label: "The problem" }
  - { id: "process", label: "Process" }
  - { id: "technical", label: "Technical decisions" }
  - { id: "season", label: "After one season" }
  - { id: "outcome", label: "Outcome" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="before-after"><h2>Before and after</h2>
<div class="cols c2 plain"><figure class="browser"><h3>Before: WordPress</h3><div class="win"><p class="url">northwestvipers.com</p><img src="/uploads/vipers-home.png" width="1284" height="3512" loading="lazy" alt="Old Northwest Vipers homepage"></div><figcaption>Yellow on black, all caps, headline clipped at the edge.</figcaption></figure><figure class="browser"><h3>After: December 2026</h3><div class="win"><p class="url">northwestvipers.com</p><img src="/uploads/vipers-2026-home.webp" width="1280" height="1423" loading="lazy" alt="New Northwest Vipers homepage: a full-width match photo, then the latest news with a filter for each squad"></div><figcaption>A match photo first, then the news, with a filter for each squad.</figcaption></figure></div>
<p>The old WordPress site set yellow text on black in all caps, with no rhythm and copy running to the edge of the screen. The rebuild went live in April 2026. It brought back hierarchy and margins, led with match-day photography, and put the things the club actually publishes up front: news, fixtures and squads. I refined it in December, after its first season.</p>
<p><a href="https://northwestvipers.com">Live at northwestvipers.com</a></p>
<h3 class="sub">The site today</h3>
<div class="cols c3 plain"><figure class="browser"><div class="win"><p class="url">/squads</p><img src="/uploads/vipers-2026-squads.webp" width="1280" height="1423" loading="lazy" alt="Squads page, with two kitted squads and two flag squads shown at the same size"></div><figcaption>Squads: all four at equal size, grouped by the kind of football they play.</figcaption></figure><figure class="browser"><div class="win"><p class="url">/squads/senior-kitted</p><img src="/uploads/vipers-2026-squad.webp" width="1280" height="1423" loading="lazy" alt="Senior Kitted page with key facts, then a panel on how to join"></div><figcaption>Squad page: what it is, then training times, fees and kit for anyone thinking of joining.</figcaption></figure><figure class="browser"><div class="win"><p class="url">/schedule</p><img src="/uploads/vipers-2026-fixtures.webp" width="1280" height="1423" loading="lazy" alt="Fixtures and results page listing games by month, with scores and links to match reports"></div><figcaption>Fixtures: every game and result, with a link to its report.</figcaption></figure></div>
</section>
<section class="part" id="problem"><h2>The problem</h2>
<p>Three compounding issues made the old site useless as a club resource.</p><ul class="cols c3"><li><h3>Visual design broke down</h3><p>Yellow-on-black, all-caps throughout, no rhythm, text running to the viewport edge. The same problems at every screen size.</p></li><li><h3>Content strategy collapsed</h3><p>Years of social-only focus left no archive, no depth, nowhere permanent to send a prospective member. Match reports vanished into a feed.</p></li><li><h3>Only three of four squads</h3><p>One squad was absent entirely and the emphasis tilted toward another — reinforcing real internal tensions about which squads the club valued.</p></li></ul>
</section>
<section class="part" id="process"><h2>Process</h2>
<p>Three years as a club member was the primary research input — I understood the audience, the internal politics, the content needs and the maintenance constraints before a brief existed.</p>
<p>For a volunteer organisation, conventional research would have been friction without value. The right move was to build a demo and show it. Getting visible endorsement from club officers and squad captains before launch mattered for adoption — members look to them for the signal on whether to engage.</p>
</section>
<section class="part" id="technical"><h2>Technical decisions</h2>
<p>I replaced WordPress with <strong>11ty</strong>, a static site generator, hosted free on GitHub Pages. But the maintenance problem mattered as much as the design problem: a site only I could update would fail the same way the old one did.</p><div class="cols c2"><div><h3>Why 11ty over WordPress</h3><ul><li>Full control of layout, no theme constraints</li><li>Static output, zero hosting cost</li><li>No plugins, no update overhead</li><li>Maintainable long after my involvement</li></ul></div><div><h3>Content as Markdown</h3><p>Content lives as plain Markdown files, with a clear folder structure. At first I left out an editor. I showed non-technical members how to add a match report or photo gallery by editing a text file on GitHub. That was the decision the first season changed.</p></div></div>
<p>Because the content was kept apart from the design, I could change both later without starting again.</p>
</section>
<section class="part" id="season"><h2>What one season taught me</h2>
<p>By December the site held a full season of games for all four squads. The committee had been using it, and their feedback set the priorities for the update.</p>
<ul class="cols c3"><li><h3>Editing files was still too hard</h3><p>The committee asked for a way to add reports without touching code. I added Pages CMS: a form for match reports and one for news. Editors join by email, and saving a form updates the site in about three minutes.</p></li><li><h3>Empty reports looked broken</h3><p>A game's report page appeared as soon as the date passed, written or not. Now each report has a “Published” switch. Until it's on, the game and its score still show in the fixtures.</p></li><li><h3>Photos made pages heavy</h3><p>Volunteers upload photos straight from the camera. The site now makes smaller copies itself, so pages are about 90% lighter and nobody has to resize anything.</p></li></ul>
<h3 class="sub">Adding a match report: from a text file to a form</h3>
<div class="cols c2 plain"><figure class="browser"><h3>July 2026</h3><div class="win"><p class="url">2026-07-04.md</p><img src="/uploads/vipers-2026-file.webp" width="1120" height="1244" loading="lazy" alt="The start of a match report as a text file: about 20 lines of settings such as opponent: west-dublin-rhinos, then template code for the photo and a table typed out with pipes and dashes"></div><figcaption>Every line had to be typed exactly right, including the code for the photo and the table.</figcaption></figure><figure class="browser"><h3>December 2026</h3><div class="win"><p class="url">Pages CMS</p><img src="/uploads/vipers-2026-editor.webp" width="560" height="622" loading="lazy" alt="The same report as a form: a Published switch with a note on what it does, then fields for the title, subtitle, squad, opponent and game type"></div><figcaption>The same report. Pages CMS provides the editor. I chose the fields, wrote the hints and kept “Published” off for new reports.</figcaption></figure></div>
<h3 class="sub">Match reports: score first</h3>
<div class="cols c2 plain"><figure class="browser"><h3>Spring 2026</h3><div class="win"><p class="url">Match report</p><img src="/uploads/vipers-spring-report.webp" width="995" height="1106" loading="lazy" alt="Spring match report. The final score is one row in a small table of match details"></div><figcaption>The score was one row in a table that volunteers filled in by hand.</figcaption></figure><figure class="browser"><h3>December 2026</h3><div class="win"><p class="url">Match report</p><img src="/uploads/vipers-2026-report.webp" width="1280" height="1423" loading="lazy" alt="December match report. A scoreboard with both club crests and a large 23 to 21 score sits at the top, above the headline and photo"></div><figcaption>A scoreboard built from the same details, then the story.</figcaption></figure></div>
<p>I also changed the body typeface, softened the text colour for long reads, and brought fixtures back into the main menu, with each squad's record for the season. Colours were checked against WCAG AA, the photo viewer works by keyboard, and pages you've already visited open without a signal, which helps at a pitch.</p>
</section>
<section class="part" id="outcome"><h2>Outcome</h2>
<p>The club has a permanent record of its 2026 season: 45 games across four squads, 39 of them with a match report. Before, that would have disappeared into a social feed.</p>
<p>The first real recruiting test was the launch of the Youth Kitted squad. Social media drove awareness and the site provided the depth. The squad went on to play its first games that summer.</p>
<p>Two things are still open. The new editor went live in December, so the club's volunteers are only starting to use it. And site and social posts still go out separately, so linking them is next.</p>
<p><a href="https://northwestvipers.com">https://northwestvipers.com</a></p>
</section>
<section class="part" id="shows"><h2>What this demonstrates</h2>
<ul class="cols c2"><li>Full ownership end-to-end — brief, strategy, design, front-end, deployment, training others.</li><li>Content strategy as a design problem — the failure wasn't only visual.</li><li>Inclusive organisational thinking — resolving a four-squad equity issue through IA.</li><li>Changing my own decision — “no editor” made sense to me, but not to the people doing the editing.</li></ul>
</section>
