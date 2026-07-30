import { useState, useEffect, useMemo } from 'react';
import { 
  ChevronRight, 
  Search, 
  Filter, 
  Check, 
  ExternalLink,
  Target,
  Trophy
} from 'lucide-react';
import BackToKit from '../components/BackToKit';

interface Problem {
  name: string;
  practiceLink: string;
  platform: 'LeetCode' | 'GFG';
  completed: boolean;
}

interface Topic {
  title: string;
  problems: Problem[];
}

const completeProblemData: Topic[] = [
  {
    title: "Sorting & Arrays I",
    problems: [
      { name: "Merge Sort", practiceLink: "https://www.geeksforgeeks.org/problems/merge-sort/1", platform: "GFG", completed: false },
      { name: "Quick Sort", practiceLink: "https://www.geeksforgeeks.org/problems/quick-sort/1", platform: "GFG", completed: false },
      { name: "Longest Consecutive Sequence", practiceLink: "https://leetcode.com/problems/longest-consecutive-sequence/", platform: "LeetCode", completed: false },
      { name: "Spiral Matrix", practiceLink: "https://leetcode.com/problems/spiral-matrix/", platform: "LeetCode", completed: false },
      { name: "Kadane's Algorithm", practiceLink: "https://leetcode.com/problems/maximum-subarray/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Arrays II",
    problems: [
      { name: "Pascal's Triangle III", practiceLink: "https://leetcode.com/problems/pascals-triangle/", platform: "LeetCode", completed: false },
      { name: "Rotate Matrix by 90 Degrees", practiceLink: "https://leetcode.com/problems/rotate-image/", platform: "LeetCode", completed: false },
      { name: "Two Sum", practiceLink: "https://leetcode.com/problems/two-sum/", platform: "LeetCode", completed: false },
      { name: "3 Sum", practiceLink: "https://leetcode.com/problems/3sum/", platform: "LeetCode", completed: false },
      { name: "4 Sum", practiceLink: "https://leetcode.com/problems/4sum/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Arrays III",
    problems: [
      { name: "Majority Element I", practiceLink: "https://leetcode.com/problems/majority-element/", platform: "LeetCode", completed: false },
      { name: "Majority Element II", practiceLink: "https://leetcode.com/problems/majority-element-ii/", platform: "LeetCode", completed: false },
      { name: "Find Repeating and Missing Number", practiceLink: "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1", platform: "GFG", completed: false },
      { name: "Count Inversions", practiceLink: "https://www.geeksforgeeks.org/problems/inversion-of-array/1", platform: "GFG", completed: false },
      { name: "Reverse Pairs", practiceLink: "https://leetcode.com/problems/reverse-pairs/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Arrays IV & Hashing",
    problems: [
      { name: "Maximum Product Subarray", practiceLink: "https://leetcode.com/problems/maximum-product-subarray/", platform: "LeetCode", completed: false },
      { name: "Merge Two Sorted Arrays Without Extra Space", practiceLink: "https://www.geeksforgeeks.org/problems/merge-two-sorted-arrays5135/1", platform: "GFG", completed: false },
      { name: "Longest Subarray with Sum K", practiceLink: "https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1", platform: "GFG", completed: false },
      { name: "Count Subarrays with Given Sum", practiceLink: "https://leetcode.com/problems/subarray-sum-equals-k/", platform: "LeetCode", completed: false },
      { name: "Count Subarrays with XOR K", practiceLink: "https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1", platform: "GFG", completed: false }
    ]
  },
  {
    title: "Binary Search I",
    problems: [
      { name: "Lower Bound", practiceLink: "https://www.geeksforgeeks.org/problems/implement-lower-bound/1", platform: "GFG", completed: false },
      { name: "Upper Bound", practiceLink: "https://www.geeksforgeeks.org/problems/implement-upper-bound/1", platform: "GFG", completed: false },
      { name: "Search in Rotated Sorted Array II", practiceLink: "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/", platform: "LeetCode", completed: false },
      { name: "Find Minimum in Rotated Sorted Array", practiceLink: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", platform: "LeetCode", completed: false },
      { name: "Find the Smallest Divisor", practiceLink: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Search II",
    problems: [
      { name: "Koko Eating Bananas", practiceLink: "https://leetcode.com/problems/koko-eating-bananas/", platform: "LeetCode", completed: false },
      { name: "Minimum Days to Make M Bouquets", practiceLink: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/", platform: "LeetCode", completed: false },
      { name: "Aggressive Cows", practiceLink: "https://www.geeksforgeeks.org/problems/aggressive-cows/1", platform: "GFG", completed: false },
      { name: "Book Allocation Problem", practiceLink: "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1", platform: "GFG", completed: false },
      { name: "Median of Two Sorted Arrays", practiceLink: "https://leetcode.com/problems/median-of-two-sorted-arrays/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Search III",
    problems: [
      { name: "Find Row With Maximum 1s", practiceLink: "https://www.geeksforgeeks.org/problems/row-with-max-1s0023/1", platform: "GFG", completed: false },
      { name: "Search in a 2D Matrix", practiceLink: "https://leetcode.com/problems/search-a-2d-matrix/", platform: "LeetCode", completed: false },
      { name: "Search in 2D Matrix II", practiceLink: "https://leetcode.com/problems/search-a-2d-matrix-ii/", platform: "LeetCode", completed: false },
      { name: "Find Peak Element", practiceLink: "https://leetcode.com/problems/find-peak-element/", platform: "LeetCode", completed: false },
      { name: "Matrix Median", practiceLink: "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1", platform: "GFG", completed: false }
    ]
  },
  {
    title: "Recursion I",
    problems: [
      { name: "Power Set", practiceLink: "https://leetcode.com/problems/subsets/", platform: "LeetCode", completed: false },
      { name: "Subsequence With Sum K", practiceLink: "https://www.geeksforgeeks.org/problems/subset-sum-problem2014/1", platform: "GFG", completed: false },
      { name: "Combination Sum", practiceLink: "https://leetcode.com/problems/combination-sum/", platform: "LeetCode", completed: false },
      { name: "Combination Sum II", practiceLink: "https://leetcode.com/problems/combination-sum-ii/", platform: "LeetCode", completed: false },
      { name: "Combination Sum III", practiceLink: "https://leetcode.com/problems/combination-sum-iii/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Recursion II",
    problems: [
      { name: "Palindrome Partitioning", practiceLink: "https://leetcode.com/problems/palindrome-partitioning/", platform: "LeetCode", completed: false },
      { name: "N Queens", practiceLink: "https://leetcode.com/problems/n-queens/", platform: "LeetCode", completed: false },
      { name: "Rat in a Maze", practiceLink: "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1", platform: "GFG", completed: false },
      { name: "M Coloring Problem", practiceLink: "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1", platform: "GFG", completed: false },
      { name: "Sudoku Solver", practiceLink: "https://leetcode.com/problems/sudoku-solver/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Linked List I",
    problems: [
      { name: "Odd Even Linked List", practiceLink: "https://leetcode.com/problems/odd-even-linked-list/", platform: "LeetCode", completed: false },
      { name: "Sort Linked List of 0s 1s 2s", practiceLink: "https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1", platform: "GFG", completed: false },
      { name: "Intersection of Two Linked Lists", practiceLink: "https://leetcode.com/problems/intersection-of-two-linked-lists/", platform: "LeetCode", completed: false },
      { name: "Reverse Linked List", practiceLink: "https://leetcode.com/problems/reverse-linked-list/", platform: "LeetCode", completed: false },
      { name: "Palindrome Linked List", practiceLink: "https://leetcode.com/problems/palindrome-linked-list/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Linked List II",
    problems: [
      { name: "Detect Cycle II (Starting Point)", practiceLink: "https://leetcode.com/problems/linked-list-cycle-ii/", platform: "LeetCode", completed: false },
      { name: "Length of Loop", practiceLink: "https://www.geeksforgeeks.org/problems/find-length-of-loop/1", platform: "GFG", completed: false },
      { name: "Reverse Nodes in K Group", practiceLink: "https://leetcode.com/problems/reverse-nodes-in-k-group/", platform: "LeetCode", completed: false },
      { name: "Flatten Linked List", practiceLink: "https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1", platform: "GFG", completed: false },
      { name: "Sort Linked List", practiceLink: "https://leetcode.com/problems/sort-list/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Linked List III & Bit Manipulation",
    problems: [
      { name: "Copy List With Random Pointer", practiceLink: "https://leetcode.com/problems/copy-list-with-random-pointer/", platform: "LeetCode", completed: false },
      { name: "Delete Middle Node", practiceLink: "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/", platform: "LeetCode", completed: false },
      { name: "Single Number II", practiceLink: "https://leetcode.com/problems/single-number-ii/", platform: "LeetCode", completed: false },
      { name: "Single Number III", practiceLink: "https://leetcode.com/problems/single-number-iii/", platform: "LeetCode", completed: false },
      { name: "XOR From L to R", practiceLink: "https://www.geeksforgeeks.org/problems/find-xor-of-numbers-from-l-to-r/1", platform: "GFG", completed: false }
    ]
  },
  {
    title: "Greedy",
    problems: [
      { name: "N Meetings in One Room", practiceLink: "https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1", platform: "GFG", completed: false },
      { name: "Non Overlapping Intervals", practiceLink: "https://leetcode.com/problems/non-overlapping-intervals/", platform: "LeetCode", completed: false },
      { name: "Minimum Platforms", practiceLink: "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1", platform: "GFG", completed: false },
      { name: "Valid Parenthesis", practiceLink: "https://leetcode.com/problems/valid-parentheses/", platform: "LeetCode", completed: false },
      { name: "Candy", practiceLink: "https://leetcode.com/problems/candy/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Sliding Window I",
    problems: [
      { name: "Longest Substring Without Repeating Characters", practiceLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", platform: "LeetCode", completed: false },
      { name: "Max Consecutive Ones III", practiceLink: "https://leetcode.com/problems/max-consecutive-ones-iii/", platform: "LeetCode", completed: false },
      { name: "Longest Substring With K Distinct", practiceLink: "https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1", platform: "GFG", completed: false },
      { name: "Longest Repeating Character Replacement", practiceLink: "https://leetcode.com/problems/longest-repeating-character-replacement/", platform: "LeetCode", completed: false },
      { name: "Fruit Into Baskets", practiceLink: "https://leetcode.com/problems/fruit-into-baskets/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Sliding Window II",
    problems: [
      { name: "Maximum Points From Cards", practiceLink: "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/", platform: "LeetCode", completed: false },
      { name: "Minimum Window Substring", practiceLink: "https://leetcode.com/problems/minimum-window-substring/", platform: "LeetCode", completed: false },
      { name: "Substring Containing All Three Characters", practiceLink: "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/", platform: "LeetCode", completed: false },
      { name: "Binary Subarrays With Sum", practiceLink: "https://leetcode.com/problems/binary-subarrays-with-sum/", platform: "LeetCode", completed: false },
      { name: "Count Nice Subarrays", practiceLink: "https://leetcode.com/problems/count-number-of-nice-subarrays/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Stack & Queue I",
    problems: [
      { name: "Next Greater Element II", practiceLink: "https://leetcode.com/problems/next-greater-element-ii/", platform: "LeetCode", completed: false },
      { name: "Asteroid Collision", practiceLink: "https://leetcode.com/problems/asteroid-collision/", platform: "LeetCode", completed: false },
      { name: "Sum of Subarray Minimums", practiceLink: "https://leetcode.com/problems/sum-of-subarray-minimums/", platform: "LeetCode", completed: false },
      { name: "Sum of Subarray Ranges", practiceLink: "https://leetcode.com/problems/sum-of-subarray-ranges/", platform: "LeetCode", completed: false },
      { name: "Remove K Digits", practiceLink: "https://leetcode.com/problems/remove-k-digits/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Stack & Queue II",
    problems: [
      { name: "Min Stack", practiceLink: "https://leetcode.com/problems/min-stack/", platform: "LeetCode", completed: false },
      { name: "Sliding Window Maximum", practiceLink: "https://leetcode.com/problems/sliding-window-maximum/", platform: "LeetCode", completed: false },
      { name: "Trapping Rain Water", practiceLink: "https://leetcode.com/problems/trapping-rain-water/", platform: "LeetCode", completed: false },
      { name: "Largest Rectangle in Histogram", practiceLink: "https://leetcode.com/problems/largest-rectangle-in-histogram/", platform: "LeetCode", completed: false },
      { name: "LRU Cache", practiceLink: "https://leetcode.com/problems/lru-cache/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Heap",
    problems: [
      { name: "Heap Sort", practiceLink: "https://www.geeksforgeeks.org/problems/heap-sort/1", platform: "GFG", completed: false },
      { name: "Kth Largest Element", practiceLink: "https://leetcode.com/problems/kth-largest-element-in-an-array/", platform: "LeetCode", completed: false },
      { name: "Kth Largest in Stream", practiceLink: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Tree I",
    problems: [
      { name: "Preorder Traversal", practiceLink: "https://leetcode.com/problems/binary-tree-preorder-traversal/", platform: "LeetCode", completed: false },
      { name: "Inorder Traversal", practiceLink: "https://leetcode.com/problems/binary-tree-inorder-traversal/", platform: "LeetCode", completed: false },
      { name: "Postorder Traversal", practiceLink: "https://leetcode.com/problems/binary-tree-postorder-traversal/", platform: "LeetCode", completed: false },
      { name: "Level Order Traversal", practiceLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/", platform: "LeetCode", completed: false },
      { name: "Maximum Depth", practiceLink: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Tree II",
    problems: [
      { name: "Diameter of Binary Tree", practiceLink: "https://leetcode.com/problems/diameter-of-binary-tree/", platform: "LeetCode", completed: false },
      { name: "Maximum Path Sum", practiceLink: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", platform: "LeetCode", completed: false },
      { name: "Symmetric Tree", practiceLink: "https://leetcode.com/problems/symmetric-tree/", platform: "LeetCode", completed: false },
      { name: "Boundary Traversal", practiceLink: "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1", platform: "GFG", completed: false },
      { name: "Vertical Order Traversal", practiceLink: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Tree III",
    problems: [
      { name: "Top View", practiceLink: "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1", platform: "GFG", completed: false },
      { name: "Right Side View", practiceLink: "https://leetcode.com/problems/binary-tree-right-side-view/", platform: "LeetCode", completed: false },
      { name: "Root to Leaf Paths", practiceLink: "https://www.geeksforgeeks.org/problems/root-to-leaf-paths/1", platform: "GFG", completed: false },
      { name: "LCA in Binary Tree", practiceLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", platform: "LeetCode", completed: false },
      { name: "Maximum Width", practiceLink: "https://leetcode.com/problems/maximum-width-of-binary-tree/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Binary Tree IV",
    problems: [
      { name: "Burning Tree", practiceLink: "https://www.geeksforgeeks.org/problems/burning-tree/1", platform: "GFG", completed: false },
      { name: "Count Nodes in Complete BT", practiceLink: "https://leetcode.com/problems/count-complete-tree-nodes/", platform: "LeetCode", completed: false },
      { name: "Construct Tree Preorder + Inorder", practiceLink: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", platform: "LeetCode", completed: false },
      { name: "Construct Tree Postorder + Inorder", practiceLink: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/", platform: "LeetCode", completed: false },
      { name: "Serialize / Deserialize BT", practiceLink: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "BST I",
    problems: [
      { name: "Morris Inorder Traversal", practiceLink: "https://www.geeksforgeeks.org/inorder-tree-traversal-without-recursion-and-without-stack/", platform: "GFG", completed: false },
      { name: "Morris Preorder Traversal", practiceLink: "https://www.geeksforgeeks.org/morris-traversal-for-preorder/", platform: "GFG", completed: false },
      { name: "LCA in BST", practiceLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", platform: "LeetCode", completed: false },
      { name: "Kth Smallest in BST", practiceLink: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", platform: "LeetCode", completed: false },
      { name: "Construct BST from Preorder", practiceLink: "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Graph I",
    problems: [
      { name: "Graph Traversal (BFS / DFS)", practiceLink: "https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1", platform: "GFG", completed: false },
      { name: "Number of Islands", practiceLink: "https://leetcode.com/problems/number-of-islands/", platform: "LeetCode", completed: false },
      { name: "Flood Fill", practiceLink: "https://leetcode.com/problems/flood-fill/", platform: "LeetCode", completed: false },
      { name: "Rotting Oranges", practiceLink: "https://leetcode.com/problems/rotting-oranges/", platform: "LeetCode", completed: false },
      { name: "Surrounded Regions", practiceLink: "https://leetcode.com/problems/surrounded-regions/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Graph II",
    problems: [
      { name: "Distinct Islands", practiceLink: "https://www.geeksforgeeks.org/problems/number-of-distinct-islands/1", platform: "GFG", completed: false },
      { name: "Bipartite Graph", practiceLink: "https://leetcode.com/problems/is-graph-bipartite/", platform: "LeetCode", completed: false },
      { name: "Topological Sort", practiceLink: "https://www.geeksforgeeks.org/problems/topological-sort/1", platform: "GFG", completed: false },
      { name: "Cycle in Directed Graph", practiceLink: "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1", platform: "GFG", completed: false },
      { name: "Eventual Safe States", practiceLink: "https://leetcode.com/problems/find-eventual-safe-states/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Graph III",
    problems: [
      { name: "Course Schedule", practiceLink: "https://leetcode.com/problems/course-schedule/", platform: "LeetCode", completed: false },
      { name: "Course Schedule II", practiceLink: "https://leetcode.com/problems/course-schedule-ii/", platform: "LeetCode", completed: false },
      { name: "Alien Dictionary", practiceLink: "https://www.geeksforgeeks.org/problems/alien-dictionary/1", platform: "GFG", completed: false },
      { name: "Shortest Path in DAG", practiceLink: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph/1", platform: "GFG", completed: false },
      { name: "Shortest Path in Undirected Graph", practiceLink: "https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph/1", platform: "GFG", completed: false }
    ]
  },
  {
    title: "Dynamic Programming I",
    problems: [
      { name: "Climbing Stairs", practiceLink: "https://leetcode.com/problems/climbing-stairs/", platform: "LeetCode", completed: false },
      { name: "Frog Jump", practiceLink: "https://www.geeksforgeeks.org/problems/geek-jump/1", platform: "GFG", completed: false },
      { name: "Maximum Sum Non Adjacent", practiceLink: "https://www.geeksforgeeks.org/problems/stickler-theif/1", platform: "GFG", completed: false },
      { name: "House Robber", practiceLink: "https://leetcode.com/problems/house-robber/", platform: "LeetCode", completed: false },
      { name: "Ninja Training", practiceLink: "https://www.geeksforgeeks.org/problems/geeks-training/1", platform: "GFG", completed: false }
    ]
  },
  {
    title: "Dynamic Programming II",
    problems: [
      { name: "Unique Paths", practiceLink: "https://leetcode.com/problems/unique-paths/", platform: "LeetCode", completed: false },
      { name: "Unique Paths II", practiceLink: "https://leetcode.com/problems/unique-paths-ii/", platform: "LeetCode", completed: false },
      { name: "Minimum Falling Path Sum", practiceLink: "https://leetcode.com/problems/minimum-falling-path-sum/", platform: "LeetCode", completed: false },
      { name: "Triangle", practiceLink: "https://leetcode.com/problems/triangle/", platform: "LeetCode", completed: false },
      { name: "Cherry Pickup II", practiceLink: "https://leetcode.com/problems/cherry-pickup-ii/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "Dynamic Programming III",
    problems: [
      { name: "Best Time to Buy and Sell Stock", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", platform: "LeetCode", completed: false },
      { name: "Best Time to Buy and Sell Stock II", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", platform: "LeetCode", completed: false },
      { name: "Best Time to Buy and Sell Stock III", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/", platform: "LeetCode", completed: false },
      { name: "Best Time to Buy and Sell Stock IV", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/", platform: "LeetCode", completed: false },
      { name: "Best Time to Buy and Sell Stock with Transaction Fee", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/", platform: "LeetCode", completed: false }
    ]
  },
  {
    title: "String & Trie",
    problems: [
      { name: "Rabin Karp", practiceLink: "https://www.geeksforgeeks.org/problems/search-pattern-rabin-karp-algorithm/1", platform: "GFG", completed: false },
      { name: "Z Algorithm", practiceLink: "https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/", platform: "GFG", completed: false },
      { name: "KMP Algorithm", practiceLink: "https://www.geeksforgeeks.org/problems/search-pattern0205/1", platform: "GFG", completed: false },
      { name: "Longest Word With All Prefixes", practiceLink: "https://www.geeksforgeeks.org/problems/longest-word-with-all-prefixes/1", platform: "GFG", completed: false },
      { name: "Maximum XOR With Element", practiceLink: "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/", platform: "LeetCode", completed: false }
    ]
  }
];

function DSASheet() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState<'all' | 'LeetCode' | 'GFG'>('all');
  const [completedFilter, setCompletedFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const [topics, setTopics] = useState<Topic[]>(completeProblemData);

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('dsaSheetProgress');
    if (savedProgress) {
      const parsedProgress = JSON.parse(savedProgress);
      setTopics(parsedProgress);
    }

    const savedDarkMode = localStorage.getItem('dsaSheetDarkMode');
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('dsaSheetProgress', JSON.stringify(topics));
  }, [topics]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('dsaSheetDarkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Calculate progress statistics
  const stats = useMemo(() => {
    const totalProblems = topics.reduce((acc, topic) => acc + topic.problems.length, 0);
    const solvedProblems = topics.reduce((acc, topic) => 
      acc + topic.problems.filter(p => p.completed).length, 0
    );
    const completionPercentage = totalProblems > 0 ? Math.round((solvedProblems / totalProblems) * 100) : 0;
    
    return { totalProblems, solvedProblems, completionPercentage };
  }, [topics]);

  // Filter topics based on search and filters
  const filteredTopics = useMemo(() => {
    return topics.map(topic => ({
      ...topic,
      problems: topic.problems.filter(problem => {
        const matchesSearch = problem.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPlatform = platformFilter === 'all' || problem.platform === platformFilter;
        const matchesCompleted = completedFilter === 'all' || 
          (completedFilter === 'completed' && problem.completed) ||
          (completedFilter === 'pending' && !problem.completed);
        
        return matchesSearch && matchesPlatform && matchesCompleted;
      })
    })).filter(topic => topic.problems.length > 0);
  }, [topics, searchTerm, platformFilter, completedFilter]);

  const toggleTopic = (topicTitle: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topicTitle)) {
      newExpanded.delete(topicTitle);
    } else {
      newExpanded.add(topicTitle);
    }
    setExpandedTopics(newExpanded);
  };

  const toggleProblemCompletion = (topicTitle: string, problemName: string) => {
    setTopics(prevTopics => 
      prevTopics.map(topic => 
        topic.title === topicTitle
          ? {
              ...topic,
              problems: topic.problems.map(problem =>
                problem.name === problemName
                  ? { ...problem, completed: !problem.completed }
                  : problem
              )
            }
          : topic
      )
    );
  };

  const getPlatformColor = (platform: string) => {
    return platform === 'LeetCode' 
      ? 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700'
      : 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
  };

  return (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-orange-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">DSA Sheet</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Progress Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-orange-900/30">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-orange-900/20 text-orange-400">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Total Problems</p>
                <p className="text-2xl font-bold text-white">
                  {stats.totalProblems}
                </p>
              </div>
            </div>
          </div>
          
          <div className={`rounded-xl p-6 border transition-colors ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                darkMode ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-600'
              }`}>
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Solved Problems</p>
                <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stats.solvedProblems}
                </p>
              </div>
            </div>
          </div>
          
          <div className={`rounded-xl p-6 border transition-colors ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                darkMode ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-600'
              }`}>
                <Check className="w-6 h-6" />
              </div>
              <div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completion</p>
                <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stats.completionPercentage}%
                </p>
              </div>
            </div>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${stats.completionPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className={`rounded-xl p-6 border mb-8 transition-colors ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`} />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
              />
            </div>
            
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value as 'all' | 'LeetCode' | 'GFG')}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
            >
              <option value="all">All Platforms</option>
              <option value="LeetCode">LeetCode</option>
              <option value="GFG">GeeksforGeeks</option>
            </select>
            
            <select
              value={completedFilter}
              onChange={(e) => setCompletedFilter(e.target.value as 'all' | 'completed' | 'pending')}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                  : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50`}
            >
              <option value="all">All Problems</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
            
            <button
              onClick={() => {
                setSearchTerm('');
                setPlatformFilter('all');
                setCompletedFilter('all');
              }}
              className={`px-4 py-2 rounded-lg border transition-colors ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
                  : 'bg-gray-50 border-gray-300 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Filter className="w-4 h-4 inline mr-2" />
              Clear Filters
            </button>
          </div>
        </div>

        {/* Topics and Problems */}
        <div className="space-y-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.title}
              className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
              }`}
            >
              {/* Topic Header */}
              <button
                onClick={() => toggleTopic(topic.title)}
                className={`w-full px-6 py-4 flex items-center justify-between transition-colors ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`transition-transform duration-200 ${
                    expandedTopics.has(topic.title) ? 'rotate-90' : ''
                  }`}>
                    <ChevronRight className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                  </div>
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {topic.title}
                  </h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {topic.problems.length} problems
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {topic.problems.filter(p => p.completed).length}/{topic.problems.length} solved
                  </span>
                </div>
              </button>

              {/* Problems Table */}
              {expandedTopics.has(topic.title) && (
                <div className={`border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className={darkMode ? 'bg-gray-700' : 'bg-gray-50'}>
                        <tr>
                          <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            Status
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            Problem Name
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            Platform
                          </th>
                          <th className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? 'text-gray-300' : 'text-gray-500'
                          }`}>
                            Practice
                          </th>
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                        {topic.problems.map((problem) => (
                          <tr key={problem.name} className={`transition-colors ${
                            darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                          }`}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button
                                onClick={() => toggleProblemCompletion(topic.title, problem.name)}
                                className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                                  problem.completed
                                    ? 'bg-blue-500 border-blue-500'
                                    : darkMode 
                                      ? 'border-gray-600 hover:border-gray-500' 
                                      : 'border-gray-300 hover:border-gray-400'
                                }`}
                              >
                                {problem.completed && <Check className="w-3 h-3 text-white" />}
                              </button>
                            </td>
                            <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                              problem.completed 
                                ? darkMode ? 'text-green-400' : 'text-green-600'
                                : darkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {problem.name}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPlatformColor(problem.platform)}`}>
                                {problem.platform}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <a
                                href={problem.practiceLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-flex items-center space-x-1 px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                                  darkMode
                                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                                    : 'bg-blue-500 text-white hover:bg-blue-600'
                                }`}
                              >
                                <span>Solve</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className={`text-center py-12 rounded-xl border ${
            darkMode ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-white border-gray-200 text-gray-500'
          }`}>
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No problems found</p>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DSASheet;
