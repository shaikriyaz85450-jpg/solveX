import { Problem, Collection } from "@/types/problem";

export const MOCK_COLLECTIONS: Collection[] = [
  { id: "col-arrays", name: "Arrays", isCustom: false },
  { id: "col-strings", name: "Strings", isCustom: false },
  { id: "col-trees", name: "Trees", isCustom: false },
  { id: "col-graphs", name: "Graphs", isCustom: false },
  { id: "col-dp", name: "Dynamic Programming", isCustom: false },
  { id: "col-blind75", name: "Blind 75", isCustom: true },
  { id: "col-weekly", name: "Weekly Practice", isCustom: true },
];

export const MOCK_PROBLEMS: Problem[] = [
  {
    id: "p1", title: "Two Sum", difficulty: "Easy", status: "Solved",
    topics: ["Arrays", "Hash Table"], link: "https://leetcode.com/problems/two-sum/",
    notes: "Use a hash map to store complements. One-pass solution.", timeComplexity: "O(n)",
    spaceComplexity: "O(n)", isFavorite: true, createdAt: "2025-02-10",
    collectionIds: ["col-arrays", "col-blind75"],
  },
  {
    id: "p2", title: "Valid Parentheses", difficulty: "Easy", status: "Solved",
    topics: ["Stack", "Strings"], link: "https://leetcode.com/problems/valid-parentheses/",
    notes: "Stack-based approach. Push opening, pop for closing.", timeComplexity: "O(n)",
    spaceComplexity: "O(n)", isFavorite: false, createdAt: "2025-02-11",
    collectionIds: ["col-strings", "col-blind75"],
  },
  {
    id: "p3", title: "Merge Two Sorted Lists", difficulty: "Easy", status: "Solved",
    topics: ["Linked Lists", "Recursion"], link: "https://leetcode.com/problems/merge-two-sorted-lists/",
    notes: "Iterative with dummy head or recursive.", timeComplexity: "O(n+m)",
    spaceComplexity: "O(1)", isFavorite: true, createdAt: "2025-02-12",
    collectionIds: ["col-blind75"],
  },
  {
    id: "p4", title: "Maximum Subarray", difficulty: "Medium", status: "Solved",
    topics: ["Arrays", "Dynamic Programming"], link: "https://leetcode.com/problems/maximum-subarray/",
    notes: "Kadane's algorithm. Track current max and global max.", timeComplexity: "O(n)",
    spaceComplexity: "O(1)", isFavorite: true, createdAt: "2025-02-13",
    collectionIds: ["col-arrays", "col-dp", "col-blind75"],
  },
  {
    id: "p5", title: "Climbing Stairs", difficulty: "Easy", status: "Solved",
    topics: ["Dynamic Programming", "Math"], link: "https://leetcode.com/problems/climbing-stairs/",
    notes: "Fibonacci pattern. dp[i] = dp[i-1] + dp[i-2].", timeComplexity: "O(n)",
    spaceComplexity: "O(1)", isFavorite: false, createdAt: "2025-02-14",
    collectionIds: ["col-dp"],
  },
  {
    id: "p6", title: "Binary Tree Level Order Traversal", difficulty: "Medium", status: "To-Do",
    topics: ["Trees", "Queue"], link: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    notes: "", timeComplexity: "", spaceComplexity: "", isFavorite: false, createdAt: "2025-02-15",
    collectionIds: ["col-trees", "col-blind75"],
  },
  {
    id: "p7", title: "Course Schedule", difficulty: "Medium", status: "To-Do",
    topics: ["Graphs", "Backtracking"], link: "https://leetcode.com/problems/course-schedule/",
    notes: "Topological sort using DFS.", timeComplexity: "", spaceComplexity: "", isFavorite: true,
    createdAt: "2025-02-15", collectionIds: ["col-graphs", "col-blind75"],
  },
  {
    id: "p8", title: "Longest Increasing Subsequence", difficulty: "Medium", status: "To-Do",
    topics: ["Dynamic Programming", "Binary Search"], link: "https://leetcode.com/problems/longest-increasing-subsequence/",
    notes: "", timeComplexity: "", spaceComplexity: "", isFavorite: false, createdAt: "2025-02-16",
    collectionIds: ["col-dp"],
  },
  {
    id: "p9", title: "Word Search II", difficulty: "Hard", status: "To-Do",
    topics: ["Trie", "Backtracking"], link: "https://leetcode.com/problems/word-search-ii/",
    notes: "Build trie from words, then DFS on board.", timeComplexity: "", spaceComplexity: "",
    isFavorite: false, createdAt: "2025-02-17", collectionIds: ["col-weekly"],
  },
  {
    id: "p10", title: "Median of Two Sorted Arrays", difficulty: "Hard", status: "To-Do",
    topics: ["Arrays", "Binary Search"], link: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    notes: "", timeComplexity: "", spaceComplexity: "", isFavorite: true, createdAt: "2025-02-18",
    collectionIds: ["col-arrays", "col-weekly"],
  },
];
