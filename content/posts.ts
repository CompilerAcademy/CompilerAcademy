import ShortestPathDijkstraAndAStar from './posts/shortest-path-dijkstra-and-a-star.mdx';
import GraphTraversalBfsVsDfs from './posts/graph-traversal-bfs-vs-dfs.mdx';
import HeapsAndPriorityQueuesExplained from './posts/heaps-and-priority-queues-explained.mdx';
import BinarySearchTreesBalancedAvlRedBlack from './posts/binary-search-trees-balanced-avl-red-black.mdx';
import StacksAndQueuesLifoFifoExplained from './posts/stacks-and-queues-lifo-fifo-explained.mdx';
import HashTablesHowHashingAndCollisionsWork from './posts/hash-tables-how-hashing-and-collisions-work.mdx';
import RecursionExplainedWithRealExamples from './posts/recursion-explained-with-real-examples.mdx';
import BigONotationMeasuringAlgorithmSpeed from './posts/big-o-notation-measuring-algorithm-speed.mdx';
import VirtualMemoryAndSwapWhenRamRunsOut from './posts/virtual-memory-and-swap-when-ram-runs-out.mdx';
import BootProcessExplainedPowerButtonToDesktop from './posts/boot-process-explained-power-button-to-desktop.mdx';
import MeridianparagonVsInstallingSoftwareBrowserTools from './posts/meridianparagon-vs-installing-software-browser-tools.mdx';
import MeridianparagonAudioVideoToolsCreators from './posts/meridianparagon-audio-video-tools-creators.mdx';
import MeridianparagonQrBarcodeToolsEncoding from './posts/meridianparagon-qr-barcode-tools-encoding.mdx';
import BuildingToolboxLikeMeridianparagonArchitecture from './posts/building-toolbox-like-meridianparagon-architecture.mdx';
import MeridianparagonNetworkSeoToolsWebsiteOwners from './posts/meridianparagon-network-seo-tools-website-owners.mdx';
import MeridianparagonAiToolsExplained from './posts/meridianparagon-ai-tools-explained.mdx';
import MeridianparagonImageToolsCompressionTech from './posts/meridianparagon-image-tools-compression-tech.mdx';
import HowMeridianparagonPdfToolsProcessFilesInBrowser from './posts/how-meridianparagon-pdf-tools-process-files-in-browser.mdx';
import MeridianparagonDeveloperToolsJsonRegexCode from './posts/meridianparagon-developer-tools-json-regex-code.mdx';
import InsideMeridianparagonHow383BrowserToolsWork from './posts/inside-meridianparagon-how-383-browser-tools-work.mdx';
import HowBatteriesChargingWorkPhonesLaptops from './posts/how-batteries-charging-work-phones-laptops.mdx';
import UsbHdmiThunderboltPortsCablesExplained from './posts/usb-hdmi-thunderbolt-ports-cables-explained.mdx';
import HowTouchscreensDisplaysWorkLcdVsOled from './posts/how-touchscreens-displays-work-lcd-vs-oled.mdx';
import MotherboardsExplainedChipsetsBusesSlots from './posts/motherboards-explained-chipsets-buses-slots.mdx';
import WhatIsGpuVsCpu from './posts/what-is-gpu-vs-cpu.mdx';
import RamVsRomVsCacheMemoryHierarchy from './posts/ram-vs-rom-vs-cache-memory-hierarchy.mdx';
import HowSsdsHardDrivesStoreData from './posts/how-ssds-hard-drives-store-data.mdx';
import BinaryHexadecimalHowComputersCount from './posts/binary-hexadecimal-how-computers-count.mdx';
import CloudComputingExplainedIaasPaasSaas from './posts/cloud-computing-explained-iaas-paas-saas.mdx';
import HowTheInternetWorksDnsTcpIpAndHttp from './posts/how-the-internet-works-dns-tcp-ip-and-http.mdx';
import OperatingSystemsExplainedProcessesAndMemory from './posts/operating-systems-explained-processes-and-memory.mdx';
import ProgrammingLanguagesCompiledVsInterpreted from './posts/programming-languages-compiled-vs-interpreted.mdx';
import CybersecurityBasicsPasswordsEncryptionAndPhishing from './posts/cybersecurity-basics-passwords-encryption-and-phishing.mdx';
import DataStructuresArraysLinkedListsTreesGraphs from './posts/data-structures-arrays-linked-lists-trees-graphs.mdx';
import AlgorithmsExplainedSearchingAndSorting from './posts/algorithms-explained-searching-and-sorting.mdx';
import ArtificialIntelligenceBasicsMachineLearningExplained from './posts/artificial-intelligence-basics-machine-learning-explained.mdx';
import DatabasesExplainedSqlNosqlAndIndexes from './posts/databases-explained-sql-nosql-and-indexes.mdx';
import HowComputersWorkCpuMemoryStorage from './posts/how-computers-work-cpu-memory-storage.mdx';

