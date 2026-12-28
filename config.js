
// INNOVATIX '26 2.0 — Site Configuration

window.INNOVATIX_CONFIG = {
  // Registration
  // STEP 1 — MAIN registration form. Every student fills this first and receives an INX ID by email.
  formLink: "https://docs.google.com/forms/d/e/1FAIpQLScNVnxTq4Ys5xXiAGqt11bmiR0C34t5F4Dltvm0iXumoAJ49A/viewform",
  registrationOpen: true,
  registrationCloses: "2026-12-28T23:59:59+05:30",      // MAIN registration form closes after this
  deadline: "28 December 2026",
  eventRegistrationCloses: "2026-12-29T23:59:59+05:30", // event-wise forms close after this (29 Dec, midnight)
  eventDeadline: "29 December 2026, 11:59 PM",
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

  // Technical events — STEP 2: each event has its own Google Form (formLink), filled using the INX ID
  events: [
    {
      id: "proto-spark",
      aliases: ["techpitch", "project-presentation", "paper-project-presentation"],
      code: "01",
      icon: "⌁",
      name: "Proto Spark",
      category: "Project Presentation",
      tagline: "Build. Showcase. Make an Impact.",
      short: "Showcase your project and present practical solutions to real-world challenges.",
      description: "Bring your ideas to life! Showcase your innovative projects, demonstrate your technical expertise, and present practical solutions to real-world challenges. Let your creativity and innovation take centre stage!",
      details: [
        ["Participation", "Team of 1–4 members"],
        ["System requirements", "Participants must bring their own laptops and any necessary hardware components"],
        ["Presentation format", "PowerPoint (PPT) format is preferred"],
        ["Template", "SIH template is preferred"],
        ["Duration", "10 minutes per team (including Q&A)"]
      ],
      rules: [
        "Projects must be developed by the participating team.",
        "Third-party tools, libraries and resources must be appropriately acknowledged.",
        "Projects must be functional and ready for demonstration."
      ],
      rulesTitle: "Guidelines",
      outcome: "Demonstration of a working prototype or completed project that addresses a real-world problem through an innovative and practical solution.",
      judging: ["Innovation", "Problem-solving approach", "Technical implementation", "Functionality", "Presentation skills", "Practical applicability", "Q&A session"],
      contacts: [
        { name: "Sweta T", phone: "7010089522" },
        { name: "Santhiya R", phone: "7305643721" }
      ],
      formLink: "https://forms.gle/vcpKinh4dUfJ8SkJ9"
    },
    {
      id: "decodex",
      code: "02",
      icon: "◇",
      name: "decodeX",
      category: "Technical Decoding Challenge",
      tagline: "Put your logical thinking and technical decoding skills to the test!",
      short: "Crack binary, ciphers and hidden messages across three timed rounds.",
      description: "Solve a series of challenging puzzles involving binary, encryption, encoding and hidden messages. Analyse the given clues, identify the decoding techniques and uncover the correct answers within the limited time.",
      details: [
        ["Participation", "Team of 2 members"],
        ["Topics", "Binary, Morse Code, Caesar Cipher, Hexadecimal, Vigenère Cipher, Base64 and other technical decoding methods"],
        ["System requirement", "Participants can bring their own laptops"],
        ["Duration", "60 minutes"],
        ["Rounds", "3 progressive rounds with 5 questions each (15 questions in total)"]
      ],
      rules: [
        "Each question allows only one final submission. Once submitted, the answer cannot be changed.",
        "Round 2 unlocks after completing Round 1, and Round 3 unlocks after completing Round 2.",
        "Clues: each question provides a hint to guide participants without directly revealing the answer."
      ],
      outcome: "Decode hidden messages and solve technical challenges using logical reasoning, pattern recognition and problem-solving skills.",
      judging: ["Correctness of answers", "Points earned", "Successful completion of challenges across all three rounds"],
      contacts: [
        { name: "Devv Sharann S", phone: "9042634589" },
        { name: "Bhavani S", phone: "7339250206" }
      ],
      formLink: "https://forms.gle/LVc5cEMkpw8hvQHQ7"
    },
    {
      id: "codequest",
      code: "03",
      icon: "</>",
      name: "CodeQuest",
      category: "Coding Challenge",
      tagline: "Code isn't just syntax — it's the art of breaking chaos into clear, logical steps.",
      short: "Solve 4 coding problems correctly with the shortest code you can write.",
      description: "Bring your sharpest reasoning, map out your approach, and turn tough problems into clean solutions. Each team receives 4 coding problems. They must solve them correctly while trying to minimise their code length.",
      details: [
        ["Participation", "Team of 1–2 members"],
        ["Languages & tools", "Java / C / C++ / Python / JS, Notepad / VS Code"],
        ["System requirement", "Participants can use Computer Centre (CC) systems"],
        ["Duration", "60 minutes"]
      ],
      rules: ["No AI assistance.", "No internet support."],
      outcome: "Find the optimal solution for the given problem.",
      judging: ["Code quality", "Approach specified"],
      contacts: [
        { name: "Barathram B", phone: "6380564753" },
        { name: "Hari Kumaran K S", phone: "7708936875" }
      ],
      formLink: "https://docs.google.com/forms/d/e/1FAIpQLSexWwc3es8AzAZ_TYsmWslwcDfVMjpHImnsj_8qwl3H2LPspg/viewform"
    },
    {
      id: "designverse",
      aliases: ["pixelforge"],
      code: "04",
      icon: "▧",
      name: "DesignVerse",
      category: "UI/UX Design Challenge",
      tagline: "Turn your creativity into seamless digital experiences!",
      short: "Design a user-friendly app or website interface for a real-world problem in Figma.",
      description: "DesignVerse challenges participants to transform ideas into visually appealing, user-friendly and interactive digital interfaces. Create an innovative app or website design by solving a given real-world design challenge. Showcase your creativity, design thinking and user experience skills through modern UI/UX tools.",
      details: [
        ["Participation", "Individual or team of 2 members"],
        ["Tools", "Figma"],
        ["System requirement", "Participants can either use the systems at KEC's Computer Centre (CC) or bring their own laptops"],
        ["Duration", "50 minutes"],
        ["Challenge", "Participants will be given a real-world problem statement and must design an app or website interface with creative layouts, suitable navigation and user-friendly features"]
      ],
      rules: [
        "Participants must create their own designs within the given time.",
        "Pre-designed templates and copied designs are not allowed.",
        "Designs must be relevant to the assigned challenge."
      ],
      outcome: "Develop an attractive and user-friendly UI/UX design that demonstrates creativity, functionality and effective design principles.",
      judging: ["Creativity", "Visual appeal", "User experience", "Layout and navigation", "Relevance to the problem statement", "Overall presentation"],
      contacts: [
        { name: "Navina", phone: "9443588495" },
        { name: "Joshitha Gawri Balaji", phone: "9342033699" },
        { name: "Swathe", phone: "9965233077" }
      ],
      formLink: "https://forms.gle/CDGy4XZUkURU8KYb8"
    },
    {
      id: "promptcraft",
      code: "05",
      icon: "✳",
      name: "PromptCraft",
      category: "AI & Generative Tools Challenge",
      tagline: "Unleash your creativity with the power of Artificial Intelligence!",
      short: "Turn simple ideas into impressive AI-generated creations with effective prompts.",
      description: "Transform simple ideas into impressive AI-generated creations using effective prompts. Explore generative AI tools, tackle creative challenges and showcase your prompt-engineering skills to produce the best possible results.",
      details: [
        ["Participation", "Individual or team of 2 members"],
        ["Tools", "ChatGPT, Google Gemini, Microsoft Copilot, Canva AI and other generative AI tools"],
        ["System requirement", "Participants can either use the systems at KEC's Computer Centre (CC) or bring their own laptops"],
        ["Duration", "50 minutes"]
      ],
      rules: [
        "Participants must create their own prompts and complete the assigned challenges within the given time.",
        "Copying other participants' work is not allowed."
      ],
      outcome: "Create innovative and relevant AI-generated outputs using effective prompting techniques and creativity.",
      judging: ["Prompt quality", "Creativity", "Relevance and accuracy of output", "Effective use of AI tools", "Presentation"],
      contacts: [
        { name: "Manoj", phone: "9698670731" },
        { name: "Dhayananth", phone: "7845123053" }
      ],
      formLink: "https://forms.gle/7SxM1rVYDLvQLvpB6"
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
