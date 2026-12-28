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
    slug: "how-batteries-charging-work-phones-laptops",
    tags: ["battery", "charging", "lithium ion", "usb pd"],
    title: "How Batteries and Charging Work in Phones and Laptops",
    description: "Lithium-ion batteries explained: chemistry, capacity, fast charging, wireless charging, battery health, and how to make yours last.",
    category: "Computer Fundamentals", date: "2026-12-28", readTime: 12, author: 'Compiler Academy Team',
    authorInitials: 'CA', image: "/images/how-batteries-charging-work-phones-laptops.jpg", featured: true, popular: 108, Content: HowBatteriesChargingWorkPhonesLaptops,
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
