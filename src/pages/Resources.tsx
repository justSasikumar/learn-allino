import { useState } from 'react';
import { 
  FileText, 
  ExternalLink, 
  BookOpen,
  Download,
  Video,
  Code,
  Users
} from 'lucide-react';

function Resources() {
  const [activeTab, setActiveTab] = useState('study');

  const resources = {
    study: [
      {
        title: 'Striver A2Z DSA Sheet',
        description: 'Complete DSA roadmap with 180+ problems',
        type: 'article',
        link: 'https://takeuforward.org/dsa/',
        difficulty: 'Beginner to Advanced'
      },
      {
        title: 'System Design Fundamentals',
        description: 'Learn system design from basics to advanced',
        type: 'course',
        link: '#',
        difficulty: 'Intermediate'
      },
      {
        title: 'CS Fundamentals',
        description: 'Operating systems, DBMS, Computer Networks',
        type: 'article',
        link: '#',
        difficulty: 'Beginner'
      }
    ],
    interview: [
      {
        title: 'Google Interview Experience',
        description: 'Real interview experiences from Google candidates',
        type: 'experience',
        link: '#',
        company: 'Google'
      },
      {
        title: 'Amazon Interview Preparation',
        description: 'Complete guide for Amazon interviews',
        type: 'guide',
        link: '#',
        company: 'Amazon'
      },
      {
        title: 'Microsoft Interview Tips',
        description: 'Tips and tricks for Microsoft interviews',
        type: 'tips',
        link: '#',
        company: 'Microsoft'
      }
    ],
    tools: [
      {
        title: 'Code Editor',
        description: 'Online code editor with syntax highlighting',
        type: 'tool',
        link: '#',
        category: 'Development'
      },
      {
        title: 'Resume Builder',
        description: 'Create professional resumes for tech jobs',
        type: 'tool',
        link: '#',
        category: 'Career'
      },
      {
        title: 'Complexity Analyzer',
        description: 'Analyze time and space complexity',
        type: 'tool',
        link: '#',
        category: 'Learning'
      }
    ]
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return <FileText className="w-5 h-5" />;
      case 'course': return <BookOpen className="w-5 h-5" />;
      case 'video': return <Video className="w-5 h-5" />;
      case 'tool': return <Code className="w-5 h-5" />;
      case 'experience': return <Users className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'article': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'course': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'video': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'tool': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'experience': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Resources
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Study materials, interview experiences, and helpful tools
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['study', 'interview', 'tools'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} Resources
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources[activeTab as keyof typeof resources].map((resource, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
              {/* Resource Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-lg ${getTypeColor(resource.type)}`}>
                  {getTypeIcon(resource.type)}
                  <span className="text-sm font-medium capitalize">{resource.type}</span>
                </div>
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              {/* Resource Content */}
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {resource.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                {resource.description}
              </p>

              {/* Resource Meta */}
              <div className="space-y-2">
                {'difficulty' in resource && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Difficulty:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{resource.difficulty}</span>
                  </div>
                )}
                {'company' in resource && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Company:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{resource.company}</span>
                  </div>
                )}
                {'category' in resource && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Category:</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{resource.category}</span>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <a
                href={resource.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-full mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors justify-center"
              >
                <Download className="w-4 h-4" />
                <span>Access Resource</span>
              </a>
            </div>
          ))}
        </div>

        {/* Additional Resources Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Additional Learning Resources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Documentation</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Comprehensive guides and tutorials for all topics
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Video Tutorials</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Visual learning with step-by-step explanations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resources;
