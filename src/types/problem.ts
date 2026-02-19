export type Difficulty = "Easy" | "Medium" | "Hard";
export type Status = "To-Do" | "Solved";

export type Topic =
  | "Arrays"
  | "Strings"
  | "Linked Lists"
  | "Trees"
  | "Graphs"
  | "Dynamic Programming"
  | "Binary Search"
  | "Stack"
  | "Queue"
  | "Hash Table"
  | "Heap"
  | "Greedy"
  | "Backtracking"
  | "Math"
  | "Bit Manipulation"
  | "Two Pointers"
  | "Sliding Window"
  | "Sorting"
  | "Recursion"
  | "Trie";

export const ALL_TOPICS: Topic[] = [
  "Arrays", "Strings", "Linked Lists", "Trees", "Graphs",
  "Dynamic Programming", "Binary Search", "Stack", "Queue",
  "Hash Table", "Heap", "Greedy", "Backtracking", "Math",
  "Bit Manipulation", "Two Pointers", "Sliding Window", "Sorting",
  "Recursion", "Trie",
];

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  status: Status;
  topics: Topic[];
  link: string;
  notes: string;
  timeComplexity: string;
  spaceComplexity: string;
  isFavorite: boolean;
  createdAt: string;
  collectionIds: string[];
}

export interface Collection {
  id: string;
  name: string;
  isCustom: boolean;
}
