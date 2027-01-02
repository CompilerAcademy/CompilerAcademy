# Content Ledger — Compiler Academy (final name)

Target: **1,000 posts**, all computer science & technology, English, international readers.
Every post: 1,800+ words, research-level, custom MDX components, generated hero image
(no stock/online images), exactly 5 related tool links from https://meridianparagon.com
(verified against the live sitemap; never invent a tool URL), no interest/APR content,
no personal email anywhere.

Project: Boss's original Next.js + MDX design (original v1.5.0), restored 2026-12-27 with the design unchanged — only name, content and links changed. Live at https://compileracademy.github.io/CompilerAcademy/ from repo CompilerAcademy/CompilerAcademy. Name lives in `content/site.ts`.

## How to run the next batch (no duplicates)

1. Read this ledger. Claim the next unclaimed topics from "Next 100 topics" below
   (mark them `claimed` with the date before writing).
2. Check `content/posts/` for existing slugs; a topic already there is done even if
   this ledger lags.
3. Write each post as MDX in `content/posts/<slug>.mdx` using Markdown and the existing
   `Callout` component only (design must not change), generate a hero image into
   `public/images/<slug>.jpg` (plus `<slug>.jpg.b64` copy for the upload path), register
   metadata in `content/posts.ts`, and end with exactly 5 verified related tools under
   a "Free tools to try" heading.
4. Tool-link rotation: pick tools related to the topic first; track usage in the table
   below so links cycle through the ~383 verified tools instead of repeating the same
   five. The verified tool list lives in the backup project `../tech-blog/src/data/tools.ts`.
5. Run `pnpm lint` and `pnpm build`, push to GitHub, verify the live pages, then update this ledger (state, slug,
   word count, tools used) before reporting.

## Topic pillars (1,000-post plan)

| Pillar | Planned posts | Notes |
| --- | ---: | --- |
| Computer Fundamentals | 80 | CPU, memory, storage, binary, hardware |
| Algorithms & Data Structures | 120 | searching, sorting, graphs, DP, complexity |
| Programming | 140 | languages, paradigms, debugging, testing, Git |
| Web Development | 120 | HTML/CSS/JS, frameworks, APIs, performance, SEO tech |
| Operating Systems | 70 | processes, memory, filesystems, Linux, Windows, macOS |
| Networking | 80 | TCP/IP, DNS, HTTP, Wi-Fi, VPN, protocols |
| Databases | 70 | SQL, NoSQL, indexing, transactions, scaling |
| Artificial Intelligence | 100 | ML, deep learning, LLMs, prompts, ethics |
| Cybersecurity | 80 | passwords, encryption, phishing, privacy, malware |
| Cloud Computing & DevOps | 80 | IaaS/PaaS/SaaS, containers, CI/CD, monitoring |
| Mobile & Apps | 30 | Android, iOS, app architecture |
| Emerging Tech & Careers | 30 | quantum, AR/VR, blockchain basics, CS careers |
| **Total** | **1,000** | |

## Published / scheduled in this project

| # | Date | Slug | Title | Category | Words | State |
| ---: | --- | --- | --- | --- | ---: | --- |
| 1 | 2026-12-23 | how-computers-work-cpu-memory-storage | How Computers Work: CPU, Memory, and Storage Explained | Computer Fundamentals | 2,720 | written (batch 1) |
| 2 | 2026-12-24 | algorithms-explained-searching-and-sorting | Algorithms Explained: How Searching and Sorting Really Work | Algorithms & Data Structures | 2,508 | written (batch 1) |
| 3 | 2026-12-25 | data-structures-arrays-linked-lists-trees-graphs | Data Structures Explained: Arrays, Linked Lists, Trees, and Graphs | Algorithms & Data Structures | 2,457 | written (batch 1) |
| 4 | 2026-12-26 | operating-systems-explained-processes-and-memory | Operating Systems Explained: Processes, Threads, and Memory | Operating Systems | 2,255 | written (batch 1) |
| 5 | 2026-12-27 | how-the-internet-works-dns-tcp-ip-and-http | How the Internet Works: DNS, TCP/IP, and HTTP Explained | Networking | 2,253 | written (batch 1) |
| 6 | 2026-12-23 | databases-explained-sql-nosql-and-indexes | Databases Explained: SQL, NoSQL, and How Indexes Work | Databases | 2,676 | written (batch 1) |
| 7 | 2026-12-24 | artificial-intelligence-basics-machine-learning-explained | Artificial Intelligence Basics: How Machine Learning Really Works | Artificial Intelligence | 2,516 | written (batch 1) |
| 8 | 2026-12-25 | cybersecurity-basics-passwords-encryption-and-phishing | Cybersecurity Basics: Passwords, Encryption, and Phishing Defence | Cybersecurity | 2,400 | written (batch 1) |
| 9 | 2026-12-26 | programming-languages-compiled-vs-interpreted | Programming Languages Explained: Compiled vs Interpreted | Programming | 2,297 | written (batch 1) |
| 10 | 2026-12-27 | cloud-computing-explained-iaas-paas-saas | Cloud Computing Explained: IaaS, PaaS, and SaaS | Cloud Computing | 2,399 | written (batch 1) |

