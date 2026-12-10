---
title: "Validating Large-Scale Quantum Machine Learning: Efficient Simulation of Quantum Support Vector Machines Using Tensor Networks"
collection: publications
category: manuscripts
permalink: /publication/2025-02-20-qsvm-tensor-networks
excerpt: "A tensor-network workflow for simulating the studied quantum support vector machine circuits, using cuTensorNet and MPI to evaluate large-qubit models on GPU resources."
date: 2025-02-20
venue: 'Machine Learning: Science and Technology, Volume 6, Number 1'
paperurl: 'https://iopscience.iop.org/article/10.1088/2632-2153/adb4ba'
citation: 'Kuan-Cheng Chen*, Tai-Yue Li, Yun-Yuan Wang, Simon See, Chun-Chieh Wang, Robert Wille, Nan-Yow Chen, An-Cheng Yang, Chun-Yu Lin (2025). &quot;Validating Large-Scale Quantum Machine Learning: Efficient Simulation of Quantum Support Vector Machines Using Tensor Networks.&quot; <i>Machine Learning: Science and Technology</i>, 6(1), 015047. DOI: 10.1088/2632-2153/adb4ba'
doi: '10.1088/2632-2153/adb4ba'
---
We develop a tensor-network workflow for simulating quantum support vector machines (QSVMs). The study uses cuTensorNet for GPU-accelerated tensor contractions and MPI to distribute computation across multiple GPUs.

The reported runtime scaling, circuit sizes and multi-GPU performance apply to the QSVM circuit families and hardware configurations evaluated in the paper. Simulation cost depends on circuit structure, the tensor contraction strategy and available computing resources, so these results should be interpreted within the reported benchmark conditions.

The evaluation uses MNIST and Fashion-MNIST for multiclass classification. This provides a computational setting for investigating the tested large-qubit learning models and their resource requirements within quantum–HPC workflows.

![Efficient Simulation of QSVMs using cuTensorNet](https://louisanity.github.io/images/cutn-qsvm.jpeg)

**News Mentioned:**  
🔗 [NVIDIA Blog: Taiwan Researchers Build World-Class Supercomputer for AI, Quantum Computing](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/)
