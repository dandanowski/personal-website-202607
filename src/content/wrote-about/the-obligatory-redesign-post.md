---
layout: layouts/causeway-post.liquid
tags: post
short: redesign
title: "The obligatory redesign post"
subtitle: "It started with snow. Now my site checks the weather at the Giant's Causeway before it decides what colour to be."
date: 2027-01-01
reading: "5 min read"
topics: ["design", "design-system", "design-tokens", "ai", "process"]
toc:
  - { id: "s1", label: "It started with snow" }
  - { id: "s2", label: "Why the Causeway" }
  - { id: "s3", label: "The weather sets the tokens" }
  - { id: "s4", label: "Keeping it out of the way" }
  - { id: "s5", label: "Building it with Claude" }
  - { id: "s6", label: "What didn't work" }
  - { id: "s7", label: "What's next" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/redesign-2027.jpg"
  alt: "The post's title above the Giant's Causeway, split into four skies: rain, snow, evening and storm"
related:
  - { url: "/about/style-guide/", title: "See the style guide" }
  - { url: "/wrote-about/should-ai-be-the-tool-or-make-the-tool/", title: "Should AI be the tool or make the tool?" }
  - { url: "/writing/", title: "More writing" }
---

Every personal site gets one of these posts eventually. This is mine.

The new site went live on New Year's Day. If you're reading this on it, the colours around these words came from the sky over the north coast of County Antrim, some time in the last 15 minutes. Unless you've picked light or dark, in which case I respect your choices.

## It started with snow

I didn't set out to redesign anything. The day after Christmas I wanted to make something seasonal and a bit whimsical, and snow falling on my website seemed like a good excuse.

It went well enough that I kept going. Snow for winter, then rain for spring, because I live in Northern Ireland and blossom would have been a lie. Then it seemed silly to guess the season when I could look up the actual weather.

The trouble was the site underneath. The old design was based on my notebook: graph paper, ruled lines, monospaced labels. I liked it, but with the effects turned up it was too much. They were distracting, and they didn't belong there.

So I had two options: turn the weather down until nobody noticed it, or design a site it belonged to.

<figure><img src="/uploads/redesign-2027-before.webp" width="1440" height="900" loading="lazy" alt="The old homepage: a graph paper background, a plain sans serif headline, monospaced labels and a card listing three tiers of design tokens"><figcaption>Before: the notebook.</figcaption></figure>

<figure><img src="/uploads/redesign-2027-after.webp" width="1440" height="900" loading="lazy" alt="The new homepage on a clear day: the same headline in a large slab serif on a blue sky, above a calm sea and the grey hexagonal columns of the Giant's Causeway"><figcaption>After: a clear day at the Causeway. The headline stayed.</figcaption></figure>

## Why the Causeway

I studied geology before I went into design, and I've always found inspiration in the natural world. I also live in Northern Ireland, so the Giant's Causeway was sitting right there.

It suits a design systems person, too. It's around 40,000 columns made by one simple rule: lava cools, shrinks and cracks. Most of them have six sides, some have five or seven, and it holds together anyway. One rule, with room for exceptions.

The homepage carries on down through the rock: the columns at the top, then a band of red laterite, an older basalt, and chalk. It's the local geology, doing the job a set of alternating background colours would normally do.

## The weather sets the tokens

There are five skies: clear, rain, snow, evening and storm. Each one is a set of values for the same design tokens. `color-bg-page` is always the page background; what changes is what it resolves to. Even the shadows follow along, falling from the left on a clear day, from the right in the evening, and from nowhere in particular in the rain.

If you've ever worked on a multi-brand design system, you'll recognise this. It's theming. The brands just happen to be weather.

<figure><img src="/uploads/redesign-2027-skies.webp" width="1600" height="1000" loading="lazy" alt="The same homepage four times: grey with rain, pale blue with snow on the stones, orange with a low sun, and dark navy in a storm"><figcaption>Rain, snow, evening and storm. Same page, same tokens, different values.</figcaption></figure>

The panel on the homepage shows the current values, and the [style guide](/about/style-guide/) has the full set, with the contrast measured in each sky.

## Keeping it out of the way

The headline on my homepage says design systems should get out of the way. It would be awkward if the weather didn't.

So before any of the new design existed, I wrote down one rule: the site is about the content, and the effects are there to support it. Most of the decisions came from holding to that.

- Rain and snow fade out before they reach a line of text. Early on the snow settled on the letters. It looked clever and read badly.
- Text has to meet WCAG AA contrast in every sky, not just the nice blue one.
- You can pause the weather. If your device asks for reduced motion, it never starts.
- You can choose light or dark instead, and the site stops asking about the weather altogether.
- If the weather can't be fetched, you get a calm day or a calm night, and the page tells you so.

The rocks got the same treatment. They were too strong, so I asked for a slider to adjust them by eye. They're at 40%.

## Building it with Claude

Same approach as the [Figma plugin](/wrote-about/a-primitive-token-generator-in-figma/) and the [map quiz](/wrote-about/a-map-quiz-for-the-two-countries-i-live-between/): I directed, Claude wrote the code.

We started with three mockups. One let the sky set the colours, one was a view through a window, and one had almost nothing on it. I picked the sky, asked for more, and the Causeway came out of that conversation.

From there it was mostly looking and reacting. The clear-day grey is too dark. The footer doesn't match the columns. The rain doesn't reach the rocks on my phone. None of that is code, and all of it is design. The quick part was getting something on screen. The part that took attention was knowing what was wrong with it.

The result doesn't depend on Claude to run. It's still a static site built with Eleventy: plain HTML, CSS and JavaScript, with no framework in the browser. The weather comes from [Open-Meteo](https://open-meteo.com/), and if that ever disappears, I get a permanently calm day.

## What didn't work

- **Water running down the screen**, blurring the page like a window. Lovely effect, wrong place for it. It went when the old design did.
- **A build animation** for the stones. Gone the same day.
- **Assuming a screen size.** On my ultrawide monitor the Causeway just stopped, as if the lava had run out.
- **Launch morning.** The first upload went wrong, and for about five minutes some visitors could have got the site with no styling. If that was you at half eight on New Year's Day: sorry. Also, why were you up?

## What's next

It's live, and it'll look different the next time the weather turns. Around here, that's not a long wait.

It might not always be the Causeway, either. The tokens don't care what the scenery is, and Northern Ireland has plenty more of it. I've already sketched a couple of other places, and making this one has been inspiring enough that I'd like to see what else comes out of it.

One of the columns on the homepage isn't basalt. I'll leave that with you.
