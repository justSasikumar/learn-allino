import { useState } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Problem {
  name: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  companies: string[];
  leetcodeUrl?: string;
}

interface ProblemSection {
  title: string;
  problems: Problem[];
}

const problemSections: ProblemSection[] = [
  {
    title: "Sorting & Arrays I",
    problems: [
      { name: "Merge Sorting", difficulty: "Medium", companies: ["Amazon", "Microsoft", "Google"] },
      { name: "Quick Sorting", difficulty: "Medium", companies: ["Facebook", "Apple", "Netflix"] },
      { name: "Longest Consecutive Sequence in an Array", difficulty: "Easy", companies: ["Google", "Microsoft"] },
      { name: "Print the Matrix in Spiral Manner", difficulty: "Medium", companies: ["Amazon", "Oracle"] },
      { name: "Kadane's Algorithm", difficulty: "Easy", companies: ["Facebook", "Google", "Apple"] }
    ]
  },
  {
    title: "Arrays II",
    problems: [
      { name: "Pascal's Triangle III", difficulty: "Easy", companies: ["Microsoft", "IBM"] },
      { name: "Rotate Matrix by 90 Degrees", difficulty: "Medium", companies: ["Amazon", "Google"] },
      { name: "Two Sum", difficulty: "Easy", companies: ["Facebook", "Amazon", "Google"] },
      { name: "3 Sum", difficulty: "Medium", companies: ["Microsoft", "Apple"] },
      { name: "4 Sum", difficulty: "Medium", companies: ["Netflix", "Oracle"] }
    ]
  },
  {
    title: "Arrays III",
    problems: [
      { name: "Majority Element-I", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Majority Element-II", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Find the repeating and missing number", difficulty: "Easy", companies: ["Apple", "IBM"] },
      { name: "Count Inversions", difficulty: "Hard", companies: ["Microsoft", "Amazon"] },
      { name: "Reverse Pairs", difficulty: "Hard", companies: ["Google", "Netflix"] }
    ]
  },
  {
    title: "Arrays IV & Hashing",
    problems: [
      { name: "Maximum Product Subarray in an Array", difficulty: "Medium", companies: ["Facebook", "Amazon"] },
      { name: "Merge two sorted arrays without extra space", difficulty: "Hard", companies: ["Microsoft", "Google"] },
      { name: "Longest subarray with sum K", difficulty: "Medium", companies: ["Apple", "Netflix"] },
      { name: "Count subarrays with given sum", difficulty: "Easy", companies: ["Amazon", "Oracle"] },
      { name: "Count subarrays with given xor K", difficulty: "Medium", companies: ["Google", "Microsoft"] }
    ]
  },
  {
    title: "Binary Search I",
    problems: [
      { name: "Lower Bound", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Upper Bound", difficulty: "Easy", companies: ["Google", "Facebook"] },
      { name: "Search in rotated sorted array-II", difficulty: "Medium", companies: ["Apple", "Netflix"] },
      { name: "Find minimum in Rotated Sorted Array", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Find the smallest divisor", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Binary Search II",
    problems: [
      { name: "Koko eating bananas", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Minimum days to make M bouquets", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Aggressive Cows", difficulty: "Hard", companies: ["Amazon", "Netflix"] },
      { name: "Book Allocation Problem", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Median of 2 sorted arrays", difficulty: "Hard", companies: ["Facebook", "Google", "Amazon"] }
    ]
  },
  {
    title: "Binary Search III",
    problems: [
      { name: "Find row with maximum 1's", difficulty: "Easy", companies: ["Apple", "IBM"] },
      { name: "Search in a 2D matrix", difficulty: "Medium", companies: ["Microsoft", "Google"] },
      { name: "Search in 2D matrix - II", difficulty: "Medium", companies: ["Amazon", "Facebook"] },
      { name: "Find peak element", difficulty: "Easy", companies: ["Netflix", "Oracle"] },
      { name: "Matrix Median", difficulty: "Hard", companies: ["Google", "Microsoft"] }
    ]
  },
  {
    title: "Recursion I",
    problems: [
      { name: "Power Set", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Check if there exists a subsequence with sum K", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Combination Sum", difficulty: "Medium", companies: ["Apple", "Netflix"] },
      { name: "Combination Sum II", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Combination Sum III", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Recursion II",
    problems: [
      { name: "Palindrome partitioning", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "N Queen", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Rat in a Maze", difficulty: "Medium", companies: ["Amazon", "Netflix"] },
      { name: "M Coloring Problem", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Sudoku Solver", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Linked List I",
    problems: [
      { name: "Segregate odd and even nodes in Linked List", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Sort a Linked List of 0's 1's and 2's", difficulty: "Easy", companies: ["Google", "Facebook"] },
      { name: "Find the intersection point of Y LL", difficulty: "Easy", companies: ["Apple", "Netflix"] },
      { name: "Reverse a LL", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Check if LL is palindrome or not", difficulty: "Easy", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Linked List II",
    problems: [
      { name: "Find the starting point in LL", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Length of loop in LL", difficulty: "Easy", companies: ["Google", "Apple"] },
      { name: "Reverse LL in group of given size K", difficulty: "Hard", companies: ["Amazon", "Netflix"] },
      { name: "Flattening of LL", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Sort LL", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Linked List III & Bit Manipulation",
    problems: [
      { name: "Clone a LL with random and next pointer", difficulty: "Hard", companies: ["Amazon", "Microsoft"] },
      { name: "Delete the middle node in LL", difficulty: "Easy", companies: ["Google", "Apple"] },
      { name: "Single Number - II", difficulty: "Medium", companies: ["Facebook", "Netflix"] },
      { name: "Single Number - III", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "XOR of numbers in a given range", difficulty: "Easy", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Greedy Algorithms",
    problems: [
      { name: "N meetings in one room", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Non-overlapping Intervals", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Minimum number of platforms required for a railway", difficulty: "Medium", companies: ["Apple", "Netflix"] },
      { name: "Valid Paranthesis Checker", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Candy", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Sliding Window I",
    problems: [
      { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Max Consecutive Ones III", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Longest Substring With At Most K Distinct Characters", difficulty: "Hard", companies: ["Apple", "Netflix"] },
      { name: "Longest Repeating Character Replacement", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Fruit Into Baskets", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Sliding Window II",
    problems: [
      { name: "Maximum Points You Can Obtain from Cards", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Minimum Window Substring", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Number of Substrings Containing All Three Characters", difficulty: "Medium", companies: ["Amazon", "Netflix"] },
      { name: "Binary Subarrays With Sum", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Count number of Nice subarrays", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Stack and Queue I",
    problems: [
      { name: "Next Greater Element - 2", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Asteroid Collision", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Sum of Subarray Minimums", difficulty: "Hard", companies: ["Apple", "Netflix"] },
      { name: "Sum of Subarray Ranges", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Remove K Digits", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Stack and Queue II",
    problems: [
      { name: "Implement Min Stack", difficulty: "Easy", companies: ["Facebook", "Microsoft"] },
      { name: "Sliding Window Maximum", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Trapping Rainwater", difficulty: "Hard", companies: ["Amazon", "Netflix"] },
      { name: "Largest rectangle in a histogram", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "LRU Cache", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Heaps",
    problems: [
      { name: "Heap Sort", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "K-th Largest element in an array", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Kth largest element in a stream of running integers", difficulty: "Easy", companies: ["Apple", "Netflix"] }
    ]
  },
  {
    title: "Binary Tree I",
    problems: [
      { name: "Preorder Traversal", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Inorder Traversal", difficulty: "Easy", companies: ["Google", "Facebook"] },
      { name: "Postorder Traversal", difficulty: "Easy", companies: ["Apple", "Netflix"] },
      { name: "Level Order Traversal", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Maximum Depth in BT", difficulty: "Easy", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Binary Tree II",
    problems: [
      { name: "Diameter of Binary Tree", difficulty: "Easy", companies: ["Facebook", "Microsoft"] },
      { name: "Maximum path sum", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Check for symmetrical BTs", difficulty: "Easy", companies: ["Amazon", "Netflix"] },
      { name: "Boundary Traversal", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Vertical Order Traversal", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Binary Tree III",
    problems: [
      { name: "Top View of BT", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Right/Left View of BT", difficulty: "Easy", companies: ["Google", "Facebook"] },
      { name: "Print root to leaf path in BT", difficulty: "Easy", companies: ["Apple", "Netflix"] },
      { name: "LCA in BT", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Maximum Width of BT", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Binary Tree IV",
    problems: [
      { name: "Minimum time taken to burn the BT from a given Node", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Count total nodes in a complete BT", difficulty: "Easy", companies: ["Google", "Apple"] },
      { name: "Construct a BT from Preorder and Inorder", difficulty: "Medium", companies: ["Amazon", "Netflix"] },
      { name: "Construct a BT from Postorder and Inorder", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Serialize and De-serialize BT", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Binary Tree V and BST I",
    problems: [
      { name: "Morris Inorder Traversal", difficulty: "Hard", companies: ["Amazon", "Microsoft"] },
      { name: "Morris Preorder Traversal", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "LCA in BST", difficulty: "Easy", companies: ["Facebook", "Netflix"] },
      { name: "Kth Smallest and Largest element in BST", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Construct a BST from a preorder traversal", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Binary Search Tree II",
    problems: [
      { name: "BST iterator", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Inorder successor and predecessor in BST", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Two sum in BST", difficulty: "Easy", companies: ["Amazon", "Netflix"] },
      { name: "Correct BST with two nodes swapped", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Largest BST in Binary Tree", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Graph I",
    problems: [
      { name: "Traversal Techniques", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Number of islands", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Flood fill algorithm", difficulty: "Easy", companies: ["Apple", "Netflix"] },
      { name: "Rotten greens", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Surrounded Regions", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Graph II",
    problems: [
      { name: "Number of distinct islands", difficulty: "Hard", companies: ["Facebook", "Microsoft"] },
      { name: "Bipartite graph", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Topological sort or Kahn's algorithm", difficulty: "Medium", companies: ["Amazon", "Netflix"] },
      { name: "Detect a cycle in a directed graph", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Find eventual safe states", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Graph III",
    problems: [
      { name: "Course Schedule I", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Course Schedule II", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Alien Dictionary", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Shortest path in DAG", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Shortest path in undirected graph with unit weights", difficulty: "Easy", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Graph IV",
    problems: [
      { name: "Word ladder I", difficulty: "Hard", companies: ["Facebook", "Microsoft"] },
      { name: "Word ladder II", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Dijkstra's algorithm", difficulty: "Hard", companies: ["Amazon", "Netflix"] },
      { name: "Path with minimum effort", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Cheapest flight within K stops", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Graph V",
    problems: [
      { name: "Number of ways to arrive at destination", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Bellman ford algorithm", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Floyd warshall algorithm", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Find the city with the smallest number of neighbors", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Disjoint Set", difficulty: "Easy", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Graph VI",
    problems: [
      { name: "Find the MST weight", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Number of operations to make network connected", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Number of islands II", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Making a large island", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Kosaraju's algorithm", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Graph VII and Maths",
    problems: [
      { name: "Bridges in graph", difficulty: "Hard", companies: ["Amazon", "Microsoft"] },
      { name: "Articulation point in graph", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Print all primes till N", difficulty: "Easy", companies: ["Facebook", "Netflix"] },
      { name: "Prime factorisation of a Number", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Count primes in range L to R", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming I",
    problems: [
      { name: "Climbing stairs", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Frog jump with K distances", difficulty: "Easy", companies: ["Google", "Facebook"] },
      { name: "Maximum sum of non adjacent elements", difficulty: "Easy", companies: ["Apple", "Netflix"] },
      { name: "House robber", difficulty: "Easy", companies: ["Microsoft", "Oracle"] },
      { name: "Ninja's training", difficulty: "Medium", companies: ["Google", "Amazon"] }
    ]
  },
  {
    title: "Dynamic Programming II",
    problems: [
      { name: "Grid unique paths", difficulty: "Medium", companies: ["Facebook", "Microsoft"] },
      { name: "Unique paths II", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Minimum Falling Path Sum", difficulty: "Medium", companies: ["Amazon", "Netflix"] },
      { name: "Triangle", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Cherry pickup II", difficulty: "Hard", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming III",
    problems: [
      { name: "Best time to buy and sell stock", difficulty: "Easy", companies: ["Amazon", "Microsoft"] },
      { name: "Best time to buy and sell stock II", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Best time to buy and sell stock III", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Best time to buy and sell stock IV", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Best time to buy and sell stock with transaction fees", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming IV",
    problems: [
      { name: "Partition a set into two subsets with minimum absolute sum difference", difficulty: "Hard", companies: ["Amazon", "Microsoft"] },
      { name: "Count subsets with sum K", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Count partitions with given difference", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "0 and 1 Knapsack", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Target sum", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming V",
    problems: [
      { name: "Coin change II", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Unbounded knapsack", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Rod cutting problem", difficulty: "Medium", companies: ["Facebook", "Netflix"] },
      { name: "Minimum coins", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Longest common subsequence", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming VI",
    problems: [
      { name: "Longest common substring", difficulty: "Medium", companies: ["Amazon", "Microsoft"] },
      { name: "Minimum insertions or deletions to convert string A to B", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Shortest common supersequence", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Distinct subsequences", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Edit distance", difficulty: "Medium", companies: ["Google", "Facebook"] }
    ]
  },
  {
    title: "Dynamic Programming VII",
    problems: [
      { name: "Wildcard matching", difficulty: "Hard", companies: ["Amazon", "Microsoft"] },
      { name: "Longest Increasing Subsequence", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Longest String Chain", difficulty: "Medium", companies: ["Facebook", "Netflix"] },
      { name: "Longest Bitonic Subsequence", difficulty: "Medium", companies: ["Microsoft", "Oracle"] },
      { name: "Number of Longest Increasing Subsequences", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Print Longest Increasing Subsequence", difficulty: "Medium", companies: ["Amazon", "Microsoft"] }
    ]
  },
  {
    title: "Dynamic Programming VIII",
    problems: [
      { name: "Contest", difficulty: "Hard", companies: ["Google", "Apple"] },
      { name: "Matrix chain multiplication", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "Burst balloons", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Maximum Rectangles", difficulty: "Hard", companies: ["Google", "Facebook"] },
      { name: "Palindrome partitioning II", difficulty: "Hard", companies: ["Amazon", "Microsoft"] }
    ]
  },
  {
    title: "String and Trie",
    problems: [
      { name: "Rabin Karp Algorithm", difficulty: "Medium", companies: ["Google", "Apple"] },
      { name: "Z function", difficulty: "Hard", companies: ["Facebook", "Netflix"] },
      { name: "KMP Algorithm or LPS array", difficulty: "Hard", companies: ["Microsoft", "Oracle"] },
      { name: "Longest Word with All Prefixes", difficulty: "Medium", companies: ["Google", "Facebook"] },
      { name: "Maximum Xor with an element from an array", difficulty: "Medium", companies: ["Amazon", "Microsoft"] }
    ]
  }
];

function PatternWiseProblems() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (sectionTitle: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionTitle)) {
      newExpanded.delete(sectionTitle);
    } else {
      newExpanded.add(sectionTitle);
    }
    setExpandedSections(newExpanded);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Hard':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getLeetcodeUrl = (problemName: string) => {
    // Generate a reasonable LeetCode URL based on problem name
    const slug = problemName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return `https://leetcode.com/problems/${slug}/`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/dsa-hub" className="flex items-center space-x-2 text-slate-600 hover:text-slate-900">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to DSA Hub</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-slate-600">Pattern Wise Problems</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Pattern Wise Problems
          </h1>
          <p className="text-lg text-slate-600">
            Practice DSA problems grouped by patterns to master problem-solving techniques
          </p>
        </div>
      </section>

      {/* Problem Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {problemSections.map((section) => (
            <div key={section.title} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-slate-900">{section.title}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500">{section.problems.length} problems</span>
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      expandedSections.has(section.title) ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Problems List */}
              {expandedSections.has(section.title) && (
                <div className="border-t border-slate-200">
                  {section.problems.map((problem, index) => (
                    <div
                      key={index}
                      className="px-6 py-4 flex items-center justify-between border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-slate-900 mb-2">{problem.name}</h4>
                        <div className="flex items-center space-x-4">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
                            {problem.difficulty}
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {problem.companies.slice(0, 3).map((company, idx) => (
                              <span key={idx} className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded">
                                {company}
                              </span>
                            ))}
                            {problem.companies.length > 3 && (
                              <span className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded">
                                +{problem.companies.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="ml-4">
                        <a
                          href={getLeetcodeUrl(problem.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                          <span>Solve</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-slate-400 text-sm">
            <p>&copy; 2026 Interview Preparation Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default PatternWiseProblems;
