---
layout: layouts/causeway-case.liquid
tags: case
group: ds
order: 1
short: atolls
topics: ["design-tokens", "design-system", "governance", "multi-brand"]
date: 2025-05-01 # work end date — used only to place this case chronologically on tag pages
title: "One token architecture across 60+ brands"
kicker: "multi-brand design system · governance"
lede: "A white-label SaaS platform where every client needs its own identity inside one shared product. I inherited a system covering ~20% of the suite at 20 brands, and scaled it to full coverage at 60+ — faster to ship, not slower."
meta:
  - { label: "ROLE", value: "Head of Design / DS Manager" }
  - { label: "SCOPE", value: "Token architecture, pipeline, governance, team" }
  - {
      label: "STACK",
      value: "Figma · TokensStudio · StyleDictionary · React · Storybook",
      mono: "mono",
    }
  - { label: "PERIOD", value: "Mar 2022 – May 2025" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/atolls-ds.jpg"
  alt: "Parts of the Atolls component library: tables, tabs, chips, accordions and form fields"
card:
  image: "/uploads/atolls-component-library.png"
  n: "01"
  kicker: "multi-brand design system · governance"
  title: "One token architecture across 60+ brands"
  blurb: "Re-architected a flat token model into a three-tier default/override system, automated the Figma-to-code handoff, and split shared components from product-owned patterns to remove the DS bottleneck."
  metric: "20 → 60+ brands · onboarding 2 wks → 2 days"
  role: "Head of Design / DS Manager"
next:
  label: "next case — 02"
  title: "Unifying 150+ products across five tech stacks"
  url: "/work/aveva-ds/"
results: # the change, headline first
  - { label: "Brands supported", was: "20", now: "60+" }
  - { label: "Product suite coverage", was: "~20%", now: "100%" }
  - { label: "To onboard a new brand", was: "2 weeks", now: "2 days" }
toc:
  - { id: "problem", label: "The problem" }
  - { id: "tokens", label: "Token architecture" }
  - { id: "skins", label: "One layout, sixty brand skins" }
  - { id: "pipeline", label: "Automated pipeline" }
  - { id: "governance", label: "Governance" }
  - { id: "outcome", label: "Outcome" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="problem"><h2>The problem</h2><p>Three structural problems made scaling impossible without fixing the foundations first.</p><ul class="cols c3"><li><h3>Flat token model</h3><p>A single tier of primitives meant one brand change had knock-on effects elsewhere. Teams hard-coded values to cope.</p></li><li><h3>Manual handoff</h3><p>Engineers copied brand colours and type specs by hand from Figma. Decisions were missed; rework was routine.</p></li><li><h3>No component / pattern boundary</h3><p>All UI routed through the DS before product teams could use it — a bottleneck that owned decisions belonging to product.</p></li></ul></section>
<section class="part" id="tokens"><h2>Token architecture</h2><p>I evolved the model from a single tier of primitives to a three-tier hierarchy. The semantic layer was the key change — separating what a value <em>is</em> from what it <em>does</em>, so components could be themed independently without side-effects.</p><figure><ul class="beds"><li>Default theme<span class="vh">:</span> <span>full set of token values</span></li><li>brand-a.delta<span class="vh">:</span> <span>only what differs</span></li><li>brand-b.delta<span class="vh">:</span> <span>only what differs</span></li><li>… ×60</li></ul><figcaption>Each brand declares only what differs — a delta, not a full re-declaration.</figcaption></figure></section>
<section class="part" id="skins"><h2>One layout, sixty brand skins</h2><p>The retailer landing page was the layout every client shipped. White-labelling it meant colour, type, corner radius, button shape and even header layout had to vary per brand — while the components underneath stayed identical.</p><div class="skins"><fieldset class="pick"><legend>Change the brand</legend><label><input type="radio" name="skin" value="a" checked>Brand A</label><label><input type="radio" name="skin" value="b">Brand B</label><label><input type="radio" name="skin" value="c">Brand C</label></fieldset><div class="shop" role="img" aria-label="A simplified retailer landing page: a header with search, and two voucher cards. Its colours, type, corners, buttons and header layout follow the chosen brand."><div class="bar" aria-hidden="true">Retailer<i></i></div><ul aria-hidden="true"><li><b>20%<br>off</b><span>Voucher title and what you save</span><em>Get code</em></li><li><b>15%<br>off</b><span>A second voucher, same component</span><em>Get code</em></li></ul></div><div class="delta"><h3>What the brand changes</h3><table><thead class="vh"><tr><th scope="col">Setting</th><th scope="col" class="v va">Brand A</th><th scope="col" class="v vb">Brand B</th><th scope="col" class="v vc">Brand C</th></tr></thead><tbody><tr><th scope="row">Colour</th><td class="v va">Blue</td><td class="v vb">Green</td><td class="v vc">Warm red</td></tr><tr><th scope="row">Type</th><td class="v va">Sans</td><td class="v vb">Serif</td><td class="v vc">Mono</td></tr><tr><th scope="row">Card corners</th><td class="v va">3px</td><td class="v vb">13px</td><td class="v vc">7px</td></tr><tr><th scope="row">Buttons</th><td class="v va">Square</td><td class="v vb">Pill</td><td class="v vc">Rounded</td></tr><tr><th scope="row">Header</th><td class="v va">Logo left</td><td class="v vb">Stacked</td><td class="v vc">Logo right</td></tr></tbody></table></div></div><p>Same components, three token sets. Brand expression lives entirely in the token layer, so a new brand is a delta file, not a fork of the layout.</p></section>
<section class="part" id="pipeline"><h2>Automated pipeline</h2><p>I replaced the copy-paste handoff with an automated pipeline. Engineers stopped copying values from Figma; design changes propagated automatically, and silent drift was eliminated. Onboarding a brand went from 2 weeks to 2 days.</p><ol class="flow"><li><span>Figma<span class="vh">: </span></span>TokensStudio</li><li><span>W3C DTCG<span class="vh">: </span></span>JSON in git</li><li><span>Transform<span class="vh">: </span></span>StyleDictionary</li><li><span>Output<span class="vh">: </span></span>Figma Variables, CSS</li></ol><figure><a href="/uploads/atolls-token-pipeline.png"><img src="/uploads/atolls-token-pipeline-2200.png" width="2200" height="1801" loading="lazy" alt="Atolls token build pipeline: PICO, team and brand tiers translated through Style Dictionary to CSS Variables, Flutter and the style guide. Opens full size."></a><figcaption>The full build, mapped — PICO through team and brand tiers, translated and published to CSS Variables, Flutter and the style guide. Select the diagram to open it full size.</figcaption></figure></section>
<section class="part" id="governance"><h2>Governance</h2><p>The harder problem wasn’t components — it was keeping the system coherent across sixty client configurations and three years. I redefined what belonged in the shared system at all.</p><div class="cols c2 pairs"><div><h3>Components</h3><p class="own">Owned by the design system</p><p>Universal UI any user might meet anywhere — buttons, inputs, dialogs. Built to one standard, versioned centrally.</p></div><div><h3>Patterns</h3><p class="own">Owned by product</p><p>Product-specific compositions carrying business logic. Teams iterate freely; proven patterns can be promoted into the library — earned, not assumed.</p></div><figure><img src="/uploads/atolls-component-library.png" width="1942" height="1928" loading="lazy" alt="Atolls component library sticker sheet: buttons, dialogs, tabs, accordions, forms, pagination"></figure><figure><img src="/uploads/atolls-product-pattern-top.png" width="1440" height="1430" loading="lazy" alt="A real product page built from Atolls components: a discount code listing page"></figure></div><p>Adoption was led through contribution models, standing design reviews across product teams, and documentation written for designers new to the conventions — not mandates. The same governance model that handled 20% at the start handled 100% at scale, with no central bottleneck.</p></section>
<section class="part" id="outcome"><h2>Outcome</h2><table class="was-now"><thead><tr><th scope="col"><span class="vh">Measure</span></th><th scope="col">Before</th><th scope="col">After</th></tr></thead><tbody><tr><th scope="row">Brands supported</th><td>20</td><td>60+</td></tr><tr><th scope="row">Product suite coverage</th><td>~20%</td><td>100%</td></tr><tr><th scope="row">Onboard a new brand</th><td>~2 weeks</td><td>~2 days</td></tr><tr><th scope="row">DS bottleneck</th><td>All UI via DS</td><td>Patterns owned by product</td></tr></tbody></table></section>
<section class="part" id="shows"><h2>What this demonstrates</h2><ul class="cols c2"><li>Diagnosing structural problems and redesigning foundations without discarding prior work.</li><li>Token depth: three tiers plus a default/override multi-brand model.</li><li>Governance thinking: redefining what belongs in a shared system to remove org bottlenecks.</li><li>Adoption leadership: onboarding teams through contribution and review, not mandates.</li></ul></section>
