import type { Category } from './posts';

export const topics: { name: Category; slug: string; description: string }[] = [
  { name: "Algorithms & Data Structures", slug: "algorithms-data-structures", description: "Searching, sorting, arrays, trees, graphs and the cost of every operation." },
  { name: "Artificial Intelligence", slug: "artificial-intelligence", description: "How machine learning models learn from data, and where their limits are." },
  { name: "Cloud Computing", slug: "cloud-computing", description: "IaaS, PaaS, SaaS and running software on other people\u2019s computers, safely." },
  { name: "Computer Fundamentals", slug: "computer-fundamentals", description: "CPUs, memory, storage and how computers actually work underneath." },
  { name: "Cybersecurity", slug: "cybersecurity", description: "Passwords, encryption, phishing and protecting your accounts." },
  { name: "Databases", slug: "databases", description: "SQL, NoSQL, indexes and how data is stored and found." },
  { name: "Networking", slug: "networking", description: "DNS, TCP/IP, HTTP and how the internet moves information." },
  { name: "Operating Systems", slug: "operating-systems", description: "Processes, threads, scheduling, memory and permissions." },
  { name: "Programming", slug: "programming", description: "Languages, compilers, interpreters and choosing the right tool." },
];

export const authors = [
  { name: 'Compiler Academy Team', slug: 'compiler-academy-team', initials: 'CA' },
];

export const topicPath = (name: string) => `/topics/${topics.find((topic) => topic.name === name)!.slug}/`;
export const authorPath = (name: string) => `/authors/${authors.find((author) => author.name === name)!.slug}/`;
