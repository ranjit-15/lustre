import { WELLNESS_TOPICS } from "./site-config";

export type WellnessTopic = (typeof WELLNESS_TOPICS)[number];

export interface ArticleImage {
  src: string;
  alt: string;
  photographer: string;
  sourceUrl: string;
}

const ARTICLE_IMAGES = {
  conversation: {
    src: "/images/conversation.jpg",
    alt: "Two women sit together at an outdoor cafe in conversation.",
    photographer: "Josh Keys",
    sourceUrl:
      "https://unsplash.com/photos/two-women-sitting-outside-a-cafe-Gv_9JxWo77g",
  },
  journal: {
    src: "/images/journal.jpg",
    alt: "A person writes in a notebook beside candlelight.",
    photographer: "Lara John",
    sourceUrl:
      "https://unsplash.com/photos/a-person-writing-on-a-piece-of-paper-next-to-a-lit-candle-z6dcvP5v6gU",
  },
  quietMoment: {
    src: "/images/quiet-moment.jpg",
    alt: "A woman sits on a bed near a softly lit window.",
    photographer: "Chu CHU",
    sourceUrl:
      "https://unsplash.com/photos/woman-sitting-on-a-bed-in-natural-light-Z__H07z19Ns",
  },
  walkingTogether: {
    src: "/images/walking-together.jpg",
    alt: "Two people walk hand in hand along a green park path.",
    photographer: "yx z",
    sourceUrl:
      "https://unsplash.com/photos/two-people-holding-hands-walking-in-a-park-hak00my0r0Y",
  },
  openLandscape: {
    src: "/images/open-landscape.jpg",
    alt: "Two people walk side by side across a quiet open landscape.",
    photographer: "Onur Can Elma",
    sourceUrl:
      "https://unsplash.com/photos/two-people-walking-on-a-vast-empty-white-landscape-MnSGT0mkpRY",
  },
} satisfies Record<string, ArticleImage>;

export interface WellnessArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: WellnessTopic;
  image: ArticleImage;
  publishedAt: string;
  featured?: boolean;
  keyTakeaway: string;
  sections: { heading: string; paragraphs: string[] }[];
  references?: { title: string; publisher: string; url: string }[];
}

