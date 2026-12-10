---
layout: page
title: Welcome
---

<div class="intro">
  <!-- Placeholder profile image. See the note below for how to replace it. -->
  <svg class="intro__portrait" viewBox="0 0 180 180" role="img"
       aria-label="Placeholder for a profile image">
    <rect width="180" height="180" rx="8" fill="#d9d9d9" />
    <circle cx="90" cy="70" r="30" fill="#9a9a9a" />
    <path d="M30 180c0-33 27-60 60-60s60 27 60 60z" fill="#9a9a9a" />
    <text x="90" y="172" font-size="13" font-family="sans-serif"
          text-anchor="middle" fill="#4a4a4a">add your image</text>
  </svg>
  <div class="intro__body">
    <p>
      Welcome. This site collects the technical communication work I completed
      across four course modules, along with a style guide for my discipline and
      a professional profile.
    </p>
  </div>
</div>

<div class="todo" markdown="1">
**Write your Home / Welcome section here: 250&ndash;300 words.** Replace this
callout entirely. The assignment asks this section to cover:

1. **Who you are** &mdash; your name, your major, and your university.
2. **Your career interests** &mdash; the roles, industries, or graduate paths
   you are aiming at.
3. **A synthesis of what effective technical communication means in your
   field now, compared with how you saw it at the beginning of the semester.**
   This third part carries the most weight: name something specific that
   changed in how you write, not just that you "learned a lot."

   A ready-made "before" for this comparison: in your Module 1 email
   (September) you described software engineering communication as Git
   commits, issue trackers, and documentation for teammates. Your "after" can
   draw on what Modules 2&ndash;4 added: writing for a beginner audience,
   backing a recommendation with user research, and checking AI output.

**Replace the placeholder image.** Save your photo or avatar to
`docs/assets/images/`, then swap the `<svg>` block above for an image tag:

    <img class="intro__portrait"
         src="{{ '/assets/images/your-file.jpg' | relative_url }}"
         alt="A real description of the image" />

Give it meaningful `alt` text for screen-reader users. If you would rather not
use an image at all, delete the whole `<div class="intro">` block.
</div>

<h2 class="section-heading">The Four Modules</h2>

<div class="card-grid">
  {% assign modules = site.data.nav | where: "title", "Modules" | first %}
  {% for child in modules.children %}
    {% unless child.title == "Overview" %}
  <a class="card" href="{{ child.url | relative_url }}">
    <h3 class="card__title">{{ child.title }}</h3>
    <p class="card__description">
      {%- assign module_page = site.pages | where: "url", child.url | first -%}
      {{ module_page.summary | default: "Reflection and artifacts." }}
    </p>
  </a>
    {% endunless %}
  {% endfor %}
</div>

<h2 class="section-heading">Projects</h2>

<div class="card-grid">
  {% for repo in site.data.repos %}
  <a class="card" href="{{ repo.url }}">
    <h3 class="card__title">{{ repo.name }}</h3>
    <p class="card__description">{{ repo.description }}</p>
  </a>
  {% endfor %}
</div>
