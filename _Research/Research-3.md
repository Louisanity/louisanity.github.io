---
layout: portfolio
title: Quantum AI and learning
collection: Research
description: Quantum kernels, distributed learning and hybrid models evaluated through
  their statistical and computational costs.
excerpt: Quantum kernels, distributed learning and hybrid models evaluated through
  their statistical and computational costs.
permalink: /research/quantum-machine-learning/
author_profile: false
portfolio: true
---

<div class="rp-page">
  <section class="rp-section" aria-labelledby="programme-question">
    <p class="rp-eyebrow">Core programme · Models and learning</p>
    <h2 id="programme-question">When can quantum models contribute useful representations and learning procedures?</h2>
    <p class="rp-lead">My research examines quantum kernels, quantum neural networks and quantum-generated model parameters under realistic data and computational constraints. I am interested in the relationship between representation, trainability, parameter count and the resources required to train and use a model.</p>
  </section>

  <section class="rp-section" aria-labelledby="research-approach">
    <h2 id="research-approach">Research approach</h2>
    <div class="rp-grid rp-grid--3">
      <article class="rp-card">
        <h3>Quantum kernels and simulation</h3>
        <p>I develop and evaluate quantum kernel methods, using tensor-network simulation to investigate models beyond small circuit demonstrations.</p>
      </article>
      <article class="rp-card">
        <h3>Distributed and hybrid learning</h3>
        <p>I study learning procedures across modular processors and hybrid models that combine quantum components with classical prediction or inference.</p>
      </article>
      <article class="rp-card">
        <h3>Scientific applications</h3>
        <p>Applications in climate time series, neuroimaging and other structured data provide settings for testing model assumptions and comparing learning methods.</p>
      </article>
    </div>
  </section>

  <section class="rp-section" aria-labelledby="representative-work">
    <h2 id="representative-work">Representative work</h2>
    <ul class="rp-list">
      <li><a href="{{ '/publication/2025-02-20-qsvm-tensor-networks' | relative_url }}">Validating Large-Scale Quantum Machine Learning: Efficient Simulation of Quantum Support Vector Machines Using Tensor Networks</a></li>
      <li><a href="{{ '/publication/2025-04-06-cdqkl-speech-recognition' | relative_url }}">Consensus-based Distributed Quantum Kernel Learning for Speech Recognition</a></li>
      <li><a href="{{ '/publication/2025-04-06-tensor-network-qt' | relative_url }}">Tensor Network-Based Quantum-Train with Distributed Ansatz for Scalable Quantum-Classical Models</a></li>
    </ul>
  </section>

  <section class="rp-section rp-callout" aria-labelledby="next-question">
    <p class="rp-eyebrow">Future direction</p>
    <h2 id="next-question">The next research question</h2>
    <p>I plan to investigate which data assumptions and model structures support useful quantum learning, connecting empirical comparisons with questions of generalisation, simulation complexity and resource requirements. This includes separating parameter reduction from improvements in training cost or predictive performance.</p>
  </section>

  <nav class="rp-section" aria-label="Related research">
    <h2>Related research</h2>
    <div class="rp-actions">
      <a class="rp-button rp-button--secondary" href="{{ '/research/distributed-quantum-computing/' | relative_url }}">Distributed quantum computing</a>
      <a class="rp-button rp-button--secondary" href="{{ '/research/photonic-quantum-computing/' | relative_url }}">Photonic quantum computing</a>
    </div>
  </nav>
</div>
