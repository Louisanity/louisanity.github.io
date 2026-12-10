---
layout: portfolio
title: Quantum–HPC and benchmarking
collection: Research
description: Quantum–classical workflows, GPU-accelerated simulation, compiler-aware
  benchmarks and resource analysis.
excerpt: Quantum–classical workflows, GPU-accelerated simulation, compiler-aware benchmarks
  and resource analysis.
permalink: /research/quantum-compilation-benchmarking/
author_profile: false
portfolio: true
---

<div class="rp-page">
  <section class="rp-section" aria-labelledby="programme-question">
    <p class="rp-eyebrow">Core programme · Systems and evaluation</p>
    <h2 id="programme-question">How should quantum computation be evaluated within a complete computational workflow?</h2>
    <p class="rp-lead">My work connects quantum algorithms with high-performance computing and the software needed to execute and assess them. I study how classical preprocessing, quantum execution, simulation, communication and post-processing contribute to overall performance.</p>
  </section>

  <section class="rp-section" aria-labelledby="research-approach">
    <h2 id="research-approach">Research approach</h2>
    <div class="rp-grid rp-grid--3">
      <article class="rp-card">
        <h3>Simulation and validation</h3>
        <p>I investigate tensor-network methods and GPU-accelerated workflows for evaluating quantum circuits and quantum learning models.</p>
      </article>
      <article class="rp-card">
        <h3>Compilation and resource analysis</h3>
        <p>I examine how connectivity, processor capacity, noise and non-local operations affect the resources needed to execute an algorithm.</p>
      </article>
      <article class="rp-card">
        <h3>Application-driven benchmarking</h3>
        <p>I develop methods and tools for comparing quantum workflows through clearly defined tasks, resource requirements and performance measures.</p>
      </article>
    </div>
  </section>

  <section class="rp-section" aria-labelledby="representative-work">
    <h2 id="representative-work">Representative work</h2>
    <ul class="rp-list">
      <li><a href="{{ '/publication/2024-07-01-qcq-hpc-gpu' | relative_url }}">Quantum-Classical-Quantum Workflow in Quantum-HPC Middleware with GPU Acceleration</a></li>
      <li><a href="{{ '/publication/2024-04-22-hamiltoniq-benchmark-toolkit' | relative_url }}">HamilToniQ: An Open-Source Benchmark Toolkit for Quantum Computers</a></li>
      <li><a href="{{ '/publication/2025-02-20-qsvm-tensor-networks' | relative_url }}">Validating Large-Scale Quantum Machine Learning: Efficient Simulation of Quantum Support Vector Machines Using Tensor Networks</a></li>
    </ul>
  </section>

  <section class="rp-section rp-callout" aria-labelledby="next-question">
    <p class="rp-eyebrow">Future direction</p>
    <h2 id="next-question">The next research question</h2>
    <p>I aim to develop evaluation methods that make quantum and classical resource costs comparable at the workflow level. A central question is how the conclusions change when compilation, data movement, sampling and future fault-tolerance overhead are included in the same analysis.</p>
  </section>

  <nav class="rp-section" aria-label="Related research">
    <h2>Related research</h2>
    <div class="rp-actions">
      <a class="rp-button rp-button--secondary" href="{{ '/research/distributed-quantum-computing/' | relative_url }}">Distributed quantum computing</a>
      <a class="rp-button rp-button--secondary" href="{{ '/research/quantum-algorithms-optimization/' | relative_url }}">Quantum algorithms for optimisation</a>
    </div>
  </nav>
</div>
