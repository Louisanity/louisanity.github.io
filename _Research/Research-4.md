---
layout: portfolio
title: Quantum algorithms for optimisation
collection: Research
description: Hybrid algorithms for constrained optimisation in finance, energy systems
  and communication networks.
excerpt: Hybrid algorithms for constrained optimisation in finance, energy systems
  and communication networks.
permalink: /research/quantum-algorithms-optimization/
author_profile: false
portfolio: true
---

<div class="rp-page">
  <section class="rp-section" aria-labelledby="programme-question">
    <p class="rp-eyebrow">Connected theme · Algorithms and applications</p>
    <h2 id="programme-question">Which parts of a constrained optimisation problem are suitable for quantum methods?</h2>
    <p class="rp-lead">I study quantum and quantum-inspired algorithms for problems in which feasibility, problem structure and decomposition matter alongside the objective value. Financial networks, unit commitment and communication networks provide application settings for developing and evaluating these methods.</p>
  </section>

  <section class="rp-section" aria-labelledby="research-approach">
    <h2 id="research-approach">Research approach</h2>
    <div class="rp-grid rp-grid--3">
      <article class="rp-card">
        <h3>Structure and constraints</h3>
        <p>I investigate fixed-cardinality search and other structured formulations that preserve or exploit the feasible solution space.</p>
      </article>
      <article class="rp-card">
        <h3>Hybrid decomposition</h3>
        <p>I explore workflows in which classical methods organise a large problem and quantum or quantum-inspired routines address selected subproblems.</p>
      </article>
      <article class="rp-card">
        <h3>Evaluation</h3>
        <p>I use application objectives, feasibility and resource costs to frame comparisons with classical optimisation methods.</p>
      </article>
    </div>
  </section>

  <section class="rp-section" aria-labelledby="representative-work">
    <h2 id="representative-work">Representative work</h2>
    <ul class="rp-list">
      <li><a href="{{ '/publication/2026-npj-qsw-portfolio-optimization' | relative_url }}">Quantum Stochastic Walks for Portfolio Optimization: Theory and Implementation on Financial Networks</a></li>
      <li><a href="{{ '/publication/2026-cardinality-constrained-binary-optimization' | relative_url }}">Towards Exponential Quantum Improvements in Solving Cardinality-Constrained Binary Optimization</a> · Preprint</li>
      <li><a href="{{ '/publication/2024-07-24-noise-aware-distributed-qaoa' | relative_url }}">Noise-Aware Distributed Quantum Approximate Optimization Algorithm on Near-term Quantum Hardware</a></li>
    </ul>
  </section>

  <section class="rp-section rp-callout" aria-labelledby="next-question">
    <p class="rp-eyebrow">Future direction</p>
    <h2 id="next-question">The next research question</h2>
    <p>My next aim is to understand how subproblem structure, solver quality and orchestration overhead determine the performance of a complete hybrid workflow. The research question is where a quantum component can contribute under explicit assumptions about available hardware and classical baselines.</p>
  </section>

  <nav class="rp-section" aria-label="Related research">
    <h2>Related research</h2>
    <div class="rp-actions">
      <a class="rp-button rp-button--secondary" href="{{ '/research/quantum-compilation-benchmarking/' | relative_url }}">Quantum–HPC and benchmarking</a>
      <a class="rp-button rp-button--secondary" href="{{ '/research/distributed-quantum-computing/' | relative_url }}">Distributed quantum computing</a>
    </div>
  </nav>
</div>
