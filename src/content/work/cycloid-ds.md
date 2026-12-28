---
layout: layouts/causeway-case.liquid
tags: case
group: ds
order: 3
short: cycloid
topics: ["design-tokens", "design-system", "ai", "pipeline"]
date: 2026-04-01 # work end date — used only to place this case chronologically on tag pages
title: "Machine-readable token architecture & an AI sync pipeline"
kicker: "design system · ai-assisted pipeline"
lede: "A three-tier token model with naming built for machine readability, and a Figma → StyleDictionary → code pipeline built with Claude to keep design, code, and documentation in sync."
meta:
  - { label: "ROLE", value: "Senior Product Designer" }
  - { label: "SCOPE", value: "Token architecture, Figma/code sync" }
  - { label: "STACK", value: "Figma Variables · StyleDictionary · VueJS · Histoire · Claude", mono: "mono" }
  - { label: "PERIOD", value: "Oct 2025 – Apr 2026" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/cycloid-ds.jpg"
  alt: "Colour tokens recovered from Cycloid, shown as rows of swatches from light to dark"
card:
  image: "/uploads/cycloid-ds-color-tokens-recovered.png"
  n: "03"
  kicker: "design system · ai-assisted pipeline"
  title: "Machine-readable token architecture & an AI sync pipeline"
  blurb: "A three-tier token model with naming built for machine readability, plus a Figma → StyleDictionary → code pipeline built with Claude to keep design, code, and docs in sync."
  metric: "Pipeline rebuilt in under 2 weeks"
  role: "Senior Product Designer"
next:
  label: "next case — product craft"
  title: "Northwest Vipers — website redesign"
  url: "/work/northwest-vipers-website/"
outcome: "The token architecture and pipeline shipped, with the pipeline built in under two weeks. Dark mode didn't ship during my contract, and was handed over on the roadmap."
toc:
  - { id: "console", label: "One component set, two themes" }
  - { id: "problem", label: "The problem" }
  - { id: "tokens", label: "Token architecture" }
  - { id: "pipeline", label: "AI-assisted pipeline" }
  - { id: "outcome", label: "Outcome" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="console"><h2>One component set, two themes</h2>
<div class="themes"><fieldset class="pick"><legend>Change the theme</legend><label><input type="radio" name="theme" value="light" checked>Light</label><label><input type="radio" name="theme" value="dark">Dark</label></fieldset>
<div class="console" role="img" aria-label="A wireframe of the Cycloid console: a navigation rail, a breadcrumb bar, a page heading with a button, a table and a form. Its colours follow the chosen theme; nothing else changes."><div class="rail"><b></b><i></i><i></i><i></i><i></i><i></i></div><div class="pane"><div class="bar"><i></i><i></i><i class="on"></i><u></u><u></u><u></u></div><div class="title"><i class="on"></i><i></i><b></b></div><div class="work-area"><ul><li class="th"><i style="width:22%"></i><i></i></li><li><i style="width:26%"></i><b></b><i></i></li><li><i style="width:23%"></i><b></b><i></i></li><li><i style="width:29%"></i><b></b><i></i></li><li><i style="width:21%"></i><b></b><i></i></li></ul><div class="form"><i></i><s></s><i></i><s></s><b></b></div></div></div></div>
<p class="mode"><code class="tl">--mode: cycloid</code><code class="td">--theme: dark</code></p></div><p>The same blockframe, re-themed by swapping semantic token values &mdash; not by editing components. That separation is what turns a dark-mode toggle from an application-wide rebuild into a theme switch.</p>
</section>
<section class="part" id="problem"><h2>The problem</h2>
<p>Cycloid was built on the Vuetify component library with a token structure that had drifted out of sync between design and engineering. Developers were reaching for primitive-level tokens or hard-coded values throughout the codebase, which made the system inflexible.</p>
<p>The immediate consequence: shipping a dark-mode toggle wasn't feasible without significant rework. That was the symptom — the cause was structural.</p>
<figure><a href="/uploads/cycloid-ds-color-tokens-recovered.png"><img src="/uploads/cycloid-ds-color-tokens-recovered.png" width="2480" height="1938" loading="lazy" alt="Colour tokens — recovered: a forensic audit of surviving token bindings, showing no semantic layer anywhere in the set"></a><figcaption>The drift, documented — recovered primitives with no semantic layer above them. 43 of 76 source tokens had no surviving reference at all. Select the image to open it full size.</figcaption></figure>
</section>
<section class="part" id="tokens"><h2>Token architecture</h2>
<p>I built a three-tier token structure so any developer could tell where a token belongs from its name alone — no need to interpret design intent.</p>
<ol class="beds tiers"><li>Primitive <span>Raw values — colours, spacing, radii.</span><code>--blue-600: #2E51FF</code></li><li>Semantic <span>Usage-context aliases, mapped from primitives.</span><code>--bg-accent-emphasized → --blue-600</code></li><li>Component <span>Component-scoped tokens, mapped from semantic. One update propagates everywhere.</span><code>--card-bg → --bg-accent-emphasized</code></li></ol>
<h3>Choosing the naming convention</h3>
<p>I evaluated <strong>Material Design v3</strong> first and rejected it — the vocabulary didn't suit the application. I adopted <strong>Chakra UI</strong>'s approach as the basis: organised by usage context (foreground, background, border) rather than brand-colour roles. I extended it with variants — emphasized, primary, secondary — and three tonal steps per colour: main, muted, subtle. The name carries the intent.</p>
</section>
<section class="part" id="pipeline"><h2>AI-assisted pipeline</h2>
<p>With the structure in place, I built an AI-assisted pipeline to keep three sources of truth in sync. Claude built the tooling; once running, the pipeline operates as part of the normal build with no AI involvement.</p>
<figure><ol class="flow"><li><span>Source<span class="vh">: </span></span>Figma Variables</li><li><span>Transform<span class="vh">: </span></span>StyleDictionary</li><li><span>Output<span class="vh">: </span></span>VueJS, Histoire</li></ol><figcaption>Built with Claude: StyleDictionary transforms + a custom Figma plugin to keep Variables in sync with the pipeline.</figcaption></figure>
<blockquote><p>I'd built the equivalent pipeline manually in a previous role. With Claude, this version shipped in under two weeks — a concrete baseline for what AI-augmented delivery actually buys you.</p></blockquote>
<figure><img src="/uploads/cycloid-ds-histoire-output.png" width="1552" height="1227" loading="lazy" alt="Histoire documentation site showing the Core token tier — core-color-ui-primary ramp with LCH values and CSS variable names"><figcaption>The pipeline's real output — Histoire, showing the Core tier ramp the semantic layer builds on.</figcaption></figure>
</section>
<section class="part" id="outcome"><h2>Outcome</h2>
<p>The token architecture and pipeline shipped and were welcomed by the team. Dark mode itself didn't ship during the contract: turning it on required application-wide component refactoring to ensure consistent token usage throughout the codebase.</p>
<p>That work was scoped, accepted, and placed on the product backlog and roadmap before the contract ended. Foundation delivered, remaining work handed off clearly — not left implied.</p>
</section>
<section class="part" id="shows"><h2>What this demonstrates</h2>
<ul class="cols c2"><li>Hands-on token architecture: tiers, naming conventions, component-token mapping.</li><li>Choosing the right convention for context — Material v3 evaluated, Chakra adopted and extended.</li><li>AI applied to production tooling with a measurable outcome, not aspirationally.</li><li>Pragmatic delivery: foundation shipped, remaining work scoped and handed off.</li></ul>
</section>
