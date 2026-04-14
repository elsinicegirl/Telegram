export type Question = {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const grammarQs: Question[] = [
  {
    q: "She don't like coffee.",
    options: [
      "She doesn't like coffee.",
      "She not like coffee.",
      "She don't likes coffee.",
      "She no like coffee."
    ],
    answer: 0,
    explanation: "Use 'doesn't' with third-person singular."
  },
   { q: "Their going to the store.",
     options: ["They're going to the store.",
       "There going to the store.",
        "Their going to the store.", "Theirs going to the store."
      ],
         answer: 0, 
         explanation: "'They're' is the contraction of 'they are'."
         },
         { q: "Me and him went to school.", 
          options: ["He and I went to school.", 
            "Him and me went to school.", 
            "Me and he went to school.",
             "I and him went to school."
            ], 
            answer: 0,
           explanation: "Use subject pronouns (He, I) as the subject of a sentence."
           },
  { q: "I have went there before.", 
    options: ["I have gone there before.",
       "I have going there before.", 
       "I have go there before.",
        "I has went there before."
      ],
         answer: 0, 
         explanation: "'Gone' is the past participle of 'go' used with 'have'." 
        },
  { q: "The cat chased it's tail.", 
    options: ["The cat chased its tail.", 
      "The cat chased it is tail.", 
      "The cat chased its' tail.", 
      "The cat chased the tail."
    ], answer: 0,
     explanation: "'Its' (no apostrophe) is the possessive form; 'it's' means 'it is'." 
    },
  { q: "She sings more better than me.",
     options: ["She sings better than I do.", 
      "She sings more better than I.", 
      "She sings most better than me.", 
      "She sing better than me."
    ], 
    answer: 0, 
    explanation: "'Better' is already comparative — don't add 'more' before it." 
  },
];
export const vocabQs : Question[] = [
  {
    q: "What does 'ubiquitous' mean?",
     options: ["Found everywhere", 
      "Very rare",
       "Extremely loud",
        "Deeply hidden"
      ],
         answer: 0, 
         explanation: "'Ubiquitous' means present, appearing, or found everywhere."
         },
  { q: "What does 'ephemeral' mean?", 
    options: ["Lasting a very short time",
       "Extremely heavy", 
       "Highly valuable",
        "Very colorful"
      ],
       answer: 0, 
       explanation: "'Ephemeral' means lasting for a very short time."
       },
  { q: "Choose the synonym of 'benevolent':",
     options: ["Kind", "Angry", "Lazy", "Shy"

     ],
      answer: 0, 
      explanation: "'Benevolent' means well-meaning and kindly; generous."
     },
  { q: "What does 'pragmatic' mean?", 
    options: ["Dealing with things practically", 
      "Very artistic", "Extremely emotional", "Highly theoretical"
    ],
       answer: 0, 
       explanation: "'Pragmatic' means dealing with things sensibly and realistically." 
      },
  { q: "Choose the antonym of 'verbose':", 
    options: ["Concise", "Wordy", "Loud", "Slow"
     ], 
    answer: 0,
     explanation: "'Verbose' means using too many words. Its opposite is 'concise'."
     },
  { q: "What does 'eloquent' mean?",
     options: ["Fluent and persuasive in speaking",
       "Extremely quiet", "Very confused", "Highly disorganized"
      ],
       answer: 0,
       explanation: "'Eloquent' means fluent or persuasive in speaking or writing."
       },
      ];  
export const idiomQs : Question[] = [
  {
     q: "What does 'break the ice' mean?",
      options: ["Start a conversation in a social setting", 
        "Break something frozen",
         "End a friendship",
          "Cool down a drink"
        ],
         answer: 0, 
         explanation: "'Break the ice' means to initiate conversation in an awkward situation." },
  { q: "What does 'hit the nail on the head' mean?",
     options: ["Describe something exactly right", 
      "Build furniture", 
      "Hurt your finger",
       "Start a fight"
      ], 
      answer: 0, 
      explanation: "It means to describe exactly what is causing a situation or problem."
     },
  { q: "What does 'under the weather' mean?",
     options: ["Feeling ill",
       "Standing in rain",
        "Being unlucky",
         "Feeling cold"
        ], 
        answer: 0,
         explanation: "'Under the weather' means feeling sick or unwell." 
        },
  { q: "What does 'piece of cake' mean?",
     options: ["Something very easy",
       "A dessert", 
       "A small portion",
        "A celebration"
      ],
       answer: 0,
       explanation: "'Piece of cake' means something that is very easy to do."
       },
  { q: "What does 'spill the beans' mean?",
     options: ["Reveal a secret",
       "Make a mess",
        "Cook dinner",
         "Waste food"
        ], 
        answer: 0, 
        explanation: "'Spill the beans' means to reveal secret information."
       },
  { q: "What does 'bite the bullet' mean?", 
    options: ["Endure something painful bravely", 
      "Eat something hard", 
      "Shoot a gun", 
      "Get angry"
    ],
     answer: 0,
     explanation: "'Bite the bullet' means to face a difficult situation with courage." 
    },
];
