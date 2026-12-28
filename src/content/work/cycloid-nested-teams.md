---
layout: layouts/causeway-case.liquid
tags: case
group: craft
order: 6
short: nested teams
topics: ["product-design", "access-control", "enterprise"]
date: 2026-01-01 # work date (estimate) — used only to place this case chronologically on tag pages
title: "Nested teams & permission inheritance"
kicker: "feature design · enterprise access control"
lede: "When a contract with the European Union demanded thousands of users, Cycloid's flat team model broke. I designed a nested hierarchy with inherited, role-based permissions — scoping a hard problem into shippable surfaces and flagging every assumption early."
meta:
  - { label: "ROLE", value: "Senior Product Designer" }
  - { label: "SCOPE", value: "Discovery, IA, three connected surfaces" }
  - { label: "DRIVER", value: "EU contract — thousands of users" }
  - { label: "REFERENCES", value: "GitLab · GitHub group/subgroup models", mono: "mono" }
share: # link previews: JPEG, 1200x630
  image: "/uploads/share/cycloid-nested-teams.jpg"
  alt: "A Cycloid project page listing its teams, their roles and members"
card:
  image: "/uploads/cycloid-nested-teams-project-teams.png"
  n: "02"
  kicker: "feature design · enterprise access control"
  title: "Cycloid — nested teams & permission inheritance"
  blurb: "Designed a nested team hierarchy with inherited, role-based permissions when an EU contract broke the flat model — scoping a complex problem into three shippable surfaces and flagging assumptions early."
  role: "Senior Product Designer"
next:
  label: "next case"
  title: "Cazoo — planning Product Design's Q1 2027"
  url: "/work/cazoo-q1-planning/"
outcome: "Three surfaces designed as one connected model. The designs weren't shipped."
toc:
  - { id: "model", label: "Flat to nested" }
  - { id: "problem", label: "The problem" }
  - { id: "discovery", label: "Discovery" }
  - { id: "personas", label: "Key personas" }
  - { id: "decisions", label: "Design decisions" }
  - { id: "profile", label: "Designed: user profile" }
  - { id: "project", label: "Designed: project view" }
  - { id: "outcome", label: "Outcome" }
  - { id: "shows", label: "What this demonstrates" }
