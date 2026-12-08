
// INNOVATIX '26 2.0 — Site Configuration

window.INNOVATIX_CONFIG = {
  // Registration
  formLink: "https://forms.gle/2Vx7tfCwtLTQa3Wr8",
  registrationOpen: true,
  registrationCloses: "2026-12-27T23:59:59+05:30",
  deadline: "27 December 2026",
  csiFee: 200,
  nonCsiFee: 270,
  prizePool: 12000,

  // Event day
  eventDate: "2026-12-30T08:45:00+05:30",
  eventEnds: "2026-12-30T16:30:00+05:30",
  eventDateLabel: "30 December 2026 (Wednesday)",
  venue: "Kongu Engineering College",
  venueDetail: "Sir C. V. Raman Hall, S & H Block",

  // Transport
  transport: {
    route: "Perundurai Bus Stand ⇄ Kongu Engineering College",
    morning: "7:00 AM – 8:45 AM",
    evening: "4:15 PM – 6:30 PM"
  },

  // Contact details
  contacts: [
    { name: "Athvaitha", phone: "9677511479" },
    { name: "Pratyangira", phone: "8667008384" },
    { name: "Barathram", phone: "6380564753" },
    { name: "Swathe", phone: "9965233077" }
  ],

  // Technical events
  events: [
    {
      id: "paper-project-presentation",
      code: "01",
      icon: "⌁",
      name: "Paper & Project Presentation",
      category: "Paper Presentation / Project Presentation",
      short: "Put your research, ideas and technical thinking in the spotlight.",
      description: "Present a well-structured technical paper or showcase a project, prototype or working concept. Explain the problem, your approach and your findings.",
      highlights: [
        "Research and technical ideas",
        "Clear explanation and presentation",
        "Originality and subject understanding",
        "Prototype or project demonstration",
        "Problem-solving and implementation",
        "Clarity of the project pitch"
      ],
      participation: "Participation format: Either as a team of 2–3 or individually."
    },
    {
      id: "decodex",
      code: "02",
      icon: "◇",
      name: "DecodeX",
      category: "Decoding Event",
      short: "Decode the given code.",
      description: "Test your programming skills and logical thinking through decoding challenges designed to reward accuracy and efficient solutions.",
      highlights: [
        "Programming and logic",
        "Code reading and decoding",
        "Accuracy and efficiency"
      ],
      participation: "Participation format: Individual event."
    },
    {
      id: "codequest",
      code: "03",
      icon: "</>",
      name: "CodeQuest",
      category: "Coding Event",
      short: "Think fast, write smart and take on the coding challenge.",
      description: "Test your programming skills and logical thinking through coding challenges designed to reward problem-solving, accuracy and efficient solutions.",
      highlights: [
        "Programming and logic",
        "Problem-solving under time constraints",
        "Code accuracy and efficiency"
      ],
      participation: "Language requirements, rounds and participation format will be announced by the organisers."
    },
    {
      id: "pixelforge",
      code: "04",
      icon: "▧",
      name: "PixelForge",
      category: "UI/UX & Graphics",
      short: "Shape pixels into experiences that make an impact.",
      description: "Explore interface design and visual creativity. Build or present a thoughtful design that balances usability, clarity and visual appeal.",
      highlights: [
        "UI/UX thinking",
        "Visual communication and graphics",
        "Creativity and usability"
      ],
      participation: "Tools, task format and participation details will be announced by the organisers."
    },
    {
      id: "promptcraft",
      code: "05",
      icon: "✳",
      name: "PromptCraft",
      category: "AI & Generative Tools",
      short: "Direct generative tools with precision, imagination and intent.",
      description: "Explore how carefully designed prompts and generative tools can turn ideas into useful outputs. Demonstrate your creativity and ability to guide AI tools effectively.",
      highlights: [
        "Prompt design and refinement",
        "AI and generative tools",
        "Creative and useful outputs"
      ],
      participation: "Permitted tools, task format and participation details will be announced by the organisers."
    }
  ],

  // Event schedule
  schedule: [
    {
      time: "08:45 AM",
      name: "Opening & Inauguration",
      detail: "Welcome address and inauguration."
    },
    {
      time: "09:30 AM",
      name: "Technical Events Begin",
      detail: "Event-wise sessions and competitions."
    },
    {
      time: "01:00 PM",
      name: "Lunch Break",
      detail: "Lunch and refreshments will be provided."
    },
    {
      time: "02:00 PM",
      name: "Event Sessions Continue",
      detail: "Presentations, demonstrations and challenges."
    },
    {
      time: "03:45 PM",
      name: "Valedictory",
      detail: "Closing session and certificates."
    }
  ],

  // Instagram
  instagram: {
    profile: "https://www.instagram.com/csi_kec/",
    handle: "@csi_kec",
    reels: [
      "https://www.instagram.com/reel/DUu7vjeD3ax/",
      "https://www.instagram.com/reel/DSmx_m_D0jh/",
      "https://www.instagram.com/reel/DVqg8VsD0AO/"
    ]
  }
};