| 11 | 2026-12-28 | binary-hexadecimal-how-computers-count | Binary, Hexadecimal, and How Computers Count | Computer Fundamentals | 2,298 | written (batch 2) |
| 12 | 2026-12-28 | how-ssds-hard-drives-store-data | How SSDs and Hard Drives Store Your Data | Computer Fundamentals | 2,350 | written (batch 2) |
| 13 | 2026-12-28 | ram-vs-rom-vs-cache-memory-hierarchy | RAM vs ROM vs Cache: The Memory Hierarchy | Computer Fundamentals | 2,365 | written (batch 2) |
| 14 | 2026-12-28 | what-is-gpu-vs-cpu | What Is a GPU and How Is It Different from a CPU? | Computer Fundamentals | 2,393 | written (batch 2) |

| 15 | 2026-12-28 | motherboards-explained-chipsets-buses-slots | Motherboards Explained: Chipsets, Buses, and Slots | Computer Fundamentals | 2,309 | written (batch 3) |
| 16 | 2026-12-28 | how-touchscreens-displays-work-lcd-vs-oled | How Touchscreens and Displays Work (LCD vs OLED) | Computer Fundamentals | 2,365 | written (batch 3) |
| 17 | 2026-12-28 | usb-hdmi-thunderbolt-ports-cables-explained | USB, HDMI, and Thunderbolt: Ports and Cables Explained | Computer Fundamentals | 2,393 | written (batch 3) |
| 18 | 2026-12-28 | how-batteries-charging-work-phones-laptops | How Batteries and Charging Work in Phones and Laptops | Computer Fundamentals | 2,341 | written (batch 3) |

| 19 | 2026-12-29 | inside-meridianparagon-how-383-browser-tools-work | Inside MeridianParagon: How 383 Browser Tools Work Without Installs | Programming | 2,368 | written (brand series 1/10) |
| 20 | 2026-12-29 | meridianparagon-developer-tools-json-regex-code | MeridianParagon Developer Tools: JSON, Regex and Code Utilities Explained | Programming | 2,394 | written (brand series 2/10) |
| 21 | 2026-12-29 | how-meridianparagon-pdf-tools-process-files-in-browser | How MeridianParagon PDF Tools Process Files in Your Browser | Computer Fundamentals | 2,151 | written (brand series 3/10) |
| 22 | 2026-12-29 | meridianparagon-image-tools-compression-tech | MeridianParagon Image Tools and the Tech Behind Compression | Computer Fundamentals | 2,390 | written (brand series 4/10) |

| 23 | 2026-12-30 | meridianparagon-ai-tools-explained | MeridianParagon AI Tools: What They Do and How to Use Them Well | Artificial Intelligence | 2,275 | written (brand series 5/10) |
| 24 | 2026-12-30 | meridianparagon-network-seo-tools-website-owners | MeridianParagon Network and SEO Tools for Website Owners | Networking | 2,385 | written (brand series 6/10) |
| 25 | 2026-12-30 | building-toolbox-like-meridianparagon-architecture | Building a Toolbox Like MeridianParagon: Architecture Lessons | Programming | 2,368 | written (brand series 7/10) |
| 26 | 2026-12-30 | meridianparagon-qr-barcode-tools-encoding | MeridianParagon QR and Barcode Tools: How the Encoding Works | Computer Fundamentals | 2,374 | written (brand series 8/10) |

| 27 | 2026-12-31 | meridianparagon-audio-video-tools-creators | MeridianParagon Audio and Video Tools Explained for Creators | Computer Fundamentals | 2,305 | written (brand series 9/10) |
| 28 | 2026-12-31 | meridianparagon-vs-installing-software-browser-tools | MeridianParagon vs Installing Software: When Browser Tools Win | Computer Fundamentals | 2,376 | written (brand series 10/10) |
| 29 | 2026-12-31 | boot-process-explained-power-button-to-desktop | Boot Process Explained: From Power Button to Desktop | Operating Systems | 2,173 | written |
| 30 | 2026-12-31 | virtual-memory-and-swap-when-ram-runs-out | Virtual Memory and Swap: When RAM Runs Out | Operating Systems | 2,242 | written |