---
<section class="part" id="model"><h2>The model: flat to nested</h2>
<section class="cols c2 plain"><figure><h3>Before: flat teams, manual roles</h3><div class="console perm " role="img" aria-label="Wireframe: one long list of users, each with their own role."><div class="rail"><b></b><i></i><i></i><i></i><i></i></div><div class="pane" aria-hidden="true"><div class="bar"><i></i><i class="on"></i></div><div class="title"><i class="on"></i><i></i><b></b></div><div class="rows"><p>All users, 2,140</p><ul><li style="--in:0"><u></u><i style="width:96px"></i><b class="tag"></b></li><li style="--in:0"><u></u><i style="width:120px"></i><b class="tag"></b></li><li style="--in:0"><u></u><i style="width:80px"></i><b class="tag"></b></li><li style="--in:0"><u></u><i style="width:110px"></i><b class="tag"></b></li><li style="--in:0"><u></u><i style="width:92px"></i><b class="tag"></b></li><li style="--in:0"><u></u><i style="width:74px"></i><b class="tag"></b></li></ul></div></div></div><figcaption>One flat list, roles assigned by hand &mdash; unworkable at thousands of users.</figcaption></figure><figure><h3>After: nested hierarchy, inherited roles</h3><div class="console perm " role="img" aria-label="Wireframe: teams in a tree, each with a member count."><div class="rail"><b></b><i></i><i></i><i></i><i></i></div><div class="pane" aria-hidden="true"><div class="bar"><i></i><i class="on"></i></div><div class="title"><i class="on"></i><i></i><b></b></div><div class="rows"><p>Teams, collapsible tree</p><ul><li style="--in:0"><u></u><i style="width:84px"></i><b class="count"></b></li><li style="--in:1"><u></u><i style="width:96px"></i><b class="count"></b></li><li style="--in:2"><u></u><i style="width:70px"></i><b class="count"></b></li><li style="--in:2"><u></u><i style="width:78px"></i><b class="count"></b></li><li style="--in:1"><u></u><i style="width:88px"></i><b class="count"></b></li><li style="--in:1"><u></u><i style="width:72px"></i><b class="count"></b></li></ul></div></div></div><figcaption>Teams nest up to four levels &mdash; each node counts its own and all child members; roles inherit down the tree.</figcaption></figure></section>
<p>The flat model couldn't represent an organisation or scale to thousands of users. The nested hierarchy mirrors the org chart and lets a role set once at a parent cascade to every team beneath it.</p>
<h3 class="sub">How inheritance reads</h3><p class="key"><span class="direct"></span>directly assigned <span class="inherit"></span>inherited</p>
<section class="cols c2 plain"><figure><div class="console perm " role="img" aria-label="Wireframe: a role set directly on the parent team, and inherited by the four teams beneath it."><div class="rail"><b></b><i></i><i></i><i></i><i></i></div><div class="pane" aria-hidden="true"><div class="bar"><i></i><i class="on"></i></div><div class="title"><i class="on"></i><i></i><b></b></div><div class="rows"><p>Role cascade, set once at a parent</p><ul><li style="--in:0"><u></u><i style="width:96px"></i><b class="direct"></b></li><li style="--in:1"><u></u><i style="width:78px"></i><b class="inherit"></b></li><li style="--in:2"><u></u><i style="width:64px"></i><b class="inherit"></b></li><li style="--in:1"><u></u><i style="width:84px"></i><b class="inherit"></b></li><li style="--in:2"><u></u><i style="width:58px"></i><b class="inherit"></b></li></ul></div></div></div><figcaption>A role assigned at a parent team flows to every team beneath it &mdash; no per-team setup.</figcaption></figure><figure><div class="console perm " role="img" aria-label="Wireframe: a user profile listing four permissions, two assigned directly and two inherited."><div class="rail"><b></b><i></i><i></i><i></i><i></i></div><div class="pane" aria-hidden="true"><div class="bar"><i></i><i class="on"></i></div><div class="title"><i class="on"></i><i></i><b></b></div><div class="rows"><p>Where permissions come from</p><ul><li style="--in:0"><u></u><i style="width:104px"></i><b class="direct"></b></li><li style="--in:0"><u></u><i style="width:88px"></i><b class="inherit"></b></li><li style="--in:0"><u></u><i style="width:112px"></i><b class="inherit"></b></li><li style="--in:0"><u></u><i style="width:96px"></i><b class="direct"></b></li></ul></div></div></div><figcaption>User profile: each permission shows its origin &mdash; inherited from a team, or assigned directly to the user.</figcaption></figure></section>
</section>
<section class="part" id="problem"><h2>The problem</h2>
<p>Cycloid's permission model used a flat team structure with manually assigned roles. The EU contract — thousands of users — broke it on two fronts.</p>
<p>Manual setup and maintenance at that scale was operationally unworkable, and the flat structure simply couldn't represent the organisational hierarchy the EU needed to maintain access control.</p>
</section>
<section class="part" id="discovery"><h2>Discovery</h2>
<p>I ran competitor analysis to understand existing patterns. <strong>GitLab</strong> and <strong>GitHub</strong> were the primary references — both with well-documented group/subgroup inheritance — alongside a direct competitor. The research validated a nested team hierarchy with role-based inherited permissions as the right direction.</p>
</section>
<section class="part" id="personas"><h2>Key personas</h2>
<ul class="cols c3"><li><h3>DevOps Admin</h3><p>Sets up and configures Cycloid; full access; owns the permission model itself.</p></li><li><h3>Developer</h3><p>Occasional user; mostly consumes pipelines set up by DevOps and checks notifications.</p></li><li><h3>Manager / Admin</h3><p>Needs summary and reporting information; doesn't touch the technical setup.</p></li></ul>
</section>
<section class="part" id="decisions"><h2>Design decisions</h2>
<p>With no defined limit from the Product Owner, I made reasonable assumptions to keep moving — and flagged them explicitly.</p>
<h3 class="sub">First pass: three surfaces, sketched together</h3>
<ul class="cols c3 plain"><li><figure><h3>1. Teams</h3><div class="sketch"><p class="path">[org] / teams</p><ul class="tree"><li>Commission <span>214</span><ul><li>Directorate A <span>96</span><ul><li>Platform <span>41</span></li><li>Security <span>23</span></li></ul></li><li>Directorate B <span>118</span></li></ul></li></ul><p class="q"><b>Open question</b> how deep before a tree is unusable?</p></div><figcaption>Org chart as a collapsible tree.</figcaption></figure></li><li><figure><h3>2. User profile</h3><div class="sketch"><p class="path">account, roles, <b>teams</b>, ownership</p><table><thead><tr><th scope="col">Team</th><th scope="col">Role</th><th scope="col">Members</th></tr></thead><tbody><tr><th scope="row">Backend</th><td>Org Admin</td><td>34</td></tr><tr><th scope="row">Design</th><td>Org Admin</td><td>22</td></tr><tr><th scope="row">Business</th><td>Read-only</td><td>16</td></tr></tbody></table><p class="q"><b>Open question</b> does origin (direct vs. inherited) live on this tab, or on Ownership?</p></div><figcaption>Which teams a user belongs to.</figcaption></figure></li><li><figure><h3>3. Project view</h3><div class="sketch"><p class="path">[project] / teams</p><table><thead><tr><th scope="col">Team</th><th scope="col">Members</th></tr></thead><tbody><tr><th scope="row">Backend</th><td>34</td></tr><tr><th scope="row">Design</th><td>22</td></tr></tbody></table><p class="q"><b>Open question</b> reuse Surface 01's team/count data, or rebuild it here?</p></div><figcaption>Which teams touch this project.</figcaption></figure></li></ul>
<p>Sketched as three linked boxes rather than one screen at a time &mdash; checking the same team names and counts held together across teams, profile and project before any of it got real pixels. The open questions above became the assumptions flagged below.</p>
<h3 class="sub">Assumptions, flagged</h3>
<ul class="cols c2"><li>~15–20 members per team, up to <strong>4 levels deep</strong>.</li><li>Permissions apply at <strong>project level</strong> — unblocking user-facing design from complex entity logic.</li></ul>
<h3 class="sub">Resolved: the tree, and the three surfaces it feeds</h3>
<div class="cols c2 plain"><div class="card"><ul class="tree"><li>Commission <span>214</span><ul><li>Directorate A <span>96</span><ul><li>Platform <span>41</span></li><li>Security <span>23</span></li></ul></li><li>Directorate B <span>118</span></li></ul></li></ul></div><ol class="surfaces"><li><h4>Teams page</h4><p>A collapsible tree; each node counts members across itself and all child teams.</p></li><li><h4>User profile</h4><p>Which teams a user belongs to, which permissions they hold and <em>where they originate</em> (inherited vs. direct), and their projects.</p></li><li><h4>Project view</h4><p>Which teams are assigned to a project, and the membership of those teams.</p></li></ol></div>
</section>
<section class="part" id="profile"><h2>Designed: surface 2, user profile</h2>
<section class="cols c2 plain"><figure><img src="/uploads/cycloid-nested-teams-assigned-teams.png" width="1440" height="1024" loading="lazy" alt="Cycloid user profile — Assigned Teams tab"><figcaption>Assigned Teams — every team a user belongs to, with role and headcount.</figcaption></figure><figure><img src="/uploads/cycloid-nested-teams-ownership.png" width="1440" height="1024" loading="lazy" alt="Cycloid user profile — Ownership tab"><figcaption>Ownership — direct and inherited entity ownership, listed side by side.</figcaption></figure></section>
</section>
<section class="part" id="project"><h2>Designed: surface 3, project view</h2>
<div class="side"><figure><img src="/uploads/cycloid-nested-teams-project-teams.png" width="1440" height="1024" loading="lazy" alt="Cycloid project settings — Teams tab"></figure><div><h3>Same model, reused</h3><p>The project's Teams tab pulls the same team and membership data as the org-level tree and the user profile &mdash; one model surfaced three ways, not three separate builds.</p></div></div>
</section>
<section class="part" id="outcome"><h2>Outcome</h2>
<p>The three surfaces resolved cleanly and held together as one connected model — the tree, the profile and the project view all reflecting the same team data. Entity-level permissions — how components and environments behave under the model — hit ambiguity at the product-definition level along the way, and the design surfaced that complexity early rather than absorbing it silently.</p>
<p>The designs weren't ultimately shipped. That doesn't change what the process demonstrated: a complex enterprise problem scoped into deliverable surfaces, with assumptions flagged rather than guessed at.</p>
</section>
<section class="part" id="shows"><h2>What this demonstrates</h2>
<ul class="cols c2"><li>Autonomous decision-making under ambiguity, with assumptions flagged to stakeholders.</li><li>Scoping a complex enterprise problem into deliverable surfaces.</li><li>Systems thinking across connected views — teams, users, projects.</li><li>Pragmatic unblocking without waiting for perfect information.</li></ul>
</section>
