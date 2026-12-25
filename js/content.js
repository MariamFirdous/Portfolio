// EVERYTHING you need to edit is in this file.
// Leave a link as "" and its button is hidden.
const SITE = {
  // Free key from https://web3forms.com (it is meant to be public).
  web3formsKey: "0894b105-e39f-4eec-90fe-47f121a85daa",

  intro: "I’m a Computer Science and Engineering student, graduating in 2028. I’m interested in full stack web development, mobile apps with Flutter, and software that makes health information easy for anyone to understand. I enjoy turning an idea into something people can actually use.",
  photo: "",   // e.g. "assets/me.jpg"
  resume: "assets/resume.pdf",

  about: [
    ["Education", "Computer Science and Engineering (CSE), BVRIT Hyderabad College of Engineering for Women. Graduating in 2028."],
    ["Specialisation", "Web apps, plus mobile apps with Flutter."],
    ["Interests", "Software for health that is easy for anyone to understand."],
    ["Career goal", "To become a full stack web developer who builds complete products: clear, responsive interfaces on the front end and reliable servers, APIs and databases behind them."]
  ],

  experience: [
    ["Internship", ["Virtual internship at 1M1B Green Skills Academy, supported by Salesforce, on environment and green skills."]],
    ["Hackathons", ["Winner, Unnovations ’25 Hackathon", "Winner, Kalam’s Legacy Hackathon", "Best Hackathon Team, for an MLOps project"]],
    ["Certifications", ["JavaScript Fundamentals, CodeChef", "Java Fundamentals, CodeChef", "Data Structures Fundamentals, CodeChef", "AI ResumeCraft Builder"]]
  ],

  // Keep only what you can explain in an interview.
  skills: {
    "Languages": ["Java", "Python", "C", "JavaScript", "Dart", "HTML", "CSS"],
    "Frameworks": ["Flutter", "Node.js"],
    "Tools": ["Git", "GitHub", "Jenkins"]
  },

  projects: [
    {
      name: "CuraNova",
      summary: "A web app that explains common medical report terms in simple, everyday words.",
      problem: "Clinical terms in a report are hard to understand. Paste the text and CuraNova explains the tests it recognises and flags values as high, low or normal.",
      solution: [
        "You paste the text of a report into a box, or load the built-in sample report.",
        "CuraNova searches it for common tests, including haemoglobin, HbA1c, cholesterol, glucose, TSH, creatinine, kidney filtration rate and blood pressure.",
        "Each test it finds gets a plain-language explanation of what it measures.",
        "Where it can read a value, it compares it with a set limit and labels it above normal, below normal, borderline or within range.",
        "The matching runs in your browser using a built-in glossary, so the report text is not sent to the server. A small Express server serves the pages."
      ],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express"],
      image: "assets/curanova.jpg",
      github: "https://github.com/MariamFirdous/CuraNova--BI",
      demo: ""
    },
    {
      name: "SwasthyaVaani",
      summary: "Voice-first symptom intake in Telugu, Hindi, Tamil, Kannada, Marathi and English. It does not diagnose.",
      problem: "Describing symptoms in an unfamiliar language is hard. Patients answer follow-up questions in their own language, and health workers get a summary with urgent cases flagged.",
      solution: [
        "The patient picks one of six languages, enters their details and gives consent.",
        "They answer by voice, typing or tapping, and questions can be read aloud.",
        "Follow-up questions come one at a time and adapt to the symptoms, such as asking about chills when there is a fever.",
        "Warning words like chest pain trigger an emergency message with a button to call 108.",
        "The patient checks a summary and submits it. It can be organised by AI if an API key is set.",
        "A health worker logs in to a dashboard, sees urgent cases first, adds notes and updates each case's status."
      ],
      tech: ["Python", "FastAPI", "SQLite", "JavaScript", "Web Speech API", "Docker"],
      image: "assets/swasthyavaani.jpg",
      github: "https://github.com/MariamFirdous/swasthyavaani",
      demo: ""
    }
  ],

  socials: [
    { name: "GitHub",   icon: "fa-github",    url: "https://github.com/MariamFirdous" },
    { name: "LinkedIn", icon: "fa-linkedin",  url: "https://www.linkedin.com/in/mariam-firdous-959b4a380" },
    { name: "Instagram",icon: "fa-instagram", url: "" },
    { name: "X",        icon: "fa-x-twitter", url: "" },
    { name: "YouTube",  icon: "fa-youtube",   url: "" }
  ]
};