| 31 | 2027-01-01 | big-o-notation-measuring-algorithm-speed | Big O Notation: Measuring Algorithm Speed | Algorithms & Data Structures | 2,379 | written |
| 32 | 2027-01-01 | recursion-explained-with-real-examples | Recursion Explained with Real Examples | Algorithms & Data Structures | 2,359 | written |
| 33 | 2027-01-01 | hash-tables-how-hashing-and-collisions-work | Hash Tables: How Hashing and Collisions Work | Algorithms & Data Structures | 2,399 | written |
| 34 | 2027-01-01 | stacks-and-queues-lifo-fifo-explained | Stacks and Queues: LIFO, FIFO, and Where They Are Used | Algorithms & Data Structures | 2,349 | written |

| 35 | 2027-01-02 | binary-search-trees-balanced-avl-red-black | Binary Search Trees and Balanced Trees (AVL, Red-Black) | Algorithms & Data Structures | 2,344 | written |
| 36 | 2027-01-02 | heaps-and-priority-queues-explained | Heaps and Priority Queues Explained | Algorithms & Data Structures | 2,341 | written |
| 37 | 2027-01-02 | graph-traversal-bfs-vs-dfs | Graph Traversal: BFS vs DFS | Algorithms & Data Structures | 2,392 | written |
| 38 | 2027-01-02 | shortest-path-dijkstra-and-a-star | Shortest Path Algorithms: Dijkstra and A* | Algorithms & Data Structures | 2,145 | written |

Progress: **38 / 1,000**. Brand series: **10 / 10** complete (posts 19-28). Ledger topics 25-28 done 2027-01-02. Next: ledger topic 29 onwards.

## Tool-link rotation state

