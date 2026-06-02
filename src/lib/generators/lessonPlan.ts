import type { BPSLessonPlanInput, BPSLessonPlanContent } from '@/lib/types/lessonPlan'

// ─────────────────────────────────────────────────────────────────────────────
// Subject/Topic Aware Content Generators
// ─────────────────────────────────────────────────────────────────────────────

function getCognitiveObjective(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('sql') || t.includes('database')) {
    return `Identify and explain the key components and syntax of ${topic} in a relational database.`
  }
  if (t.includes('python') || t.includes('program')) {
    return `Define the syntax, flow, and logical structure of ${topic} in Python programming.`
  }
  if (t.includes('network') || t.includes('internet')) {
    return `Recall and describe the fundamental concepts and working mechanism of ${topic}.`
  }
  if (t.includes('document') || t.includes('word') || t.includes('spreadsheet') || t.includes('presentation')) {
    return `Explain the various formatting tools and features related to ${topic}.`
  }
  return `Recall, identify, and explain the core theoretical concepts related to ${topic}.`
}

function getAffectiveObjective(topic: string): string {
  const t = topic.toLowerCase()
  if (t.includes('communication') || t.includes('employability') || t.includes('skill')) {
    return `Appreciate the importance of effective ${topic} in professional and personal environments.`
  }
  if (t.includes('cyber') || t.includes('security') || t.includes('society')) {
    return `Understand the ethical responsibilities and safety measures associated with ${topic}.`
  }
  if (t.includes('python') || t.includes('sql')) {
    return `Appreciate the role of ${topic} in automating tasks and solving complex computational problems efficiently.`
  }
  return `Understand and appreciate the real-world significance and practical utility of ${topic}.`
}

function getPsychomotorObjective(topic: string, subject: string): string {
  const t = topic.toLowerCase()
  const subj = subject.toLowerCase()
  if (subj.includes('cs') || t.includes('python')) {
    return `Write, execute, and debug Python code related to ${topic} independently in the computer lab.`
  }
  if (t.includes('sql') || t.includes('query')) {
    return `Demonstrate the ability to write and execute SQL queries based on ${topic} to manipulate database tables.`
  }
  if (subj.includes('it') || t.includes('document') || t.includes('spreadsheet')) {
    return `Perform practical hands-on tasks to demonstrate mastery of ${topic} using appropriate software tools.`
  }
  return `Apply the learned concepts of ${topic} to solve standard textbook and practical problems.`
}

function getConceptsIdentified(topic: string, subject: string): string[] {
  const t = topic.toLowerCase()
  const subj = subject.toLowerCase()

  if (subj.includes('it 402')) {
    if (t.includes('communication')) {
      return [
        'Definition and Elements of Communication',
        'Verbal and Non-verbal Communication Methods',
        'Visual Communication basics',
        'Barriers to Effective Communication',
        '7 Cs of Effective Communication',
        'Role of Feedback in Communication Cycle',
        'Active Listening techniques',
        'Overcoming communication barriers'
      ]
    }
    if (t.includes('document') || t.includes('word')) {
      return [
        'Creating and saving a digital document',
        'Applying styles and formatting',
        'Inserting and formatting images',
        'Creating templates and using them',
        'Implementing Mail Merge feature',
        'Table creation and manipulation',
        'Page layout, margins, and headers/footers',
        'Tracking changes in a document'
      ]
    }
    if (t.includes('spreadsheet') || t.includes('excel') || t.includes('calc')) {
      return [
        'Cell referencing (Relative, Absolute, Mixed)',
        'Using mathematical and statistical functions',
        'Data sorting and advanced filtering',
        'Creating and formatting charts',
        'Data validation rules',
        'What-if analysis and Scenarios',
        'Goal Seek functionality',
        'Linking data across multiple sheets'
      ]
    }
  }

  if (subj.includes('cs 083')) {
    if (t.includes('python') || t.includes('flow') || t.includes('loop')) {
      return [
        'Basic syntax and indentation rules',
        'Variables and Data Types',
        'Operators (Arithmetic, Relational, Logical)',
        'Conditional Statements (if, elif, else)',
        'Iteration using for loop',
        'Iteration using while loop',
        'Break and continue statements',
        'Tracing loop outputs and debugging'
      ]
    }
    if (t.includes('sql') || t.includes('database')) {
      return [
        'Concept of Database and RDBMS',
        'Table structure (Rows, Columns, Degrees, Cardinality)',
        'Primary Key, Candidate Key, and Foreign Key',
        'DDL Commands (CREATE, ALTER, DROP)',
        'DML Commands (INSERT, UPDATE, DELETE)',
        'DQL Command (SELECT query formulation)',
        'Filtering data using WHERE clause',
        'Sorting using ORDER BY and Grouping'
      ]
    }
    if (t.includes('network')) {
      return [
        'Introduction to Computer Networks',
        'Types of Networks (LAN, MAN, WAN, PAN)',
        'Network Topologies (Star, Bus, Ring, Tree)',
        'Transmission Media (Wired and Wireless)',
        'Network Devices (Hub, Switch, Router, Modem)',
        'Internet Protocols (TCP/IP, HTTP, FTP)',
        'Concept of MAC Address and IP Address',
        'Web browsers, servers, and URLs'
      ]
    }
  }

  // Generic fallback based on topic name
  return [
    `Introduction to ${topic}`,
    'Key definitions and terminology',
    'Core principles and mechanisms',
    'Different types/categories related to the topic',
    'Syntax/Formulas required for implementation',
    'Common errors and troubleshooting',
    'Real-world examples and use-cases',
    'Summary and conclusion'
  ]
}

