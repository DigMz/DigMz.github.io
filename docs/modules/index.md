---
layout: page
title: Modules
permalink: /modules/
---

Each of the four modules below contains the final artifact I produced and a
reflection on the process, the challenges, and the rhetorical and design
choices behind it.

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
