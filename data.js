const questionBank = [
  // HR - Easy
  { id: 'hr_e_1', category: 'HR', difficulty: 'Easy', text: 'Tell me about yourself.' },
  { id: 'hr_e_2', category: 'HR', difficulty: 'Easy', text: 'Why do you want to work for our company?' },
  { id: 'hr_e_3', category: 'HR', difficulty: 'Easy', text: 'What are your greatest strengths?' },
  { id: 'hr_e_4', category: 'HR', difficulty: 'Easy', text: 'How did you hear about this position?' },
  { id: 'hr_e_5', category: 'HR', difficulty: 'Easy', text: 'What do you consider to be your biggest professional achievement?' },

  // HR - Medium
  { id: 'hr_m_1', category: 'HR', difficulty: 'Medium', text: 'What is your greatest weakness?' },
  { id: 'hr_m_2', category: 'HR', difficulty: 'Medium', text: 'Where do you see yourself in 5 years?' },
  { id: 'hr_m_3', category: 'HR', difficulty: 'Medium', text: 'Why should we hire you over other candidates?' },
  { id: 'hr_m_4', category: 'HR', difficulty: 'Medium', text: 'Describe a time you dealt with a difficult coworker.' },
  { id: 'hr_m_5', category: 'HR', difficulty: 'Medium', text: 'How do you handle stress and pressure in the workplace?' },

  // HR - Hard
  { id: 'hr_h_1', category: 'HR', difficulty: 'Hard', text: 'Describe a time you strongly disagreed with your manager.' },
  { id: 'hr_h_2', category: 'HR', difficulty: 'Hard', text: 'If you were the CEO, what is the first thing you would change about our company?' },
  { id: 'hr_h_3', category: 'HR', difficulty: 'Hard', text: 'Tell me about a time you failed and what you learned from it.' },
  { id: 'hr_h_4', category: 'HR', difficulty: 'Hard', text: 'How would you fire someone who isn\'t performing well?' },
  { id: 'hr_h_5', category: 'HR', difficulty: 'Hard', text: 'Describe a situation where ethics were compromised and how you handled it.' },

  // Technical - Easy
  { id: 'tech_e_1', category: 'Technical', difficulty: 'Easy', text: 'What is the difference between let, const, and var in JavaScript?' },
  { id: 'tech_e_2', category: 'Technical', difficulty: 'Easy', text: 'Explain the concept of Object-Oriented Programming (OOP).' },
  { id: 'tech_e_3', category: 'Technical', difficulty: 'Easy', text: 'What is the purpose of an API?' },
  { id: 'tech_e_4', category: 'Technical', difficulty: 'Easy', text: 'What does HTML stand for and what is its role?' },
  { id: 'tech_e_5', category: 'Technical', difficulty: 'Easy', text: 'What is Git and why is it useful?' },

  // Technical - Medium
  { id: 'tech_m_1', category: 'Technical', difficulty: 'Medium', text: 'Explain closures in JavaScript with an example.' },
  { id: 'tech_m_2', category: 'Technical', difficulty: 'Medium', text: 'How does event delegation work in the browser?' },
  { id: 'tech_m_3', category: 'Technical', difficulty: 'Medium', text: 'What are promises and how do they differ from callbacks?' },
  { id: 'tech_m_4', category: 'Technical', difficulty: 'Medium', text: 'Explain the difference between SQL and NoSQL databases.' },
  { id: 'tech_m_5', category: 'Technical', difficulty: 'Medium', text: 'How do you optimize the performance of a web application?' },

  // Technical - Hard
  { id: 'tech_h_1', category: 'Technical', difficulty: 'Hard', text: 'Explain the Virtual DOM and how React reconciliation works.' },
  { id: 'tech_h_2', category: 'Technical', difficulty: 'Hard', text: 'Describe how you would design a URL shortener system like bit.ly.' },
  { id: 'tech_h_3', category: 'Technical', difficulty: 'Hard', text: 'Explain the principles of RESTful architecture.' },
  { id: 'tech_h_4', category: 'Technical', difficulty: 'Hard', text: 'How does garbage collection work in modern JavaScript engines?' },
  { id: 'tech_h_5', category: 'Technical', difficulty: 'Hard', text: 'Design an authentication and authorization system for a SaaS product.' },

  // Situational - Easy
  { id: 'sit_e_1', category: 'Situational', difficulty: 'Easy', text: 'How do you handle missing a deadline?' },
  { id: 'sit_e_2', category: 'Situational', difficulty: 'Easy', text: 'How do you prioritize multiple tasks?' },
  { id: 'sit_e_3', category: 'Situational', difficulty: 'Easy', text: 'What do you do if you don\'t understand a project requirement?' },
  { id: 'sit_e_4', category: 'Situational', difficulty: 'Easy', text: 'How do you learn a new technology or tool?' },
  { id: 'sit_e_5', category: 'Situational', difficulty: 'Easy', text: 'Describe a time you helped a teammate succeed.' },

  // Situational - Medium
  { id: 'sit_m_1', category: 'Situational', difficulty: 'Medium', text: 'A team member is not contributing to a group project. How do you handle it?' },
  { id: 'sit_m_2', category: 'Situational', difficulty: 'Medium', text: 'You found a critical bug right before deployment. What do you do?' },
  { id: 'sit_m_3', category: 'Situational', difficulty: 'Medium', text: 'How do you handle constructive criticism from your manager?' },
  { id: 'sit_m_4', category: 'Situational', difficulty: 'Medium', text: 'Describe a time you had to learn quickly to complete a task.' },
  { id: 'sit_m_5', category: 'Situational', difficulty: 'Medium', text: 'What would you do if a client changed the project requirements last minute?' },

  // Situational - Hard
  { id: 'sit_h_1', category: 'Situational', difficulty: 'Hard', text: 'Describe a time you had to pivot your technical approach halfway through a project.' },
  { id: 'sit_h_2', category: 'Situational', difficulty: 'Hard', text: 'Tell me about a time you led a team through a significant challenge.' },
  { id: 'sit_h_3', category: 'Situational', difficulty: 'Hard', text: 'How do you push back on a request from a senior stakeholder that you disagree with?' },
  { id: 'sit_h_4', category: 'Situational', difficulty: 'Hard', text: 'Describe a situation where you had to make a decision without all the necessary information.' },
  { id: 'sit_h_5', category: 'Situational', difficulty: 'Hard', text: 'How do you handle an environment where the company goals are constantly shifting?' }
];
