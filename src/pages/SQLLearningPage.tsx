import { useState, useEffect } from 'react';
import { Database, Check, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

interface Topic {
  id: string;
  name: string;
  completed: boolean;
}

interface Subsection {
  title: string;
  topics: Topic[];
}

interface Section {
  title: string;
  subsections: Subsection[];
}

export default function SQLLearningPage() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [expandedSubsections, setExpandedSubsections] = useState<Set<string>>(new Set());
  const [sections, setSections] = useState<Section[]>([
    {
      title: "Getting Started",
      subsections: [
        {
          title: "Foundational Overview of SQL",
          topics: [
            { id: "intro-sql", name: "Introduction to SQL", completed: false },
            { id: "quiz-intro-sql", name: "Quiz Introduction to SQL", completed: false }
          ]
        },
        {
          title: "Theoretical Breakdown of Databases",
          topics: [
            { id: "why-sql-exists", name: "Why SQL Exists", completed: false },
            { id: "how-databases-work", name: "How Databases Work", completed: false },
            { id: "database-systems", name: "Database Systems", completed: false }
          ]
        },
        {
          title: "SQL Setup Guide",
          topics: [
            { id: "installation-tools", name: "Installation and Tools", completed: false }
          ]
        }
      ]
    },
    {
      title: "Core Foundations",
      subsections: [
        {
          title: "Database Fundamentals",
          topics: [
            { id: "database-table-basics", name: "Database & Table Basics", completed: false },
            { id: "quiz-database-table-basics", name: "Quiz Database Table Basics", completed: false }
          ]
        },
        {
          title: "Breakdown of Table Basics",
          topics: [
            { id: "sql-basics-commands", name: "SQL Basics and Commands", completed: false },
            { id: "working-databases", name: "Working with Databases in SQL", completed: false },
            { id: "sql-data-types", name: "SQL Data Types", completed: false },
            { id: "creating-managing-tables", name: "Creating and Managing Tables in SQL", completed: false },
            { id: "primary-key", name: "Primary Key", completed: false },
            { id: "foreign-key", name: "Foreign Key", completed: false },
            { id: "constraints", name: "Constraints in SQL", completed: false },
            { id: "null-vs-zero", name: "NULL vs 0 vs Empty String", completed: false },
            { id: "ddl-vs-dml", name: "DDL vs DML", completed: false },
            { id: "query-lifecycle", name: "Query Lifecycle", completed: false },
            { id: "indexing", name: "Indexing in SQL", completed: false }
          ]
        }
      ]
    },
    {
      title: "Querying Essentials",
      subsections: [
        {
          title: "Data Retrieval Fundamentals",
          topics: [
            { id: "query-fundamentals", name: "Query Fundamentals", completed: false },
            { id: "quiz-query-fundamentals", name: "Quiz Query Fundamentals", completed: false }
          ]
        },
        {
          title: "Data Selection Protocols",
          topics: [
            { id: "select-from", name: "SELECT and FROM", completed: false },
            { id: "where", name: "WHERE", completed: false },
            { id: "comparison-operators", name: "Comparison Operators", completed: false },
            { id: "logical-operators", name: "Logical Operators", completed: false },
            { id: "arithmetic-operators", name: "Arithmetic Operators", completed: false },
            { id: "order-by-limit", name: "ORDER BY and LIMIT", completed: false },
            { id: "distinct-aliases", name: "DISTINCT and AS (Aliases)", completed: false }
          ]
        }
      ]
    },
    {
      title: "Advanced Filtering Techniques",
      subsections: [
        {
          title: "Filtering Essentials",
          topics: [
            { id: "quiz-filtering-essentials", name: "Quiz Filtering Essentials", completed: false }
          ]
        },
        {
          title: "Conceptual Breakdown of Filters",
          topics: [
            { id: "is-null", name: "IS NULL vs IS NOT NULL", completed: false },
            { id: "in-not-in", name: "IN and NOT IN", completed: false },
            { id: "between", name: "BETWEEN and NOT BETWEEN", completed: false },
            { id: "like", name: "LIKE and NOT LIKE", completed: false }
          ]
        }
      ]
    },
    {
      title: "Aggregation and Analysis",
      subsections: [
        {
          title: "Data Summarization",
          topics: [
            { id: "quiz-data-summarization", name: "Quiz Data Summarization", completed: false }
          ]
        },
        {
          title: "Aggregation Concepts",
          topics: [
            { id: "group-by", name: "GROUP BY", completed: false },
            { id: "min-max-sum-avg", name: "MIN, MAX, SUM, AVG", completed: false },
            { id: "count", name: "COUNT", completed: false },
            { id: "having-clause", name: "HAVING Clause", completed: false }
          ]
        }
      ]
    },
    {
      title: "Functions (Math and Conditional)",
      subsections: [
        {
          title: "Numeric and NULL Functions",
          topics: [
            { id: "round", name: "ROUND()", completed: false },
            { id: "abs", name: "ABS()", completed: false },
            { id: "greatest", name: "GREATEST()", completed: false },
            { id: "least", name: "LEAST()", completed: false },
            { id: "ifnull", name: "IFNULL()", completed: false },
            { id: "coalesce", name: "COALESCE()", completed: false }
          ]
        },
        {
          title: "Case Conditional Logic",
          topics: [
            { id: "case-basics", name: "CASE Basics", completed: false },
            { id: "case-examples", name: "CASE Practical Examples", completed: false },
            { id: "advanced-case", name: "Advanced CASE Usage", completed: false }
          ]
        }
      ]
    },
    {
      title: "String Functions",
      subsections: [
        {
          title: "String Operations",
          topics: [
            { id: "concat", name: "CONCAT and CONCAT_WS", completed: false },
            { id: "lower-upper", name: "LOWER / UPPER", completed: false },
            { id: "trim", name: "TRIM / LTRIM / RTRIM", completed: false },
            { id: "length", name: "LENGTH vs CHAR_LENGTH", completed: false },
            { id: "left-right-substring", name: "LEFT / RIGHT / SUBSTRING", completed: false },
            { id: "locate-instr", name: "LOCATE / INSTR", completed: false },
            { id: "replace", name: "REPLACE", completed: false },
            { id: "pattern-matching", name: "Pattern Matching with LIKE", completed: false }
          ]
        }
      ]
    },
    {
      title: "Data Modification",
      subsections: [
        {
          title: "CRUD Operations",
          topics: [
            { id: "insert", name: "INSERT", completed: false },
            { id: "upsert", name: "UPSERT", completed: false },
            { id: "update", name: "UPDATE", completed: false },
            { id: "delete", name: "DELETE", completed: false },
            { id: "alter", name: "ALTER", completed: false },
            { id: "truncate", name: "TRUNCATE", completed: false },
            { id: "delete-vs-truncate", name: "DELETE vs TRUNCATE vs DROP", completed: false }
          ]
        }
      ]
    },
    {
      title: "Set Operations",
      subsections: [
        {
          title: "Set Theory in SQL",
          topics: [
            { id: "union", name: "UNION", completed: false },
            { id: "union-all", name: "UNION ALL", completed: false },
            { id: "union-difference", name: "Difference Between UNION and UNION ALL", completed: false },
            { id: "intersection", name: "INTERSECTION", completed: false }
          ]
        }
      ]
    },
    {
      title: "SQL Joins",
      subsections: [
        {
          title: "Join Types",
          topics: [
            { id: "inner-join", name: "INNER JOIN", completed: false },
            { id: "left-join", name: "LEFT JOIN", completed: false },
            { id: "right-join", name: "RIGHT JOIN", completed: false },
            { id: "full-outer-join", name: "FULL OUTER JOIN", completed: false },
            { id: "cross-join", name: "CROSS JOIN", completed: false },
            { id: "self-join", name: "SELF JOIN", completed: false },
            { id: "natural-join", name: "NATURAL JOIN", completed: false },
            { id: "on-vs-where", name: "ON vs WHERE", completed: false }
          ]
        }
      ]
    },
    {
      title: "Transactions and Access Control",
      subsections: [
        {
          title: "Security and Transactions",
          topics: [
            { id: "grants", name: "GRANTS", completed: false },
            { id: "grant-all", name: "GRANT ALL and WITH GRANT OPTION", completed: false },
            { id: "alter-user", name: "ALTER USER", completed: false },
            { id: "revoke", name: "REVOKE", completed: false },
            { id: "commit", name: "Commit", completed: false },
            { id: "rollback", name: "Rollback", completed: false },
            { id: "savepoint", name: "Savepoint", completed: false },
            { id: "deadlocks", name: "Deadlocks", completed: false }
          ]
        }
      ]
    },
    {
      title: "Subqueries",
      subsections: [
        {
          title: "Nested Queries",
          topics: [
            { id: "intro-subqueries", name: "Introduction to Subqueries", completed: false },
            { id: "exists-not-exists", name: "EXISTS and NOT EXISTS", completed: false },
            { id: "correlated-subqueries", name: "Correlated Subqueries", completed: false }
          ]
        }
      ]
    },
    {
      title: "CTEs and Temporary Structures",
      subsections: [
        {
          title: "Common Table Expressions",
          topics: [
            { id: "with-as-cte", name: "WITH and AS (CTE)", completed: false },
            { id: "non-recursive-cte", name: "Non-Recursive CTE", completed: false },
            { id: "recursive-cte", name: "Recursive CTE", completed: false }
          ]
        }
      ]
    },
    {
      title: "Dates and Time",
      subsections: [
        {
          title: "Date Functions",
          topics: [
            { id: "date-functions", name: "YEAR(), MONTH(), DAY()", completed: false },
            { id: "time-functions", name: "HOUR(), MINUTE(), SECOND()", completed: false },
            { id: "date-filtering", name: "Date Filtering", completed: false },
            { id: "date-differences", name: "Date Differences", completed: false },
            { id: "current-date-time", name: "Current Date and Time", completed: false }
          ]
        }
      ]
    },
    {
      title: "Window Functions",
      subsections: [
        {
          title: "Advanced Analytics",
          topics: [
            { id: "over-clause", name: "OVER clause", completed: false },
            { id: "partition-by", name: "PARTITION BY", completed: false },
            { id: "order-by-window", name: "ORDER BY", completed: false },
            { id: "ranking-functions", name: "Ranking Functions", completed: false },
            { id: "offset-functions", name: "Offset Functions", completed: false },
            { id: "window-frames", name: "Window Frames", completed: false }
          ]
        }
      ]
    },
    {
      title: "Database Design",
      subsections: [
        {
          title: "Design Principles",
          topics: [
            { id: "schema-design", name: "Schema Design", completed: false },
            { id: "entity-attributes", name: "Entity and Attributes", completed: false },
            { id: "relationships", name: "Relationships", completed: false },
            { id: "keys-design", name: "Keys", completed: false },
            { id: "normalization", name: "Normalization", completed: false }
          ]
        }
      ]
    },
    {
      title: "Query Performance",
      subsections: [
        {
          title: "Optimization",
          topics: [
            { id: "query-optimization", name: "Query Optimization", completed: false },
            { id: "explain", name: "EXPLAIN", completed: false },
            { id: "debugging-queries", name: "Debugging Queries", completed: false },
            { id: "performance-tuning", name: "Performance Tuning", completed: false }
          ]
        }
      ]
    },
    {
      title: "Practical Data Engineering",
      subsections: [
        {
          title: "Real-world Patterns",
          topics: [
            { id: "deduplication", name: "Deduplication Patterns", completed: false },
            { id: "sessionization", name: "Sessionization", completed: false },
            { id: "funnels-retention", name: "Funnels and Retention", completed: false },
            { id: "data-shaping", name: "Data Shaping", completed: false }
          ]
        }
      ]
    },
    {
      title: "Data Warehousing",
      subsections: [
        {
          title: "Warehouse Concepts",
          topics: [
            { id: "star-schema", name: "Star Schema", completed: false },
            { id: "slowly-changing-dimensions", name: "Slowly Changing Dimensions", completed: false }
          ]
        }
      ]
    },
    {
      title: "ETL and Pipelines",
      subsections: [
        {
          title: "Data Engineering",
          topics: [
            { id: "staging-pipelines", name: "Staging Pipelines", completed: false },
            { id: "incremental-loads", name: "Incremental Loads", completed: false },
            { id: "watermarks", name: "Watermarks", completed: false },
            { id: "upsert-merge-patterns", name: "UPSERT and Merge Patterns", completed: false },
            { id: "data-quality", name: "Data Quality", completed: false }
          ]
        }
      ]
    },
    {
      title: "JSON in SQL",
      subsections: [
        {
          title: "JSON Processing",
          topics: [
            { id: "json-queries", name: "JSON Queries", completed: false },
            { id: "json-processing", name: "JSON Processing", completed: false }
          ]
        }
      ]
    },
    {
      title: "Projects",
      subsections: [
        {
          title: "Hands-on Projects",
          topics: [
            { id: "ecommerce-analytics", name: "E-commerce Analytics Warehouse", completed: false },
            { id: "clickstream-sessionization", name: "Clickstream Sessionization", completed: false },
            { id: "fintech-wallet", name: "Fintech Wallet System", completed: false },
            { id: "data-pipeline-capstone", name: "Data Pipeline Capstone", completed: false }
          ]
        }
      ]
    },
    {
      title: "Scaling and Production",
      subsections: [
        {
          title: "Production Systems",
          topics: [
            { id: "index-strategy", name: "Index Strategy", completed: false },
            { id: "query-plans", name: "Query Plans", completed: false },
            { id: "sharding", name: "Sharding", completed: false },
            { id: "partitioning", name: "Partitioning", completed: false },
            { id: "distributed-ids", name: "Distributed IDs", completed: false }
          ]
        }
      ]
    },
    {
      title: "Case Studies",
      subsections: [
        {
          title: "Real-world Implementations",
          topics: [
            { id: "uber-lakehouse", name: "Uber Lakehouse Architecture", completed: false },
            { id: "github-migrations", name: "GitHub Zero Downtime Migrations", completed: false },
            { id: "instagram-distributed-ids", name: "Instagram Distributed IDs", completed: false },
            { id: "pinterest-sharding", name: "Pinterest Sharding", completed: false },
            { id: "linkedin-pinot", name: "LinkedIn Pinot", completed: false },
            { id: "doordash-platform", name: "DoorDash Data Platform", completed: false }
          ]
        }
      ]
    }
  ]);

  // Load progress from localStorage on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('sql-learning-progress');
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress);
        setSections(parsedProgress);
      } catch (error) {
        console.error('Error loading SQL progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('sql-learning-progress', JSON.stringify(sections));
  }, [sections]);

  const toggleSection = (sectionTitle: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionTitle)) {
      newExpanded.delete(sectionTitle);
    } else {
      newExpanded.add(sectionTitle);
    }
    setExpandedSections(newExpanded);
  };

  const toggleSubsection = (subsectionId: string) => {
    const newExpanded = new Set(expandedSubsections);
    if (newExpanded.has(subsectionId)) {
      newExpanded.delete(subsectionId);
    } else {
      newExpanded.add(subsectionId);
    }
    setExpandedSubsections(newExpanded);
  };

  const toggleTopic = (sectionIndex: number, subsectionIndex: number, topicId: string) => {
    const newSections = [...sections];
    const topicIndex = newSections[sectionIndex].subsections[subsectionIndex].topics.findIndex(t => t.id === topicId);
    if (topicIndex !== -1) {
      newSections[sectionIndex].subsections[subsectionIndex].topics[topicIndex].completed = !newSections[sectionIndex].subsections[subsectionIndex].topics[topicIndex].completed;
      setSections(newSections);
    }
  };

  const getTotalTopics = () => {
    return sections.reduce((total, section) => 
      total + section.subsections.reduce((subTotal, subsection) => 
        subTotal + subsection.topics.length, 0), 0
    );
  };

  const getCompletedTopics = () => {
    return sections.reduce((total, section) => 
      total + section.subsections.reduce((subTotal, subsection) => 
        subTotal + subsection.topics.filter(topic => topic.completed).length, 0), 0
    );
  };

  const getProgressPercentage = () => {
    const total = getTotalTopics();
    const completed = getCompletedTopics();
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const totalTopics = getTotalTopics();
  const completedTopics = getCompletedTopics();
  const progressPercentage = getProgressPercentage();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">InterviewKit</span>
              </div>
            </div>

            {/* Back Button */}
            <div className="flex items-center">
              <a 
                href="/"
                className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-50 to-teal-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="inline-flex p-4 rounded-lg bg-teal-100 text-teal-600">
                <Database className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              SQL Learning Roadmap
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Master SQL from basics to advanced concepts with our comprehensive A to Z learning roadmap. 
              Perfect for interview preparation and real-world applications.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Learning Progress</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-teal-50 rounded-lg">
              <div className="text-3xl font-bold text-teal-600 mb-2">{totalTopics}</div>
              <div className="text-sm text-teal-700 font-medium">Total Topics</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-800 mb-2">{completedTopics}</div>
              <div className="text-sm text-green-700 font-medium">Completed</div>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-800 mb-2">{totalTopics - completedTopics}</div>
              <div className="text-sm text-green-700 font-medium">Remaining</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-slate-50 rounded-lg p-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-lg font-medium text-slate-700">Overall Progress</span>
              <span className="text-lg font-bold text-teal-600">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4 mb-3">
              <div 
                className="bg-gradient-to-r from-teal-500 to-teal-600 h-4 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-sm text-slate-600">
              {completedTopics} of {totalTopics} topics completed
            </div>
          </div>
        </div>
      </section>

      {/* Learning Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Learning Modules</h2>
        
        <div className="space-y-6">
          {sections.map((section, sectionIndex) => (
            <div key={section.title} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              {/* Section Header */}
              <div
                className="p-6 bg-gradient-to-r from-teal-50 to-teal-100 cursor-pointer hover:from-teal-100 hover:to-teal-200 transition-colors"
                onClick={() => toggleSection(section.title)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{section.title}</h3>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-teal-600 font-medium">
                        {section.subsections.reduce((total, subsection) => 
                          total + subsection.topics.filter(t => t.completed).length, 0)} / 
                        {section.subsections.reduce((total, subsection) => 
                          total + subsection.topics.length, 0)} completed
                      </span>
                      <div className="w-32 bg-teal-200 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full transition-all duration-300" 
                          style={{ 
                            width: `${(section.subsections.reduce((total, subsection) => 
                              total + subsection.topics.filter(t => t.completed).length, 0) / 
                              section.subsections.reduce((total, subsection) => 
                                total + subsection.topics.length, 0)) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {expandedSections.has(section.title) ? 
                      <ChevronUp className="w-6 h-6 text-teal-600" /> : 
                      <ChevronDown className="w-6 h-6 text-teal-600" />
                    }
                  </div>
                </div>
              </div>

              {/* Section Content */}
              {expandedSections.has(section.title) && (
                <div className="p-6 bg-slate-50">
                  <div className="space-y-4">
                    {section.subsections.map((subsection, subsectionIndex) => (
                      <div key={subsection.title} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        {/* Subsection Header */}
                        <div
                          className="p-4 bg-gradient-to-r from-slate-50 to-slate-100 cursor-pointer hover:from-slate-100 hover:to-slate-200 transition-colors"
                          onClick={() => toggleSubsection(`${sectionIndex}-${subsectionIndex}`)}
                        >
                          <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-slate-700">{subsection.title}</h4>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-slate-500">
                                {subsection.topics.filter(t => t.completed).length}/{subsection.topics.length}
                              </span>
                              {expandedSubsections.has(`${sectionIndex}-${subsectionIndex}`) ? 
                                <ChevronUp className="w-4 h-4 text-slate-600" /> : 
                                <ChevronDown className="w-4 h-4 text-slate-600" />
                              }
                            </div>
                          </div>
                        </div>

                        {/* Subsection Topics */}
                        {expandedSubsections.has(`${sectionIndex}-${subsectionIndex}`) && (
                          <div className="p-4 space-y-2">
                            {subsection.topics.map((topic) => (
                              <div 
                                key={topic.id} 
                                className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                              >
                                <input
                                  type="checkbox"
                                  id={topic.id}
                                  checked={topic.completed}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    toggleTopic(sectionIndex, subsectionIndex, topic.id);
                                  }}
                                  className="w-4 h-4 text-teal-600 border-slate-300 rounded focus:ring-teal-500 focus:ring-2"
                                />
                                <label 
                                  htmlFor={topic.id}
                                  className={`flex-1 text-sm cursor-pointer transition-colors ${
                                    topic.completed ? 'text-slate-500 line-through' : 'text-slate-700'
                                  }`}
                                >
                                  {topic.name}
                                </label>
                                {topic.completed && (
                                  <Check className="w-4 h-4 text-green-700" />
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold mb-2">InterviewKit</h3>
            <p className="text-slate-400 text-sm mb-4">
              Master SQL with our comprehensive A to Z learning roadmap
            </p>
            <div className="text-slate-500 text-sm">
              © 2026 InterviewKit. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