function get21stCenturySkills(subject: string): string[] {
  if (subject.includes('CS')) {
    return [
      'Computational Thinking',
      'Logical Reasoning',
      'Problem Solving',
      'Debugging Skills',
      'Critical Thinking'
    ]
  }
  return [
    'Digital Literacy',
    'Communication Skills',
    'Collaboration',
    'Critical Thinking',
    'Problem Solving'
  ]
}

function getLifeSkills(topic: string, subject: string): string[] {
  const t = topic.toLowerCase()
  const subj = subject.toLowerCase()

  if (subj.includes('it')) {
    if (t.includes('communication')) {
      return [
        'Effective interaction in workplace and daily life',
        'Clear expression of ideas in meetings',
        'Active listening during group discussions',
        'Resolving conflicts through positive communication'
      ]
    }
    return [
      'Efficient data handling for daily tasks',
      'Professional documentation for office environments',
      'Organizing digital workspaces effectively',
      'Time management using digital tools'
    ]
  }

  if (subj.includes('cs')) {
    return [
      'Automating repetitive daily calculations or tasks',
      'Applying logical decision-making in real-life problems',
      'Structuring large amounts of data systematically',
      'Developing a solution-oriented mindset for tech issues'
    ]
  }

  return [
    'Applying theoretical knowledge to practical scenarios',
    'Improving analytical and decision making abilities',
    'Adapting to modern digital environments'
  ]
}

function getConceptMapping(topic: string, subject: string): string {
  const t = topic.toLowerCase()
  if (t.includes('communication')) {
    return 'Sender → Message → Encoding → Channel → Receiver → Decoding → Feedback'
  }
  if (t.includes('python') || t.includes('program') || t.includes('code')) {
    return 'Problem Statement → Logic Building → Writing Code → Execution → Output/Error → Debugging'
  }
  if (t.includes('sql') || t.includes('database')) {
    return 'Raw Data → Database Design → Table Creation → Record Insertion → Query Execution → Desired Output'
  }
  if (t.includes('network')) {
    return 'Sender Device → Network Interface → Transmission Medium → Network Devices → Receiver Protocol → Receiver Device'
  }
  return `Introduction → Basic Components → Working Mechanism → Practical Application → Evaluation`
}

function getInstructionalAids(topic: string, subject: string): string[] {
  const base = ['Smart Board / Projector', 'Whiteboard and Markers']
  const t = topic.toLowerCase()

  if (subject.includes('CS') || t.includes('python') || t.includes('sql')) {
    base.push('Computer Lab with Internet access', 'Python IDLE / MySQL Command Line Interface', 'Sample code snippets and query charts')
  } else if (subject.includes('IT')) {
    base.push('Computer Lab', 'LibreOffice / MS Office Suite installed', 'Sample digital documents/spreadsheets for reference')
  } else {
    base.push('Textbook', 'Real-life examples')
  }
  
  return base
}

