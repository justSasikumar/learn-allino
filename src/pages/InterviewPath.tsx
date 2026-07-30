import { useState } from 'react';
import { ChevronRight, Building2, Briefcase, Target, Users, Award } from 'lucide-react';
import BackToKit from '../components/BackToKit';

interface Company {
  name: string;
  process: string[];
  color: string;
}

export default function InterviewPath() {
  const [currentPath, setCurrentPath] = useState<'main' | 'product' | 'service' | 'global' | 'indian' | 'company'>('main');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const globalCompanies: Company[] = [
    { 
      name: 'Google', 
      process: [
        'Google prioritizes deep algorithmic knowledge and "Googliness" (cultural fit).',
        'Step 1: Resume Screen: Review of projects and technical impact.',
        'Step 2: Recruiter Call: (15–30 min) Discussion on background and team fit.',
        'Step 3: Technical Phone Screen: (45 min) One medium/hard coding question on a shared doc.',
        'Step 4: Onsite/Virtual Loop: (4–5 rounds, 45 min each): Coding (2–3 rounds): Heavy focus on DS&A (Graphs, DP, Trees). System Design (1 round): For L4+, focusing on scalability. Googliness & Leadership (1 round): Behavioral questions on collaboration and ethics.',
        'Step 5: Hiring Committee (HC): Feedback is reviewed by an independent committee for a final "Hire/No Hire" decision.'
      ], 
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      name: 'Microsoft', 
      process: [
        'Microsoft looks for solid CS fundamentals and a "Growth Mindset."',
        'Step 1: Online Assessment (OA): (60–90 min) Usually 2–3 coding problems on Codility.',
        'Step 2: Technical Phone Screen: (45 min) Mix of coding and behavioral questions.',
        'Step 3: Onsite/Virtual Loop: (4–5 rounds, 1 hour each): Coding (3 rounds): Arrays, Strings, and Linked Lists are highly frequent. System Design (1–2 rounds): Low-level (LLD) and High-level (HLD) design.',
        'Step 4: AA (As Appropriate) Round: A final interview with a senior leader to ensure cultural alignment.'
      ], 
      color: 'from-blue-600 to-blue-700' 
    },
    { 
      name: 'Amazon', 
      process: [
        'The process is heavily weighted by their 16 Leadership Principles.',
        'Step 1: Online Assessment (OA): (90–120 min) Includes coding, a work simulation (responding to mock emails), and a behavioral survey.',
        'Step 2: Recruiter Screen: High-level talk about experience and motivation.',
        'Step 3: Onsite/Virtual "Loop": (4–5 rounds, 55 min each): Coding (2 rounds): Focus on clean, production-ready code. System Design (1 round): Logical architecture and trade-offs. Bar Raiser: An interviewer from a different team focuses strictly on Leadership Principles and high standards.'
      ], 
      color: 'from-green-700 to-green-800' 
    },
    { 
      name: 'Meta (Facebook/Instagram/WhatsApp)', 
      process: [
        'Meta is known for high-speed coding and product-centric design.',
        'Step 1: Initial Technical Screen: (45 min) Usually 2 coding problems; speed is critical.',
        'Step 2: Onsite Loop: (4 rounds): Coding (2 rounds): Focused on efficient data structures. Product/System Design (1 round): Designing "Product" systems (e.g., News Feed). Behavioral (1 round): Past projects and conflict resolution.'
      ], 
      color: 'from-blue-400 to-blue-500' 
    },
    { 
      name: 'Apple', 
      process: [
        "Apple's process is often team-specific and highly technical.",
        'Step 1: Initial Screen: Recruiter or team lead call.',
        'Step 2: Technical Screen: (1–2 rounds) Focused on domain-specific skills (e.g., iOS, Embedded, or Core OS).',
        'Step 3: Onsite Loop: (5–6 rounds) Intense deep-dives into your specific tech stack and Data Structures.'
      ], 
      color: 'from-gray-700 to-gray-800' 
    },
    { 
      name: 'Netflix', 
      process: [
        'Netflix has a unique "Culture Memo" focus and typically hires more senior engineers.',
        'Step 1: Recruiter & Hiring Manager Screen: Deep dive into your experience and alignment with Netflix culture.',
        'Step 2: Technical Screen: (1–2 rounds) Highly specific to the role\'s technology.',
        'Step 3: Onsite Loop: (4–5 rounds) Split between heavy technical architecture and "Culture Fit" with senior directors.'
      ], 
      color: 'from-red-600 to-red-700' 
    },
    { 
      name: 'Adobe', 
      process: [
        'Step 1: Online Test: Mix of Aptitude, technical MCQs, and 2 coding questions.',
        'Step 2: Technical Rounds: (2–3 rounds) Core CS fundamentals like OS, Networking, and DBMS.',
        'Step 3: HR/Director Round: Final discussion on values and salary.'
      ], 
      color: 'from-red-700 to-red-800' 
    },
    { 
      name: 'Salesforce', 
      process: [
        'Step 1: Coding Challenge: Online technical assessment.',
        'Step 2: Technical Rounds: (3 rounds) Focused on Java/C++, System Design, and Cloud concepts.',
        'Step 3: Value-Based/Hiring Manager Round: Alignment with Salesforce\'s "Ohana" culture.'
      ], 
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      name: 'Cisco', 
      process: [
        'Step 1: Online Assessment: Aptitude (Logical/Math) and basic Technical MCQs.',
        'Step 2: Technical Rounds: (2 rounds) Heavy focus on Networking, OS, and Data Structures.',
        'Step 3: Management/HR Round: Behavioral and project-based questions.'
      ], 
      color: 'from-blue-600 to-blue-700' 
    },
    { 
      name: 'Intel / NVIDIA', 
      process: [
        'Step 1: Technical OA: Focuses on Low-level programming (C/C++), Computer Architecture, and DSA.',
        'Step 2: Technical Interviews: (3–4 rounds) Deep dive into Memory Management, Graphics (NVIDIA), or Chip Design (Intel).',
        'Step 3: Behavioral: Team fit and problem-solving approach.'
      ], 
      color: 'from-green-600 to-green-700' 
    },
    { 
      name: 'Oracle', 
      process: [
        'Step 1: Online Assessment: Aptitude, SQL/DBMS MCQs, and Coding.',
        'Step 2: Technical Rounds: (2–3 rounds) Strong focus on Java, Databases, and backend logic.',
        'Step 3: Managerial/HR: Experience and culture fit.'
      ], 
      color: 'from-red-600 to-red-700' 
    },
    { 
      name: 'Intuit', 
      process: [
        'Step 1: Online Assessment: 2 coding problems.',
        'Step 2: Assessors Round: A "Craft Demonstration" where you solve a real-world problem and present it.',
        'Step 3: Onsite Loop: Technical depth and "Innovation" values.'
      ], 
      color: 'from-green-700 to-green-800' 
    },
    { 
      name: 'Uber', 
      process: [
        'Step 1: Online Coding Test: (70–90 min) Usually on HackerRank.',
        'Step 2: Technical Screen: (1 round) DS&A focus.',
        'Step 3: Onsite Loop: (4–5 rounds) Includes Coding, System Design (HLD/LLD), and a "Bar Raiser" behavioral round.'
      ], 
      color: 'from-black to-gray-800' 
    },
    { 
      name: 'Atlassian', 
      process: [
        'Step 1: Online Assessment: 3 coding questions (90 min).',
        'Step 2: Technical Rounds: (2–3 rounds) Focus on Coding, System Design, and Code Design (LLD).',
        'Step 3: Values Round: Strict evaluation of Atlassian\'s 5 core values.'
      ], 
      color: 'from-blue-500 to-blue-600' 
    }
  ];

  const indianCompanies: Company[] = [
    { 
      name: 'Zoho', 
      process: [
        "Zoho's process is unique, often spanning 3–5 rounds and prioritizing logic over specific framework knowledge.",
        'Step 1: Aptitude & C/MCQ: Basic math, logical reasoning, and C-programming snippets.',
        'Step 2: Basic Programming: 5–7 problems (non-standard) solved on a local machine with manual verification of edge cases.',
        'Step 3: Advanced Programming: Building a small application (e.g., Railway Reservation, Mail Server) with focus on logic and data structures.',
        'Step 4: Technical Interview: Discussion on core CS fundamentals (OS, DBMS, OOP).',
        'Step 5: HR Round: General background and culture fit discussion.'
      ], 
      color: 'from-green-600 to-green-700' 
    },
    { 
      name: 'Freshworks', 
      process: [
        'Usually 4 rounds—3 technical focusing on DS&A (e.g., "Linked List middle element", "overlapping time") and 1 managerial round.'
      ], 
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      name: 'Flipkart', 
      process: [
        'Flipkart focuses on scalable system design and high-level DS&A.',
        'Step 1: Online Assessment: Hard-level coding problems, often tree/graph based.',
        'Step 2: Machine Coding: (For some SDE roles) 90–120 minutes to code a functional, modular solution (e.g., a "Cart" or "Notification" system).',
        'Step 3: Problem Solving & DS (2 rounds): Focused on complex algorithms and efficiency.',
        'Step 4: Hiring Manager (HM) Round: Conversational round about past projects, trade-offs, and career goals.'
      ], 
      color: 'from-blue-600 to-blue-700' 
    },
    { 
      name: 'Paytm', 
      process: [
        "Paytm's process is heavily focused on core backend fundamentals and high-volume data handling.",
        'Step 1: Online Assessment (OA): (90 min) 2–3 coding questions on HackerRank focusing on Strings, Arrays, and Dynamic Programming.',
        'Step 2: Technical Round 1 (DS & Algo): Live coding on medium-hard problems. Expect questions on Graphs and Trees.',
        'Step 3: Technical Round 2 (System Design/Database): Intense focus on SQL queries, indexing, and designing systems that handle millions of transactions.',
        'Step 4: Hiring Manager / HR Round: Discussions on past projects and behavioral scenarios.'
      ], 
      color: 'from-blue-600 to-blue-700' 
    },
    { 
      name: 'PhonePe', 
      process: [
        'Known for a "smooth" but technically challenging experience.',
        'Step 1: Machine Coding (LLD): 90-minute design round to write executable, pattern-oriented code (e.g., an e-commerce utility).',
        'Step 2: Technical Evaluation: A follow-up call to explain the design choices and algorithms used in the machine coding.',
        'Step 3: DS&A Round: Typically 2 medium/hard non-standard problems (e.g., variations of LIS or Priority Queues).',
        'Step 4: Hiring Manager / Culture: Final discussion on debugging and team fit.'
      ], 
      color: 'from-purple-600 to-purple-700' 
    },
    { 
      name: 'Zerodha', 
      process: [
        'Highly selective; typically starts with an Aptitude/Varsity Exam on stock markets/SQL, followed by 3–5 technical and management levels.'
      ], 
      color: 'from-blue-600 to-blue-700' 
    },
    { 
      name: 'Razorpay', 
      process: [
        'Step 1: Online Assessment: Quantitative, logical, and verbal aptitude plus technical MCQs.',
        'Step 2: Machine Coding: 2.5-hour design exercise (e.g., "Multi-level Parking Lot") with service layers and entities.',
        'Step 3: Technical Deep Dive: A 1.5 to 2-hour session connecting theory with real-world problems.',
        'Step 4: HR Round: Personality and behavioral assessment.'
      ], 
      color: 'from-green-700 to-green-800' 
    },
    { 
      name: 'Swiggy', 
      process: [
        'These companies emphasize real-world systems and high-scale problem solving.',
        'Step 1: DS&A + CS Fundamentals: Open-ended problems involving graphs, DP, and DBMS.',
        'Step 2: System Design: For SDE1/SDE2, designing scalable features like a "Notification Service" or "Delivery Partner Finder".',
        'Step 3: Managerial/Director Round: Discussions with senior leaders (sometimes the VP or CTO) on technical vision and culture.'
      ], 
      color: 'from-green-700 to-green-800' 
    },
    { 
      name: 'Zomato', 
      process: [
        'These companies emphasize real-world systems and high-scale problem solving.',
        'Step 1: DS&A + CS Fundamentals: Open-ended problems involving graphs, DP, and DBMS.',
        'Step 2: System Design: For SDE1/SDE2, designing scalable features like a "Notification Service" or "Delivery Partner Finder".',
        'Step 3: Managerial/Director Round: Discussions with senior leaders (sometimes the VP or CTO) on technical vision and culture.'
      ], 
      color: 'from-green-700 to-green-800' 
    },
    { 
      name: 'Postman', 
      process: [
        '5 total rounds, including a specialized Technical assessment (e.g., "Develop a File Directory manager in React") and 2 culture-fit rounds.'
      ], 
      color: 'from-green-600 to-green-700' 
    },
    { 
      name: 'CRED', 
      process: [
        'Known for "Machine Coding" rounds and high-level design discussions focused on clean code and performance.'
      ], 
      color: 'from-purple-600 to-purple-700' 
    },
    { 
      name: 'InMobi', 
      process: [
        'InMobi prioritizes mathematical logic and advanced algorithmic problem-solving.',
        'Step 1: Online Coding Round: 3 medium-to-hard LeetCode-style questions in 90 minutes.',
        'Step 2: Technical Interview 1 (Problem Solving): Deep dive into DSA, focusing on Tries, Binary Search, and DSU.',
        'Step 3: Technical Interview 2 (CS Fundamentals): Discussion on OOPs, DBMS, and Operating Systems.',
        'Step 4: Hiring Manager / HR: Focus on project architectural choices and culture fit.'
      ], 
      color: 'from-green-600 to-green-700' 
    },
    { 
      name: 'Dream11', 
      process: [
        'As a high-traffic fantasy sports platform, they focus on scalability and clean code.',
        'Step 1: Online Assessment: 3 DSA questions (LeetCode medium-hard) + SQL problems.',
        'Step 2: Technical Screen: Initial DS & Algo round focusing on speed and accuracy.',
        'Step 3: Onsite/Virtual Loop: Low-Level Design (LLD): Machine coding or design rounds focusing on Design Patterns. High-Level Design (HLD): Designing distributed systems (e.g., "Design Twitter").',
        'Step 4: Hiring Manager (HM) Round: Behavioral and technical deep-dives into scalability and monitoring.'
      ], 
      color: 'from-red-600 to-red-700' 
    },
    { 
      name: 'Ather Energy', 
      process: [
        'The process for Software Engineers at Ather involves a mix of typical SDE rounds and hardware-aware software questions.',
        'Step 1: Online Test: Quantitative Aptitude, Logical Reasoning, and basic technical MCQs.',
        'Step 2: Technical Interview 1 (DS & OOPs): Core focus on Data Structures and Object-Oriented concepts.',
        'Step 3: Technical Interview 2 (Embedded/Domain): For software roles, they often ask about Microcontrollers (MCU) and system-level performance.',
        'Step 4: HR / One-on-One: Personality test and discussion on long-term commitment.'
      ], 
      color: 'from-green-600 to-green-700' 
    },
    { 
      name: 'Ola Electric', 
      process: [
        'Ola Electric\'s process is known for being fast-paced with a focus on problem-solving under pressure.',
        'Step 1: Resume & Initial Screen: Focus on past projects and learning ability.',
        'Step 2: Technical Assessment: Skills test or coding challenge to evaluate technical proficiency.',
        'Step 3: Technical Interviews (1-2 Rounds): Deep dive into technical skills (e.g., React Native for apps or C++ for systems) and MCU basics.',
        'Step 4: HR / Management Round: Discusses background, salary, and motivation for joining the EV sector.'
      ], 
      color: 'from-yellow-600 to-yellow-700' 
    }
  ];

  const serviceBasedProcess = [
    { round: 'Online Assessment (OA)', format: 'Timed Test', focus: 'Quantitative Aptitude, Logical Reasoning, Verbal Ability' },
    { round: 'Technical Assessment', format: 'Multiple Choice (MCQ)', focus: 'Programming Logic, OS, DBMS, Networking' },
    { round: 'Coding Round', format: 'Live Code (60-90 min)', focus: 'Basic to medium Data Structures and Algorithms' },
    { round: 'Technical Interview', format: '1-on-1 Discussion', focus: 'Project deep-dives, core subjects, basic coding logic' },
    { round: 'HR / Managerial Round', format: 'Behavioral Call', focus: 'Communication skills, adaptability, cultural fit' }
  ];

  const renderMainPath = () => (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-700 to-green-800 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">InterviewKit</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          {/* Main Title */}
          <div className="text-center mb-16">
            <div className="inline-flex p-6 rounded-2xl bg-gradient-to-r from-green-700/20 to-green-800/20 backdrop-blur-sm border border-green-900/30 mb-8">
              <Award className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent">
              Interview Path
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Navigate your interview journey with confidence. Choose your path and discover what awaits.
            </p>
          </div>

          {/* Normal Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Product Based */}
            <button
              onClick={() => setCurrentPath('product')}
              className="group relative p-12 rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-green-900/30 hover:border-green-800/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl text-center"
            >
              <Building2 className="w-16 h-16 text-green-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">Product Based Companies</h3>
              <p className="text-gray-300 mb-6">FAANG and top tech giants worldwide</p>
              <div className="flex items-center justify-center text-green-600 group-hover:text-green-300 transition-colors">
                <span className="font-semibold">Explore Path</span>
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>

            {/* Service Based */}
            <button
              onClick={() => setCurrentPath('service')}
              className="group relative p-12 rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-green-900/30 hover:border-green-800/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl text-center"
            >
              <Briefcase className="w-16 h-16 text-green-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">Service Based Companies</h3>
              <p className="text-gray-300 mb-6">Leading IT service providers</p>
              <div className="flex items-center justify-center text-green-600 group-hover:text-green-300 transition-colors">
                <span className="font-semibold">Explore Path</span>
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderProductPath = () => (
    <div className="min-h-screen bg-black">
      <BackToKit />
      
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-700 to-green-800 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Product Companies</span>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentPath('main')} className="text-gray-400 hover:text-green-600 transition-colors">Back</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Product Selection */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">Choose Your Region</h1>
            <p className="text-xl text-gray-300">Select the market you want to target</p>
          </div>

          {/* Normal Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Global Companies */}
            <button
              onClick={() => setCurrentPath('global')}
              className="group relative p-12 rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-green-900/30 hover:border-green-800/50 transition-all duration-500 hover:scale-105 text-center"
            >
              <Target className="w-16 h-16 text-green-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">Top Global Product Companies</h3>
              <p className="text-gray-300 mb-4">FAANG and international tech leaders</p>
              <p className="text-gray-500 text-sm mb-6">Google, Microsoft, Amazon, Apple, Meta, Netflix, and more</p>
              <div className="flex items-center justify-center text-green-600 group-hover:text-green-300 transition-colors">
                <span className="font-semibold">View Companies</span>
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>

            {/* Indian Companies */}
            <button
              onClick={() => setCurrentPath('indian')}
              className="group relative p-12 rounded-2xl bg-gray-900/50 backdrop-blur-sm border border-green-900/30 hover:border-green-800/50 transition-all duration-500 hover:scale-105 text-center"
            >
              <Users className="w-16 h-16 text-green-600 mx-auto mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-3xl font-bold text-white mb-4">Indian Top Product Companies</h3>
              <p className="text-gray-300 mb-4">Leading Indian product companies</p>
              <p className="text-gray-500 text-sm mb-6">Flipkart, Paytm, PhonePe, Zerodha, Razorpay, and more</p>
              <div className="flex items-center justify-center text-green-600 group-hover:text-green-300 transition-colors">
                <span className="font-semibold">View Companies</span>
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderServicePath = () => (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-700 to-green-800 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Service Companies</span>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setCurrentPath('main')} className="text-gray-400 hover:text-green-600 transition-colors">Back</button>
              <a href="/" className="text-gray-400 hover:text-green-600 transition-colors">Home</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Service Process Overview */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-6">Service Based Interview Process</h1>
            <p className="text-xl text-gray-300">Common pattern across most service-based companies</p>
          </div>

          <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-green-900/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="py-4 px-6 text-left text-white font-semibold">Round</th>
                    <th className="py-4 px-6 text-left text-white font-semibold">Format</th>
                    <th className="py-4 px-6 text-left text-white font-semibold">Key Focus Areas</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceBasedProcess.map((item, index) => (
                    <tr key={index} className="border-b border-green-900/20 hover:bg-green-900/10 transition-colors">
                      <td className="py-4 px-6 text-white font-medium">{item.round}</td>
                      <td className="py-4 px-6 text-gray-300">{item.format}</td>
                      <td className="py-4 px-6 text-gray-300">{item.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button onClick={() => setCurrentPath('main')} className="px-8 py-3 bg-gradient-to-r from-green-700 to-green-800 text-white font-semibold rounded-full hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105">
              Back to Main Path
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderCompaniesList = (companies: Company[], title: string) => (
    <div className="min-h-screen bg-black">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-black/90 backdrop-blur-md border-b border-green-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-700 to-green-800 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">{title}</span>
            </div>
            <div className="flex items-center space-x-4">
              {selectedCompany && (
                <button
                  onClick={() => setSelectedCompany(null)}
                  className="text-gray-400 hover:text-green-600 transition-colors"
                >
                  Back to Companies
                </button>
              )}
              <button
                onClick={() => {
                  setSelectedCompany(null);
                  setCurrentPath('product');
                }}
                className="text-gray-400 hover:text-green-600 transition-colors"
              >
                Back
              </button>
              <a href="/" className="text-gray-400 hover:text-green-600 transition-colors">
                Home
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Companies Grid or Company Details */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {!selectedCompany ? (
            <>
              <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-white mb-6">{title}</h1>
                <p className="text-xl text-gray-300">Click on any company to view their interview process</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {companies.map((company, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCompany(company)}
                    className="group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-green-900/30 hover:border-green-800/50 transition-all duration-500 overflow-hidden text-center p-8"
                  >
                    <div className="text-white">
                      <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Building2 className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-green-300 transition-colors">
                        {company.name}
                      </h3>
                      <div className="text-gray-400 group-hover:text-green-300 transition-colors">
                        <span className="text-sm font-medium">View Interview Process</span>
                        <ChevronRight className="w-4 h-4 ml-2 inline group-hover:translate-x-2 transition-transform" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-green-900/30 overflow-hidden">
                <div className={`h-3 bg-gradient-to-r ${selectedCompany.color}`}></div>
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-white mb-8">{selectedCompany.name} Interview Process</h2>
                  
                  <div className="space-y-6">
                    {selectedCompany.process.map((step, index) => (
                      <div key={index} className="flex items-start space-x-4 bg-gray-800/50 rounded-lg p-4">
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 bg-gradient-to-r from-green-700 to-green-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-white mb-2">Step {index + 1}</h4>
                          <p className="text-gray-300">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-center">
                    <button
                      onClick={() => setSelectedCompany(null)}
                      className="px-6 py-3 bg-gradient-to-r from-green-700 to-green-800 text-white font-semibold rounded-full hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105"
                    >
                      Back to Companies
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!selectedCompany && (
            <div className="mt-16 text-center">
              <button
                onClick={() => setCurrentPath('main')}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
              >
                Back to Main Path
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );

  return (
    <div>
      {currentPath === 'main' && renderMainPath()}
      {currentPath === 'product' && renderProductPath()}
      {currentPath === 'service' && renderServicePath()}
      {currentPath === 'global' && renderCompaniesList(globalCompanies, 'Top Global Product Companies')}
      {currentPath === 'indian' && renderCompaniesList(indianCompanies, 'Indian Top Product Companies')}
    </div>
  );
}