export type Category = "Algorithms & Data Structures" | "Artificial Intelligence" | "Cloud Computing" | "Computer Fundamentals" | "Cybersecurity" | "Databases" | "Networking" | "Operating Systems" | "Programming";

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
  /** Set when an article is meaningfully edited (YYYY-MM-DD). */
  updated?: string;
  tags: string[];
  readTime: number;
  author: string;
  authorInitials: string;
  image: string;
  featured?: boolean;
  popular: number;
  Content: React.ComponentType;
};

export const posts: Post[] = [
  {
    slug: "shortest-path-dijkstra-and-a-star",
    tags: ["dijkstra", "a star", "shortest path", "algorithms", "graphs"],
    title: "Shortest Path Algorithms: Dijkstra and A*",
    description: "Dijkstra and A* explained: relaxation, priority queues, admissible heuristics, negative weights, and how maps, games and networks find fastest routes.",
    category: "Algorithms & Data Structures", date: "2027-01-02", readTime: 11, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/shortest-path-dijkstra-and-a-star.jpg", featured: true, popular: 128, Content: ShortestPathDijkstraAndAStar,
  },
  {
    slug: "graph-traversal-bfs-vs-dfs",
    tags: ["graph traversal", "bfs", "dfs", "algorithms", "graphs"],
    title: "Graph Traversal: BFS vs DFS",
    description: "BFS vs DFS explained: queues vs stacks, level order vs depth, shortest unweighted paths, topological sort, cycle detection and memory trade-offs.",
    category: "Algorithms & Data Structures", date: "2027-01-02", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/graph-traversal-bfs-vs-dfs.jpg", popular: 127, Content: GraphTraversalBfsVsDfs,
  },
  {
    slug: "heaps-and-priority-queues-explained",
    tags: ["heaps", "priority queues", "data structures", "heapsort"],
    title: "Heaps and Priority Queues Explained",
    description: "Heaps and priority queues explained: heap property, array index math, bubble up and down, heapify, heapsort, top-k problems and scheduling.",
    category: "Algorithms & Data Structures", date: "2027-01-02", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/heaps-and-priority-queues-explained.jpg", popular: 126, Content: HeapsAndPriorityQueuesExplained,
  },
  {
    slug: "binary-search-trees-balanced-avl-red-black",
    tags: ["binary search trees", "avl trees", "red black trees", "data structures"],
    title: "Binary Search Trees and Balanced Trees (AVL, Red-Black)",
    description: "Binary search trees explained: search, insert and delete, degeneration, rotations, AVL balance factors, Red-Black rules and when to prefer a hash table.",
    category: "Algorithms & Data Structures", date: "2027-01-02", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/binary-search-trees-balanced-avl-red-black.jpg", popular: 125, Content: BinarySearchTreesBalancedAvlRedBlack,
  },
  {
    slug: "stacks-and-queues-lifo-fifo-explained",
    tags: ["stacks", "queues", "data structures", "lifo", "fifo"],
    title: "Stacks and Queues: LIFO, FIFO, and Where They Are Used",
    description: "Stacks and queues explained: push, pop, enqueue and dequeue, the call stack, undo, BFS and DFS, circular buffers, deques and real systems that use them.",
    category: "Algorithms & Data Structures", date: "2027-01-01", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/stacks-and-queues-lifo-fifo-explained.jpg", popular: 124, Content: StacksAndQueuesLifoFifoExplained,
  },
  {
    slug: "hash-tables-how-hashing-and-collisions-work",
    tags: ["hash tables", "hashing", "collisions", "data structures"],
    title: "Hash Tables: How Hashing and Collisions Work",
    description: "Hash tables explained: hash functions, buckets, chaining vs open addressing, load factor, resizing, worst cases and where dictionaries and caches use them.",
    category: "Algorithms & Data Structures", date: "2027-01-01", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/hash-tables-how-hashing-and-collisions-work.jpg", popular: 123, Content: HashTablesHowHashingAndCollisionsWork,
  },
  {
    slug: "recursion-explained-with-real-examples",
    tags: ["recursion", "call stack", "algorithms", "programming"],
    title: "Recursion Explained with Real Examples",
    description: "Recursion explained with real examples: base cases, the call stack, factorial, memoised Fibonacci, directory traversal, binary search and stack overflow.",
    category: "Algorithms & Data Structures", date: "2027-01-01", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/recursion-explained-with-real-examples.jpg", popular: 122, Content: RecursionExplainedWithRealExamples,
  },
  {
    slug: "big-o-notation-measuring-algorithm-speed",
    tags: ["big o notation", "algorithms", "complexity", "data structures"],
    title: "Big O Notation: Measuring Algorithm Speed",
    description: "Big O notation explained: growth rates from O(1) to O(2^n), best, average and worst cases, space complexity, amortised analysis and practical rules.",
    category: "Algorithms & Data Structures", date: "2027-01-01", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/big-o-notation-measuring-algorithm-speed.jpg", popular: 121, Content: BigONotationMeasuringAlgorithmSpeed,
  },
  {
    slug: "virtual-memory-and-swap-when-ram-runs-out",
    tags: ["virtual memory", "swap", "ram", "operating systems"],
    title: "Virtual Memory and Swap: When RAM Runs Out",
    description: "Virtual memory explained: pages, page tables, page faults, swap and pagefiles, thrashing, memory compression, and how much swap you really need.",
    category: "Operating Systems", date: "2026-12-31", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/virtual-memory-and-swap-when-ram-runs-out.jpg", popular: 120, Content: VirtualMemoryAndSwapWhenRamRunsOut,
  },
  {
    slug: "boot-process-explained-power-button-to-desktop",
    tags: ["boot process", "uefi", "bios", "bootloader"],
    title: "Boot Process Explained: From Power Button to Desktop",
    description: "The boot process step by step: firmware and UEFI, POST, Secure Boot, bootloaders, kernel start, services, login, and fixing slow boots.",
    category: "Operating Systems", date: "2026-12-31", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/boot-process-explained-power-button-to-desktop.jpg", popular: 119, Content: BootProcessExplainedPowerButtonToDesktop,
  },
  {
    slug: "meridianparagon-vs-installing-software-browser-tools",
    tags: ["meridianparagon", "browser tools", "software", "productivity"],
    title: "MeridianParagon vs Installing Software: When Browser Tools Win",
    description: "MeridianParagon free online tools vs installed software: install friction, updates, privacy, cost, cross-platform use, and when desktop apps still win.",
    category: "Computer Fundamentals", date: "2026-12-31", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-vs-installing-software-browser-tools.jpg", popular: 118, Content: MeridianparagonVsInstallingSoftwareBrowserTools,
  },
  {
    slug: "meridianparagon-audio-video-tools-creators",
    tags: ["meridianparagon", "video tools", "audio tools", "creators"],
    title: "MeridianParagon Audio and Video Tools Explained for Creators",
    description: "MeridianParagon audio and video tools for creators: codecs and containers, compression, trimming, subtitles, screen and voice recording in the browser.",
    category: "Computer Fundamentals", date: "2026-12-31", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-audio-video-tools-creators.jpg", popular: 117, Content: MeridianparagonAudioVideoToolsCreators,
  },
  {
    slug: "meridianparagon-qr-barcode-tools-encoding",
    tags: ["meridianparagon", "qr code", "barcode", "encoding"],
    title: "MeridianParagon QR and Barcode Tools: How the Encoding Works",
    description: "How QR codes and barcodes encode data: modules, error correction, static vs dynamic codes, check digits, scanning, and safe use with MeridianParagon tools.",
    category: "Computer Fundamentals", date: "2026-12-30", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-qr-barcode-tools-encoding.jpg", popular: 116, Content: MeridianparagonQrBarcodeToolsEncoding,
  },
  {
    slug: "building-toolbox-like-meridianparagon-architecture",
    tags: ["meridianparagon", "architecture", "webassembly", "static sites"],
    title: "Building a Toolbox Like MeridianParagon: Architecture Lessons",
    description: "Architecture lessons from a 383-tool browser toolbox like MeridianParagon: static pages, shared shells, client-side processing, SEO, performance and security.",
    category: "Programming", date: "2026-12-30", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/building-toolbox-like-meridianparagon-architecture.jpg", popular: 115, Content: BuildingToolboxLikeMeridianparagonArchitecture,
  },
  {
    slug: "meridianparagon-network-seo-tools-website-owners",
    tags: ["meridianparagon", "dns", "seo", "website tools"],
    title: "MeridianParagon Network and SEO Tools for Website Owners",
    description: "MeridianParagon network and SEO tools explained: DNS records, redirects, TLS, meta tags, Open Graph, robots.txt, sitemaps and SERP previews.",
    category: "Networking", date: "2026-12-30", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-network-seo-tools-website-owners.jpg", popular: 114, Content: MeridianparagonNetworkSeoToolsWebsiteOwners,
  },
  {
    slug: "meridianparagon-ai-tools-explained",
    tags: ["meridianparagon", "ai tools", "ocr", "machine learning"],
    title: "MeridianParagon AI Tools: What They Do and How to Use Them Well",
    description: "MeridianParagon AI tools explained: background removal, face blur, OCR, grammar and summarization, browser inference, limits, privacy and good workflows.",
    category: "Artificial Intelligence", date: "2026-12-30", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-ai-tools-explained.jpg", popular: 113, Content: MeridianparagonAiToolsExplained,
  },
  {
    slug: "meridianparagon-image-tools-compression-tech",
    tags: ["meridianparagon", "image compression", "jpeg", "webp"],
    title: "MeridianParagon Image Tools and the Tech Behind Compression",
    description: "How MeridianParagon free online tools compress, resize, convert and clean up images, and the JPEG, WebP, PNG and HEIC science behind smaller files.",
    category: "Computer Fundamentals", date: "2026-12-29", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-image-tools-compression-tech.jpg", popular: 112, Content: MeridianparagonImageToolsCompressionTech,
  },
  {
    slug: "how-meridianparagon-pdf-tools-process-files-in-browser",
    tags: ["meridianparagon", "pdf tools", "browser", "privacy"],
    title: "How MeridianParagon PDF Tools Process Files in Your Browser",
    description: "Inside MeridianParagon PDF tools: PDF internals, the File API, Web Workers and OCR, plus honest privacy checks before you process sensitive documents.",
    category: "Computer Fundamentals", date: "2026-12-29", readTime: 11, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-meridianparagon-pdf-tools-process-files-in-browser.jpg", popular: 111, Content: HowMeridianparagonPdfToolsProcessFilesInBrowser,
  },
  {
    slug: "meridianparagon-developer-tools-json-regex-code",
    tags: ["meridianparagon", "developer tools", "json", "regex"],
    title: "MeridianParagon Developer Tools: JSON, Regex and Code Utilities Explained",
    description: "MeridianParagon developer tools explained: JSON formatting and validation, regex testing, code utilities, JWT safety, and when browser tools beat installs.",
    category: "Programming", date: "2026-12-29", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/meridianparagon-developer-tools-json-regex-code.jpg", popular: 110, Content: MeridianparagonDeveloperToolsJsonRegexCode,
  },
  {
    slug: "inside-meridianparagon-how-383-browser-tools-work",
    tags: ["meridianparagon", "browser tools", "webassembly", "free online tools"],
    title: "Inside MeridianParagon: How 383 Browser Tools Work Without Installs",
    description: "Inside MeridianParagon at meridianparagon.com: how 383 free online tools run in your browser with JavaScript, WebAssembly, Web Workers and the File API.",
    category: "Programming", date: "2026-12-29", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/inside-meridianparagon-how-383-browser-tools-work.jpg", popular: 109, Content: InsideMeridianparagonHow383BrowserToolsWork,
  },
  {
    slug: "how-batteries-charging-work-phones-laptops",
    tags: ["battery", "charging", "lithium ion", "usb pd"],
    title: "How Batteries and Charging Work in Phones and Laptops",
    description: "Lithium-ion batteries explained: chemistry, capacity, fast charging, wireless charging, battery health, and how to make yours last.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-batteries-charging-work-phones-laptops.jpg", popular: 108, Content: HowBatteriesChargingWorkPhonesLaptops,
  },
  {
    slug: "usb-hdmi-thunderbolt-ports-cables-explained",
    tags: ["usb", "hdmi", "thunderbolt", "usb-c", "cables"],
    title: "USB, HDMI, and Thunderbolt: Ports and Cables Explained",
    description: "USB-C, HDMI, and Thunderbolt explained: connector vs protocol, speeds, power delivery, docks, and choosing the right cable.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/usb-hdmi-thunderbolt-ports-cables-explained.jpg", popular: 107, Content: UsbHdmiThunderboltPortsCablesExplained,
  },
  {
    slug: "how-touchscreens-displays-work-lcd-vs-oled",
    tags: ["touchscreen", "lcd", "oled", "displays"],
    title: "How Touchscreens and Displays Work (LCD vs OLED)",
    description: "How LCD and OLED displays and capacitive touchscreens work: pixels, backlights, refresh rate, HDR, burn-in, and choosing a screen.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-touchscreens-displays-work-lcd-vs-oled.jpg", popular: 106, Content: HowTouchscreensDisplaysWorkLcdVsOled,
  },
  {
    slug: "motherboards-explained-chipsets-buses-slots",
    tags: ["motherboard", "chipset", "pcie", "computer fundamentals"],
    title: "Motherboards Explained: Chipsets, Buses, and Slots",
    description: "Motherboards explained: form factors, sockets, chipsets, PCIe lanes, RAM slots, M.2, VRM, and how to choose a compatible board.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/motherboards-explained-chipsets-buses-slots.jpg", popular: 105, Content: MotherboardsExplainedChipsetsBusesSlots,
  },
  {
    slug: "what-is-gpu-vs-cpu",
    tags: ["gpu", "cpu", "graphics", "computer fundamentals"],
    title: "What Is a GPU and How Is It Different from a CPU?",
    description: "CPU vs GPU explained: serial and parallel computing, cores, shaders, VRAM, and when a graphics card is worth it.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/what-is-gpu-vs-cpu.jpg", popular: 104, Content: WhatIsGpuVsCpu,
  },
  {
    slug: "ram-vs-rom-vs-cache-memory-hierarchy",
    tags: ["ram", "rom", "cache", "memory"],
    title: "RAM vs ROM vs Cache: The Memory Hierarchy",
    description: "Registers, cache, RAM, and ROM explained: the memory hierarchy, why speed and size trade off, and how much RAM you need.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/ram-vs-rom-vs-cache-memory-hierarchy.jpg", popular: 103, Content: RamVsRomVsCacheMemoryHierarchy,
  },
  {
    slug: "how-ssds-hard-drives-store-data",
    tags: ["ssd", "hard drive", "storage", "nvme"],
    title: "How SSDs and Hard Drives Store Your Data",
    description: "Magnetic platters vs NAND flash: how HDDs and SSDs store data, NVMe vs SATA, endurance, and choosing the right drive.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-ssds-hard-drives-store-data.jpg", popular: 102, Content: HowSsdsHardDrivesStoreData,
  },
  {
    slug: "binary-hexadecimal-how-computers-count",
    tags: ["binary", "hexadecimal", "bits", "computer fundamentals"],
    title: "Binary, Hexadecimal, and How Computers Count",
    description: "Bits, bytes, binary and hexadecimal explained with worked conversions, two's complement, and where hex appears in real systems.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/binary-hexadecimal-how-computers-count.jpg", popular: 101, Content: BinaryHexadecimalHowComputersCount,
  },
  {
    slug: "cloud-computing-explained-iaas-paas-saas",
    tags: ["cloud computing", "iaas", "saas"],
    title: "Cloud Computing Explained: IaaS, PaaS, and SaaS",
    description: "IaaS, PaaS, and SaaS explained with real examples, shared responsibility, costs, and how to choose the right model.",
    category: "Cloud Computing", date: "2026-12-27", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/cloud-computing-explained-iaas-paas-saas.jpg", popular: 100, Content: CloudComputingExplainedIaasPaasSaas,
  },
  {
    slug: "how-the-internet-works-dns-tcp-ip-and-http",
    tags: ["networking", "dns", "tcp ip", "http"],
    title: "How the Internet Works: DNS, TCP/IP, and HTTP Explained",
    description: "From typing a web address to seeing a page: DNS, IP, TCP, TLS, and HTTP explained step by step for curious readers.",
    category: "Networking", date: "2026-12-27", readTime: 11, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-the-internet-works-dns-tcp-ip-and-http.jpg", popular: 99, Content: HowTheInternetWorksDnsTcpIpAndHttp,
  },
  {
    slug: "operating-systems-explained-processes-and-memory",
    tags: ["operating systems", "processes", "threads", "virtual memory"],
    title: "Operating Systems Explained: Processes, Threads, and Memory",
    description: "What an operating system does: processes, threads, scheduling, virtual memory, files, and permissions explained clearly.",
    category: "Operating Systems", date: "2026-12-26", readTime: 11, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/operating-systems-explained-processes-and-memory.jpg", popular: 98, Content: OperatingSystemsExplainedProcessesAndMemory,
  },
  {
    slug: "programming-languages-compiled-vs-interpreted",
    tags: ["programming", "compilers", "interpreters"],
    title: "Programming Languages Explained: Compiled vs Interpreted",
    description: "Compiled vs interpreted languages explained: how code becomes machine instructions, and how to choose the right tool.",
    category: "Programming", date: "2026-12-26", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/programming-languages-compiled-vs-interpreted.jpg", popular: 97, Content: ProgrammingLanguagesCompiledVsInterpreted,
  },
  {
    slug: "cybersecurity-basics-passwords-encryption-and-phishing",
    tags: ["cybersecurity", "passwords", "phishing"],
    title: "Cybersecurity Basics: Passwords, Encryption, and Phishing Defence",
    description: "Protect your accounts: strong passwords, two-factor authentication, encryption explained, and how to spot phishing.",
    category: "Cybersecurity", date: "2026-12-25", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/cybersecurity-basics-passwords-encryption-and-phishing.jpg", popular: 96, Content: CybersecurityBasicsPasswordsEncryptionAndPhishing,
  },
  {
    slug: "data-structures-arrays-linked-lists-trees-graphs",
    tags: ["data structures", "arrays", "trees", "graphs"],
    title: "Data Structures Explained: Arrays, Linked Lists, Trees, and Graphs",
    description: "Arrays, linked lists, trees, and graphs compared: how each stores data, what it costs, and when to choose which.",
    category: "Algorithms & Data Structures", date: "2026-12-25", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/data-structures-arrays-linked-lists-trees-graphs.jpg", popular: 95, Content: DataStructuresArraysLinkedListsTreesGraphs,
  },
  {
    slug: "algorithms-explained-searching-and-sorting",
    tags: ["algorithms", "searching", "sorting", "big o"],
    title: "Algorithms Explained: How Searching and Sorting Really Work",
    description: "Linear and binary search, bubble to merge sort, and Big O notation explained with real examples and honest trade-offs.",
    category: "Algorithms & Data Structures", date: "2026-12-24", readTime: 13, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/algorithms-explained-searching-and-sorting.jpg", popular: 94, Content: AlgorithmsExplainedSearchingAndSorting,
  },
  {
    slug: "artificial-intelligence-basics-machine-learning-explained",
    tags: ["artificial intelligence", "machine learning", "neural networks"],
    title: "Artificial Intelligence Basics: How Machine Learning Really Works",
    description: "A clear, honest guide to AI and machine learning: data, models, training, neural networks, and where the limits are.",
    category: "Artificial Intelligence", date: "2026-12-24", readTime: 13, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/artificial-intelligence-basics-machine-learning-explained.jpg", popular: 93, Content: ArtificialIntelligenceBasicsMachineLearningExplained,
  },
  {
    slug: "databases-explained-sql-nosql-and-indexes",
    tags: ["databases", "sql", "nosql"],
    title: "Databases Explained: SQL, NoSQL, and How Indexes Work",
    description: "How databases store and find data: SQL vs NoSQL, tables, documents, keys, and the indexes that make queries fast.",
    category: "Databases", date: "2026-12-23", readTime: 13, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/databases-explained-sql-nosql-and-indexes.jpg", popular: 92, Content: DatabasesExplainedSqlNosqlAndIndexes,
  },
  {
    slug: "how-computers-work-cpu-memory-storage",
    tags: ["computer fundamentals", "cpu", "memory", "storage"],
    title: "How Computers Work: CPU, Memory, and Storage Explained",
    description: "How the CPU, RAM, cache, and storage work together, from fetch-decode-execute to SSDs, with clear examples for beginners.",
    category: "Computer Fundamentals", date: "2026-12-23", readTime: 14, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-computers-work-cpu-memory-storage.jpg", popular: 91, Content: HowComputersWorkCpuMemoryStorage,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(current: Post, limit = 3) {
  return posts
    .filter((post) => post.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category) || b.popular - a.popular)
    .slice(0, limit);
}
