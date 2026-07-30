import { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Check, 
  ExternalLink, 
  ChevronRight
} from 'lucide-react';

const companyList = [
  'Google', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 
  'Uber', 'Adobe', 'Apple', 'Bloomberg', 'Goldman Sachs', 
  'PayPal', 'Flipkart'
];

const topics = [
  'Basics', 'Arrays', 'Binary Search', 'Linked List', 'Stack & Queue',
  'Recursion & Backtracking', 'Bit Manipulation', 'Sliding Window', 'Heap',
  'Greedy', 'Binary Trees', 'Binary Search Trees', 'Graphs', 
  'Dynamic Programming', 'Tries', 'Strings'
];

// Comprehensive problem dataset based on your provided list
const comprehensiveProblems = [
  // Arrays & Basics
  { 
    id: '1', 
    name: 'Two Sum', 
    topic: 'Arrays', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/two-sum/',
    completed: false 
  },
  { 
    id: '2', 
    name: '3 Sum', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/3sum/',
    completed: false 
  },
  { 
    id: '3', 
    name: '4 Sum', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Facebook', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/4sum/',
    completed: false 
  },
  { 
    id: '4', 
    name: 'Kadane\'s Algorithm', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Microsoft', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/maximum-subarray/',
    completed: false 
  },
  { 
    id: '5', 
    name: 'Maximum Product Subarray', 
    topic: 'Arrays', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/maximum-product-subarray/',
    completed: false 
  },
  { 
    id: '6', 
    name: 'Merge Two Sorted Arrays Without Extra Space', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Microsoft', 'Amazon'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/merge-two-sorted-arrays5135/1',
    completed: false 
  },
  { 
    id: '7', 
    name: 'Longest Subarray with Sum K', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Flipkart'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1',
    completed: false 
  },
  { 
    id: '8', 
    name: 'Count Subarrays with Given Sum', 
    topic: 'Arrays', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/subarray-sum-equals-k/',
    completed: false 
  },
  { 
    id: '9', 
    name: 'Count Subarrays with XOR K', 
    topic: 'Arrays', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/count-subarray-with-given-xor/1',
    completed: false 
  },
  
  // Binary Search
  { 
    id: '10', 
    name: 'Lower Bound', 
    topic: 'Binary Search', 
    difficulty: 'Easy', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/implement-lower-bound/1',
    completed: false 
  },
  { 
    id: '11', 
    name: 'Upper Bound', 
    topic: 'Binary Search', 
    difficulty: 'Easy', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/implement-upper-bound/1',
    completed: false 
  },
  { 
    id: '12', 
    name: 'Search in Rotated Sorted Array II', 
    topic: 'Binary Search', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/',
    completed: false 
  },
  { 
    id: '13', 
    name: 'Find Minimum in Rotated Sorted Array', 
    topic: 'Binary Search', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/',
    completed: false 
  },
  { 
    id: '14', 
    name: 'Find the Smallest Divisor', 
    topic: 'Binary Search', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/',
    completed: false 
  },
  { 
    id: '15', 
    name: 'Koko Eating Bananas', 
    topic: 'Binary Search', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/koko-eating-bananas/',
    completed: false 
  },
  { 
    id: '16', 
    name: 'Minimum Days to Make M Bouquets', 
    topic: 'Binary Search', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Microsoft', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/',
    completed: false 
  },
  { 
    id: '17', 
    name: 'Aggressive Cows', 
    topic: 'Binary Search', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Flipkart'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/aggressive-cows/1',
    completed: false 
  },
  { 
    id: '18', 
    name: 'Book Allocation Problem', 
    topic: 'Binary Search', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Microsoft', 'Amazon'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1',
    completed: false 
  },
  { 
    id: '19', 
    name: 'Median of Two Sorted Arrays', 
    topic: 'Binary Search', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
    completed: false 
  },

  // Linked List
  { 
    id: '20', 
    name: 'Reverse Linked List', 
    topic: 'Linked List', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/reverse-linked-list/',
    completed: false 
  },
  { 
    id: '21', 
    name: 'Palindrome Linked List', 
    topic: 'Linked List', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/palindrome-linked-list/',
    completed: false 
  },
  { 
    id: '22', 
    name: 'Detect Cycle II (Starting Point)', 
    topic: 'Linked List', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/linked-list-cycle-ii/',
    completed: false 
  },
  { 
    id: '23', 
    name: 'Length of Loop', 
    topic: 'Linked List', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/find-length-of-loop/1',
    completed: false 
  },
  { 
    id: '24', 
    name: 'Reverse Nodes in K Group', 
    topic: 'Linked List', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/reverse-nodes-in-k-group/',
    completed: false 
  },
  { 
    id: '25', 
    name: 'Flatten Linked List', 
    topic: 'Linked List', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1',
    completed: false 
  },
  { 
    id: '26', 
    name: 'Sort Linked List', 
    topic: 'Linked List', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/sort-list/',
    completed: false 
  },

  // Stack & Queue
  { 
    id: '27', 
    name: 'Next Greater Element II', 
    topic: 'Stack & Queue', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/next-greater-element-ii/',
    completed: false 
  },
  { 
    id: '28', 
    name: 'Asteroid Collision', 
    topic: 'Stack & Queue', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/asteroid-collision/',
    completed: false 
  },
  { 
    id: '29', 
    name: 'Sum of Subarray Minimums', 
    topic: 'Stack & Queue', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/sum-of-subarray-minimums/',
    completed: false 
  },
  { 
    id: '30', 
    name: 'Sum of Subarray Ranges', 
    topic: 'Stack & Queue', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/sum-of-subarray-ranges/',
    completed: false 
  },
  { 
    id: '31', 
    name: 'Remove K Digits', 
    topic: 'Stack & Queue', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/remove-k-digits/',
    completed: false 
  },
  { 
    id: '32', 
    name: 'Min Stack', 
    topic: 'Stack & Queue', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/min-stack/',
    completed: false 
  },
  { 
    id: '33', 
    name: 'Sliding Window Maximum', 
    topic: 'Stack & Queue', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/sliding-window-maximum/',
    completed: false 
  },
  { 
    id: '34', 
    name: 'Trapping Rain Water', 
    topic: 'Stack & Queue', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/trapping-rain-water/',
    completed: false 
  },
  { 
    id: '35', 
    name: 'Largest Rectangle in Histogram', 
    topic: 'Stack & Queue', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
    completed: false 
  },
  { 
    id: '36', 
    name: 'LRU Cache', 
    topic: 'Stack & Queue', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/lru-cache/',
    completed: false 
  },

  // Heap
  { 
    id: '37', 
    name: 'Heap Sort', 
    topic: 'Heap', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Microsoft', 'Amazon'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/heap-sort/1',
    completed: false 
  },
  { 
    id: '38', 
    name: 'Kth Largest Element', 
    topic: 'Heap', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/kth-largest-element-in-an-array/',
    completed: false 
  },
  { 
    id: '39', 
    name: 'Kth Largest in Stream', 
    topic: 'Heap', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/',
    completed: false 
  },

  // Binary Trees
  { 
    id: '40', 
    name: 'Preorder Traversal', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/binary-tree-preorder-traversal/',
    completed: false 
  },
  { 
    id: '41', 
    name: 'Inorder Traversal', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/binary-tree-inorder-traversal/',
    completed: false 
  },
  { 
    id: '42', 
    name: 'Postorder Traversal', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/binary-tree-postorder-traversal/',
    completed: false 
  },
  { 
    id: '43', 
    name: 'Level Order Traversal', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/binary-tree-level-order-traversal/',
    completed: false 
  },
  { 
    id: '44', 
    name: 'Maximum Depth', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    completed: false 
  },
  { 
    id: '45', 
    name: 'Diameter of Binary Tree', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/diameter-of-binary-tree/',
    completed: false 
  },
  { 
    id: '46', 
    name: 'Maximum Path Sum', 
    topic: 'Binary Trees', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
    completed: false 
  },
  { 
    id: '47', 
    name: 'Symmetric Tree', 
    topic: 'Binary Trees', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/symmetric-tree/',
    completed: false 
  },
  { 
    id: '48', 
    name: 'LCA in Binary Tree', 
    topic: 'Binary Trees', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/',
    completed: false 
  },
  { 
    id: '49', 
    name: 'Maximum Width', 
    topic: 'Binary Trees', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/maximum-width-of-binary-tree/',
    completed: false 
  },

  // Graphs
  { 
    id: '50', 
    name: 'Graph Traversal (BFS / DFS)', 
    topic: 'Graphs', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1',
    completed: false 
  },
  { 
    id: '51', 
    name: 'Number of Islands', 
    topic: 'Graphs', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/number-of-islands/',
    completed: false 
  },
  { 
    id: '52', 
    name: 'Flood Fill', 
    topic: 'Graphs', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/flood-fill/',
    completed: false 
  },
  { 
    id: '53', 
    name: 'Rotting Oranges', 
    topic: 'Graphs', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/rotting-oranges/',
    completed: false 
  },
  { 
    id: '54', 
    name: 'Surrounded Regions', 
    topic: 'Graphs', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/surrounded-regions/',
    completed: false 
  },
  { 
    id: '55', 
    name: 'Course Schedule', 
    topic: 'Graphs', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/course-schedule/',
    completed: false 
  },
  { 
    id: '56', 
    name: 'Course Schedule II', 
    topic: 'Graphs', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/course-schedule-ii/',
    completed: false 
  },

  // Dynamic Programming
  { 
    id: '57', 
    name: 'Climbing Stairs', 
    topic: 'Dynamic Programming', 
    difficulty: 'Easy', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/climbing-stairs/',
    completed: false 
  },
  { 
    id: '58', 
    name: 'Frog Jump', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/geek-jump/1',
    completed: false 
  },
  { 
    id: '59', 
    name: 'Maximum Sum Non Adjacent', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/stickler-theif/1',
    completed: false 
  },
  { 
    id: '60', 
    name: 'House Robber', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/house-robber/',
    completed: false 
  },
  { 
    id: '61', 
    name: 'Ninja Training', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/geeks-training/1',
    completed: false 
  },
  { 
    id: '62', 
    name: 'Best Time to Buy and Sell Stock', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft', 'Google'], 
    practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    completed: false 
  },
  { 
    id: '63', 
    name: 'Best Time to Buy and Sell Stock II', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/',
    completed: false 
  },
  { 
    id: '64', 
    name: 'Best Time to Buy and Sell Stock III', 
    topic: 'Dynamic Programming', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/',
    completed: false 
  },
  { 
    id: '65', 
    name: 'Best Time to Buy and Sell Stock IV', 
    topic: 'Dynamic Programming', 
    difficulty: 'Hard', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/',
    completed: false 
  },
  { 
    id: '66', 
    name: 'Best Time to Buy and Sell Stock with Transaction Fee', 
    topic: 'Dynamic Programming', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/',
    completed: false 
  },

  // Strings & Tries
  { 
    id: '67', 
    name: 'Rabin Karp', 
    topic: 'Strings & Tries', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/search-pattern-rabin-karp-algorithm/1',
    completed: false 
  },
  { 
    id: '68', 
    name: 'KMP Algorithm', 
    topic: 'Strings & Tries', 
    difficulty: 'Hard', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/search-pattern0205/1',
    completed: false 
  },
  { 
    id: '69', 
    name: 'Longest Word With All Prefixes', 
    topic: 'Strings & Tries', 
    difficulty: 'Medium', 
    platform: 'GeeksforGeeks', 
    companyTags: ['Amazon', 'Microsoft'], 
    practiceLink: 'https://www.geeksforgeeks.org/problems/longest-word-with-all-prefixes/1',
    completed: false 
  },
  { 
    id: '70', 
    name: 'Maximum XOR With Element', 
    topic: 'Strings & Tries', 
    difficulty: 'Medium', 
    platform: 'LeetCode', 
    companyTags: ['Google', 'Amazon'], 
    practiceLink: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/',
    completed: false 
  }
];

