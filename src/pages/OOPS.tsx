import { useState, useEffect } from 'react';
import { Cpu, Check, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

interface Topic {
  id: string;
  name: string;
  completed: boolean;
}

interface Section {
  title: string;
  topics: Topic[];
}

export default function OOPS() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [sections, setSections] = useState<Section[]>([
    {
      title: "Introduction to OOPS",
      topics: [
        { id: "intro-oops", name: "Introduction to OOPS", completed: false },
        { id: "java-basics", name: "Java Basics", completed: false },
        { id: "what-is-oops", name: "What is OOPS", completed: false },
        { id: "classes-objects", name: "Classes and Objects", completed: false },
        { id: "quiz-classes-objects", name: "Quiz: Classes and Objects", completed: false },
        { id: "practice-classes-objects", name: "Practice: Classes and Objects", completed: false },
        { id: "attributes-methods", name: "Attributes and Methods", completed: false },
        { id: "quiz-attributes-methods", name: "Quiz: Attributes and Methods", completed: false },
        { id: "practice-attributes-methods", name: "Practice: Attributes and Methods", completed: false },
        { id: "constructors", name: "Constructors", completed: false },
        { id: "quiz-constructors", name: "Quiz: Constructors", completed: false },
        { id: "practice-constructors", name: "Practice: Constructors", completed: false }
      ]
    },
    {
      title: "Core Principles of OOPS",
      topics: [
        { id: "encapsulation", name: "Encapsulation", completed: false },
        { id: "quiz-encapsulation", name: "Quiz: Encapsulation", completed: false },
        { id: "practice-encapsulation", name: "Practice: Encapsulation", completed: false },
        { id: "access-modifiers", name: "Access Modifiers", completed: false },
        { id: "quiz-access-modifiers", name: "Quiz: Access Modifiers", completed: false },
        { id: "practice-access-modifiers", name: "Practice: Access Modifiers", completed: false },
        { id: "inheritance", name: "Inheritance", completed: false },
        { id: "quiz-inheritance", name: "Quiz: Inheritance", completed: false },
        { id: "practice-inheritance", name: "Practice: Inheritance", completed: false },
        { id: "polymorphism", name: "Polymorphism", completed: false },
        { id: "quiz-polymorphism", name: "Quiz: Polymorphism", completed: false },
        { id: "practice-polymorphism", name: "Practice: Polymorphism", completed: false }
      ]
    },
    {
      title: "Advanced OOPS Features",
      topics: [
        { id: "abstraction", name: "Abstraction", completed: false },
        { id: "quiz-abstraction", name: "Quiz: Abstraction", completed: false },
        { id: "practice-abstraction", name: "Practice: Abstraction", completed: false },
        { id: "interfaces", name: "Interfaces", completed: false },
        { id: "quiz-interfaces", name: "Quiz: Interfaces", completed: false },
        { id: "practice-interfaces", name: "Practice: Interfaces", completed: false },
        { id: "static-keyword", name: "Static Keyword", completed: false },
        { id: "quiz-static-keyword", name: "Quiz: Static Keyword", completed: false },
        { id: "practice-static-keyword", name: "Practice: Static Keyword", completed: false },
        { id: "inner-classes", name: "Inner Classes", completed: false },
        { id: "quiz-inner-classes", name: "Quiz: Inner Classes", completed: false },
        { id: "practice-inner-classes", name: "Practice: Inner Classes", completed: false }
      ]
    },
    {
      title: "Relationships and Object Behaviour",
      topics: [
        { id: "association-aggregation-composition", name: "Association, Aggregation, and Composition", completed: false },
        { id: "quiz-association-aggregation-composition", name: "Quiz: Association, Aggregation, and Composition", completed: false },
        { id: "practice-composition", name: "Practice: Composition", completed: false },
        { id: "object-cloning", name: "Object Cloning", completed: false },
        { id: "quiz-object-cloning", name: "Quiz: Object Cloning", completed: false },
        { id: "practice-object-cloning", name: "Practice: Object Cloning", completed: false }
      ]
    },
    {
      title: "Advanced Programming in OOPS",
      topics: [
        { id: "exception-handling", name: "Exception Handling", completed: false },
        { id: "quiz-exception-handling", name: "Quiz: Exception Handling", completed: false },
        { id: "generics", name: "Generics", completed: false },
        { id: "quiz-generics", name: "Quiz: Generics", completed: false },
        { id: "file-handling", name: "File Handling", completed: false },
        { id: "quiz-file-handling", name: "Quiz: File Handling", completed: false }
      ]
    },
    {
      title: "OOP Design and Lifecycle Management",
      topics: [
        { id: "design-principles", name: "Design Principles", completed: false },
        { id: "quiz-design-principles", name: "Quiz: Design Principles", completed: false },
        { id: "object-lifecycle", name: "Object Lifecycle", completed: false },
        { id: "quiz-object-lifecycle", name: "Quiz: Object Lifecycle", completed: false }
      ]
    }
  ]);

  // Load progress from localStorage on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('oops-progress');
    if (savedProgress) {
      try {
        const parsedProgress = JSON.parse(savedProgress);
        setSections(parsedProgress);
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('oops-progress', JSON.stringify(sections));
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

  const toggleTopic = (sectionIndex: number, topicId: string) => {
    const newSections = [...sections];
    const topicIndex = newSections[sectionIndex].topics.findIndex(t => t.id === topicId);
    if (topicIndex !== -1) {
      newSections[sectionIndex].topics[topicIndex].completed = !newSections[sectionIndex].topics[topicIndex].completed;
      setSections(newSections);
    }
  };

  const getTotalTopics = () => {
    return sections.reduce((total, section) => total + section.topics.length, 0);
  };

  const getCompletedTopics = () => {
    return sections.reduce((total, section) => 
      total + section.topics.filter(topic => topic.completed).length, 0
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
                <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-white" />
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
      <section className="bg-gradient-to-br from-cyan-50 to-cyan-100 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="inline-flex p-4 rounded-lg bg-cyan-100 text-cyan-600">
                <Cpu className="w-12 h-12" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              OOPS Learning Tracker
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Master Object Oriented Programming concepts with our comprehensive learning tracker. 
              Track your progress through 52+ topics organized into 6 sections.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Progress Overview</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-cyan-50 rounded-lg">
              <div className="text-3xl font-bold text-cyan-600 mb-2">{totalTopics}</div>
              <div className="text-sm text-cyan-700 font-medium">Total Topics</div>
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
              <span className="text-lg font-bold text-cyan-600">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-4 mb-3">
              <div 
                className="bg-gradient-to-r from-cyan-500 to-cyan-600 h-4 rounded-full transition-all duration-500 ease-out" 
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
                className="p-6 bg-gradient-to-r from-cyan-50 to-cyan-100 cursor-pointer hover:from-cyan-100 hover:to-cyan-200 transition-colors"
                onClick={() => toggleSection(section.title)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{section.title}</h3>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-cyan-600 font-medium">
                        {section.topics.filter(t => t.completed).length} / {section.topics.length} completed
                      </span>
                      <div className="w-32 bg-cyan-200 rounded-full h-2">
                        <div 
                          className="bg-cyan-500 h-2 rounded-full transition-all duration-300" 
                          style={{ width: `${(section.topics.filter(t => t.completed).length / section.topics.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {expandedSections.has(section.title) ? 
                      <ChevronUp className="w-6 h-6 text-cyan-600" /> : 
                      <ChevronDown className="w-6 h-6 text-cyan-600" />
                    }
                  </div>
                </div>
              </div>

              {/* Section Topics */}
              {expandedSections.has(section.title) && (
                <div className="p-6 bg-slate-50">
                  <div className="space-y-3">
                    {section.topics.map((topic) => (
                      <div 
                        key={topic.id} 
                        className="flex items-center space-x-4 p-4 bg-white rounded-lg border border-slate-200 hover:shadow-md transition-shadow"
                      >
                        <input
                          type="checkbox"
                          id={topic.id}
                          checked={topic.completed}
                          onChange={(e) => {
                            e.stopPropagation();
                            toggleTopic(sectionIndex, topic.id);
                          }}
                          className="w-5 h-5 text-cyan-600 border-slate-300 rounded focus:ring-cyan-500 focus:ring-2"
                        />
                        <label 
                          htmlFor={topic.id}
                          className={`flex-1 text-base cursor-pointer transition-colors ${
                            topic.completed ? 'text-slate-500 line-through' : 'text-slate-700'
                          }`}
                        >
                          {topic.name}
                        </label>
                        {topic.completed && (
                          <Check className="w-5 h-5 text-green-700" />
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
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold mb-2">InterviewKit</h3>
            <p className="text-slate-400 text-sm mb-4">
              Master Object Oriented Programming with our comprehensive learning tracker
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
