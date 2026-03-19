export interface ProblemSummary {
  id: number;
  slug: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  acceptanceRate: number;
  description: string;
}

export const problemCatalog: ProblemSummary[] = [
  {
    id: 1,
    slug: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    tags: ['Array', 'Hash Table'],
    acceptanceRate: 49.2,
    description:
      'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
  },
  {
    id: 2,
    slug: 'maximum-subarray',
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    tags: ['Array', 'Dynamic Programming'],
    acceptanceRate: 54.8,
    description:
      'Given an integer array nums, find the contiguous subarray which has the largest sum and return its sum.',
  },
  {
    id: 3,
    slug: 'binary-tree-inorder-traversal',
    title: 'Binary Tree Inorder Traversal',
    difficulty: 'Easy',
    tags: ['Tree', 'Stack', 'Recursion'],
    acceptanceRate: 67.1,
    description:
      'Given the root of a binary tree, return the inorder traversal of its nodes values.',
  },
  {
    id: 4,
    slug: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    tags: ['Array', 'Sorting'],
    acceptanceRate: 42.5,
    description:
      'Given an array of intervals, merge all overlapping intervals.',
  },
  {
    id: 5,
    slug: 'word-ladder',
    title: 'Word Ladder',
    difficulty: 'Hard',
    tags: ['Hash Table', 'String', 'BFS'],
    acceptanceRate: 35.7,
    description:
      'Given two words, find the length of shortest transformation sequence from beginWord to endWord.',
  },
  {
    id: 6,
    slug: 'reverse-linked-list',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    tags: ['Linked List', 'Recursion'],
    acceptanceRate: 72.3,
    description:
      'Given the head of a singly linked list, reverse the list, and return the reversed list.',
  },
];
