---
layout: portfolio
title: Distributed quantum computing
collection: Research
description: Entanglement-aware algorithms, compilation and orchestration for modular
  quantum processors.
excerpt: Entanglement-aware algorithms, compilation and orchestration for modular
  quantum processors.
permalink: /research/distributed-quantum-computing/
author_profile: false
portfolio: true
---

<div class="rp-page">
  <section class="rp-section" aria-labelledby="programme-question">
    <p class="rp-eyebrow">Core programme · Architectures and algorithms</p>
    <h2 id="programme-question">How can a network of quantum processors execute an algorithm efficiently and reliably?</h2>
    <p class="rp-lead">A distributed quantum computer must coordinate local computation with remote operations, entanglement generation and classical communication. My work treats memory, network topology and orchestration as computational resources, alongside qubit count and circuit depth.</p>
  </section>

  <section class="rp-section" aria-labelledby="research-approach">
    <h2 id="research-approach">Research approach</h2>
    <div class="rp-grid rp-grid--3">
      <article class="rp-card">
        <h3>Circuit partitioning and compilation</h3>
        <p>I develop methods for assigning quantum circuits to multiple processors and managing the communication required by non-local gates.</p>
      </article>
      <article class="rp-card">
        <h3>Scheduling and orchestration</h3>
        <p>I investigate entanglement-aware scheduling and resource allocation for heterogeneous quantum networks, including distributed learning workloads.</p>
      </article>
      <article class="rp-card">
        <h3>Robust distributed protocols</h3>
        <p>I study consensus and detectable Byzantine agreement in settings where noise and imperfect shared resources affect protocol behaviour.</p>
      </article>
    </div>
  </section>

  <section class="rp-section" aria-labelledby="representative-work">
    <h2 id="representative-work">Representative work</h2>
    <ul class="rp-list">
      <li><a href="{{ '/publication/2024-08-02-generalised-circuit-partitioning-dqc' | relative_url }}">Generalised Circuit Partitioning for Distributed Quantum Computing</a></li>
      <li><a href="{{ '/publication/2025-05-25-distributed-qaoa-wsn-iscas' | relative_url }}">Resource-Efficient Compilation of Distributed Quantum Circuits for Solving Large-Scale Wireless Communication Network Problems</a></li>
      <li><a href="{{ '/publication/2026-ieee-internet-computing-adaptive-resource-orchestration' | relative_url }}">Adaptive Resource Orchestration for Distributed Quantum Computing Systems</a></li>
    </ul>
  </section>

  <section class="rp-section rp-callout" aria-labelledby="next-question">
    <p class="rp-eyebrow">Future direction</p>
    <h2 id="next-question">The next research question</h2>
    <p>A next step in this programme is to connect partitioning, scheduling and error-correction costs within one resource model. I aim to investigate when additional processors provide a useful computational gain once communication latency, entanglement consumption and execution reliability are included.</p>
  </section>

  <nav class="rp-section" aria-label="Related research">
    <h2>Related research</h2>
    <div class="rp-actions">
      <a class="rp-button rp-button--secondary" href="{{ '/research/quantum-machine-learning/' | relative_url }}">Quantum AI and learning</a>
      <a class="rp-button rp-button--secondary" href="{{ '/research/quantum-compilation-benchmarking/' | relative_url }}">Quantum–HPC and benchmarking</a>
    </div>
  </nav>
</div>
