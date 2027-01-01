const crypto = require("crypto"), fs = require("fs"), path = require("path");

module.exports = function (eleventyConfig) {
  // `devOnly` pages have no URL in a production build but stay in collections,
  // so without this they'd be listed on the live site with a dead link.
  const hasPage = (item) => Boolean(item.url);

  // Static assets copied as-is
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ "src/content/uploads": "uploads" });
  // At the root, because browsers ask for /favicon.ico there whatever the page says
  eleventyConfig.addPassthroughCopy({ "src/icons": "/" });

  // Lab experiments occasionally ship their own JS/data files, colocated
  // with the page so relative fetches ("data/x.json") resolve correctly.
  eleventyConfig.addPassthroughCopy(
    { "src/content/lab": "lab" },
    { filter: ["**/*", "!**/*.md"] }
  );

  // Case studies, newest design-system work first by explicit order
  eleventyConfig.addCollection("caseStudies", (c) =>
    c.getFilteredByTag("case").filter(hasPage).sort((a, b) => a.data.order - b.data.order)
  );

  // Design-system case studies only — used for the homepage's capped preview
  eleventyConfig.addCollection("dsCaseStudies", (c) =>
    c
      .getFilteredByTag("case")
      .filter((item) => hasPage(item) && item.data.group === "ds")
      .sort((a, b) => a.data.order - b.data.order)
  );

  // Blog posts, newest first
  eleventyConfig.addCollection("posts", (c) =>
    c.getFilteredByTag("post").sort((a, b) => new Date(b.data.date) - new Date(a.data.date))
  );

  // Lab experiments — small self-contained modules, alphabetical by title
  eleventyConfig.addCollection("labItems", (c) =>
    c.getFilteredByTag("lab").sort((a, b) => a.data.title.localeCompare(b.data.title))
  );

  // Draft notes living in wrote-about/_drafts — not yet published, never
  // written to the site (permalink: false). writing.html shows the ones
  // flagged `highlightDraft: true`, in curated order, if `showDrafts` is on in site.json.
  eleventyConfig.addCollection("drafts", (c) =>
    c.getFilteredByTag("draft").sort((a, b) => a.data.order - b.data.order)
  );

  // Draft notes carry `topics` too (for their own display), but they're
  // data-only (permalink: false) and must never surface on the public
  // /tags/ pages, which link straight to `item.url`.
  const isPublishable = (item) => hasPage(item) && !(item.data.tags || []).includes("draft");

  // Topic tags: any content item can declare `topics: [...]` in front matter.
  // One sorted, de-duplicated slug list drives the /tags/<slug>/ pagination.
  eleventyConfig.addCollection("tagList", (c) => {
    const tags = new Set();
    c.getAll()
      .filter(isPublishable)
      .forEach((item) => {
        (item.data.topics || []).forEach((t) => tags.add(t));
      });
    return [...tags].sort();
  });

  // Same data as tagList, but with a count per tag for the /tags/ hub page.
  eleventyConfig.addCollection("tagCounts", (c) => {
    const counts = {};
    c.getAll()
      .filter(isPublishable)
      .forEach((item) => {
        (item.data.topics || []).forEach((t) => {
          counts[t] = (counts[t] || 0) + 1;
        });
      });
    return Object.keys(counts)
      .sort()
      .map((tag) => ({ tag, count: counts[tag] }));
  });

  // Filter any collection down to items carrying a given topic tag.
  // Items carrying a given topic tag, newest first. Sort on `item.date` (the
  // resolved Date Eleventy sets for every item) rather than `data.date`, which
  // is undefined for case studies that omit a front-matter date and would sort
  // as NaN.
  eleventyConfig.addFilter("withTopic", (items, tag) =>
    (items || [])
      .filter(isPublishable)
      .filter((item) => (item.data.topics || []).includes(tag))
      .sort((a, b) => b.date - a.date)
  );

  // Markdown headings come out without ids, so "On this page" links had nothing to
  // land on. Gives each <h2> that lacks one the next id from the page's `toc`.
  eleventyConfig.addFilter("headingIds", (html, toc) => {
    let i = 0;
    return (html || "").replace(/<h2( [^>]*)?>/g, (tag, attrs) => {
      const entry = (toc || [])[i++];
      return !entry || /\bid=/.test(attrs || "") ? tag : `<h2 id="${entry.id}"${attrs || ""}>`;
    });
  });

  // Browsers and the host's CDN keep stylesheets and scripts for a week, so an edited file under the same address
  // doesn't reach people. This puts a fingerprint of the contents on the address: change the file and it's a new one.
  // Builds only. Keep it the last transform, so it sees the finished page.
  if (process.env.ELEVENTY_RUN_MODE === "build") {
    const from = { css: "src/css", assets: "src/assets", lab: "src/content/lab" };
    const prints = {};
    const print = (url) => {
      if (url in prints) return prints[url];
      const [, top, rest] = url.match(/^\/([^/]+)\/(.+)$/) || [];
      const file = from[top] && path.join(__dirname, from[top], rest);
      return (prints[url] = file && fs.existsSync(file) ? crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 8) : "");
    };
    eleventyConfig.addTransform("fingerprints", function (html) {
      if (!(this.page.outputPath || "").endsWith(".html")) return html;
      return html.replace(/\b(href|src)="(\/[^"?#]+\.(?:css|js))"/g, (all, name, url) => (print(url) ? `${name}="${url}?v=${print(url)}"` : all));
    });
  }

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    htmlTemplateEngine: "liquid",
    markdownTemplateEngine: "liquid",
    templateFormats: ["html", "liquid", "md"]
  };
};
