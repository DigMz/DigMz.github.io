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
      Hello, my name is Diego Martinez, and I have always been deeply interested in computers. This is a passion I pursued during my degree in Computer Science, which I plan to use to enter the software engineering field. For me, effective technical communication often comes in the form of code documentation. If everyone could work without talking to anyone, many would; even then, you have to contend with your past self. Decisions made in the past are forgotten, and the structure of a program becomes blurred. Being able to document how something works is incredibly important in Computer Science. When I first started this class, I thought it was pretty simple: just say what you know. But this isn’t always the case. Writing, technical writing, is about many things, but what is most important is understanding your audience. Knowing who is reading your work means you can tune it to that context. For example, a class in programming is the idea of treating information and how its used as one object, but for someone who barely even knows how to print “Hello World”, explaining it through an example and the ideas of functions and datatypes wouldn’t work. A certain level of abstraction is needed, like with the first description. This practice of explaining in a way that is easy to understand and takes advantage of what they already know is what I believe is key to techinical communication in Computer Science, where people will be touching your work long after you’re gone to explain it to them, including your future self.
    </p>
  </div>
</div>

<div class="todo" markdown="1">
**TODO: Add your photo.** Upload it in the project thread, or save it to
`docs/assets/images/` and swap the `<svg>` block above for an image tag with
real alt text:

    <img class="intro__portrait"
         src="{{ '/assets/images/your-file.jpg' | relative_url }}"
         alt="A real description of the image" />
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
