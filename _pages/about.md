---
layout: portfolio
permalink: /
title: ""
description: "Quantum algorithms, distributed quantum computing, quantum AI and quantum–HPC research by Dr Kuan-Cheng (Louis) Chen."
author_profile: false
home: true
portfolio: true
redirect_from:
  - /about/
  - /about.html
---

{% assign profile = site.data.academic %}
<div class="rp-page rp-home">
  <section class="rp-hero" aria-labelledby="research-identity">
    <div class="rp-hero-copy">
      <p class="rp-eyebrow">{{ profile.primary_identity }} <span aria-hidden="true">/</span> {{ profile.secondary_identity }}</p>
      <h1 id="research-identity">{{ profile.headline }}</h1>
      <p class="rp-lead">{{ profile.introduction }}</p>
      <div class="rp-actions">
        <a class="rp-button" href="{{ '/research/' | relative_url }}">Research programme <span aria-hidden="true">↗</span></a>
        <a class="rp-button rp-button--secondary" href="{{ '/publications/' | relative_url }}">Selected contributions</a>
      </div>
      <p class="rp-hero-signature">{{ profile.name }}</p>
      <p class="rp-hero-caption">Quantum information · Computer science · Quantum engineering</p>
    </div>
    <aside class="rp-profile" aria-label="Researcher profile">
      <picture>
        <source srcset="{{ '/images/louis-profile-gtc.webp' | relative_url }}" type="image/webp">
        <img src="{{ '/images/louis-profile-gtc.jpg' | relative_url }}" alt="Dr Kuan-Cheng Louis Chen at NVIDIA GTC" width="900" height="1135" fetchpriority="high">
      </picture>
      <div class="rp-profile-body">
        <p class="rp-profile-name">{{ profile.short_name }}</p>
        <p><a href="{{ site.author.uri }}">Imperial College London</a><br>Imperial QuEST</p>
        <p>{{ profile.primary_identity }}<br>{{ profile.secondary_identity }}</p>
        <div class="rp-profile-links">
          <a href="{{ '/cv/' | relative_url }}">Academic CV</a>
          <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
          <a href="mailto:{{ site.author.email }}">Email</a>
        </div>
      </div>
    </aside>
  </section>

  <div class="rp-connections" aria-label="Research connections and previous experience">
    {% for connection in profile.connections %}
    <p><span role="img" aria-label="{{ connection.country }}">{{ connection.flag }}</span> <a href="{{ '/collaborations/' | relative_url }}">{{ connection.name }}</a></p>
    {% endfor %}
    {% for experience in profile.previous_experience %}
    <p><span role="img" aria-label="{{ experience.country }}">{{ experience.flag }}</span> {{ experience.name }} <small>Previous experience</small></p>
    {% endfor %}
  </div>

  <section class="rp-section" aria-labelledby="research-programme">
    <div class="rp-section-heading">
      <div><p class="rp-eyebrow">Research programme</p><h2 id="research-programme">Three questions. One connected agenda.</h2></div>
      <a class="rp-link" href="{{ '/research/' | relative_url }}">Explore the programme <span aria-hidden="true">↗</span></a>
    </div>
    <p class="rp-section-intro">{{ profile.research_question }}</p>
    <div class="rp-grid rp-grid--3">
      {% for programme in profile.programmes %}
      <article class="rp-card rp-programme-card">
        <p class="rp-number" aria-hidden="true">{{ programme.number }}</p>
        <h3><a href="{{ programme.url | relative_url }}">{{ programme.title }}</a></h3>
        <p class="rp-question">{{ programme.question }}</p>
        <p>{{ programme.summary }}</p>
      </article>
      {% endfor %}
    </div>
    <p class="rp-supporting-note">Connected research: <a href="{{ '/research/photonic-quantum-computing/' | relative_url }}">photonic quantum computing</a>, <a href="{{ '/research/quantum-algorithms-optimization/' | relative_url }}">hybrid optimisation</a> and <a href="{{ '/research/practical-quantum-sensing-technologies/' | relative_url }}">quantum sensing and interfaces</a>.</p>
  </section>

  <section class="rp-section" aria-labelledby="selected-contributions">
    <div class="rp-section-heading">
      <div><p class="rp-eyebrow">Scientific contributions</p><h2 id="selected-contributions">Selected research</h2></div>
      <a class="rp-link" href="{{ '/publications/' | relative_url }}">Full publication record <span aria-hidden="true">↗</span></a>
    </div>
    {% include selected-publications.html limit=4 %}
  </section>

  <section class="rp-section rp-callout" aria-labelledby="future-agenda">
    <p class="rp-eyebrow">Future research direction</p>
    <h2 id="future-agenda">From individual processors to scalable computational systems.</h2>
    <p>My longer-term aim is to develop a research programme that connects the algorithmic foundations of distributed quantum computing with learning methods and rigorous system evaluation. I want to establish how communication, error correction and classical processing jointly determine the resources required for useful quantum computation.</p>
    <a class="rp-link" href="{{ '/research/#research-vision' | relative_url }}">Read the research vision <span aria-hidden="true">↗</span></a>
  </section>

  <section class="rp-section" aria-labelledby="research-environment">
    <div class="rp-section-heading"><div><p class="rp-eyebrow">Research and education</p><h2 id="research-environment">Connecting ideas, people and practice.</h2></div></div>
    <div class="rp-grid rp-grid--3">
      <article class="rp-card">
        <h3>Projects and research software</h3>
        <p>Photonic learning, distributed quantum software and quantum–HPC projects, with links to the research questions they address.</p>
        <a class="rp-link" href="{{ '/projects/' | relative_url }}">Explore projects <span aria-hidden="true">↗</span></a>
      </article>
      <article class="rp-card">
        <h3>Teaching and mentorship</h3>
        <p>Teaching in quantum computing, machine learning, data engineering and programming, connecting mathematical reasoning with computational practice.</p>
        <a class="rp-link" href="{{ '/teaching/' | relative_url }}">Teaching experience <span aria-hidden="true">↗</span></a>
      </article>
      <article class="rp-card">
        <h3>Collaborative research</h3>
        <p>Academic and industrial research connections, mentoring activities and opportunities to develop shared scientific questions.</p>
        <a class="rp-link" href="{{ '/collaborations/' | relative_url }}">Collaborations and mentorship <span aria-hidden="true">↗</span></a>
      </article>
    </div>
  </section>

  <section class="rp-section rp-contact" id="contact" aria-labelledby="contact-title">
    <div>
      <p class="rp-eyebrow">Contact</p>
      <h2 id="contact-title">Let’s discuss a research question.</h2>
      <p>I welcome enquiries about research collaborations, academic opportunities and student projects in distributed quantum computing, quantum AI and quantum–HPC.</p>
      <div class="rp-actions"><a class="rp-button" href="mailto:{{ site.author.email }}">Get in touch <span aria-hidden="true">↗</span></a><a class="rp-button rp-button--secondary" href="{{ '/cv/' | relative_url }}">Academic CV</a></div>
    </div>
    <div class="rp-contact-details">
      <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
      <a href="{{ site.author.uri }}">Imperial profile</a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}">LinkedIn</a>
      <p class="rp-card-meta">Portfolio updated {{ profile.updated | date: "%B %Y" }}</p>
    </div>
  </section>
</div>