export function getWordCount(article: WellnessArticle): number {
  const text = [
    article.title,
    article.excerpt,
    article.keyTakeaway,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");

  return text.trim().split(/\s+/u).length;
}

export function getReadTime(article: WellnessArticle): string {
  return `${Math.max(1, Math.ceil(getWordCount(article) / 200))} min read`;
}

export const WELLNESS_ARTICLES: WellnessArticle[] = [
  {
    slug: "talking-about-boundaries",
    title: "Boundaries: the conversation before the conversation",
    excerpt:
      "A boundary is easier to respect when people can name it without having to defend it. Here are a few ways to start.",
    category: "Consent & Boundaries",
    image: ARTICLE_IMAGES.conversation,
    publishedAt: "2026-12-23",
    featured: true,
    keyTakeaway:
      "You can be clear about a limit and still be kind. The limit does not need a long explanation to count.",
    sections: [
      {
        heading: "Talk when there is room to listen",
        paragraphs: [
          "A boundary conversation often goes better outside the moment when someone is hoping for an immediate answer. You might say, “There’s something I’d like to talk through. Is now a good time, or should we pick another?”",
          "Start with the part you know. “I’m comfortable with this, but not that,” is more useful than hinting and hoping the other person guesses. If you are still figuring it out, say so. Uncertainty is a real answer, not an invitation to persuade you.",
        ],
      },
      {
        heading: "Listen without negotiating the answer",
        paragraphs: [
          "When someone tells you a limit, the first response matters. Try “Thanks for telling me” or “Got it.” Asking what would help them feel safe is different from asking them to prove the boundary is reasonable.",
          "Consent is specific and can change. A yes to one thing is not a yes to everything, and silence is not a reliable substitute for checking. If you are unsure, pause and ask plainly.",
        ],
      },
      {
        heading: "Make the check-in ordinary",
        paragraphs: [
          "A check-in does not need to sound like a formal interview. “Still good?” or “Want to pause?” leaves space for an honest answer. Make it clear that stopping is genuinely okay, then show that you mean it.",
          "If a conversation feels unsafe, you do not have to finish it alone. Consider reaching out privately to someone you trust or a local support service.",
        ],
      },
    ],
    references: [
      {
        title: "Consent 101: Respect, Boundaries, and Building Trust",
        publisher: "RAINN",
        url: "https://rainn.org/share-the-facts/consent-101-respect-boundaries-and-building-trust/",
      },
    ],
  },
  {
    slug: "better-intimacy-conversations",
    title: "Talking about intimacy without turning it into a performance",
    excerpt:
      "You do not need a perfect speech. A calm opening, an honest sentence, and a little curiosity can be enough.",
    category: "Communication",
    image: ARTICLE_IMAGES.openLandscape,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "The goal is not to win agreement in one sitting; it is to understand each other well enough to choose a next step.",
    sections: [
      {
        heading: "Take the pressure off the opening",
        paragraphs: [
          "Try starting outside a heated or intimate moment: “Could we talk about what’s been feeling good lately, and what hasn’t? There’s no rush to solve it tonight.” That last part can help the conversation feel less like a test.",
          "Talk about your experience instead of guessing at someone else’s. “I’ve been missing more time together” gives the other person something to respond to. “You never make an effort” tends to start a debate about the word never.",
        ],
      },
      {
        heading: "Ask a question you can live with the answer to",
        paragraphs: [
          "Questions such as “What does closeness look like for you this week?” make room for an answer that differs from yours. If you ask only to steer someone toward the answer you want, they will usually feel it.",
          "You can listen carefully and still have your own needs. Understanding someone is not the same as promising to agree with them.",
        ],
      },
      {
        heading: "Leave a door open",
        paragraphs: [
          "Some topics take more than one conversation. If either of you gets overwhelmed, agree on a time to return to it rather than forcing a conclusion. A useful next step might be small: one change to try, a question to think about, or getting support together.",
        ],
      },
    ],
  },
  {
    slug: "sexual-health-conversations",
    title: "Sexual health: the questions worth asking out loud",
    excerpt:
      "Talking about testing, protection, and care can feel awkward. A few direct questions are kinder than leaving everything to guesswork.",
    category: "Sexual Health",
    image: ARTICLE_IMAGES.journal,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "You can ask for the information you need without accusing anyone or sharing more personal history than you want to.",
    sections: [
      {
        heading: "Keep it practical",
        paragraphs: [
          "Pick a private, unhurried moment. You could say, “Before we decide anything, can we talk about testing and what protection we’re comfortable with?” It makes the subject shared instead of turning it into an interrogation.",
          "Ask what you actually need to know for your decision. People can share when they last tested, what questions they have, or what they would like to do next. Neither person needs to disclose unrelated details to deserve respect.",
        ],
      },
      {
        heading: "Get personal health advice from a professional",
        paragraphs: [
          "A general article cannot tell you which tests or timing are right for you. That can depend on individual circumstances. A qualified healthcare professional or sexual-health clinic can explain options, privacy, cost, and next steps.",
          "If you are worried about how a conversation will go, write down the questions beforehand. You are allowed to pause, ask for clarification, or decide you need more time.",
        ],
      },
      {
        heading: "Keep the tone free of blame",
        paragraphs: [
          "Health conversations work best when both people can answer honestly without being shamed. If you learn something unexpected, take a breath and focus on getting accurate advice. A provider can help with questions about symptoms, testing, prevention, or treatment.",
        ],
      },
    ],
    references: [
      {
        title: "Sexually Transmitted Infections: General Resources",
        publisher: "U.S. Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/sti-awareness/resources/index.html",
      },
    ],
  },
  {
    slug: "healthy-relationship-check-in",
    title: "A check-in that doesn’t feel like a staff meeting",
    excerpt:
      "A small, regular conversation can help you notice what is working before a minor irritation becomes the only thing you talk about.",
    category: "Relationships",
    image: ARTICLE_IMAGES.conversation,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Keep it short, take turns, and finish with one concrete thing you want to keep doing or try differently.",
    sections: [
      {
        heading: "Pick a rhythm that suits you",
        paragraphs: [
          "Some people like a weekly walk; others would rather bring things up as they happen. There is no gold-star schedule. The useful part is making room for both people to speak before one person is already at breaking point.",
          "Try three questions: What felt good between us this week? Is there anything small we should clear up? What would make next week easier?",
        ],
      },
      {
        heading: "Listen for the request underneath the complaint",
        paragraphs: [
          "“You’re always on your phone” might mean “I miss having your attention.” Ask what the person is hoping for, then say back what you heard before defending yourself. If you got it wrong, they can correct you.",
          "A check-in is not a contract to fix everything on the spot. You can say, “I need a bit of time to think about that. Can we come back to it tomorrow?” and then follow through.",
        ],
      },
      {
        heading: "Notice whether honesty feels safe",
        paragraphs: [
          "A conversation only helps if both people can disagree without intimidation, threats, or punishment. If you feel afraid or controlled, prioritize your safety and speak privately with someone you trust or a local support service.",
        ],
      },
    ],
  },
  {
    slug: "body-confidence-and-wellbeing",
    title: "Body confidence isn’t another item on your to-do list",
    excerpt:
      "You do not have to love every part of your body to treat yourself with care and expect other people to do the same.",
    category: "Body & Wellbeing",
    image: ARTICLE_IMAGES.quietMoment,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Respect does not have to wait until you feel confident. You are allowed to care for yourself on an ordinary, complicated day.",
    sections: [
      {
        heading: "Make room for a neutral day",
        paragraphs: [
          "Some days you may feel comfortable in your body; other days you may not want to think about it at all. You do not have to turn every difficult feeling into a makeover project or a lesson in self-love.",
          "Try a smaller question: What would help me feel a little more comfortable right now? Maybe it is changing clothes, taking a break from comparison-heavy feeds, or asking someone not to comment on your appearance.",
        ],
      },
      {
        heading: "Choose care over punishment",
        paragraphs: [
          "Rest, food, movement, clothing, and touch are not rewards you need to earn. Notice whether a choice leaves you feeling supported or more ashamed. That is information you can use without judging yourself for having a hard day.",
          "If body concerns are taking up a lot of your life or causing ongoing distress, a qualified mental-health professional or healthcare provider can help you sort through them.",
        ],
      },
      {
        heading: "Keep your boundaries yours",
        paragraphs: [
          "You decide what you share, what kind of touch feels welcome, and what comments you do not want. Confidence can grow at its own pace; respect should not be conditional on it.",
        ],
      },
    ],
  },
  {
    slug: "asking-for-professional-support",
    title: "Nervous about an appointment? Start with the question you have",
    excerpt:
      "You don’t need polished language or a diagnosis before asking a qualified professional for help.",
    category: "Sexual Health",
    image: ARTICLE_IMAGES.journal,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Write down what you noticed, what you are worried about, and what you want to understand. That is a perfectly good starting point.",
    sections: [
      {
        heading: "You can say you are nervous",
        paragraphs: [
          "A first sentence can be as simple as, “I’m not sure how to explain this, but I have a question about my sexual health.” You can bring notes, ask for plain language, or ask the provider to slow down.",
          "Before sharing sensitive details, ask what is confidential and when information might need to be shared. Privacy rules vary by location and situation, so it is reasonable to ask.",
        ],
      },
      {
        heading: "Ask about the parts that matter to you",
        paragraphs: [
          "You can ask what an exam or test involves, what alternatives exist, what it may cost, and when you can expect results. It is also okay to ask for a pause or to decline a procedure you do not understand.",
          "A qualified provider can help with advice specific to your health. If you feel dismissed, ask for clarification or look for another qualified opinion where that is available. For urgent or severe symptoms, use local urgent-care services.",
        ],
      },
      {
        heading: "Find a starting point",
        paragraphs: [
          "If you do not know where to go, the CDC maintains general STI-awareness resources that can help you find information and prepare for a conversation. Availability and services differ by region, so check local clinics for current details.",
        ],
      },
    ],
    references: [
      {
        title: "Sexually Transmitted Infections: General Resources",
        publisher: "U.S. Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/sti-awareness/resources/index.html",
      },
    ],
  },
  {
    slug: "dating-first-meetup",
    title: "Before you meet someone new, make a plan that feels like yours",
    excerpt:
      "A first meetup can be exciting and a little uncertain. Decide what would help you feel comfortable before you head out.",
    category: "Dating & Digital Life",
    image: ARTICLE_IMAGES.walkingTogether,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Your plan is for your comfort, not a test of whether the other person is trustworthy. You can change it or leave whenever you want.",
    sections: [
      {
        heading: "Choose the details you can control",
        paragraphs: [
          "Pick a place and time that work for you, and decide how you will get there and home. If it helps, tell a friend where you are going and when you expect to check in. You do not owe someone a private address or a longer date than you want.",
          "Keep the first plan simple enough that either person can wrap it up without a big scene. A coffee, a walk in a busy area, or another short public activity gives you a natural endpoint.",
        ],
      },
      {
        heading: "Notice how your no is received",
        paragraphs: [
          "You might set a small boundary early: “I’d rather meet there than get picked up,” or “I’m keeping this to an hour today.” A respectful response tells you something useful. Pressure, mockery, or repeated attempts to change your mind are also information.",
          "You do not have to decide whether someone is a good person before deciding whether you want a second date. “I don’t think we’re a match” is enough.",
        ],
      },
      {
        heading: "If something feels off, leave",
        paragraphs: [
          "You are allowed to change your plan, ask staff or a friend for help, or leave without delivering a perfect explanation. If you feel in immediate danger, contact local emergency services.",
        ],
      },
    ],
  },
  {
    slug: "different-needs-for-closeness",
    title: "When two people want different amounts of closeness",
    excerpt:
      "One person wants more time together; the other needs breathing room. That difference deserves a conversation, not a verdict.",
    category: "Relationships",
    image: ARTICLE_IMAGES.openLandscape,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Try to describe the need underneath the request. “I want a little time to myself” is not automatically “I care less.”",
    sections: [
      {
        heading: "Translate the argument into needs",
        paragraphs: [
          "“You’re clingy” and “You never want to see me” turn a difference into a character flaw. Try naming the practical need instead: “I feel connected when we plan a night together,” or “I need some unstructured time after work before I can be present.”",
          "You may not land on the same ideal amount of time. The point is to understand what each person is asking for, then see whether there is an arrangement both can genuinely live with.",
        ],
      },
      {
        heading: "Make a specific experiment",
        paragraphs: [
          "Instead of promising to “do better,” try a plan you can review: one evening together that is protected from chores, plus an evening each to yourselves. It is an experiment, not a rule that either person must accept forever.",
          "Say what the plan does and does not mean. Time apart is not a punishment; time together is not proof of ownership. Both people still get privacy, friendships, and the freedom to change their mind.",
        ],
      },
      {
        heading: "Check for pressure, not just compromise",
        paragraphs: [
          "A compromise should not require one person to ignore a boundary or feel afraid of the consequences of saying no. If every request becomes a threat, a guilt trip, or surveillance, consider speaking privately with someone you trust or a professional.",
        ],
      },
    ],
  },
  {
    slug: "apology-and-repair",
    title: "A useful apology does more than say “sorry”",
    excerpt:
      "Repair starts with naming what happened, hearing its impact, and changing the pattern—not demanding instant forgiveness.",
    category: "Conflict & Repair",
    image: ARTICLE_IMAGES.conversation,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "An apology is an offer to take responsibility. The other person gets to decide what they need next.",
    sections: [
      {
        heading: "Name the action without the escape hatch",
        paragraphs: [
          "“I’m sorry you felt hurt” puts the focus on the other person’s reaction. If you can, be more direct: “I interrupted you and made a joke after you asked me to stop. That wasn’t okay.”",
          "You do not need to agree with every interpretation to acknowledge the part you did. If you are confused about the impact, ask and listen before explaining your intention.",
        ],
      },
      {
        heading: "Ask what repair would look like",
        paragraphs: [
          "Sometimes repair means replacing something, correcting the record, giving someone space, or changing how a recurring situation is handled. Ask what would help, then be honest about what you can do.",
          "Forgiveness cannot be scheduled. Avoid adding “but can we move on now?” to an apology. The person who was hurt may need time, or they may decide not to continue the relationship.",
        ],
      },
      {
        heading: "Let the next choice be visible",
        paragraphs: [
          "Trust is rebuilt through what happens next. If you apologized for sharing private information, stop sharing it. If you agreed to pause an argument when either of you asks, honor the pause. A changed pattern matters more than a beautifully worded speech.",
        ],
      },
    ],
  },
  {
    slug: "sexual-health-appointment-questions",
    title: "Five questions to take to a sexual-health appointment",
    excerpt:
      "Bring the questions you have, not the questions you think you’re supposed to ask. These prompts can help you get started.",
    category: "Sexual Health",
    image: ARTICLE_IMAGES.journal,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "You can ask the provider to explain options, privacy, cost, and next steps in plain language before you decide.",
    sections: [
      {
        heading: "Start with what you need to know",
        paragraphs: [
          "Try writing down the concern that brought you in and what you hope to leave understanding. If you feel awkward, you can hand over the note or say, “I wrote this down because I’m nervous about forgetting.”",
          "These questions are a starting point. Your clinician can advise which ones fit your circumstances and answer questions specific to your health.",
        ],
      },
      {
        heading: "Questions you can bring",
        paragraphs: [
          "“What tests or checks make sense for me, and why?”",
          "“What does each test involve, and when should I expect results?”",
          "“What will this cost, and are there lower-cost options nearby?”",
          "“What information is confidential, and are there exceptions I should know about?”",
          "“If I choose to wait, what should I watch for and when should I seek care?”",
        ],
      },
      {
        heading: "You are allowed to ask for a pause",
        paragraphs: [
          "Before agreeing to an exam or test, ask what will happen and why it is recommended. You can request that the provider explain each step, pause, or stop. If you do not understand an answer, ask for it in another way.",
          "For general information and links to STI resources, the CDC’s resource page is a useful starting point. It is not a substitute for advice tailored to you by a healthcare professional.",
        ],
      },
    ],
    references: [
      {
        title: "Sexually Transmitted Infections: General Resources",
        publisher: "U.S. Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/sti-awareness/resources/index.html",
      },
    ],
  },
  {
    slug: "digital-boundaries-in-dating",
    title: "Digital boundaries matter before you share a password",
    excerpt:
      "Location sharing, read receipts, and phone access can feel casual until they feel expected. Talk about what is optional.",
    category: "Dating & Digital Life",
    image: ARTICLE_IMAGES.walkingTogether,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "Privacy is compatible with closeness. Access to your accounts or location is not proof of trust.",
    sections: [
      {
        heading: "Be specific about what you are agreeing to",
        paragraphs: [
          "“Let’s be open with each other” can mean very different things. One person may mean sharing plans; another may mean reading private messages or keeping location sharing on all day. Name the setting or behavior you are actually discussing.",
          "You can agree to one thing without agreeing to everything. Sharing a location for a ride home does not have to mean sharing it indefinitely. A phone passcode, private messages, and personal accounts can remain private in a close relationship.",
        ],
      },
      {
        heading: "Make the answer genuinely optional",
        paragraphs: [
          "Try asking, “Would you be comfortable sharing your location while we’re on the way home? It’s fine if you’d rather not.” The second sentence only helps if you mean it; repeated requests after a no can turn a choice into pressure.",
          "It is also okay to change your mind about a setting you previously enabled. Explain what you want to change if that feels safe, but you do not need to hand over a password or keep a feature on to prove affection.",
        ],
      },
      {
        heading: "If monitoring does not feel consensual",
        paragraphs: [
          "Repeated demands to inspect your phone, hidden location tracking, or threats about turning sharing off are worth taking seriously. If you are worried that changing a setting could alert someone, consider using a safer device and speaking with a trusted person or support service before making changes.",
        ],
      },
    ],
    references: [
      {
        title: "Location Tracking",
        publisher: "Safety Net Project, National Network to End Domestic Violence",
        url: "https://www.techsafety.org/location-tracking",
      },
    ],
  },
  {
    slug: "talking-about-exclusivity",
    title: "Ask what “exclusive” means before you assume",
    excerpt:
      "People can use the same relationship label and mean different things. A direct, low-pressure conversation is clearer than guessing.",
    category: "Dating & Digital Life",
    image: ARTICLE_IMAGES.openLandscape,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "A label is useful only when both people understand the agreement behind it—and freely want that agreement.",
    sections: [
      {
        heading: "Separate the label from the agreement",
        paragraphs: [
          "For one person, “exclusive” may mean not dating anyone else. For another, it may refer to sexual partners, public introductions, or a longer-term commitment. Do not rely on hints or assume you both read the same meaning into the word.",
          "Choose a calm moment and say what you are hoping for, without presenting it as a decision already made. “I’d like to talk about whether we’re seeing other people. How are you thinking about it?” leaves room for an honest answer.",
        ],
      },
      {
        heading: "Ask the practical questions",
        paragraphs: [
          "You might ask: “What would change for each of us?” “Are there boundaries we should spell out?” “When should we check in again?” The details matter more than getting the label right on the first try.",
          "If sexual-health decisions are part of the agreement, discuss testing and protection separately and get personal medical guidance from a qualified provider. A relationship label does not answer health questions by itself.",
        ],
      },
      {
        heading: "Let a mismatch be information",
        paragraphs: [
          "One person may want exclusivity and the other may not. That can hurt, but pressure is not a good way to create a mutual agreement. Take time to decide what works for you; either person can choose not to continue if your needs are incompatible.",
          "You do not have to give an immediate answer. “I want to think about that and come back to it tomorrow” is a clear next step when you need one.",
        ],
      },
    ],
  },
  {
    slug: "when-desire-changes",
    title: "When desire changes, start with curiosity—not a scorecard",
    excerpt:
      "A change in interest can bring up worry for both partners. Slowing down the blame makes room for a more useful conversation.",
    category: "Communication",
    image: ARTICLE_IMAGES.quietMoment,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "You can talk about a change without treating anyone as broken, at fault, or automatically responsible for fixing it.",
    sections: [
      {
        heading: "Describe what you notice without assigning a cause",
        paragraphs: [
          "A difference in desire does not, by itself, explain what someone feels about the relationship. Instead of guessing, try: “I’ve noticed we’ve wanted different things lately. How has that felt for you?”",
          "Interest can shift with circumstances, and the people involved may not have the same explanation. Listen before settling on a story about rejection, attraction, or blame. You are allowed to say what you miss while staying curious about the other person’s experience.",
        ],
      },
      {
        heading: "Talk about closeness without making it an obligation",
        paragraphs: [
          "Ask what kinds of connection feel welcome right now. The answer might be conversation, affection, time together, space, or something else. A compromise should not require anyone to agree to touch or intimacy they do not want.",
          "Avoid turning frequency into a grade or promising that one person will meet a quota. If you decide to try a change, make it specific and check whether it feels good for both of you.",
        ],
      },
      {
        heading: "Get support when the change worries you",
        paragraphs: [
          "If a change is distressing, persistent, or comes with other health concerns, a qualified healthcare professional can help explore possible factors. A couples counselor or another qualified professional may help with communication if both people want that support. This guide cannot diagnose the cause.",
        ],
      },
    ],
  },
  {
    slug: "ending-a-relationship",
    title: "Ending a relationship with clarity and care",
    excerpt:
      "A respectful ending can be honest without becoming a debate. Practical boundaries and safety matter after the conversation, too.",
    category: "Conflict & Repair",
    image: ARTICLE_IMAGES.openLandscape,
    publishedAt: "2026-12-23",
    keyTakeaway:
      "You can be kind and still be clear that the relationship is ending; you do not owe someone an argument that changes your decision.",
    sections: [
      {
        heading: "Choose a way to talk that feels safe",
        paragraphs: [
          "If you feel safe doing so, be direct and private: “I’ve decided to end the relationship. I know this is painful, but my decision is final.” Avoid offering reasons you do not mean just to soften the moment; they can create false hope.",
          "A face-to-face conversation is not a requirement when you are worried about intimidation, retaliation, or your safety. Choose a method and setting that lets you leave or ask for help if needed.",
        ],
      },
      {
        heading: "Keep the practical part manageable",
        paragraphs: [
          "Shared belongings, bills, pets, or housing can make the next steps complicated. Write down what needs sorting and handle one practical decision at a time. If talking in person is difficult, a brief written plan or a trusted third person may help.",
          "Decide what kind of contact you want afterward. You can ask for space, mute or unfollow accounts, and limit messages to practical matters. You do not have to provide ongoing emotional support as proof that you care.",
        ],
      },
      {
        heading: "If you are afraid of the reaction",
        paragraphs: [
          "Tell someone you trust what is happening and consider making a plan with a local domestic-violence support service before ending things. If you think a device or account is being monitored, use a safer way to seek help. Contact local emergency services if you are in immediate danger.",
        ],
      },
    ],
  },
];
