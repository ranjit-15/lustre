export interface WellnessArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: (typeof import("./site-config").WELLNESS_TOPICS)[number];
  readTime: string;
  featured?: boolean;
  sections: { heading: string; paragraphs: string[] }[];
}

export const WELLNESS_ARTICLES: WellnessArticle[] = [
  {
    slug: "talking-about-boundaries",
    title: "A kinder way to talk about boundaries",
    excerpt:
      "Practical ways to share what feels comfortable, listen without defensiveness, and make room for a genuine yes or no.",
    category: "Consent & Boundaries",
    readTime: "5 min read",
    featured: true,
    sections: [
      {
        heading: "Start the conversation outside the moment",
        paragraphs: [
          "It can be easier to talk about boundaries when nobody is under pressure to make an immediate decision. Choose a calm, private time and say what you want to discuss before getting into details.",
          "Use clear, everyday language. You might begin with what helps you feel at ease, what you are unsure about, or what you would like to avoid. You do not need to justify a boundary for it to matter.",
        ],
      },
      {
        heading: "Make listening part of consent",
        paragraphs: [
          "A useful conversation goes both ways. Ask open questions, listen to the answer, and check that you have understood. A pause, a change of mind, or a no should be met without pressure or punishment.",
          "Consent is ongoing and specific. Agreeing to one thing does not automatically mean agreeing to something else, and anyone can change their mind. If an answer is unclear, stop and ask rather than guessing.",
        ],
      },
      {
        heading: "Keep checking in",
        paragraphs: [
          "Comfort can change over time. Short check-ins make it easier for everyone to speak up, whether something feels good, uncertain, or no longer welcome. Respect the answer the first time.",
          "If a conversation feels difficult or unsafe, it is okay to pause and seek support from someone you trust or a qualified professional. Your safety and autonomy come first.",
        ],
      },
    ],
  },
  {
    slug: "better-intimacy-conversations",
    title: "How to have more open conversations about intimacy",
    excerpt:
      "A low-pressure approach to talking about wants, worries, and expectations with someone you trust.",
    category: "Communication",
    readTime: "4 min read",
    sections: [
      {
        heading: "Pick a moment that feels calm",
        paragraphs: [
          "Important conversations are easier when there is time to listen and no expectation of an immediate outcome. Let the other person know you would like to talk, and ask when would work for them.",
          "Try speaking from your own experience instead of making assumptions. “I feel more comfortable when…” can open a conversation more gently than assigning blame or expecting someone to read your mind.",
        ],
      },
      {
        heading: "Be curious, not corrective",
        paragraphs: [
          "People can have different experiences, preferences, and comfort levels. Ask questions with genuine curiosity, then make space for the answer. You can acknowledge what you heard without needing to agree on every detail.",
          "There is no requirement to share more than you want. It is okay to say you are not ready to answer, need time to think, or would rather return to the subject later.",
        ],
      },
      {
        heading: "Make room for follow-up",
        paragraphs: [
          "One conversation may not settle everything. Agree on a simple way to check in again and revisit anything that remains uncertain. A respectful conversation is an ongoing practice, not a test anyone has to pass.",
        ],
      },
    ],
  },
  {
    slug: "sexual-health-conversations",
    title: "Talking about sexual health without the awkwardness",
    excerpt:
      "Questions to help make conversations about testing, protection, and care more straightforward.",
    category: "Sexual Health",
    readTime: "5 min read",
    sections: [
      {
        heading: "Treat health as a shared conversation",
        paragraphs: [
          "Discussing sexual health can feel personal, but it is a normal part of caring for yourself and the people you are close to. Choose a private, unhurried moment and use direct, respectful language.",
          "You can talk about when you last sought testing, what protection you prefer, and what questions you still have. Share only information you are comfortable sharing, and give the other person the same respect.",
        ],
      },
      {
        heading: "Use reliable, individual advice",
        paragraphs: [
          "Online information cannot account for your personal health history or circumstances. For questions about symptoms, testing, contraception, or treatment, speak with a licensed healthcare professional or a local sexual-health clinic.",
          "If you are unsure what services are available, a healthcare provider can explain confidential options in your area. Privacy rules vary by location, so ask the provider what applies where you live.",
        ],
      },
      {
        heading: "Keep the tone non-judgmental",
        paragraphs: [
          "A health conversation works best when it is about shared care, not blame. Listen to each other, avoid assumptions, and take a pause if anyone feels overwhelmed. You are allowed to set limits and make choices that feel right for you.",
        ],
      },
    ],
  },
  {
    slug: "healthy-relationship-check-in",
    title: "A simple relationship check-in that makes space for both of you",
    excerpt:
      "Small, regular conversations can help partners understand what is working and what needs attention.",
    category: "Relationships",
    readTime: "4 min read",
    sections: [
      {
        heading: "Make it mutual and low-pressure",
        paragraphs: [
          "A check-in is not a performance review. Set aside a little time, take turns, and make it clear that both people can be honest without being mocked or dismissed.",
          "Start with what you appreciate, then talk about one thing you would like to improve. Be specific about your own feelings and needs, and avoid turning a single concern into a judgment about someone's character.",
        ],
      },
      {
        heading: "Listen for understanding",
        paragraphs: [
          "Try reflecting back what you heard before replying. This does not mean you have to agree; it shows that you are trying to understand the other person's perspective rather than preparing a rebuttal.",
          "Ask what kind of support would be helpful. Sometimes the answer is a change, sometimes it is simply being heard, and sometimes it is taking a break and coming back to the conversation later.",
        ],
      },
      {
        heading: "Notice safety and respect",
        paragraphs: [
          "Healthy communication includes respect for privacy, boundaries, and independent choices. If you feel afraid, controlled, or unsafe in a relationship, consider speaking privately with someone you trust or a local support service.",
        ],
      },
    ],
  },
  {
    slug: "body-confidence-and-wellbeing",
    title: "Building a more compassionate relationship with your body",
    excerpt:
      "A gentle reminder that body confidence is personal, changeable, and not a requirement for self-respect.",
    category: "Body & Wellbeing",
    readTime: "4 min read",
    sections: [
      {
        heading: "Make space for how you feel today",
        paragraphs: [
          "There is no single correct way to feel about your body. Confidence can shift with mood, health, life changes, and the messages around you. You do not have to love every part of yourself to deserve care and respect.",
          "Notice which environments or comparisons leave you feeling worse, and give yourself permission to step back. Curating what you see online can be one small way to make room for a kinder inner voice.",
        ],
      },
      {
        heading: "Focus on care, not punishment",
        paragraphs: [
          "Try choosing habits because they help you feel supported, rested, or comfortable rather than because you believe you need to earn acceptance. Small acts of care count, and they can look different from one person to another.",
          "If concerns about your body are causing ongoing distress or affecting daily life, a qualified mental-health professional or healthcare provider can offer support without judgment.",
        ],
      },
      {
        heading: "Set your own pace",
        paragraphs: [
          "You decide what you share, what feels comfortable, and what changes—if any—you want to make. Other people's expectations do not define your worth or set the timetable for your wellbeing.",
        ],
      },
    ],
  },
  {
    slug: "asking-for-professional-support",
    title: "When and how to ask a professional for support",
    excerpt:
      "A practical starting point for finding confidential, qualified help with personal or sexual-health questions.",
    category: "Sexual Health",
    readTime: "3 min read",
    sections: [
      {
        heading: "You do not need to have the perfect question",
        paragraphs: [
          "You can contact a healthcare professional even if you are not sure what is going on. Describe what you have noticed, what concerns you, and what you would like help understanding. It is okay to bring notes or ask someone you trust to support you.",
          "Ask about confidentiality before sharing details if you are unsure what can be kept private. The rules can depend on where you live and your circumstances.",
        ],
      },
      {
        heading: "Look for qualified, respectful care",
        paragraphs: [
          "A licensed healthcare provider or recognized local clinic can discuss individual options and explain benefits, risks, and next steps. You can ask about their qualifications, costs, accessibility, and privacy practices.",
          "If a provider dismisses your concerns, you may ask for clarification or seek another qualified opinion where available. For urgent or severe symptoms, contact local urgent medical services.",
        ],
      },
    ],
  },
];
