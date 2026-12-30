/*
  只编辑下方的条目，保留首尾的反引号。新记录直接插在同类第一条前面。
  每个字段占一行。姓名用英文逗号分隔，共同一作在名字后加 * 。
  预印本只需 title、authors、arxiv。期刊文章请填写 year、journal 和 DOI 等信息。
  报告填写 date、title、type 和 venue。顺序与网页相同。示例就是下面的现有条目。
  请勿在条目里输入反引号或美元符号紧接左花括号。无需在段落之间添加逗号。
*/
window.academicEntries = String.raw`

[paper]
title: Quantum Spectral Anomaly Detection
authors: Yewei Yuan, Michele Minervini, Mark M. Wilde, Nana Liu
arxiv: 2607.05307
summary: How unusual is a new quantum state compared with a collection of typical states? We estimate an anomaly score from the spectrum of the average reference state. A smooth cutoff gives borderline components partial weight, making the score less sensitive to small changes in the data.

[paper]
title: Quantum Principal Component Analysis without Eigenvector Recovery
authors: Yewei Yuan, Michele Minervini, Mark M. Wilde, Nana Liu
arxiv: 2605.27942
summary: Many applications of principal component analysis only need to know how much of a sample lies along the main directions of variation. We show how to estimate this quantity directly with a quantum measurement. The same circuit can handle different variance targets without first reconstructing the eigenvectors.

[paper]
title: Analog Photonic Simulator for Large-Scale Transport
authors: Mengyu Zhao*, Xuezhi Zhu*, Nikita Guseynov*, Yewei Yuan*, Na Wang, Meihong Wang, Yunyun Cao, Shi Jin, Nana Liu, Changde Xie, Kunchi Peng, Xiaolong Su
arxiv: 2606.00581
summary: The advection equation describes how a quantity moves with a flow. We mapped each spatial variable to an optical mode and used a 20,000-mode photonic system to simulate transport at constant velocity.

[paper]
title: Improved Offline Reinforcement Learning via Quantum Metric Encoding
authors: Outongyi Lv*, Yewei Yuan*, Nana Liu
arxiv: 2511.10187
summary: How can an agent learn from a small, fixed set of past observations? We used an encoder inspired by quantum circuits to give the agent a compact representation of each state. In tests on three small datasets, the representation improved rewards for two offline reinforcement learning algorithms.

[paper]
title: An Improved QFT-Based Quantum Comparator and Extended Modular Arithmetic Using One Ancilla Qubit
authors: Yewei Yuan, Chao Wang, Bei Wang, Zhao-Yun Chen, Meng-Han Dou, Yu-Chun Wu, Guo-Ping Guo
arxiv: 2305.09106
year: 2023
journal: New Journal of Physics
volume: 25
number: 10
pages: 103011
doi: 10.1088/1367-2630/acfd52
summary: We designed a circuit that compares an integer stored in a quantum register with a classical value using one extra qubit. We then extended the circuit to compare two quantum integers and to perform modular arithmetic.

[talk]
date: 2026-12-08
title: Quantum Principal Component Analysis without Eigenvector Recovery
type: Highlighted talk
venue: QTML 2026, Stellenbosch University, South Africa

[talk]
date: 2026-10-23
title: Quantum Computing and Its Applications in Scientific Computing
type: Invited seminar
venue: Nanjing University of Aeronautics and Astronautics, China

[talk]
date: 2025-09
title: Quantum Computing for Solving PDEs
type: Invited seminar
venue: Shenzhen International Quantum Academy, China

[posters]
conference: QTML
locations: Stellenbosch (2026) · Singapore (2025) · Melbourne (2024)

[posters]
conference: AQIS
locations: Daejeon (2026, two posters) · Hong Kong (2025)

`;
