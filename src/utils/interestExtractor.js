const INTEREST_MAP = {
  Coding: [
    "code", "coding", "programming", "flutter", "dart",
    "javascript", "node", "api", "software"
  ],

  Politics: [
    "politics", "government", "election", "minister",
    "parliament", "policy"
  ],

  Sports: [
    "sports", "cricket", "football", "fifa",
    "olympics", "match"
  ],

  "General Knowledge": [
    "fact", "general knowledge", "did you know", "gk"
  ],

  "Current Affairs": [
    "current", "today", "news", "recent", "latest"
  ],

  "Social Science": [
    "society", "culture", "economy", "civics"
  ],

  Maths: [
    "math", "algebra", "geometry", "calculus"
  ],

  Science: [
    "science", "physics", "chemistry", "biology"
  ],

  Technology: [
    "technology", "tech", "ai", "software", "internet"
  ]
};

module.exports = function extractInterest(text) {
  const lower = text.toLowerCase();

  for (const interest in INTEREST_MAP) {
    for (const keyword of INTEREST_MAP[interest]) {
      if (lower.includes(keyword)) {
        return interest; // 🔑 ONE MAIN INTEREST ONLY
      }
    }
  }

  return "General Knowledge"; // default fallback
};