function DSASheet() {
  const [problems, setProblems] = useState(comprehensiveProblems);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('dsaSheetProgress');
    if (savedProgress) {
      const parsedProgress = JSON.parse(savedProgress);
      setProblems(prevProblems => 
        prevProblems.map(problem => ({
          ...problem,
          completed: parsedProgress[problem.id] || false
        }))
      );
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    const progressMap = problems.reduce((acc, problem) => {
      acc[problem.id] = problem.completed;
      return acc;
    }, {} as Record<string, boolean>);
    localStorage.setItem('dsaSheetProgress', JSON.stringify(progressMap));
  }, [problems]);

  // Filter problems
  const filteredProblems = useMemo(() => {
    return problems.filter(problem => {
      const matchesSearch = problem.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTopic = selectedTopic === 'All' || problem.topic === selectedTopic;
      const matchesDifficulty = selectedDifficulty === 'All' || problem.difficulty === selectedDifficulty;
      const matchesCompany = selectedCompany === 'All' || problem.companyTags.includes(selectedCompany);
      
      return matchesSearch && matchesTopic && matchesDifficulty && matchesCompany;
    });
  }, [problems, searchTerm, selectedTopic, selectedDifficulty, selectedCompany]);

  // Group problems by topic
  const problemsByTopic = useMemo(() => {
    const grouped: Record<string, typeof problems> = {};
    filteredProblems.forEach(problem => {
      if (!grouped[problem.topic]) {
        grouped[problem.topic] = [];
      }
      grouped[problem.topic].push(problem);
    });
    return grouped;
  }, [filteredProblems]);

  // Calculate progress statistics
  const stats = useMemo(() => {
    const total = problems.length;
    const solved = problems.filter(p => p.completed).length;
    const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;
    
    return { total, solved, percentage };
  }, [problems]);

  const toggleProblemCompletion = (problemId: string) => {
    setProblems(prevProblems => 
      prevProblems.map(problem =>
        problem.id === problemId
          ? { ...problem, completed: !problem.completed }
          : problem
      )
    );
  };

  const toggleTopic = (topic: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topic)) {
      newExpanded.delete(topic);
    } else {
      newExpanded.add(topic);
    }
    setExpandedTopics(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-700';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'LeetCode': return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700';
      case 'GeeksforGeeks': return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700';
      default: return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                DSA Sheet
              </h1>
              <p className="text-gray-600 dark:text-gray-300">
                Master Data Structures and Algorithms with 180+ curated problems
              </p>
            </div>
            
            {/* Progress Stats */}
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.total}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.solved}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Solved</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.percentage}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Complete</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search problems..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Topic Filter */}
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Topics</option>
              {topics.map(topic => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            {/* Company Filter */}
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Companies</option>
              {companyList.map(company => (
                <option key={company} value={company}>{company}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Problems List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {Object.entries(problemsByTopic).map(([topic, topicProblems]) => (
          <div key={topic} className="mb-8">
            {/* Topic Header */}
            <button
              onClick={() => toggleTopic(topic)}
              className="w-full flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className={`transform transition-transform ${expandedTopics.has(topic) ? 'rotate-90' : ''}`}>
                  <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{topic}</h3>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {topicProblems.length} problems
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {topicProblems.filter(p => p.completed).length}/{topicProblems.length} solved
                </span>
              </div>
            </button>

            {/* Topic Progress Bar */}
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${topicProblems.length > 0 ? (topicProblems.filter(p => p.completed).length / topicProblems.length) * 100 : 0}%` 
                }}
              />
            </div>

            {/* Problems Table */}
            {expandedTopics.has(topic) && (
              <div className="mt-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Problem
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Difficulty
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Platform
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Companies
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Practice
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {topicProblems.map((problem) => (
                        <tr key={problem.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => toggleProblemCompletion(problem.id)}
                              className={`w-5 h-5 rounded border-2 transition-all duration-200 ${
                                problem.completed
                                  ? 'bg-blue-500 border-blue-500'
                                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                              }`}
                            >
                              {problem.completed && <Check className="w-3 h-3 text-white" />}
                            </button>
                          </td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                            problem.completed 
                              ? 'text-green-600 dark:text-green-400' 
                              : 'text-gray-900 dark:text-white'
                          }`}>
                            {problem.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
                              {problem.difficulty}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPlatformColor(problem.platform)}`}>
                              {problem.platform}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {problem.companyTags.map((company, index) => (
                                <span 
                                  key={index}
                                  className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                                >
                                  {company}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <a
                              href={problem.practiceLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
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

        {Object.keys(problemsByTopic).length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No problems found</p>
              <p>Try adjusting your search or filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DSASheet;