- Verified tool list: `src/data/tools.ts` (from https://meridianparagon.com/sitemap.xml).
- Batch 1 used (per post, 5 each): binary-hex-text-converter, base64-encoder,
  json-formatter, word-counter, case-converter, json-validator, code-beautifier,
  code-diff-checker, csv-to-json, json-to-csv, json-diff, api-tester,
  cron-expression-generator, chmod-calculator, cron-expression-explainer,
  bcrypt-generator, asn-lookup, cidr-calculator, basic-auth-header-generator,
  broken-link-checker, image-compressor, background-remover, password-generator,
  password-strength-checker, qr-code-scanner, merge-pdf, compress-pdf.
- Batch 2 used: binary-hex-text-converter, sha-hash-generator, uuid-generator,
  html-entity-encoder, barcode-generator, compress-image-to-kb, split-pdf,
  extract-pdf-pages, organize-pdf, pdf-to-text, speed-test, website-status-checker,
  text-diff, remove-duplicate-lines, whitespace-cleaner, image-editor, photo-filters,
  gradient-maker, palette-generator, video-compressor. Each post has its own distinct
  generated hero image (Boss's rule, 2026-12-28).
- Batch 3 used: user-agent-detector, fake-data-generator, gitignore-generator,
  slug-generator, lorem-ipsum-generator, color-picker, contrast-checker,
  image-resizer, image-cropper, placeholder-image-generator, screen-recorder,
  video-converter, audio-converter, gif-maker, add-subtitles-to-video,
  voice-recorder, audio-trimmer, video-trimmer, video-to-gif, add-text-to-video.
  Each post has its own distinct generated hero image (Boss's rule, 2026-12-28).
- Brand batch 2026-12-29 (10 tools each): json-formatter, merge-pdf, image-compressor, word-counter, password-generator, qr-code-generator, dns-lookup, video-compressor, background-remover, case-converter; json-validator, json-to-csv, regex-tester, regex-generator, code-beautifier, code-diff-checker, base64-encoder, uuid-generator, jwt-decoder, api-tester; merge-pdf, split-pdf, compress-pdf, pdf-to-word, word-to-pdf, image-to-pdf, ocr-pdf, sign-pdf, protect-pdf, pdf-to-text; image-compressor, compress-image-to-kb, background-remover, image-resizer, image-cropper, jpg-to-png, png-to-jpg, jpg-to-webp, heic-to-jpg, bulk-image-resizer. Each post has its own distinct generated hero image.
- Brand batch 2026-12-30 (10 tools each): background-remover, background-changer, blur-face, image-to-text, ocr-pdf, grammar-checker, text-summarizer, fake-data-generator, hashtag-generator, business-name-generator; dns-lookup, website-status-checker, broken-link-checker, redirect-header-checker, ssl-checker, meta-tag-generator, open-graph-preview, robots-txt-sitemap-generator, serp-preview, keyword-density-checker; url-parser, url-encoder, html-entity-encoder, string-escape-unescape, css-minifier, html-minifier, javascript-minifier, svg-optimizer, graphql-formatter, sql-formatter; qr-code-generator, qr-code-scanner, dynamic-qr, barcode-generator, url-shortener, utm-link-builder, base64-encoder, url-encoder, binary-hex-text-converter, sha-hash-generator. Each post has its own distinct generated hero image.
- Batch 2026-12-31: brand 9-10 used video-compressor, video-converter, video-trimmer, audio-converter, audio-trimmer, audio-compressor, video-to-mp3, add-subtitles-to-video, screen-recorder, voice-recorder; merge-pdf, compress-pdf, image-compressor, background-remover, json-formatter, regex-tester, word-counter, password-generator, qr-code-generator, dns-lookup. Ledger posts used user-agent-detector, what-is-my-ip, speed-test, website-status-checker, unix-timestamp-converter; binary-hex-text-converter, chmod-calculator, cron-expression-generator, sha-hash-generator, uuid-generator. Each post has its own distinct generated hero image.
- Batch 2027-01-01 (5 tools each): code-diff-checker, text-diff, json-diff, reading-time-calculator, word-counter; json-formatter, json-validator, code-beautifier, regex-tester, slug-generator; sha-hash-generator, bcrypt-generator, hmac-generator, uuid-generator, password-strength-checker; remove-duplicate-lines, line-sorter, find-and-replace, case-converter, whitespace-cleaner. Each post has its own distinct generated hero image.
- Batch 2027-01-02 (5 tools each): json-to-yaml, yaml-to-json, xml-formatter, json-schema-generator, csv-to-json; cron-expression-generator, cron-expression-explainer, unix-timestamp-converter, fake-data-generator, gitignore-generator; url-parser, broken-link-checker, dns-lookup, website-status-checker, redirect-header-checker; speed-test, what-is-my-ip, asn-lookup, cidr-calculator, http-status-code-reference. Each post has its own distinct generated hero image.
- Next batches: prefer related tools not used in the previous batch; when a category's
  related pool is exhausted, restart its cycle. Never link interest/APR/loan calculators.

## Next 100 topics (claim in order; state: planned)

### Computer Fundamentals (11–20)
11. Binary, Hexadecimal, and How Computers Count — done (batch 2, 2026-12-28)
12. How SSDs and Hard Drives Store Your Data — done (batch 2, 2026-12-28)
13. RAM vs ROM vs Cache: The Memory Hierarchy — done (batch 2, 2026-12-28)
14. What Is a GPU and How Is It Different from a CPU? — done (batch 2, 2026-12-28)
15. Motherboards Explained: Chipsets, Buses, and Slots — done (batch 3, 2026-12-28)
16. How Touchscreens and Displays Work (LCD vs OLED) — done (batch 3, 2026-12-28)
17. USB, HDMI, and Thunderbolt: Ports and Cables Explained — done (batch 3, 2026-12-28)
18. How Batteries and Charging Work in Phones and Laptops — done (batch 3, 2026-12-28)
19. Boot Process Explained: From Power Button to Desktop — done (2026-12-31)
20. Virtual Memory and Swap: When RAM Runs Out — done (2026-12-31)

### Algorithms & Data Structures (21–32)
21. Big O Notation: Measuring Algorithm Speed — done (2027-01-01)
22. Recursion Explained with Real Examples — done (2027-01-01)
23. Hash Tables: How Hashing and Collisions Work — done (2027-01-01)
24. Stacks and Queues: LIFO, FIFO, and Where They Are Used — done (2027-01-01)
25. Binary Search Trees and Balanced Trees (AVL, Red-Black) — done (2027-01-02)
26. Heaps and Priority Queues Explained — done (2027-01-02)
27. Graph Traversal: BFS vs DFS — done (2027-01-02)
28. Shortest Path Algorithms: Dijkstra and A* — done (2027-01-02)
29. Dynamic Programming: From Fibonacci to Knapsack
30. Greedy Algorithms: When Local Choices Win
31. String Algorithms: Pattern Matching with KMP
32. Sorting Compared: QuickSort, MergeSort, HeapSort, TimSort

### Programming (33–46)
33. Variables, Types, and Memory in Programming Languages
34. Object-Oriented Programming: Classes, Inheritance, Polymorphism
35. Functional Programming: Pure Functions and Immutability
36. How Compilers Work: Lexing, Parsing, and Code Generation
37. Garbage Collection: How Languages Manage Memory for You
38. Debugging Like a Professional: A Systematic Method
39. Git Explained: Commits, Branches, and Merges
40. Testing Explained: Unit, Integration, and End-to-End
41. APIs Explained: REST, JSON, and HTTP Methods
42. Regular Expressions: A Practical Guide
43. Python vs JavaScript vs Java: Choosing a First Language
44. Concurrency vs Parallelism: Threads, Async, and Locks
45. Design Patterns Every Developer Should Know
46. Clean Code: Naming, Functions, and Refactoring

### Web Development (47–58)
47. How Browsers Render a Web Page, Step by Step
48. HTML Semantics and Accessibility Basics
49. CSS Layout: Flexbox vs Grid
50. JavaScript Event Loop Explained
51. HTTP Caching: Headers, CDNs, and Cache Busting
52. Cookies, Sessions, and Tokens: Web Authentication
53. Web Performance: Core Web Vitals and How to Improve Them
54. Static Sites vs Server Rendering vs Single-Page Apps
55. WebSockets and Real-Time Apps Explained
56. Progressive Web Apps (PWAs) Explained
57. Image Optimisation for the Web: Formats and Compression
58. How Search Engines Crawl and Index Websites

### Operating Systems (59–66)
59. Linux File System and Permissions Explained
60. Windows vs Linux vs macOS: Architecture Compared
61. Scheduling: How the OS Shares the CPU
62. Deadlocks and Race Conditions Explained
63. File Systems Compared: NTFS, ext4, APFS, FAT32
64. Virtual Machines vs Containers
65. Device Drivers and the Kernel Explained
66. Command Line Essentials for Every Computer User

### Networking (67–76)
67. IP Addresses and Subnetting Explained
68. TCP vs UDP: Reliability vs Speed
69. HTTPS and TLS: How Secure Connections Work
70. Wi-Fi Standards: Wi-Fi 5, 6, 6E, and 7 Compared
71. VPNs Explained: What They Do and Do Not Protect
72. Routers, Switches, and Modems: Who Does What
73. NAT, Port Forwarding, and Why Your IP Is Private
74. Email Protocols: SMTP, IMAP, and POP3
75. CDNs Explained: Bringing Content Closer to Users
76. IPv4 vs IPv6: Why the Internet Is Changing Addresses

### Databases (77–84)
77. SQL Joins Explained with Examples
78. Database Normalisation: 1NF to BCNF
79. ACID Transactions and Isolation Levels
80. Redis Explained: Caching and In-Memory Data
81. How Database Replication and Sharding Scale
82. Query Optimisation: Reading an Execution Plan
83. Graph Databases and When to Use Them
84. Backups and Recovery: RPO, RTO, and Testing Restores

### Artificial Intelligence (85–94)
85. Neural Networks Explained: Neurons, Layers, and Training
86. How Large Language Models (LLMs) Work
87. Supervised vs Unsupervised vs Reinforcement Learning
88. Prompt Engineering: Getting Better Answers from AI
89. Computer Vision: How Machines See Images
90. Natural Language Processing Basics
91. Overfitting, Underfitting, and Model Evaluation
92. Recommendation Systems: How Feeds Decide What You See
93. AI Ethics: Bias, Privacy, and Accountability
94. Generative AI: Diffusion Models and Image Generation

### Cybersecurity & Cloud (95–110)
95. Two-Factor Authentication: SMS, Apps, and Passkeys
96. How Malware Works: Viruses, Ransomware, and Trojans
97. Public-Key Cryptography: RSA and Elliptic Curves
98. Firewalls and Network Security Basics
99. Social Engineering: The Human Side of Hacking
100. Docker Explained: Images, Containers, and Volumes
101. Kubernetes Basics: Pods, Services, and Deployments
102. CI/CD Pipelines: From Commit to Production
103. Serverless Computing: Functions as a Service
104. Monitoring and Logging: Observability Basics
105. Cloud Storage Compared: Object, Block, and File
106. Load Balancers and High Availability
107. Infrastructure as Code: Terraform Concepts
108. Edge Computing Explained
109. Disaster Recovery in the Cloud
110. Cloud Cost Optimisation Basics

## Deployment

- Static Astro build, GitHub Pages via `.github/workflows/deploy.yml`.
- Boss's GitHub repository is not known yet — do not push until he provides it.
- When the repo is known: set `site`/`base` in `src/config.ts`, push, enable
  Pages → GitHub Actions in repo settings.