function getActivities(topic: string, subject: string, num: number): string[] {
  const t = topic.toLowerCase()
  const activities: string[] = []

  if (subject.includes('CS') || t.includes('python')) {
    activities.push(
      'Students will type and execute a basic program demonstrated by the teacher on their lab systems.',
      'Students will trace the output of a given snippet manually in their notebooks.',
      'Teacher will intentionally introduce a syntax error; students must identify and debug the code.',
      'Students will modify the existing program to solve a slightly variation of the problem.',
      'Group discussion on the most efficient logic to arrive at the solution.'
    )
  } else if (t.includes('sql')) {
    activities.push(
      'Students will create a sample Student table in the database.',
      'Students will insert 5 dummy records using INSERT INTO command.',
      'Teacher will dictate a condition; students will write the corresponding SELECT query.',
      'Students will identify the Primary Key for a given real-world table structure.',
      'Students will practice sorting the output using ORDER BY clause.'
    )
  } else if (subject.includes('IT') && t.includes('communication')) {
    activities.push(
      'Role-play activity demonstrating verbal vs non-verbal communication.',
      'Students will list 3 common communication barriers they face in daily life.',
      'Group activity: Conveying a message using only visual cues (dumb charades).',
      'Teacher reads a paragraph; students practice active listening and summarize it.',
      'Drafting a formal email to practice written communication.'
    )
  } else {
    activities.push(
      `Teacher explains the concept of ${topic} with a real-life analogy.`,
      `Students note down the key terms and definitions from the Smart Board.`,
      `Short Q&A session to clear immediate doubts regarding the concept.`,
      `Practical demonstration of the topic using appropriate software/tools.`,
      `Students attempt a short 5-minute worksheet based on the current topic.`
    )
  }

  // Ensure exactly 'num' activities
  while (activities.length < num) {
    activities.push(`Additional practice task related to ${topic}.`)
  }
  return activities.slice(0, num)
}

function getAssessmentQuestions(topic: string, num: number): string[] {
  const questions = [
    `Define ${topic} in one sentence.`,
    `What is the primary use or advantage of ${topic}?`,
    `State any one key component or element related to ${topic}.`,
    `Give one real-life example where ${topic} is applicable.`,
    `Differentiate between the main types/categories of ${topic}. (Any one point)`,
    `What will happen if we do not use ${topic} in a standard workflow?`,
    `Identify the correct syntax or method to implement ${topic}.`,
    `Name the software/tool commonly used to practice ${topic}.`,
    `State true or false regarding a core property of ${topic}.`,
    `Fill in the blank: The most critical aspect of ${topic} is ________.`
  ]
  return questions.slice(0, num)
}

function getHomeAssignment(topic: string, subject: string): string[] {
  if (subject.includes('CS') || topic.toLowerCase().includes('python')) {
    return [
      `Write a program based on ${topic} and dry-run it in your homework notebook.`,
      `Note down the exact syntax and 2 examples of ${topic} in the fair copy.`,
      `Solve the back exercise questions 1 to 5 from the NCERT textbook.`
    ]
  }
  if (topic.toLowerCase().includes('sql')) {
    return [
      `Write 3 SQL queries based on ${topic} using the table structure discussed in class.`,
      `Revise the DDL and DML commands covered today.`,
      `Complete the practical file assignment for today's lab session.`
    ]
  }
  return [
    `Read the chapter section related to ${topic} thoroughly.`,
    `Write detailed notes on the types and applications of ${topic}.`,
    `Answer the short questions provided at the end of the chapter.`
  ]
}

function getFeedback(): string[] {
  return [
    'Students understood the basic concept clearly and showed good engagement.',
    'Majority of the class actively participated in the lab/classroom activities.',
    'Some students need more practice in syntax and practical implementation; will review in next class.',
    'Overall learning objectives were successfully achieved.'
  ]
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN GENERATOR FUNCTION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Builds a fully structured lesson plan using the exact Bhagirath Public School format.
 * No paid API required. Generates targeted CBSE-style content based on Subject and Topic.
 */
export function buildLessonPlanContent(
  inputs: BPSLessonPlanInput,
  teacherName: string
): BPSLessonPlanContent {
  const {
    topic,
    subject,
    classLevel,
    duration,
    unitChapter,
    difficultyLevel,
    lessonType,
    numAssessmentQuestions,
    numActivities
  } = inputs

  return {
    // Metadata
    schoolName: 'BHAGIRATH PUBLIC SCHOOL',
    schoolAddress: 'SANJAY NAGAR, GZB',
    teacherName: teacherName || 'Educator',
    classLevel,
    subject,
    topic,
    duration,
    unitChapter,
    difficultyLevel,
    lessonType,

    // Section 1
    learningObjectives: {
      cognitive: getCognitiveObjective(topic),
      affective: getAffectiveObjective(topic),
      psychomotor: getPsychomotorObjective(topic, subject)
    },

    // Section 2
    contentAnalysis: {
      conceptsIdentified: getConceptsIdentified(topic, subject),
      skills21stCentury: get21stCenturySkills(subject),
      lifeSkills: getLifeSkills(topic, subject)
    },

    // Section 3
    conceptMapping: getConceptMapping(topic, subject),

    // Section 4
    instructionalAids: getInstructionalAids(topic, subject),

    // Section 5
    activities: getActivities(topic, subject, numActivities),

    // Section 6
    assessmentQuestions: getAssessmentQuestions(topic, numAssessmentQuestions),

    // Section 7
    homeAssignment: getHomeAssignment(topic, subject),

    // Section 8
    feedback: getFeedback()
  }
}
