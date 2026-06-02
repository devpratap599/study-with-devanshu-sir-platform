import type { QPInput, QPContent, QPSection, QPQuestion } from '@/lib/types/questionPaper'

// ─────────────────────────────────────────────────────────────────────────────
// Internal Types
// ─────────────────────────────────────────────────────────────────────────────
type QBankItem = { qText: string; answer: string; scheme: string[] }
type TopicBank = {
  oneM: QBankItem[]
  twoM: QBankItem[]
  threeM: QBankItem[]
  fourM: QBankItem[]
  fiveM: QBankItem[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Utilities
// ─────────────────────────────────────────────────────────────────────────────

function calculateTimeAllowed(totalMarks: number): string {
  if (totalMarks <= 20) return '45 Minutes'
  if (totalMarks <= 30) return '1 Hour'
  if (totalMarks <= 40) return '1 Hour 30 Minutes'
  if (totalMarks <= 50) return '2 Hours'
  return '3 Hours'
}

/** Normalise a question text for duplicate detection */
function normalizeQuestion(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim()
}

/** Remove items whose question text is an exact (normalised) duplicate */
function removeDuplicateQuestions(items: QBankItem[]): QBankItem[] {
  const seen = new Set<string>()
  return items.filter(item => {
    const key = normalizeQuestion(item.qText)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Select `count` unique questions from the pool.
 * If pool is too small, pad with numbered variants to guarantee no repeat.
 */
function selectUnique(pool: QBankItem[], count: number): QBankItem[] {
  const deduped = removeDuplicateQuestions(shuffleArray(pool))
  if (deduped.length >= count) return deduped.slice(0, count)

  const result = [...deduped]
  let variant = 1
  while (result.length < count) {
    const base = pool[variant % pool.length]
    result.push({
      qText: `${base.qText} (Variant ${variant})`,
      answer: base.answer,
      scheme: base.scheme,
    })
    variant++
  }
  return result.slice(0, count)
}

// ═════════════════════════════════════════════════════════════════════════════
//  QUESTION BANKS — IT 402
// ═════════════════════════════════════════════════════════════════════════════

// ── 1. COMMUNICATION SKILLS ──────────────────────────────────────────────────
const COMM_SKILLS: TopicBank = {
  oneM: [
    { qText: 'What is communication?', answer: 'Communication is the process of sharing information, ideas, thoughts or feelings between a sender and a receiver.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any two types of communication.', answer: 'Verbal communication and Non-verbal communication.', scheme: ['½ mark for each correct type.'] },
    { qText: 'What is verbal communication?', answer: 'Verbal communication is the exchange of information using spoken or written words.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is non-verbal communication?', answer: 'Non-verbal communication is sending and receiving messages without using words, such as through body language or gestures.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is feedback in the communication process?', answer: 'Feedback is the response given by the receiver to the sender after receiving and understanding the message.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a communication barrier?', answer: 'A communication barrier is any obstacle or interference that prevents successful transmission or understanding of a message.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is body language?', answer: 'Body language is a form of non-verbal communication that includes gestures, facial expressions, posture, and eye contact.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name one method of visual communication.', answer: 'Charts, diagrams, maps, photographs, or traffic signals.', scheme: ['1 mark for any one correct example.'] },
    { qText: 'What is written communication?', answer: 'Written communication is the process of conveying information through written words such as letters, emails, or reports.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is visual communication?', answer: 'Visual communication is sharing information through visual elements such as images, diagrams, videos, and charts.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is oral communication?', answer: 'Oral communication is the exchange of information or ideas through spoken words, either face-to-face or over the phone.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any one element of the communication process.', answer: 'Sender, Message, Channel, Receiver, or Feedback.', scheme: ['1 mark for any one valid element.'] },
    { qText: 'Who is a sender in the communication process?', answer: 'The sender is the person who initiates communication by creating and transmitting a message.', scheme: ['1 mark for correct answer.'] },
    { qText: 'Who is a receiver in the communication process?', answer: 'The receiver is the person who receives and interprets the message sent by the sender.', scheme: ['1 mark for correct answer.'] },
    { qText: 'State true or false: Gestures are a form of verbal communication.', answer: 'False. Gestures are a form of non-verbal communication.', scheme: ['1 mark for correct answer with reason.'] },
  ],
  twoM: [
    { qText: 'Differentiate between verbal and non-verbal communication.', answer: 'Verbal communication uses spoken or written words to convey a message.\nNon-verbal communication uses body language, gestures, and facial expressions without using words.', scheme: ['1 mark for verbal definition.', '1 mark for non-verbal definition.'] },
    { qText: 'Write any two advantages of effective communication.', answer: '1. It builds trust and maintains strong relationships.\n2. It prevents misunderstandings and reduces conflicts.', scheme: ['1 mark for each valid advantage.'] },
    { qText: 'Explain the role of feedback in communication.', answer: 'Feedback confirms that the receiver has correctly understood the message. It makes communication two-way and helps the sender correct any misunderstandings immediately.', scheme: ['1 mark for confirming understanding.', '1 mark for making communication two-way.'] },
    { qText: 'Write any two barriers to communication.', answer: '1. Language barrier – using difficult or unfamiliar words.\n2. Physical barrier – noise or distance between sender and receiver.', scheme: ['1 mark for each barrier with brief explanation.'] },
    { qText: 'Explain oral communication with one example.', answer: 'Oral communication is the sharing of information through spoken words.\nExample: A teacher delivering a lecture to students in class.', scheme: ['1 mark for explanation.', '1 mark for suitable example.'] },
    { qText: 'Why is body language important in communication?', answer: 'Body language conveys emotions and attitude without words. A confident posture and eye contact make the speaker appear trustworthy and help keep the audience engaged.', scheme: ['1 mark for conveying emotions.', '1 mark for impact on listener.'] },
    { qText: 'Write two examples of written communication.', answer: '1. Writing a formal email to a teacher or employer.\n2. Sending a formal letter to request leave.', scheme: ['1 mark for each valid example.'] },
    { qText: 'Explain the terms sender and receiver in the communication process.', answer: 'Sender: The person who originates and sends the message.\nReceiver: The person who receives and interprets the message sent by the sender.', scheme: ['1 mark for sender.', '1 mark for receiver.'] },
    { qText: 'Write two ways to overcome communication barriers.', answer: '1. Use simple and clear language to avoid language barriers.\n2. Choose a quiet environment to reduce noise/physical barriers.', scheme: ['1 mark for each valid method.'] },
    { qText: 'Explain visual communication with one example.', answer: 'Visual communication involves sharing information through images, symbols, or graphics.\nExample: Traffic signals use colours (red, yellow, green) to communicate rules to drivers.', scheme: ['1 mark for explanation.', '1 mark for suitable example.'] },
  ],
  threeM: [
    { qText: 'Explain the communication process with sender, message, receiver and feedback.', answer: 'The sender creates a message and transmits it through a channel (e.g., phone, letter). The receiver decodes and understands the message. The receiver then sends feedback to the sender, completing the two-way communication cycle.', scheme: ['1 mark for sender and message.', '1 mark for channel and receiver.', '1 mark for feedback completing the cycle.'] },
    { qText: 'Describe any three barriers to effective communication.', answer: '1. Physical Barrier: Noise or large distance between sender and receiver.\n2. Language Barrier: Use of unfamiliar words or technical jargon.\n3. Psychological Barrier: Emotional states such as stress or anger affecting understanding.', scheme: ['1 mark for each correctly described barrier.'] },
    { qText: 'Explain different methods of communication with examples.', answer: '1. Oral: Sharing information through spoken words. Example: Class lecture.\n2. Written: Sharing through text. Example: Emails or notices.\n3. Visual: Sharing through images or symbols. Example: Traffic signs or charts.', scheme: ['1 mark for each method with a suitable example.'] },
    { qText: 'Write three qualities of effective communication.', answer: '1. Clarity: The message should be easy to understand.\n2. Conciseness: The message should be brief and to the point.\n3. Correctness: The information must be accurate and error-free.', scheme: ['1 mark for each quality with brief explanation.'] },
    { qText: 'Explain how non-verbal communication affects classroom interaction.', answer: "A teacher's eye contact shows engagement and keeps students focused. A student's nodding signals understanding. Positive body language (open posture) creates a welcoming atmosphere, while negative body language signals disinterest.", scheme: ["1 mark for teacher's non-verbal cues.", "1 mark for student's non-verbal cues.", '1 mark for overall impact on classroom.'] },
    { qText: 'Describe the importance of communication skills in student life.', answer: '1. Helps in asking questions and clarifying doubts with teachers effectively.\n2. Essential for group projects and collaborative activities.\n3. Builds confidence for presentations and future career interviews.', scheme: ['1 mark for each valid point.'] },
    { qText: 'Explain the difference between oral, written and visual communication.', answer: 'Oral: Uses spoken words (e.g., phone call, lecture). Quickest but no permanent record.\nWritten: Uses text (e.g., emails, reports). Provides a permanent record.\nVisual: Uses images and symbols (e.g., graphs, signs). Best for complex data.', scheme: ['1 mark for each type with example and key difference.'] },
    { qText: 'Describe how feedback improves the communication process.', answer: '1. Feedback confirms the message was received correctly.\n2. It allows the sender to correct any misunderstandings immediately.\n3. It makes communication a two-way interactive process rather than one-way.', scheme: ['1 mark for each point.'] },
  ],
  fourM: [
    { qText: 'Explain types and methods of communication with suitable examples.', answer: 'Types: Verbal (oral and written) and Non-verbal (body language, gestures, facial expressions).\nOral examples: Phone calls, lectures.\nWritten examples: Emails, letters.\nNon-verbal examples: Eye contact, nodding.\nVisual: Charts, traffic signals.\nEach type serves a different purpose – oral for quick exchange, written for permanent records, non-verbal for emotional expression.', scheme: ['1 mark for verbal types with examples.', '1 mark for non-verbal with examples.', '1 mark for visual.', '1 mark for explaining suitability of each.'] },
    { qText: 'Describe the elements of the communication process in detail.', answer: '1. Sender: Person who creates and initiates the message.\n2. Message: The information or idea being communicated.\n3. Encoding: Converting ideas into words or symbols.\n4. Channel: The medium used (e.g., phone, email, face-to-face).\n5. Receiver: The person who gets the message.\n6. Decoding: Interpreting and understanding the message.\n7. Feedback: Response from receiver confirming understanding.', scheme: ['½ mark for each element correctly named and explained (any 4 elements = 2 marks, all 7 = 4 marks).'] },
    { qText: 'Explain barriers to communication and methods to overcome them.', answer: 'Barriers:\n1. Physical: Noise, large distance.\n2. Language: Jargon, different languages.\n3. Psychological: Stress, prejudice.\n4. Cultural: Different customs and beliefs.\nMethods to overcome:\n1. Use simple, clear language.\n2. Choose a quiet environment.\n3. Manage emotions before communicating.\n4. Learn about and respect cultural differences.', scheme: ['2 marks for explaining 4 barriers.', '2 marks for corresponding solutions.'] },
    { qText: 'Write a detailed note on effective communication skills.', answer: "Effective communication requires the 7 C's: Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous.\nKey skills: 1. Active listening – paying full attention to the speaker. 2. Appropriate body language – maintaining eye contact and open posture. 3. Using simple language – avoiding unnecessary jargon. 4. Seeking feedback – to ensure the message was understood.\nPractising these skills leads to academic, personal, and professional success.", scheme: ["2 marks for the 7 C's.", '2 marks for active listening, body language, and feedback.'] },
    { qText: 'Explain the importance of communication skills in personal and professional life.', answer: 'Personal life: Helps resolve conflicts, build strong relationships, and express emotions clearly to family and friends.\nProfessional life:\n1. Clear instructions improve team performance.\n2. Effective emails ensure smooth business communication.\n3. Good presentation skills influence clients and management.\n4. Active listening reduces workplace misunderstandings.\nOverall, strong communication skills are the foundation of success in all areas of life.', scheme: ['2 marks for personal life importance with examples.', '2 marks for professional life importance with examples.'] },
  ],
  fiveM: [
    { qText: 'Explain the complete communication process with examples from classroom life.', answer: 'Steps: Sender (Teacher) → Encoding (preparing lesson) → Message (content) → Channel (speech, whiteboard) → Receiver (Students) → Decoding (understanding) → Feedback (student answers questions).\nBarriers faced: Outside noise, student distraction.\nOvercoming: Clear speech, eye contact, asking check questions.\nThis complete cycle ensures effective classroom learning and confirms understanding at each stage.', scheme: ['1 mark for each of the 5 stages with classroom example.'] },
    { qText: 'Describe verbal and non-verbal communication in detail with examples.', answer: 'Verbal Communication:\n- Oral: Speaking (lecture, phone call). Immediate but no permanent record.\n- Written: Text (emails, letters, notices). Provides permanent record.\nNon-verbal Communication:\n- Body language: Gestures, facial expressions, eye contact, posture.\n- Advantages: Conveys emotions, reinforces spoken words.\nExample: A teacher nodding while a student speaks (non-verbal) combined with explaining a concept verbally creates the most effective communication.', scheme: ['2 marks for verbal types and examples.', '2 marks for non-verbal types and examples.', '1 mark for synthesis with combined example.'] },
    { qText: 'Explain common barriers to communication and suggest ways to remove them.', answer: 'Barriers:\n1. Physical: Noise, distance.\n2. Language: Jargon, different native languages.\n3. Psychological: Stress, prejudice, assumptions.\n4. Cultural: Different customs and traditions.\n5. Technological: Poor internet or signal connectivity.\nSolutions:\n1. Use simple and clear language.\n2. Choose an appropriate, quiet environment.\n3. Develop emotional intelligence and manage stress.\n4. Be culturally sensitive and open-minded.\n5. Use reliable and tested communication tools.', scheme: ['½ mark for each barrier (5 × ½ = 2½ marks).', '½ mark for each solution (5 × ½ = 2½ marks).'] },
    { qText: "Write a detailed note on the 7 C's of effective communication.", answer: "1. Clear: Message should be simple and easy to understand.\n2. Concise: Keep the message brief and to the point.\n3. Concrete: Provide specific facts and figures.\n4. Correct: Use accurate grammar, spelling, and factual information.\n5. Coherent: The message should be logical and consistent.\n6. Complete: Include all necessary information.\n7. Courteous: Show respect and politeness in tone.\nFollowing the 7 C's ensures the message is received exactly as intended, avoiding misunderstandings.", scheme: ['½ mark for each C with brief explanation (7 × ½ = 3½ marks).', '1½ marks for overall conclusion.'] },
    { qText: 'Explain how communication skills help students in school and future career.', answer: 'In School:\n1. Helps students ask questions and clear doubts confidently.\n2. Enables effective participation in group discussions and team projects.\n3. Improves presentation and project submission quality.\n4. Builds confidence in expressing ideas and opinions.\nIn Career:\n1. Effective communication ensures correct instruction-following.\n2. Good written communication creates a professional impression.\n3. Strong presentation skills influence hiring decisions.\n4. Teamwork and leadership both depend on clear communication.', scheme: ['2 marks for school importance (4 points × ½).', '3 marks for career importance (4+ points with explanation).'] },
  ],
}

// ── 2. SELF MANAGEMENT SKILLS ─────────────────────────────────────────────────
const SELF_MGMT: TopicBank = {
  oneM: [
    { qText: 'What is self-management?', answer: 'Self-management is the ability to manage one\'s own behaviour, emotions, and time effectively to achieve personal and professional goals.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any two self-management skills.', answer: 'Time management and stress management.', scheme: ['½ mark for each correct skill.'] },
    { qText: 'What is stress?', answer: 'Stress is a feeling of emotional or physical tension caused by demands or challenges that exceed a person\'s perceived ability to cope.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is time management?', answer: 'Time management is the process of planning and controlling how much time to spend on different activities to increase efficiency and productivity.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is empathy?', answer: 'Empathy is the ability to understand and share the feelings of another person.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name one technique to manage stress.', answer: 'Deep breathing, meditation, exercise, or talking to a friend.', scheme: ['1 mark for any one valid technique.'] },
    { qText: 'What is anger management?', answer: 'Anger management is the process of learning to recognise signs of anger and taking steps to calm down and handle the situation constructively.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is goal setting?', answer: 'Goal setting is the process of identifying something you want to achieve and establishing a clear plan to reach it.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is self-motivation?', answer: 'Self-motivation is the ability to drive yourself to take initiative and keep working towards your goals without external pressure.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name one positive outcome of good self-management.', answer: 'Improved productivity, reduced stress, or better academic performance.', scheme: ['1 mark for any valid outcome.'] },
  ],
  twoM: [
    { qText: 'Write two techniques to manage stress effectively.', answer: '1. Deep breathing exercises to calm the nervous system.\n2. Regular physical exercise to release stress hormones.', scheme: ['1 mark for each valid technique.'] },
    { qText: 'Explain the importance of time management for students.', answer: 'Time management helps students complete their homework and assignments on time. It reduces last-minute panic and stress, and allows time for both study and recreation.', scheme: ['1 mark for academic benefit.', '1 mark for stress reduction benefit.'] },
    { qText: 'What is the difference between self-discipline and self-motivation?', answer: 'Self-discipline: The ability to control impulses and stay on task even when it is difficult.\nSelf-motivation: The inner drive to start and continue working towards goals.', scheme: ['1 mark for self-discipline.', '1 mark for self-motivation.'] },
    { qText: 'Write two signs that a person is not managing their time well.', answer: '1. Always submitting assignments late or missing deadlines.\n2. Feeling constantly overwhelmed, stressed, and unable to complete tasks.', scheme: ['1 mark for each valid sign.'] },
    { qText: 'What is SMART goal setting? Mention any two letters.', answer: 'SMART stands for Specific, Measurable, Achievable, Relevant, Time-bound. Goals should be clear and specific (S) and achievable within a given time frame (T).', scheme: ['1 mark for full form.', '1 mark for explaining any two letters.'] },
    { qText: 'Why is empathy an important self-management skill?', answer: 'Empathy allows a person to understand others\' feelings and perspectives, which leads to better relationships, teamwork, and conflict resolution.', scheme: ['1 mark for explanation.', '1 mark for benefit.'] },
    { qText: 'Write two consequences of poor stress management.', answer: '1. Decline in academic or work performance.\n2. Health problems such as headaches or difficulty sleeping.', scheme: ['1 mark for each consequence.'] },
    { qText: 'How does self-awareness help in self-management?', answer: 'Self-awareness helps a person identify their strengths and weaknesses. Knowing one\'s limitations allows for better planning, time allocation, and seeking help where needed.', scheme: ['1 mark for identifying strengths/weaknesses.', '1 mark for how it aids planning.'] },
  ],
  threeM: [
    { qText: 'Describe any three techniques to manage time effectively.', answer: '1. Prioritisation: Identify the most important tasks and complete them first.\n2. To-do lists: Write down all tasks to stay organized and avoid forgetting.\n3. Avoiding procrastination: Start tasks immediately instead of delaying them.', scheme: ['1 mark for each technique with explanation.'] },
    { qText: 'Explain the causes and effects of stress on a student\'s performance.', answer: 'Causes: Exam pressure, family problems, too many tasks.\nEffects: 1. Reduced concentration and focus. 2. Decline in academic performance. 3. Health issues like headache and fatigue.\nAddressing stress leads to improved well-being and better results.', scheme: ['1 mark for causes.', '2 marks for three effects.'] },
    { qText: 'Explain how anger management helps in building better relationships.', answer: '1. Controlling anger prevents hurtful words that damage relationships.\n2. Constructive expression of feelings builds trust with others.\n3. Remaining calm under pressure shows maturity and earns respect from peers and teachers.', scheme: ['1 mark for each point.'] },
    { qText: 'Describe the importance of self-management skills in professional life.', answer: '1. Punctuality and time management impress employers.\n2. Stress management maintains productivity during high-pressure situations.\n3. Self-motivation drives continuous improvement without needing external supervision.', scheme: ['1 mark for each point.'] },
    { qText: 'Explain the concept of emotional intelligence and its role in self-management.', answer: 'Emotional intelligence (EI) is the ability to understand, manage, and use emotions effectively.\nRole in self-management:\n1. Self-awareness: Recognising own emotions.\n2. Self-regulation: Controlling impulsive reactions.\n3. Empathy: Understanding others to respond appropriately.', scheme: ['1 mark for definition.', '2 marks for three roles.'] },
  ],
  fourM: [
    { qText: 'Explain the importance of self-management skills for a student\'s academic and personal success.', answer: 'Academic success: 1. Time management ensures all subjects get equal attention. 2. Stress management prevents burnout during exams. 3. Goal setting gives direction to study.\nPersonal success: 1. Empathy builds healthy friendships. 2. Self-motivation drives continuous learning. 3. Anger management prevents conflicts. 4. Self-discipline maintains healthy habits.', scheme: ['2 marks for academic success.', '2 marks for personal success.'] },
    { qText: 'Describe SMART goal-setting with one example.', answer: 'SMART = Specific, Measurable, Achievable, Relevant, Time-bound.\nS: Learn Python programming.\nM: Complete 3 chapters per week.\nA: With 1 hour of study daily.\nR: Relevant to future IT career goals.\nT: Complete within 2 months.\nSMART goals ensure that students have a clear, trackable, and realistic plan.', scheme: ['½ mark for each letter of SMART (2½ marks).', '1½ marks for complete example.'] },
    { qText: 'Explain any four common stress management techniques.', answer: '1. Deep breathing: Slows heart rate and calms the mind.\n2. Exercise: Releases endorphins which reduce stress.\n3. Meditation: Clears mental clutter and improves focus.\n4. Talking to someone: Sharing problems reduces mental burden.\nUsing these regularly helps maintain mental and physical health.', scheme: ['1 mark for each technique with explanation.'] },
    { qText: 'Explain the relationship between self-management and career readiness.', answer: 'Self-management prepares students for professional environments:\n1. Punctuality and deadline-meeting demonstrate reliability.\n2. Emotional regulation prevents workplace conflicts.\n3. Goal-oriented thinking drives career growth.\n4. Self-motivation reduces dependence on supervision.\nEmployers actively seek candidates who demonstrate self-management abilities.', scheme: ['1 mark for each of 4 points.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on self-management skills and their importance in student and professional life.', answer: 'Self-management is the ability to direct one\'s own emotions, behaviour, and time.\nKey skills: Time management, stress management, anger management, empathy, goal-setting, self-motivation.\nIn student life: Helps meet deadlines, reduces exam anxiety, builds positive relationships.\nIn professional life: Punctuality, meeting targets, and emotional stability are valued.\nDeveloping these skills ensures lifelong personal and professional success.', scheme: ['1 mark for definition.', '2 marks for listing skills with examples.', '1 mark for student life.', '1 mark for professional life.'] },
    { qText: 'Explain the various time management strategies and their importance for students.', answer: 'Strategies:\n1. Prioritisation (Urgent/Important matrix).\n2. To-do lists and daily planners.\n3. Pomodoro technique (25 min work, 5 min break).\n4. Avoiding social media during study time.\n5. Setting realistic daily goals.\nImportance: Reduces stress, improves academic performance, ensures time for co-curricular activities, and builds the habit of discipline that carries into professional life.', scheme: ['2½ marks for 5 strategies (½ each).', '2½ marks for explaining importance.'] },
  ],
}

// ── 3. ICT SKILLS ─────────────────────────────────────────────────────────────
const ICT_SKILLS: TopicBank = {
  oneM: [
    { qText: 'What does ICT stand for?', answer: 'ICT stands for Information and Communication Technology.', scheme: ['1 mark for correct full form.'] },
    { qText: 'Name any two input devices.', answer: 'Keyboard and Mouse.', scheme: ['½ mark for each correct device.'] },
    { qText: 'Name any two output devices.', answer: 'Monitor and Printer.', scheme: ['½ mark for each correct device.'] },
    { qText: 'What is hardware?', answer: 'Hardware refers to the physical components of a computer that can be seen and touched, such as the keyboard, mouse, and monitor.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is software?', answer: 'Software is a set of programs and instructions that tell the computer what to do. It cannot be physically touched.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name one example of system software.', answer: 'Operating System (e.g., Windows, Linux, Android).', scheme: ['1 mark for correct example.'] },
    { qText: 'What is an operating system?', answer: 'An operating system (OS) is system software that manages the computer\'s hardware and software resources and provides basic services for all programs.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is the internet?', answer: 'The internet is a global network of interconnected computers that allows sharing of information and communication worldwide.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What does CPU stand for?', answer: 'CPU stands for Central Processing Unit.', scheme: ['1 mark for correct full form.'] },
    { qText: 'Name one storage device.', answer: 'Hard disk drive (HDD), Pen drive, or SSD.', scheme: ['1 mark for any one correct device.'] },
    { qText: 'What is an email?', answer: 'An email (electronic mail) is a method of exchanging digital messages over the internet.', scheme: ['1 mark for correct definition.'] },
  ],
  twoM: [
    { qText: 'Differentiate between hardware and software with one example each.', answer: 'Hardware: Physical components of a computer. Example: Keyboard.\nSoftware: Programs and instructions that run on a computer. Example: Microsoft Word.', scheme: ['1 mark for hardware with example.', '1 mark for software with example.'] },
    { qText: 'Write two advantages of using the internet in daily life.', answer: '1. Enables quick communication through email and video calls.\n2. Provides access to vast information for learning and research.', scheme: ['1 mark for each advantage.'] },
    { qText: 'Differentiate between system software and application software.', answer: 'System software: Manages the hardware and provides a platform for other programs. Example: Windows OS.\nApplication software: Programs designed for specific user tasks. Example: MS Word, VLC Player.', scheme: ['1 mark for system software with example.', '1 mark for application software with example.'] },
    { qText: 'What is a computer network? Write one use.', answer: 'A computer network is a group of interconnected computers that share data and resources.\nUse: Sharing internet connection or printers across multiple computers.', scheme: ['1 mark for definition.', '1 mark for use.'] },
    { qText: 'Write two precautions for safe internet usage.', answer: '1. Never share personal information like passwords or phone numbers with strangers online.\n2. Use a strong, unique password and change it regularly.', scheme: ['1 mark for each precaution.'] },
    { qText: 'What is a search engine? Name one example.', answer: 'A search engine is a web-based tool that allows users to search for information on the internet.\nExample: Google.', scheme: ['1 mark for definition.', '1 mark for example.'] },
    { qText: 'What is the difference between RAM and ROM?', answer: 'RAM (Random Access Memory): Temporary memory that stores data currently in use. Data is lost when power is off.\nROM (Read Only Memory): Permanent memory that stores data even when power is off.', scheme: ['1 mark for RAM.', '1 mark for ROM.'] },
    { qText: 'Write two uses of ICT in education.', answer: '1. Digital classrooms and online learning platforms improve access to education.\n2. Educational software and videos make complex topics easy to understand.', scheme: ['1 mark for each use.'] },
  ],
  threeM: [
    { qText: 'Describe the basic components of a computer system with their functions.', answer: '1. Input Devices: Allow users to enter data (e.g., keyboard, mouse).\n2. CPU: Processes all instructions and data (brain of the computer).\n3. Memory (RAM): Stores data currently being used.\n4. Output Devices: Display or print results (e.g., monitor, printer).\n5. Storage: Stores data permanently (e.g., hard disk).', scheme: ['1 mark for each of 3 components with function.'] },
    { qText: 'Explain the importance of ICT skills in the modern workplace.', answer: '1. Digital communication: Employees use email and video calls to collaborate.\n2. Data management: Software like spreadsheets organizes business data.\n3. Problem-solving: ICT tools automate repetitive tasks and improve efficiency.\nICT skills are now a basic requirement in almost every profession.', scheme: ['1 mark for each point.'] },
    { qText: 'Explain the concept of cyber safety. Name three cyber threats.', answer: 'Cyber safety is the practice of protecting oneself from online threats and risks.\nThree cyber threats: 1. Phishing (fake emails to steal information). 2. Malware (harmful software). 3. Hacking (unauthorized access to systems).', scheme: ['1 mark for definition.', '1 mark for each threat named.'] },
    { qText: 'Describe three advantages of ICT in daily life.', answer: '1. Communication: Video calls and emails connect people globally instantly.\n2. Education: E-learning and online resources provide knowledge from anywhere.\n3. Business: Online transactions and digital tools improve productivity and efficiency.', scheme: ['1 mark for each advantage with explanation.'] },
  ],
  fourM: [
    { qText: 'Explain the evolution of computers with the major generations.', answer: '1st Gen (1940s-50s): Vacuum tubes, large and slow. 2nd Gen (1950s-60s): Transistors, faster and smaller. 3rd Gen (1960s-70s): Integrated circuits, more reliable. 4th Gen (1970s-present): Microprocessors, powerful and affordable. 5th Gen (present-future): AI and quantum computing.', scheme: ['1 mark for each generation with key technology (any 4 = 4 marks).'] },
    { qText: 'Explain the uses and importance of ICT in four different fields.', answer: '1. Education: Online classes, smart boards, e-books.\n2. Healthcare: Patient records, telemedicine, diagnostics.\n3. Business: Online transactions, digital marketing, automation.\n4. Entertainment: Streaming services, gaming, digital art.', scheme: ['1 mark for each field with ICT use.'] },
    { qText: 'Describe the key components of a computer and their roles in detail.', answer: '1. Input devices: Keyboard, mouse, scanner – for entering data.\n2. CPU (Processor): Executes instructions.\n3. Memory (RAM & ROM): Temporary and permanent data storage.\n4. Output devices: Monitor, printer – for displaying results.\n5. Storage: HDD, SSD – for permanent data storage.', scheme: ['1 mark for each of 4 components with role.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on ICT skills and their importance in modern life and work.', answer: 'ICT (Information and Communication Technology) encompasses computers, the internet, software, and communication devices.\nKey ICT skills: Word processing, spreadsheet use, email communication, internet research, data management, basic programming awareness.\nIn education: E-learning, digital libraries, online collaboration.\nIn work: Remote working, data analysis, digital communication, presentation creation.\nICT skills are now essential for employment in every sector.', scheme: ['1 mark for definition.', '2 marks for key skills.', '1 mark for education use.', '1 mark for work use.'] },
    { qText: 'Explain the concept of cyber safety and how students can protect themselves online.', answer: 'Cyber safety is protecting oneself from online threats.\nThreats: Phishing, malware, cyberbullying, hacking, identity theft.\nProtection measures:\n1. Use strong, unique passwords.\n2. Never share personal information online.\n3. Use antivirus software.\n4. Verify websites before entering information.\n5. Report cyberbullying to trusted adults.\nStudents must develop digital citizenship skills for safe and responsible internet use.', scheme: ['1 mark for definition.', '2 marks for 4 threats.', '2 marks for 5 protection measures.'] },
  ],
}

// ── 4. DIGITAL DOCUMENTATION ──────────────────────────────────────────────────
const DIGITAL_DOC: TopicBank = {
  oneM: [
    { qText: 'What is a word processor?', answer: 'A word processor is software used to create, edit, format, and print text documents. Example: LibreOffice Writer or MS Word.', scheme: ['1 mark for correct definition with example.'] },
    { qText: 'Name one example of word processing software.', answer: 'LibreOffice Writer or Microsoft Word.', scheme: ['1 mark for any valid example.'] },
    { qText: 'What is the function of the spell-check feature in a word processor?', answer: 'The spell-check feature automatically identifies and highlights spelling mistakes in the document.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is Mail Merge?', answer: 'Mail Merge is a feature that allows creation of multiple personalised documents (like letters or labels) using a main document and a data source.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a template in word processing?', answer: 'A template is a pre-designed document layout that can be reused to create new documents without starting from scratch.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any two text formatting options in LibreOffice Writer.', answer: 'Bold and Italic. (Also accepted: Underline, Font size, Font color)', scheme: ['½ mark for each correct option.'] },
    { qText: 'What is paragraph formatting?', answer: 'Paragraph formatting involves changing alignment, line spacing, indentation, and other properties of a paragraph.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is the purpose of the "Find and Replace" feature?', answer: 'Find and Replace is used to quickly find a specific word or phrase in the document and replace it with another word or phrase.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the difference between Save and Save As?', answer: 'Save: Saves changes to the existing file.\nSave As: Saves the file with a new name or in a different location or format.', scheme: ['½ mark for Save.', '½ mark for Save As.'] },
    { qText: 'Name any two page layout settings in a word processor.', answer: 'Page margins and page orientation (Portrait/Landscape).', scheme: ['½ mark for each correct setting.'] },
  ],
  twoM: [
    { qText: 'Write two advantages of using word processing software over handwriting.', answer: '1. Easy editing and correction without erasing or rewriting.\n2. Professional formatting options make documents look neat and presentable.', scheme: ['1 mark for each advantage.'] },
    { qText: 'Explain the steps to insert a table in LibreOffice Writer.', answer: '1. Click on the Insert menu.\n2. Select Table.\n3. Set the number of rows and columns.\n4. Click OK to insert the table.', scheme: ['½ mark for each correct step (any 4 steps = 2 marks).'] },
    { qText: 'What is the difference between character formatting and paragraph formatting?', answer: 'Character formatting: Changes appearance of individual characters (e.g., Bold, Italic, Font size).\nParagraph formatting: Changes properties of entire paragraphs (e.g., Alignment, Line spacing, Indentation).', scheme: ['1 mark for character formatting.', '1 mark for paragraph formatting.'] },
    { qText: 'Explain the use of styles in LibreOffice Writer.', answer: 'Styles are pre-defined sets of formatting (font, size, colour) that can be applied to text with one click. They ensure consistent formatting throughout a document.', scheme: ['1 mark for definition.', '1 mark for use/benefit.'] },
    { qText: 'Write the steps to use Mail Merge to create personalised letters.', answer: '1. Create the main document (letter template).\n2. Connect it to a data source (spreadsheet with names/addresses).\n3. Insert merge fields at appropriate places.\n4. Run the merge to generate individual letters.', scheme: ['½ mark for each step.'] },
    { qText: 'Differentiate between a header and a footer in a document.', answer: 'Header: Text or information that appears at the top of every page (e.g., document title).\nFooter: Text or information that appears at the bottom of every page (e.g., page number).', scheme: ['1 mark for header.', '1 mark for footer.'] },
    { qText: 'What is Track Changes in a word processor? What is its use?', answer: 'Track Changes is a feature that records all edits made to a document, highlighting additions and deletions.\nUse: Useful for collaborative editing where multiple people review and suggest changes.', scheme: ['1 mark for definition.', '1 mark for use.'] },
    { qText: 'Write two steps to insert an image into a document.', answer: '1. Click Insert menu → Image → From File.\n2. Browse and select the image file, then click Open/Insert.', scheme: ['1 mark for each step.'] },
  ],
  threeM: [
    { qText: 'Explain the steps to create a Mail Merge document in LibreOffice Writer.', answer: '1. Open a new document and type the letter template.\n2. Go to Tools → Mail Merge Wizard.\n3. Select the data source (e.g., a Calc spreadsheet with names).\n4. Insert merge fields (e.g., <<Name>>, <<Address>>) in the appropriate places.\n5. Preview the merged documents and then print or save.', scheme: ['1 mark for creating template.', '1 mark for connecting data source.', '1 mark for inserting fields and merging.'] },
    { qText: 'Describe any three features of LibreOffice Writer that help in formatting a professional document.', answer: '1. Styles and Templates: Apply consistent formatting throughout.\n2. Headers and Footers: Display page numbers, titles, and dates.\n3. Table of Contents: Auto-generated from headings for quick navigation.', scheme: ['1 mark for each feature with explanation.'] },
    { qText: 'Explain the difference between portrait and landscape page orientation. When is each used?', answer: 'Portrait: Page is taller than it is wide (vertical). Used for standard documents like letters and reports.\nLandscape: Page is wider than it is tall (horizontal). Used for wide tables, presentations, and certificates.', scheme: ['1 mark for portrait definition and use.', '1 mark for landscape definition.', '1 mark for use cases.'] },
    { qText: 'Write step-by-step instructions to set page margins and page size in LibreOffice Writer.', answer: '1. Click Format menu → Page Style.\n2. Go to the Page tab.\n3. Set paper size (e.g., A4) and orientation.\n4. Set the top, bottom, left, and right margins as required.\n5. Click OK to apply.', scheme: ['1 mark for each stage.'] },
  ],
  fourM: [
    { qText: 'Explain the various features of LibreOffice Writer used in creating a professional document.', answer: '1. Styles: Consistent formatting for headings and paragraphs.\n2. Headers/Footers: Page numbers and document titles.\n3. Table of Contents: Generated automatically from headings.\n4. Mail Merge: Personalised mass letters.\n5. Spell Check: Corrects spelling errors automatically.\n6. Find and Replace: Quick editing across the document.', scheme: ['1 mark for each of 4 features with explanation.'] },
    { qText: 'Describe the complete process of creating a Mail Merge letter for a school function invitation.', answer: '1. Create the invitation letter in Writer with merge field placeholders (<<Name>>, <<Class>>).\n2. Create a Calc spreadsheet with student names, classes.\n3. Open Mail Merge Wizard in Writer, link to the spreadsheet.\n4. Match fields: <<Name>> → Name column, <<Class>> → Class column.\n5. Preview all letters and merge to print/save individual invitations.', scheme: ['1 mark for each of 4 main stages.'] },
    { qText: 'Explain character formatting and paragraph formatting with examples.', answer: 'Character Formatting: Applied to selected characters.\nExamples: Bold, Italic, Underline, font size, font colour.\nShortcuts: Ctrl+B (Bold), Ctrl+I (Italic).\n\nParagraph Formatting: Applied to entire paragraphs.\nExamples: Text alignment (left/centre/right/justify), line spacing (1.0, 1.5, 2.0), indentation, numbered/bulleted lists.\nBoth are accessed from the Format menu or the formatting toolbar.', scheme: ['2 marks for character formatting with examples.', '2 marks for paragraph formatting with examples.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on the features of LibreOffice Writer as a word processing tool.', answer: 'LibreOffice Writer is a free, open-source word processor.\nKey features:\n1. Text editing and formatting (bold, italic, underline, font, size, colour).\n2. Paragraph formatting (alignment, line spacing, indentation).\n3. Tables for organising data within documents.\n4. Inserting images, charts, and shapes.\n5. Headers, footers, and page numbers.\n6. Styles and templates for consistent professional look.\n7. Spell check and Grammar check.\n8. Mail Merge for personalised mass documents.\n9. Track Changes for collaborative editing.\n10. Export to PDF for sharing.', scheme: ['½ mark for each feature (10 features × ½ = 5 marks).'] },
    { qText: 'Explain the complete process of creating a professional newsletter using LibreOffice Writer.', answer: '1. Set page layout: A4, landscape, 2 columns (Format → Columns).\n2. Add a header with the newsletter name and date.\n3. Apply Heading styles (Heading 1, Heading 2) for articles.\n4. Insert images related to articles.\n5. Add text boxes for highlights or captions.\n6. Use styles for consistent paragraph formatting.\n7. Insert page borders for a professional look.\n8. Proof-read using Spell Check.\n9. Export or print the final newsletter.', scheme: ['1 mark for each main step (any 5 steps = 5 marks).'] },
  ],
}

// ── 5. ELECTRONIC SPREADSHEET ─────────────────────────────────────────────────
const SPREADSHEET: TopicBank = {
  oneM: [
    { qText: 'What is a spreadsheet?', answer: 'A spreadsheet is a software tool used to organise, calculate, and analyse data in rows and columns. Example: LibreOffice Calc or MS Excel.', scheme: ['1 mark for correct definition with example.'] },
    { qText: 'What is a cell in a spreadsheet?', answer: 'A cell is the smallest unit of a spreadsheet, formed by the intersection of a row and a column. It is identified by a cell reference (e.g., A1, B3).', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a cell reference?', answer: 'A cell reference is the address of a cell, consisting of the column letter and row number (e.g., A1, C5).', scheme: ['1 mark for correct definition.'] },
    { qText: 'Which function is used to find the sum of a range in Calc?', answer: 'SUM() function. Example: =SUM(A1:A10)', scheme: ['1 mark for correct function.'] },
    { qText: 'Which function is used to find the average of values in a range?', answer: 'AVERAGE() function. Example: =AVERAGE(B1:B5)', scheme: ['1 mark for correct function.'] },
    { qText: 'Which function returns the highest value in a range?', answer: 'MAX() function. Example: =MAX(C1:C10)', scheme: ['1 mark for correct function.'] },
    { qText: 'Which function returns the lowest value in a range?', answer: 'MIN() function. Example: =MIN(D1:D10)', scheme: ['1 mark for correct function.'] },
    { qText: 'What is a formula in a spreadsheet?', answer: 'A formula is an expression that starts with an = sign and performs calculations using values, cell references, and operators.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is the difference between a row and a column in a spreadsheet?', answer: 'A row is a horizontal set of cells identified by numbers (1, 2, 3...).\nA column is a vertical set of cells identified by letters (A, B, C...).', scheme: ['½ mark for each.'] },
    { qText: 'What is absolute cell referencing?', answer: 'Absolute cell referencing locks the row and column so the reference does not change when the formula is copied. It is denoted by the $ symbol (e.g., $A$1).', scheme: ['1 mark for correct definition with example.'] },
    { qText: 'Name one type of chart available in LibreOffice Calc.', answer: 'Bar chart, Line chart, Pie chart, or Column chart.', scheme: ['1 mark for any valid chart type.'] },
  ],
  twoM: [
    { qText: 'Differentiate between absolute and relative cell referencing.', answer: 'Relative referencing: The cell reference changes when the formula is copied to a new location. Example: =A1+B1 becomes =A2+B2 when copied down.\nAbsolute referencing: The reference is fixed and does not change. Denoted by $. Example: =$A$1+B1.', scheme: ['1 mark for relative.', '1 mark for absolute.'] },
    { qText: 'Write the syntax of IF function and give one example.', answer: 'Syntax: =IF(condition, value_if_true, value_if_false)\nExample: =IF(A1>=40, "Pass", "Fail") → If marks in A1 are 40 or more, result is Pass, otherwise Fail.', scheme: ['1 mark for syntax.', '1 mark for example.'] },
    { qText: 'Write two advantages of using a spreadsheet for data management.', answer: '1. Automatic calculations using formulas reduce manual effort and errors.\n2. Charts and graphs visually represent data for easy analysis.', scheme: ['1 mark for each advantage.'] },
    { qText: 'What is data sorting in a spreadsheet? How is it performed?', answer: 'Data sorting is arranging data in a specific order (ascending or descending).\nSteps: Select the data range → Go to Data menu → Select Sort → Choose the column and order → Click OK.', scheme: ['1 mark for definition.', '1 mark for steps.'] },
    { qText: 'Explain the COUNT and COUNTA functions with examples.', answer: 'COUNT: Counts only cells containing numbers. Example: =COUNT(A1:A10).\nCOUNTA: Counts all non-empty cells (numbers and text). Example: =COUNTA(B1:B10).', scheme: ['1 mark for COUNT.', '1 mark for COUNTA.'] },
    { qText: 'What is data filtering in a spreadsheet? What is its use?', answer: 'Data filtering is a feature that temporarily hides rows that do not meet a specified condition, showing only relevant data.\nUse: Useful for analysing specific data from a large dataset without deleting records.', scheme: ['1 mark for definition.', '1 mark for use.'] },
    { qText: 'Differentiate between a worksheet and a workbook in LibreOffice Calc.', answer: 'Workbook: The entire Calc file which can contain multiple sheets. Saved as a .ods or .xlsx file.\nWorksheet: A single sheet within the workbook containing rows and columns of data.', scheme: ['1 mark for workbook.', '1 mark for worksheet.'] },
  ],
  threeM: [
    { qText: 'Explain the steps to create a bar chart in LibreOffice Calc.', answer: '1. Select the data range to be plotted.\n2. Go to Insert menu → Chart.\n3. In the Chart Wizard, select Bar chart type.\n4. Set data range and series options.\n5. Add title and labels.\n6. Click Finish to insert the chart.', scheme: ['1 mark for each major step (any 3 steps = 3 marks).'] },
    { qText: 'Explain three mathematical functions in LibreOffice Calc with syntax and examples.', answer: '1. SUM: =SUM(A1:A5) – adds all values in the range.\n2. AVERAGE: =AVERAGE(B1:B5) – calculates mean.\n3. MAX: =MAX(C1:C5) – returns the highest value.', scheme: ['1 mark for each function with syntax and example.'] },
    { qText: 'Explain the concept of cell referencing in spreadsheet with types.', answer: 'Cell referencing identifies a cell by its address.\n1. Relative Reference (A1): Changes when formula is copied.\n2. Absolute Reference ($A$1): Remains fixed when copied.\n3. Mixed Reference ($A1 or A$1): One part fixed, one changes.', scheme: ['1 mark for each type of referencing.'] },
    { qText: 'Describe the steps to apply data validation rules to a cell in LibreOffice Calc.', answer: '1. Select the cell(s) where validation is needed.\n2. Go to Data menu → Validity.\n3. In the Criteria tab, set the condition (e.g., whole numbers between 0 and 100).\n4. In the Error Alert tab, set the error message.\n5. Click OK to apply.', scheme: ['1 mark for each stage (any 3 = 3 marks).'] },
  ],
  fourM: [
    { qText: 'Explain the steps to create a mark sheet for 5 students using LibreOffice Calc with SUM, AVERAGE, MAX, and MIN functions.', answer: '1. Create columns: Name, English, Maths, Science, Total, Average.\n2. Enter student names and marks.\n3. In the Total column: =SUM(B2:D2) for each student.\n4. In the Average column: =AVERAGE(B2:D2).\n5. Below the table: =MAX(E2:E6) for highest total and =MIN(E2:E6) for lowest.', scheme: ['1 mark for table structure.', '1 mark for SUM.', '1 mark for AVERAGE.', '1 mark for MAX/MIN.'] },
    { qText: 'Describe the use of IF function, COUNTIF, and SUMIF with examples.', answer: 'IF: =IF(A1>=40,"Pass","Fail") – Conditional result.\nCOUNTIF: =COUNTIF(A1:A10,">40") – Count cells meeting a condition.\nSUMIF: =SUMIF(A1:A10,">40",B1:B10) – Sum values in B where corresponding A is >40.\nThese functions enable powerful conditional analysis of datasets.', scheme: ['1½ marks for IF with example.', '1 mark for COUNTIF.', '1 mark for SUMIF.', '½ mark for conclusion.'] },
    { qText: 'Explain how to use charts and graphs in LibreOffice Calc for data analysis.', answer: 'Charts visually represent spreadsheet data for easy interpretation.\nSteps:\n1. Select data range.\n2. Insert → Chart → Choose type (Bar, Pie, Line).\n3. Add title, axis labels.\n4. Use Pie chart for proportional data; Line chart for trends; Bar chart for comparisons.\n5. Charts update automatically when underlying data changes.', scheme: ['1 mark for steps.', '1 mark for chart types.', '1 mark for use cases.', '1 mark for auto-update property.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on LibreOffice Calc as a spreadsheet tool, including its features and uses.', answer: 'LibreOffice Calc is a powerful, free spreadsheet application.\nFeatures:\n1. Data entry in cells arranged in rows and columns.\n2. Mathematical functions: SUM, AVERAGE, MAX, MIN, COUNT, IF.\n3. Charts and graphs for visual representation.\n4. Data sorting and filtering.\n5. Conditional formatting for highlighting data.\n6. Cell referencing (Relative, Absolute, Mixed).\n7. Data validation to restrict input.\n8. Multiple sheets per workbook.\n9. Formula Auditing for error checking.\n10. Export to PDF or Excel format.\nUses: Student mark sheets, budgets, inventory management, attendance records.', scheme: ['½ mark for each feature (10 features × ½ = 5 marks).'] },
  ],
}

// ── 6. DATABASE MANAGEMENT SYSTEM ─────────────────────────────────────────────
const DATABASE: TopicBank = {
  oneM: [
    { qText: 'What is a database?', answer: 'A database is an organised collection of structured data stored and managed electronically for easy access, retrieval, and management.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a table in a database?', answer: 'A table is a collection of related data organised in rows and columns within a database.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a primary key in a database?', answer: 'A primary key is a field (or set of fields) that uniquely identifies each record in a table. No two records can have the same primary key value.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a record in a database?', answer: 'A record is a single row in a database table, representing one complete set of information about a specific entity.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a field in a database?', answer: 'A field is a single column in a database table that stores one particular type of information (e.g., Name, Age, Roll Number).', scheme: ['1 mark for correct definition.'] },
    { qText: 'What does DBMS stand for?', answer: 'DBMS stands for Database Management System.', scheme: ['1 mark for correct full form.'] },
    { qText: 'Name one example of database management software.', answer: 'LibreOffice Base, MySQL, Microsoft Access, or Oracle.', scheme: ['1 mark for any valid example.'] },
    { qText: 'What is a query in a database?', answer: 'A query is a request to retrieve, update, or manipulate data from a database based on specified conditions.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a foreign key?', answer: 'A foreign key is a field in a database table that links to the primary key of another table to establish a relationship between them.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a form in LibreOffice Base?', answer: 'A form is a user-friendly interface created to enter, edit, and view records in a database without working directly with the table.', scheme: ['1 mark for correct definition.'] },
  ],
  twoM: [
    { qText: 'Differentiate between a field and a record in a database.', answer: 'Field: A single column representing one type of data for all records (e.g., "Name" column).\nRecord: A single row containing all data for one entity (e.g., all information about one student).', scheme: ['1 mark for field.', '1 mark for record.'] },
    { qText: 'Write two advantages of using a DBMS over a file system.', answer: '1. Reduces data redundancy by storing data in one place.\n2. Provides data security and access control, ensuring only authorised users can access data.', scheme: ['1 mark for each advantage.'] },
    { qText: 'Explain the concept of a primary key with an example.', answer: 'A primary key uniquely identifies each record in a table. No two rows can have the same primary key value and it cannot be empty (NULL).\nExample: In a Student table, RollNumber can be the primary key since each student has a unique roll number.', scheme: ['1 mark for explanation.', '1 mark for example.'] },
    { qText: 'What is a report in LibreOffice Base? What is its use?', answer: 'A report is a formatted output generated from database data, designed for printing or presenting information.\nUse: Used to create summaries, invoices, mark sheets, or printed lists from database records.', scheme: ['1 mark for definition.', '1 mark for use.'] },
    { qText: 'Differentiate between a table and a query in a database.', answer: 'Table: Stores the actual data in rows and columns.\nQuery: Retrieves specific data from one or more tables based on conditions. A query does not store data permanently.', scheme: ['1 mark for table.', '1 mark for query.'] },
  ],
  threeM: [
    { qText: 'Explain the components of a database management system.', answer: '1. Tables: Store data in rows and columns.\n2. Forms: User interface for data entry.\n3. Queries: Retrieve specific data based on conditions.\n4. Reports: Formatted output for printing or presentation.\n5. Relationships: Links between tables using primary and foreign keys.', scheme: ['1 mark for each of 3 components with explanation.'] },
    { qText: 'Describe the steps to create a table in LibreOffice Base.', answer: '1. Open LibreOffice Base and create a new database.\n2. Click on Tables → Create Table in Design View.\n3. Add field names and data types (e.g., Name: Text, Age: Number).\n4. Set a primary key field.\n5. Save the table with a name.', scheme: ['1 mark for each step (any 3 = 3 marks).'] },
    { qText: 'Explain different types of relationships in a database.', answer: '1. One-to-One: One record in Table A relates to one record in Table B. Example: A person has one passport.\n2. One-to-Many: One record in Table A relates to many records in Table B. Example: One class has many students.\n3. Many-to-Many: Many records in A relate to many in B. Example: Students enrolled in multiple courses.', scheme: ['1 mark for each relationship with example.'] },
  ],
  fourM: [
    { qText: 'Explain the concept of a DBMS and describe its four main components with examples.', answer: 'DBMS (Database Management System) is software for creating, managing, and accessing databases.\n1. Tables: Structured data storage (e.g., Student table with RollNo, Name, Class).\n2. Queries: Data retrieval (e.g., find all students in Class IX).\n3. Forms: User-friendly data entry interface.\n4. Reports: Formatted printed output (e.g., mark sheet).\nExample DBMS: LibreOffice Base, MySQL.', scheme: ['1 mark for DBMS definition.', '1 mark for each of 3 components with example.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on Database Management Systems, their advantages, and components.', answer: 'A DBMS (Database Management System) is software that manages databases efficiently.\nComponents: Tables (store data), Forms (data entry), Queries (data retrieval), Reports (formatted output), Relationships (linking tables).\nAdvantages: 1. Reduces data redundancy. 2. Ensures data consistency. 3. Provides data security. 4. Enables easy data retrieval. 5. Supports multi-user access.\nExamples: LibreOffice Base, MySQL, Oracle, MS Access.\nApplications: School records, bank databases, hospital patient management.', scheme: ['1 mark for definition.', '1 mark for components.', '1 mark for 3 advantages.', '1 mark for examples.', '1 mark for applications.'] },
  ],
}

// ═════════════════════════════════════════════════════════════════════════════
//  QUESTION BANKS — CS 083
// ═════════════════════════════════════════════════════════════════════════════

// ── 7. PYTHON VARIABLES AND DATA TYPES ───────────────────────────────────────
const PYTHON_DATATYPES: TopicBank = {
  oneM: [
    { qText: 'What is a variable in Python?', answer: 'A variable is a named memory location used to store a value that can change during program execution.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any four data types in Python.', answer: 'int, float, str (string), bool (boolean).', scheme: ['½ mark for any two; 1 mark for any four.'] },
    { qText: 'What is the output of: print(type(10))?', answer: "<class 'int'>", scheme: ['1 mark for correct output.'] },
    { qText: "What is the output of: print(type('Hello'))?", answer: "<class 'str'>", scheme: ['1 mark for correct output.'] },
    { qText: 'What is the output of: print(type(3.14))?', answer: "<class 'float'>", scheme: ['1 mark for correct output.'] },
    { qText: 'What is the output of: print(type(True))?', answer: "<class 'bool'>", scheme: ['1 mark for correct output.'] },
    { qText: 'What is typecasting in Python?', answer: 'Typecasting is the process of converting a variable from one data type to another using functions like int(), float(), or str().', scheme: ['1 mark for correct definition.'] },
    { qText: 'What will be the output of: print(int(3.7))?', answer: '3', scheme: ['1 mark for correct output.'] },
    { qText: 'What will be the output of: print(float(5))?', answer: '5.0', scheme: ['1 mark for correct output.'] },
    { qText: 'State true or false: Variable names in Python are case-sensitive.', answer: 'True. Python treats "Marks" and "marks" as different variables.', scheme: ['1 mark for correct answer.'] },
    { qText: "What is the output of: x = 5\nprint(x)", answer: '5', scheme: ['1 mark for correct answer.'] },
    { qText: 'Which of these is a valid Python variable name: 1name, _name, my-name?', answer: '_name is the only valid variable name.', scheme: ['1 mark for correct answer.'] },
  ],
  twoM: [
    { qText: 'Differentiate between int and float data types in Python with examples.', answer: 'int: Stores whole numbers without decimal points. Example: age = 17\nfloat: Stores numbers with decimal points. Example: height = 5.9', scheme: ['1 mark for int with example.', '1 mark for float with example.'] },
    { qText: 'Explain the concept of dynamic typing in Python with an example.', answer: 'In Python, the data type of a variable is determined at runtime based on the value assigned, not declared explicitly.\nExample: x = 10 (x is int). Then x = "Hello" (x becomes str). Python adjusts the type automatically.', scheme: ['1 mark for explanation.', '1 mark for example.'] },
    { qText: 'Write a Python program to take name and age as input and print them.', answer: 'name = input("Enter name: ")\nage = int(input("Enter age: "))\nprint("Name:", name)\nprint("Age:", age)', scheme: ['1 mark for input statements.', '1 mark for print statements.'] },
    { qText: 'What is the difference between input() and print() in Python?', answer: 'input(): Takes user input from the keyboard and returns it as a string.\nprint(): Displays output to the screen.', scheme: ['1 mark for input().', '1 mark for print().'] },
    { qText: 'What is the output of the following code?\nx = "10"\ny = int(x) + 5\nprint(y)', answer: '15', scheme: ['1 mark for correct output.', '1 mark for understanding typecasting.'] },
    { qText: 'Differentiate between str and bool data types in Python.', answer: 'str (string): Stores text enclosed in quotes. Example: name = "Rahul"\nbool: Stores one of two values – True or False. Example: is_pass = True', scheme: ['1 mark for str with example.', '1 mark for bool with example.'] },
  ],
  threeM: [
    { qText: 'Explain the four basic data types in Python with examples.', answer: '1. int: Whole numbers. Example: marks = 95\n2. float: Decimal numbers. Example: pi = 3.14\n3. str: Text/characters. Example: name = "Priya"\n4. bool: True or False. Example: is_pass = True', scheme: ['1 mark for each of 3 data types with example (any 3 of 4 = 3 marks).'] },
    { qText: 'Write a Python program to find the area of a rectangle. Take length and breadth as input from the user.', answer: 'length = float(input("Enter length: "))\nbreadth = float(input("Enter breadth: "))\narea = length * breadth\nprint("Area of rectangle:", area)', scheme: ['1 mark for input.', '1 mark for formula.', '1 mark for output.'] },
    { qText: 'Explain typecasting in Python with examples of int(), float(), and str().', answer: 'Typecasting converts one data type to another.\nint(): Converts to integer. Example: int("5") → 5\nfloat(): Converts to float. Example: float("3.14") → 3.14\nstr(): Converts to string. Example: str(10) → "10"\nUsed when performing operations between mixed types.', scheme: ['1 mark for definition.', '1 mark for each of int() and float() with example.'] },
  ],
  fourM: [
    { qText: 'Write a Python program that takes three numbers as input from the user and displays the sum, average, and product.', answer: 'a = float(input("Enter first number: "))\nb = float(input("Enter second number: "))\nc = float(input("Enter third number: "))\nprint("Sum:", a + b + c)\nprint("Average:", (a + b + c) / 3)\nprint("Product:", a * b * c)', scheme: ['1 mark for input.', '1 mark for sum.', '1 mark for average.', '1 mark for product.'] },
    { qText: 'Explain the rules for naming variables in Python and write five valid and five invalid examples.', answer: 'Rules: 1. Must start with a letter or underscore. 2. Can contain letters, digits, underscores. 3. Cannot start with a digit. 4. Cannot use reserved keywords. 5. Case-sensitive.\nValid: name, _age, marks2, student_name, x\nInvalid: 1name, my-age, class, @x, for', scheme: ['2 marks for rules.', '1 mark for valid examples.', '1 mark for invalid examples.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on data types in Python with examples and typecasting operations.', answer: 'Python supports the following data types:\n1. int: Whole numbers (e.g., 10, -5). Used for counting.\n2. float: Decimal numbers (e.g., 3.14). Used for measurements.\n3. str: Text data (e.g., "Hello"). Used for names, messages.\n4. bool: True or False. Used for conditions.\n5. complex: Complex numbers (e.g., 2+3j). Advanced use.\n\nTypecasting:\n- int("5") → 5\n- float(4) → 4.0\n- str(99) → "99"\n- bool(0) → False, bool(1) → True\n\nPython is dynamically typed – variables get their type at runtime.', scheme: ['1 mark for definition.', '2 marks for data types with examples.', '1 mark for typecasting.', '1 mark for dynamic typing.'] },
  ],
}

// ── 8. CONDITIONAL STATEMENTS ─────────────────────────────────────────────────
const CONDITIONALS: TopicBank = {
  oneM: [
    { qText: 'What keyword is used for a conditional statement in Python?', answer: 'The if keyword is used for conditional statements in Python.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the output of:\nif 5 > 3:\n    print("Yes")', answer: 'Yes', scheme: ['1 mark for correct output.'] },
    { qText: 'What keyword is used for an alternative block in an if statement?', answer: 'The else keyword.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What does elif mean in Python?', answer: 'elif (else if) is used to check multiple conditions sequentially after the initial if condition.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the output of:\nx = 10\nif x > 5:\n    print("Big")\nelse:\n    print("Small")', answer: 'Big', scheme: ['1 mark for correct output.'] },
    { qText: 'What is the indentation rule in Python conditional statements?', answer: 'The body of an if/else/elif statement must be indented (usually 4 spaces) to indicate it belongs to that block.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is a nested if statement?', answer: 'A nested if statement is an if statement written inside another if or else block.', scheme: ['1 mark for correct definition.'] },
  ],
  twoM: [
    { qText: 'Write a Python program using if-else to check if a number is positive or negative.', answer: 'n = int(input("Enter a number: "))\nif n > 0:\n    print("Positive")\nelse:\n    print("Negative")', scheme: ['1 mark for if condition.', '1 mark for else block.'] },
    { qText: 'Explain the if-elif-else ladder with syntax.', answer: 'Syntax:\nif condition1:\n    # block 1\nelif condition2:\n    # block 2\nelse:\n    # block 3\nUsed to check multiple conditions; only the first true condition\'s block executes.', scheme: ['1 mark for syntax.', '1 mark for explanation.'] },
    { qText: 'What is the output of the following code?\nmarks = 75\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelse:\n    print("C")', answer: 'B', scheme: ['1 mark for correct output.', '1 mark for correct reasoning.'] },
    { qText: 'Write a Python program to check if a student has passed or failed (pass mark: 40).', answer: 'marks = int(input("Enter marks: "))\nif marks >= 40:\n    print("Pass")\nelse:\n    print("Fail")', scheme: ['1 mark for correct condition.', '1 mark for output.'] },
  ],
  threeM: [
    { qText: 'Write a Python program to find the greatest of three numbers using if-elif-else.', answer: 'a = int(input("Enter first: "))\nb = int(input("Enter second: "))\nc = int(input("Enter third: "))\nif a >= b and a >= c:\n    print("Greatest:", a)\nelif b >= a and b >= c:\n    print("Greatest:", b)\nelse:\n    print("Greatest:", c)', scheme: ['1 mark for inputs.', '1 mark for if-elif conditions.', '1 mark for correct output.'] },
    { qText: 'Write a Python program to assign grades: A (>=90), B (>=75), C (>=60), D (>=40), F (below 40).', answer: 'marks = int(input("Enter marks: "))\nif marks >= 90:\n    print("Grade: A")\nelif marks >= 75:\n    print("Grade: B")\nelif marks >= 60:\n    print("Grade: C")\nelif marks >= 40:\n    print("Grade: D")\nelse:\n    print("Grade: F")', scheme: ['1 mark for correct conditions.', '1 mark for elif ladder.', '1 mark for output.'] },
    { qText: 'Explain nested if statements with an example program that checks if a number is positive, negative, or zero, and if positive, whether it is odd or even.', answer: 'n = int(input("Enter number: "))\nif n > 0:\n    print("Positive")\n    if n % 2 == 0:\n        print("Even")\n    else:\n        print("Odd")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")', scheme: ['1 mark for outer if-elif-else.', '1 mark for nested if-else inside positive.', '1 mark for correct logic.'] },
  ],
  fourM: [
    { qText: 'Write a Python program that takes a year as input and checks whether it is a leap year or not. A year is a leap year if it is divisible by 4, but centuries are only leap years if divisible by 400.', answer: 'year = int(input("Enter year: "))\nif (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):\n    print(year, "is a Leap Year")\nelse:\n    print(year, "is not a Leap Year")', scheme: ['1 mark for input.', '1 mark for divisibility by 4 and not 100.', '1 mark for divisibility by 400.', '1 mark for correct output.'] },
    { qText: 'Write a Python program to calculate electricity bill based on units consumed. Rates: 0–100 units = ₹1.50/unit, 101–300 = ₹2.00/unit, above 300 = ₹2.50/unit.', answer: 'units = int(input("Enter units consumed: "))\nif units <= 100:\n    bill = units * 1.50\nelif units <= 300:\n    bill = (100 * 1.50) + ((units - 100) * 2.00)\nelse:\n    bill = (100 * 1.50) + (200 * 2.00) + ((units - 300) * 2.50)\nprint("Electricity Bill: ₹", bill)', scheme: ['1 mark for input.', '1 mark for first slab.', '1 mark for second slab.', '1 mark for third slab.'] },
  ],
  fiveM: [
    { qText: 'Write a Python program that acts as a simple calculator. It should accept two numbers and an operator (+, -, *, /) and perform the chosen operation. Handle division by zero.', answer: 'a = float(input("Enter first number: "))\nop = input("Enter operator (+, -, *, /): ")\nb = float(input("Enter second number: "))\nif op == "+":\n    print("Result:", a + b)\nelif op == "-":\n    print("Result:", a - b)\nelif op == "*":\n    print("Result:", a * b)\nelif op == "/":\n    if b == 0:\n        print("Error: Division by zero!")\n    else:\n        print("Result:", a / b)\nelse:\n    print("Invalid operator")', scheme: ['1 mark for inputs.', '1 mark for + and -.', '1 mark for *.', '1 mark for / with zero check.', '1 mark for invalid operator handling.'] },
  ],
}

// ── 9. LOOPS ──────────────────────────────────────────────────────────────────
const LOOPS: TopicBank = {
  oneM: [
    { qText: 'What is a loop in Python?', answer: 'A loop is a programming construct that allows a block of code to be executed repeatedly until a specified condition is met.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name two types of loops in Python.', answer: 'for loop and while loop.', scheme: ['½ mark for each.'] },
    { qText: 'What is the output of:\nfor i in range(3):\n    print(i)', answer: '0\n1\n2', scheme: ['1 mark for correct output.'] },
    { qText: 'What does range(1, 6) produce in Python?', answer: 'range(1, 6) produces the sequence 1, 2, 3, 4, 5 (does not include 6).', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the purpose of the break statement in a loop?', answer: 'The break statement terminates the loop immediately and transfers control to the statement after the loop.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the purpose of the continue statement?', answer: 'The continue statement skips the remaining code in the current iteration and moves to the next iteration of the loop.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the output of:\nfor i in range(1, 4):\n    print(i * 2)', answer: '2\n4\n6', scheme: ['1 mark for correct output.'] },
  ],
  twoM: [
    { qText: 'Write a Python program using a for loop to print numbers from 1 to 10.', answer: 'for i in range(1, 11):\n    print(i)', scheme: ['1 mark for range(1, 11).', '1 mark for print statement.'] },
    { qText: 'Write a Python program using a while loop to print the first 5 even numbers.', answer: 'i = 2\ncount = 0\nwhile count < 5:\n    print(i)\n    i += 2\n    count += 1', scheme: ['1 mark for while condition.', '1 mark for logic.'] },
    { qText: 'What is the difference between a for loop and a while loop?', answer: 'for loop: Used when the number of iterations is known in advance. Iterates over a sequence.\nwhile loop: Used when the number of iterations depends on a condition. Runs until the condition becomes False.', scheme: ['1 mark for for loop.', '1 mark for while loop.'] },
    { qText: 'Write a Python program to find the sum of numbers from 1 to 100 using a loop.', answer: 'total = 0\nfor i in range(1, 101):\n    total += i\nprint("Sum:", total)', scheme: ['1 mark for loop.', '1 mark for accumulation logic.'] },
  ],
  threeM: [
    { qText: 'Write a Python program to print the multiplication table of any number entered by the user.', answer: 'n = int(input("Enter a number: "))\nfor i in range(1, 11):\n    print(n, "x", i, "=", n * i)', scheme: ['1 mark for input.', '1 mark for range.', '1 mark for output format.'] },
    { qText: 'Write a Python program using nested loops to print the following pattern:\n*\n**\n***\n****\n*****', answer: 'for i in range(1, 6):\n    print("*" * i)', scheme: ['1 mark for outer loop.', '1 mark for print with multiplication.', '1 mark for correct output.'] },
    { qText: 'Explain the break and continue statements with one example each.', answer: 'break: Exits the loop immediately.\nExample:\nfor i in range(10):\n    if i == 5:\n        break\n    print(i)  # Prints 0 to 4\n\ncontinue: Skips current iteration.\nExample:\nfor i in range(10):\n    if i % 2 == 0:\n        continue\n    print(i)  # Prints odd numbers', scheme: ['1½ marks for break with example.', '1½ marks for continue with example.'] },
  ],
  fourM: [
    { qText: 'Write a Python program to check if a number is prime or not using a loop.', answer: 'n = int(input("Enter a number: "))\nif n < 2:\n    print("Not Prime")\nelse:\n    is_prime = True\n    for i in range(2, n):\n        if n % i == 0:\n            is_prime = False\n            break\n    if is_prime:\n        print(n, "is Prime")\n    else:\n        print(n, "is Not Prime")', scheme: ['1 mark for input.', '1 mark for loop.', '1 mark for divisibility check.', '1 mark for correct output.'] },
    { qText: 'Write a Python program to find the factorial of a number using a while loop.', answer: 'n = int(input("Enter a number: "))\nfactorial = 1\ni = 1\nwhile i <= n:\n    factorial *= i\n    i += 1\nprint("Factorial:", factorial)', scheme: ['1 mark for input.', '1 mark for while condition.', '1 mark for multiplication logic.', '1 mark for output.'] },
  ],
  fiveM: [
    { qText: 'Write a Python program to print the Fibonacci series up to n terms. Take n as input from the user.', answer: 'n = int(input("Enter number of terms: "))\na, b = 0, 1\ncount = 0\nwhile count < n:\n    print(a, end=" ")\n    a, b = b, a + b\n    count += 1', scheme: ['1 mark for input.', '1 mark for initialisation.', '1 mark for while loop.', '1 mark for swap.', '1 mark for output.'] },
  ],
}

// ── 10. SQL ────────────────────────────────────────────────────────────────────
const SQL_BANK: TopicBank = {
  oneM: [
    { qText: 'What does SQL stand for?', answer: 'SQL stands for Structured Query Language.', scheme: ['1 mark for correct full form.'] },
    { qText: 'Name any two DDL commands in SQL.', answer: 'CREATE and DROP. (Also: ALTER)', scheme: ['½ mark for each.'] },
    { qText: 'Name any two DML commands in SQL.', answer: 'INSERT and UPDATE. (Also: DELETE)', scheme: ['½ mark for each.'] },
    { qText: 'What does the SELECT statement do?', answer: 'The SELECT statement retrieves data from one or more database tables.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the use of the WHERE clause in SQL?', answer: 'The WHERE clause filters records and retrieves only those rows that satisfy a specified condition.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What is the function of ORDER BY in SQL?', answer: 'ORDER BY is used to sort the result set in ascending (ASC) or descending (DESC) order.', scheme: ['1 mark for correct answer.'] },
    { qText: 'What does the DROP TABLE command do?', answer: 'DROP TABLE permanently deletes a table and all its data from the database.', scheme: ['1 mark for correct answer.'] },
    { qText: 'Name any one aggregate function in SQL.', answer: 'COUNT(), SUM(), AVG(), MAX(), or MIN().', scheme: ['1 mark for any one correct aggregate function.'] },
    { qText: 'What is the difference between DELETE and DROP in SQL?', answer: 'DELETE removes specific rows from a table (table still exists).\nDROP removes the entire table including its structure.', scheme: ['½ mark for DELETE.', '½ mark for DROP.'] },
    { qText: 'What is the use of GROUP BY in SQL?', answer: 'GROUP BY groups rows that have the same values in specified columns into summary rows.', scheme: ['1 mark for correct answer.'] },
  ],
  twoM: [
    { qText: 'Write an SQL query to create a table "Student" with columns: RollNo (INT), Name (VARCHAR(50)), Class (CHAR(3)).', answer: 'CREATE TABLE Student (\n    RollNo INT PRIMARY KEY,\n    Name VARCHAR(50),\n    Class CHAR(3)\n);', scheme: ['1 mark for correct CREATE TABLE syntax.', '1 mark for correct column definitions.'] },
    { qText: 'Write an SQL query to insert a record into the Student table: RollNo=101, Name="Rahul", Class="IX".', answer: "INSERT INTO Student VALUES (101, 'Rahul', 'IX');", scheme: ['1 mark for INSERT INTO.', '1 mark for correct values.'] },
    { qText: 'Write the SQL query to display all records from the Student table.', answer: 'SELECT * FROM Student;', scheme: ['1 mark for SELECT *.', '1 mark for FROM Student.'] },
    { qText: 'Write an SQL query to display only the Name and Class of all students.', answer: 'SELECT Name, Class FROM Student;', scheme: ['1 mark for SELECT with specific columns.', '1 mark for FROM Student.'] },
    { qText: 'Write an SQL query to display all students from Class IX.', answer: "SELECT * FROM Student WHERE Class = 'IX';", scheme: ['1 mark for SELECT *.', '1 mark for WHERE clause.'] },
    { qText: 'Write an SQL query to display the names of students sorted in alphabetical order.', answer: 'SELECT Name FROM Student ORDER BY Name ASC;', scheme: ['1 mark for SELECT Name.', '1 mark for ORDER BY Name ASC.'] },
    { qText: 'Differentiate between DDL and DML commands with examples.', answer: 'DDL (Data Definition Language): Defines the structure of tables. Examples: CREATE, ALTER, DROP.\nDML (Data Manipulation Language): Manipulates data in tables. Examples: INSERT, UPDATE, DELETE, SELECT.', scheme: ['1 mark for DDL with examples.', '1 mark for DML with examples.'] },
  ],
  threeM: [
    { qText: 'Write SQL queries for the following operations on a table "Employee" (EmpID, EmpName, Salary, Dept):\na) Display all employees from Dept "Sales"\nb) Display names of employees with Salary > 50000\nc) Display the total number of employees', answer: "a) SELECT * FROM Employee WHERE Dept = 'Sales';\nb) SELECT EmpName FROM Employee WHERE Salary > 50000;\nc) SELECT COUNT(*) FROM Employee;", scheme: ['1 mark for each correct query.'] },
    { qText: 'Explain the GROUP BY clause with a suitable example.', answer: "GROUP BY groups rows by a column's values and is used with aggregate functions.\nExample:\nSELECT Class, COUNT(*) FROM Student GROUP BY Class;\nThis shows the count of students in each class.", scheme: ['1 mark for definition.', '1 mark for query.', '1 mark for explanation of output.'] },
    { qText: 'Write SQL queries to:\na) Add a column "Marks" (INT) to the Student table.\nb) Update Rahul\'s marks to 95.\nc) Delete the record of the student with RollNo = 101.', answer: "a) ALTER TABLE Student ADD Marks INT;\nb) UPDATE Student SET Marks = 95 WHERE Name = 'Rahul';\nc) DELETE FROM Student WHERE RollNo = 101;", scheme: ['1 mark for each query.'] },
  ],
  fourM: [
    { qText: 'Consider a table "Student" with columns: RollNo, Name, Class, Marks. Write SQL queries for:\na) Create the table.\nb) Insert two records.\nc) Display all students with Marks > 70.\nd) Display students ordered by Marks descending.', answer: "a) CREATE TABLE Student (RollNo INT PRIMARY KEY, Name VARCHAR(50), Class CHAR(3), Marks INT);\nb) INSERT INTO Student VALUES (1,'Priya','IX',85), (2,'Arjun','IX',72);\nc) SELECT * FROM Student WHERE Marks > 70;\nd) SELECT * FROM Student ORDER BY Marks DESC;", scheme: ['1 mark for each query.'] },
    { qText: 'Explain the following aggregate functions with examples on a Student table: COUNT, SUM, AVG, MAX, MIN.', answer: 'COUNT(*): SELECT COUNT(*) FROM Student; → Total number of students.\nSUM: SELECT SUM(Marks) FROM Student; → Total of all marks.\nAVG: SELECT AVG(Marks) FROM Student; → Average marks.\nMAX: SELECT MAX(Marks) FROM Student; → Highest mark.\nMIN: SELECT MIN(Marks) FROM Student; → Lowest mark.', scheme: ['1 mark for each of 4 functions with example (any 4 = 4 marks).'] },
  ],
  fiveM: [
    { qText: 'Write a comprehensive set of SQL queries demonstrating DDL and DML operations on a Hospital database table "Patient" (PatID INT, PatName VARCHAR, Disease VARCHAR, Age INT). Write queries to: Create, Insert 3 records, Display all, Display patients above age 60, Add a column "Ward", Delete one record.', answer: 'CREATE TABLE Patient (PatID INT PRIMARY KEY, PatName VARCHAR(50), Disease VARCHAR(50), Age INT);\nINSERT INTO Patient VALUES (1,"Ravi","Fever",45),(2,"Sunita","Diabetes",65),(3,"Mohan","Cough",72);\nSELECT * FROM Patient;\nSELECT * FROM Patient WHERE Age > 60;\nALTER TABLE Patient ADD Ward VARCHAR(20);\nDELETE FROM Patient WHERE PatID = 1;', scheme: ['1 mark for each query (6 queries × ~1 mark each, partial credit available).'] },
  ],
}

// ── 11. COMPUTER NETWORKS ─────────────────────────────────────────────────────
const NETWORKS: TopicBank = {
  oneM: [
    { qText: 'What is a computer network?', answer: 'A computer network is a group of interconnected computers and devices that can share data and resources with each other.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What does LAN stand for?', answer: 'LAN stands for Local Area Network.', scheme: ['1 mark for correct full form.'] },
    { qText: 'What does WAN stand for?', answer: 'WAN stands for Wide Area Network.', scheme: ['1 mark for correct full form.'] },
    { qText: 'What is an IP address?', answer: 'An IP address is a unique numerical address assigned to each device on a network to identify and locate it.', scheme: ['1 mark for correct definition.'] },
    { qText: 'Name any one network topology.', answer: 'Bus, Star, Ring, or Tree topology.', scheme: ['1 mark for any one valid topology.'] },
    { qText: 'What is a router?', answer: 'A router is a network device that connects multiple networks and directs data packets between them.', scheme: ['1 mark for correct definition.'] },
    { qText: 'What does HTTP stand for?', answer: 'HTTP stands for HyperText Transfer Protocol.', scheme: ['1 mark for correct full form.'] },
    { qText: 'What is bandwidth?', answer: 'Bandwidth is the maximum amount of data that can be transmitted over a network connection in a given time, measured in bps (bits per second).', scheme: ['1 mark for correct definition.'] },
    { qText: 'What is a MAC address?', answer: 'A MAC (Media Access Control) address is a unique hardware identifier permanently assigned to a network interface card.', scheme: ['1 mark for correct definition.'] },
  ],
  twoM: [
    { qText: 'Differentiate between LAN and WAN.', answer: 'LAN (Local Area Network): Covers a small area like a school or office building. High speed, low cost.\nWAN (Wide Area Network): Covers a large geographical area like a country or the world. Example: The internet.', scheme: ['1 mark for LAN.', '1 mark for WAN.'] },
    { qText: 'What is a network topology? Describe Star topology.', answer: 'Network topology is the physical or logical arrangement of nodes and links in a network.\nStar topology: All devices connect to a central hub or switch. If one device fails, others still work. Easy to manage.', scheme: ['1 mark for definition.', '1 mark for Star topology.'] },
    { qText: 'What is the difference between a hub and a switch?', answer: 'Hub: Sends data to all connected devices regardless of destination. Slower and less efficient.\nSwitch: Sends data only to the intended device. Faster and more efficient.', scheme: ['1 mark for hub.', '1 mark for switch.'] },
    { qText: 'Write two uses of computer networks in education.', answer: '1. E-learning: Students access online lessons and resources from anywhere.\n2. Digital libraries: Online books and research papers accessible from school networks.', scheme: ['1 mark for each use.'] },
  ],
  threeM: [
    { qText: 'Describe any three types of computer networks with their coverage areas.', answer: '1. LAN (Local Area Network): Covers a small area like a school campus or office building.\n2. MAN (Metropolitan Area Network): Covers a city or large campus.\n3. WAN (Wide Area Network): Covers large geographical areas like countries or the entire world. Example: The internet.', scheme: ['1 mark for each network type with coverage.'] },
    { qText: 'Explain the OSI model layers briefly.', answer: '1. Physical: Transmits raw bits over the medium.\n2. Data Link: Error detection, MAC addressing.\n3. Network: Routing and IP addressing.\n4. Transport: Reliable delivery (TCP/UDP).\n5. Session: Manages sessions between applications.\n6. Presentation: Data format/encryption.\n7. Application: Interface for user applications (HTTP, FTP).', scheme: ['1 mark for each of 3 layers named and explained.'] },
    { qText: 'Describe three common network topologies with their advantages.', answer: '1. Star: All connect to central hub. Advantage: Easy to add/remove devices.\n2. Bus: All connect to a single cable. Advantage: Simple, low cost.\n3. Ring: Each device connects to two others in a ring. Advantage: Equal access, predictable performance.', scheme: ['1 mark for each topology with advantage.'] },
  ],
  fourM: [
    { qText: 'Explain any four network devices and their functions.', answer: '1. Router: Connects multiple networks; directs data packets to the correct destination.\n2. Switch: Connects devices in a LAN; sends data only to the intended device.\n3. Modem: Converts digital data to analog (and back) for internet access via telephone lines.\n4. Hub: Connects multiple devices; broadcasts data to all ports.', scheme: ['1 mark for each device with function.'] },
    { qText: 'Explain the TCP/IP protocol and its four layers.', answer: 'TCP/IP (Transmission Control Protocol/Internet Protocol) is the fundamental protocol suite of the internet.\n1. Application Layer: User services (HTTP, FTP, SMTP).\n2. Transport Layer: Reliable data transfer (TCP) or fast transfer (UDP).\n3. Internet Layer: IP addressing and routing.\n4. Network Access Layer: Physical transmission over the network.', scheme: ['1 mark for definition.', '1 mark for each of 3 layers.'] },
  ],
  fiveM: [
    { qText: 'Write a detailed note on computer networks including types, topologies, and network devices.', answer: 'Computer Network: Interconnected devices sharing data and resources.\nTypes: LAN (school), MAN (city), WAN (internet).\nTopologies: Star (central hub), Bus (single cable), Ring (circular), Tree (hierarchical).\nDevices: Router (connects networks), Switch (LAN connection), Hub (broadcasts to all), Modem (internet access), Repeater (signal amplification).\nProtocols: TCP/IP (internet), HTTP (web), FTP (files), SMTP (email).\nApplications: Resource sharing, email, e-learning, video conferencing, online banking.', scheme: ['1 mark for types.', '1 mark for topologies.', '1 mark for devices.', '1 mark for protocols.', '1 mark for applications.'] },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// DETECT QUESTION BANK based on Subject + Topic
// ─────────────────────────────────────────────────────────────────────────────

function detectQuestionBank(subject: string, topic: string, unitChapter: string): TopicBank {
  const t = (topic + ' ' + unitChapter).toLowerCase()
  const isCS = subject.includes('CS 083') || subject.toLowerCase().includes('computer science')

  if (isCS) {
    if (t.includes('sql') || t.includes('query') || t.includes('select') || t.includes('database') && t.includes('query')) return SQL_BANK
    if (t.includes('network') || t.includes('internet') || t.includes('protocol') || t.includes('tcp') || t.includes('lan') || t.includes('wan')) return NETWORKS
    if (t.includes('loop') || t.includes('for loop') || t.includes('while') || t.includes('iteration') || t.includes('range')) return LOOPS
    if (t.includes('condition') || t.includes('if else') || t.includes('if-else') || t.includes('elif') || t.includes('decision')) return CONDITIONALS
    return PYTHON_DATATYPES // default for CS
  }

  // IT 402
  if (t.includes('communication')) return COMM_SKILLS
  if (t.includes('self management') || t.includes('self-management') || t.includes('stress') || t.includes('empathy') || t.includes('anger') || t.includes('time management')) return SELF_MGMT
  if (t.includes('ict') || t.includes('hardware') || t.includes('software') || t.includes('operating system') || t.includes('internet basics')) return ICT_SKILLS
  if (t.includes('digital document') || t.includes('word process') || t.includes('libreoffice writer') || t.includes('mail merge') || t.includes('writer')) return DIGITAL_DOC
  if (t.includes('spreadsheet') || t.includes('calc') || t.includes('excel') || t.includes('formula') || t.includes('chart')) return SPREADSHEET
  if (t.includes('database') || t.includes('dbms') || t.includes('libreoffice base') || t.includes('table') || t.includes('record') || t.includes('query')) return DATABASE

  // Default fallback
  return COMM_SKILLS
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN BUILD FUNCTION
// ─────────────────────────────────────────────────────────────────────────────

export function buildQuestionPaperContent(inputs: QPInput): QPContent {
  const {
    classLevel, subject, unitChapter, topic,
    totalMarks, includeAnswerKey, includeMarkingScheme,
    num1Mark, num2Mark, num3Mark, num4Mark, num5Mark,
  } = inputs

  const bank = detectQuestionBank(subject, topic, unitChapter)
  const sections: QPSection[] = []
  let sectionChar = 65
  let globalId = 1

  const addSection = (count: number, marks: number, poolKey: keyof TopicBank) => {
    if (count <= 0) return
    const pool = bank[poolKey] as QBankItem[]
    const raw = selectUnique(pool, count)
    sections.push({
      name: `Section ${String.fromCharCode(sectionChar++)}`,
      description: `${marks} Mark Question${marks > 1 ? 's' : ''}`,
      marksPerQuestion: marks,
      questions: raw.map(q => ({
        id: `q_${globalId++}`,
        text: q.qText,
        marks,
        answerKey: includeAnswerKey ? q.answer : undefined,
        markingScheme: includeMarkingScheme ? q.scheme : undefined,
      })),
    })
  }

  addSection(num1Mark, 1, 'oneM')
  addSection(num2Mark, 2, 'twoM')
  addSection(num3Mark, 3, 'threeM')
  addSection(num4Mark, 4, 'fourM')
  addSection(num5Mark, 5, 'fiveM')

  return {
    schoolName: 'BHAGIRATH PUBLIC SCHOOL',
    schoolAddress: 'SANJAY NAGAR, GZB',
    paperTitle: 'QUESTION PAPER',
    classLevel,
    subject,
    topicUnit: unitChapter ? `${unitChapter} — ${topic}` : topic,
    maxMarks: totalMarks,
    timeAllowed: calculateTimeAllowed(totalMarks),
    generalInstructions: [
      'All questions are compulsory.',
      'Marks are indicated against each question.',
      'Write answers neatly and clearly.',
      'For programming questions, write proper syntax.',
      'For SQL questions, use correct commands and clauses.',
    ],
    sections,
  }
}
