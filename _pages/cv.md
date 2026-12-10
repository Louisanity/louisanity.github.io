---
layout: portfolio
title: "Curriculum vitae"
eyebrow: "Academic record"
description: "Dr Kuan-Cheng (Louis) Chen · Quantum AI Scientist · Guest Lecturer"
permalink: /cv/
author_profile: false
portfolio: true
redirect_from:
  - /resume
---

<div class="rp-page rp-cv">
  <div class="rp-actions rp-print-control">
    <button class="rp-button" id="print-cv" type="button" hidden>Print / save as PDF</button>
    <a class="rp-button rp-button--secondary" href="{{ '/publications/' | relative_url }}">Complete publication record</a>
    <a class="rp-link" href="mailto:{{ site.author.email }}">Contact</a>
  </div>
  <nav class="rp-section rp-cv-jump" aria-label="CV sections">
    <a href="#appointments">Appointments</a><a href="#education">Education</a><a href="#teaching">Teaching</a><a href="#recognition">Recognition</a><a href="#funding">Projects and funding</a><a href="#academic-service">Academic service</a>
  </nav>

  <section class="rp-section" aria-labelledby="appointments">
    <h2 id="appointments">Appointments</h2>
    <div class="rp-grid rp-grid--3">
      {% for appointment in site.data.academic.appointments %}
      <article class="rp-card">
        <h3>{{ appointment.institution }}</h3>
        <p><strong>{{ appointment.role }}</strong></p>
        <p>{{ appointment.context }}</p>
        {% if appointment.url %}<a class="rp-link" href="{{ appointment.url }}">Institutional profile</a>{% endif %}
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="rp-section" aria-labelledby="research-focus">
    <h2 id="research-focus">Research focus</h2>
    <p>{{ site.data.academic.introduction }}</p>
    <p>My principal research areas are distributed quantum computing, quantum AI and learning, and quantum–HPC integration. Photonic computing, optimisation and quantum sensing provide connected platforms and applications.</p>
    <a class="rp-link" href="{{ '/research/' | relative_url }}">Research programme and future directions <span aria-hidden="true">↗</span></a>
  </section>

  <section class="rp-section" aria-labelledby="education">
    <h2 id="education">Education</h2>
    <ol class="rp-timeline">
      {% for entry in site.data.academic_cv.education %}
      <li><span class="rp-period">{{ entry.period }}</span><div><h3>{{ entry.title }}</h3><p>{{ entry.institution }}</p></div></li>
      {% endfor %}
    </ol>
    <h3>Research visits</h3>
    <ol class="rp-timeline">
      {% for entry in site.data.academic_cv.visits %}
      <li><span class="rp-period">{{ entry.period }}</span><div><h3>{{ entry.title }}</h3><p>{{ entry.institution }}</p></div></li>
      {% endfor %}
    </ol>
    <p class="rp-supporting-note">Previous industry experience: {% for entry in site.data.academic.previous_experience %}<span role="img" aria-label="{{ entry.country }}">{{ entry.flag }}</span> {{ entry.name }}{% unless forloop.last %}; {% endunless %}{% endfor %}.</p>
  </section>

  <section class="rp-section" aria-labelledby="teaching">
    <h2 id="teaching">Teaching experience</h2>
    <ol class="rp-timeline">
      {% assign teaching_records = site.teaching | sort: 'date' | reverse %}
      {% for activity in teaching_records %}
      <li><time datetime="{{ activity.date | date: '%Y' }}">{{ activity.date | date: '%Y' }}</time><div><h3><a href="{{ activity.url | relative_url }}">{{ activity.title }}</a></h3><p>{{ activity.venue }}</p><p>{{ activity.role | default: activity.type }}</p></div></li>
      {% endfor %}
    </ol>
    <a class="rp-link" href="{{ '/teaching/' | relative_url }}">Teaching philosophy and contributions <span aria-hidden="true">↗</span></a>
  </section>

  <section class="rp-section" aria-labelledby="recognition">
    <h2 id="recognition">Honours and recognition</h2>
    <div class="rp-grid rp-grid--2">
      {% for award in site.data.academic_cv.awards %}<article class="rp-card"><h3>{{ award.title }}</h3><p>{{ award.detail }}</p></article>{% endfor %}
    </div>
  </section>

  <section class="rp-section" aria-labelledby="funding">
    <h2 id="funding">Selected projects and research funding</h2>
    {% include project-cards.html %}
    <p><a class="rp-link" href="{{ '/projects/' | relative_url }}">Projects and research software <span aria-hidden="true">↗</span></a></p>
  </section>

  <section class="rp-section" aria-labelledby="academic-service">
    <h2 id="academic-service">Academic service and mentorship</h2>
    <div class="rp-grid rp-grid--2">
      {% for activity in site.data.academic_cv.service %}<article class="rp-card"><h3>{{ activity.title }}</h3><p>{{ activity.detail }}</p></article>{% endfor %}
    </div>
    <div class="rp-actions"><a class="rp-link" href="{{ '/collaborations/' | relative_url }}">Collaborations and mentorship</a><a class="rp-link" href="{{ '/talks/' | relative_url }}">Conference and research presentations</a></div>
  </section>

  <section class="rp-section" aria-labelledby="expertise">
    <h2 id="expertise">Computational and experimental expertise</h2>
    <div class="rp-grid rp-grid--2">
      {% for skill in site.data.academic_cv.skills %}<article class="rp-card"><h3>{{ skill.title }}</h3><p>{{ skill.detail }}</p></article>{% endfor %}
    </div>
  </section>
</div>
