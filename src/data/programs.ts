export interface Program {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  grades: string;
  duration: string;
  frequency: string;
  methodology: string;
  features: string[];
  outcomes: string[];
  modules: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const programsData: Program[] = [
  {
    slug: "chatcircle",
    title: "HappyMinds ChatCircle",
    shortDescription: "An interactive communication program where students develop speaking confidence, active listening, vocabulary, critical thinking, and discussion skills through structured classroom conversations.",
    longDescription: "HappyMinds ChatCircle is our flagship student dialogue initiative designed specifically for students in grades 4 to 8. Through peer-to-peer sharing circles, impromptu speaking games, and critical listening exercises, we strip away the fear of public speaking and replace it with natural, confident self-expression. ChatCircle is not about grammar drills; it is an active lab where students share thoughts, question assumptions, and present ideas with poise.",
    grades: "Grades 4 - 8",
    duration: "45 Minutes / Session",
    frequency: "Weekly",
    methodology: "Activity-Based Peer Learning",
    features: [
      "No-judgment peer speaking circles that lower speaking anxiety.",
      "Impromptu speech exercises (JAM - Just A Minute) to improve quick-thinking.",
      "Active listening drills designed to teach respect and comprehension.",
      "Group debates on school-friendly topics to cultivate logical structuring of thoughts."
    ],
    outcomes: [
      "Speaking Confidence",
      "Active Listening",
      "Vocabulary Growth",
      "Critical Thinking"
    ],
    modules: [
      { title: "Module 1: Breaking the Ice", desc: "Interactive name games and fun introduction templates that make every student comfortable speaking." },
      { title: "Module 2: Structured Opinions", desc: "Understanding the P-E-E-L structure (Point, Explanation, Example, Link) for short speeches." },
      { title: "Module 3: Active Listening Labs", desc: "Exercises where students must summarize their partner's points before presenting their own." },
      { title: "Module 4: Dialogue & Debate", desc: "Friendly team debates focusing on constructive arguments and emotional regulation." }
    ],
    faqs: [
      { q: "Is this program only for students who are fluent in English?", a: "Not at all. ChatCircle is designed to help students transition from basic speaking to confident fluency. We welcome and encourage bilingual communication initially, gradually building absolute confidence in English." },
      { q: "How does this fit into a normal school day?", a: "Each session is exactly 45 minutes, matching the standard school period. We work with school administrators to integrate it into the weekly timetables." }
    ]
  },
  {
    slug: "story-carpet",
    title: "Story Carpet",
    shortDescription: "A theatre-inspired storytelling program that develops imagination, public speaking, creative thinking, expressive reading, and stage confidence through stories and role-play.",
    longDescription: "Story Carpet is a creative expression platform where stories come alive. We teach students that storytelling is a powerful tool for persuasion, leadership, and emotional connection. Through body language coaching, voice modulation workshops, and narrative structuring, children learn how to command a stage and keep their audience hanging on every word. From classic folklore to personal narrative building, Story Carpet builds powerful communicators.",
    grades: "Grades 1 - 8",
    duration: "60 Minutes",
    frequency: "Weekly or Bi-weekly",
    methodology: "Storytelling & Theatre Activities",
    features: [
      "Vocal projection and pitch variation training for dynamic speaking.",
      "Body language and facial expression coaching to enhance narrative impact.",
      "Plot mapping exercises based on the Hero's Journey framework.",
      "Regular mini-storytelling festivals hosted within the school."
    ],
    outcomes: [
      "Public Speaking",
      "Creative Expression",
      "Reading Fluency",
      "Stage Confidence"
    ],
    modules: [
      { title: "Module 1: The Expressive Voice", desc: "Learning how pitch, pace, and volume change the mood of a story." },
      { title: "Module 2: Physical Theatre & Gestures", desc: "Using body posture, hand gestures, and expressions to paint visual scenes." },
      { title: "Module 3: Crafting the Plot", desc: "Structuring stories with a clear beginning, conflict, climax, and resolution." },
      { title: "Module 4: The Grand Presentation", desc: "Performing stories live with feedback from peers and professional trainers." }
    ],
    faqs: [
      { q: "Does Story Carpet help with school subjects?", a: "Yes. Storytelling structures are highly applicable to English composition, historical analysis, and presentation-based assignments in science and social studies." },
      { q: "Are props required for the storytelling sessions?", a: "While we sometimes use basic visual aids, our focus is on training the student's voice and body to be the primary storytelling medium." }
    ]
  },
  {
    slug: "reading-club",
    title: "Reading Club",
    shortDescription: "A guided reading program that strengthens reading fluency, comprehension, vocabulary, and the habit of independent reading through engaging books and discussions.",
    longDescription: "In an age of digital screens and fast-paced video scrolls, the HappyMinds Reading Club provides a quiet sanctuary of deep focus. Our curriculum introduces children to high-quality literature, poetry, and informative articles. We go beyond basic decoding to teach active reading strategies: making predictions, reading between the lines, questioning author intent, and building robust vocabularies. We aim to transform passive decoders into passionate, lifelong readers.",
    grades: "Grades 3 - 8",
    duration: "60 Minutes per Session",
    frequency: "Weekly",
    methodology: "Guided Reading Circles & Analytical Book Discussions",
    features: [
      "Curated book list featuring global literature and inspiring regional stories.",
      "Vocabulary journals for tracking and mastering new words in context.",
      "Shared reading sessions followed by Socratic seminars (group dialogue).",
      "Fun literary quizzes, character roleplay, and book review drafting."
    ],
    outcomes: [
      "Reading Fluency",
      "Comprehension",
      "Vocabulary",
      "Reading Habit"
    ],
    modules: [
      { title: "Module 1: Deep Diving into Text", desc: "Active prediction, visualization, and connection strategies during reading." },
      { title: "Module 2: The Vocabulary Vault", desc: "Using contextual clues to decipher unknown words and adopting them in writing." },
      { title: "Module 3: Socratic Dialogue", desc: "Engaging in respectful debates about character motivations and moral dilemmas." },
      { title: "Module 4: Creative Book Reviews", desc: "Designing alternative book covers, writing letters to authors, and structuring written reviews." }
    ],
    faqs: [
      { q: "Do schools need to buy all the books for students?", a: "We provide digital reading packets, printable handouts, and library integration guidelines to ensure that the program runs cost-effectively for all students." },
      { q: "What if a student reads very slowly?", a: "Our trainers group students by reading levels, using differentiated instruction to support slow readers while keeping advanced readers engaged." }
    ]
  },
  {
    slug: "creative-writing-studio",
    title: "Creative Writing Studio",
    shortDescription: "Students learn to express their ideas confidently through stories, essays, journals, poetry, speeches, and creative writing challenges.",
    longDescription: "Creative Writing Studio is designed to inspire kids to put pen to paper and express themselves. Our sessions cover key elements of writing like character building, setting, narrative pacing, and figurative language. By creating a warm, supportive space, we encourage students to experiment with different genres—from fantasy and science fiction to poetry and personal essays. Students will build a portfolio of their own work and learn to review their peers' writing constructively.",
    grades: "Grades 4 - 8",
    duration: "60 Minutes",
    frequency: "Weekly",
    methodology: "Creative Writing Workshops & Prompt-Based Activities",
    features: [
      "Guided brainstorming and storyboarding using visual story maps.",
      "Genre-specific writing prompts designed to stretch imagination.",
      "Peer feedback loops that teach constructive criticism and editing.",
      "Regular publication of student stories in our newsletter."
    ],
    outcomes: [
      "Grammar",
      "Writing Skills",
      "Creativity",
      "Expression"
    ],
    modules: [
      { title: "Module 1: Character & Setting", desc: "Creating vivid characters with clear motivations and describing rich settings." },
      { title: "Module 2: The Narrative Arc", desc: "Understanding how to construct suspense, build a climax, and write satisfying endings." },
      { title: "Module 3: Poetry & Word Play", desc: "Exploring rhythm, rhyme, metaphor, and sensory details in verse." },
      { title: "Module 4: Editing & Polishing", desc: "Learning proofreading, punctuation accuracy, and restructuring for clarity." }
    ],
    faqs: [
      { q: "What if my child struggles with spelling or grammar?", a: "Spelling and grammar are support skills; our primary focus is on voice, imagination, and structural confidence. We work on technical accuracy alongside creative exercises." },
      { q: "Do they write by hand or type?", a: "We encourage hand-written journaling in our custom notebooks to build fine motor skills and focus, but students can type up final drafts." }
    ]
  },
  {
    slug: "theatre-communication",
    title: "Theatre Classroom",
    shortDescription: "Drama, movement, music, and role-play transform learning into an engaging experience while developing communication, teamwork, leadership, and confidence.",
    longDescription: "Theatre Classroom uses the transformative power of drama to unlock student potential. Through improvisational theater, voice modulation exercises, character study, and physical expression, children overcome self-consciousness. Theatre allows students to safely explore different emotions, step out of their comfort zones, and understand team collaboration in a dynamic setting. This program culminates in school-wide student-led stage performances.",
    grades: "Grades 3 - 9",
    duration: "90 Minutes per Session",
    frequency: "Weekly",
    methodology: "Drama, Movement, Music & Role-play",
    features: [
      "Improv games that foster quick reaction times and mental agility.",
      "Script readings and emotional expression labs focusing on facial control.",
      "Spatial awareness and blocking techniques for stage presence.",
      "Full script writing and staging of short, values-based plays."
    ],
    outcomes: [
      "Communication",
      "Leadership",
      "Teamwork",
      "Confidence"
    ],
    modules: [
      { title: "Module 1: The Expressive Body", desc: "Understanding non-verbal communication, mime, and building stage presence." },
      { title: "Module 2: The Art of Improvisation", desc: "Thinking on your feet with 'Yes, and...' rules, building resilience to mistakes." },
      { title: "Module 3: Character Chemistry", desc: "Analyzing characters, understanding motivations, and staging script dialogues." },
      { title: "Module 4: Curtain Call", desc: "Rehearsing, organizing backstage tasks, and performing a play for the community." }
    ],
    faqs: [
      { q: "Is this only for extroverted kids who like to act?", a: "Actually, introverted or shy children benefit the most. In a theater character role, they find the freedom to speak and act without the weight of personal self-doubt." },
      { q: "Does this disrupt academics?", a: "No. The weekly session can be run as a co-curricular block, replacing traditional arts or sports periods once a week, and has been shown to improve academic focus." }
    ]
  },
  {
    slug: "public-speaking-academy",
    title: "Public Speaking Academy",
    shortDescription: "Students learn speech delivery, presentation techniques, debates, anchoring, storytelling, and body language to become confident speakers.",
    longDescription: "Public Speaking Academy is designed to turn students into leaders. Our structured curriculum focuses on the classical arts of rhetoric and modern presentation design. Students practice different types of speaking: persuasive, informative, humorous, and impromptu. We teach them how to use microphones, control body posture, handle stage fright, structure slide presentations, and anchor public assemblies confidently.",
    grades: "Grades 5 - 10",
    duration: "60 Minutes",
    frequency: "Weekly",
    methodology: "Public Speaking & Presentation Training",
    features: [
      "Speech writing using rhetorical devices like the rule of three and metaphors.",
      "Vocal training focusing on articulation, speed control, and pausing.",
      "Stage movement and eye-contact drills to command attention.",
      "Live anchoring opportunities at school-level assemblies and events."
    ],
    outcomes: [
      "Public Speaking",
      "Presentation Skills",
      "Leadership",
      "Confidence"
    ],
    modules: [
      { title: "Module 1: Speeches that Stick", desc: "Drafting introduction templates, creating hooks, and using rhetorical devices." },
      { title: "Module 2: Vocal Projection & Pacing", desc: "Controlling articulation, rate of speech, and utilizing strategic silence." },
      { title: "Module 3: Dynamic Delivery", desc: "Mastering eye contact, posture, hand gestures, and handling physical stage fright." },
      { title: "Module 4: Debate & Argumentation", desc: "Learning argumentation formats, refutation, and logical fallacies." }
    ],
    faqs: [
      { q: "How is this different from ChatCircle?", a: "ChatCircle is about peer dialogue and conversational confidence. Public Speaking Academy focuses on formal presentations, declamation, debating, and commanding a larger audience." },
      { q: "Are students expected to write their own speeches?", a: "Yes, our trainers guide them through the process of writing, editing, and memorizing their own speeches." }
    ]
  },
  {
    slug: "student-workshops",
    title: "Student Workshops",
    shortDescription: "Intensive training bootcamps focused on leadership, goal setting, and digital age emotional well-being.",
    longDescription: "Our Student Workshops are high-energy, high-impact experiential learning bootcamps. Topics range from public speaking mastery and leadership paradigms to time management and emotional intelligence. Designed to break routine classroom monotony, these workshops use game theory, case studies, and cooperative challenges to instill 21st-century skills. They serve as excellent catalysts for student councils, clubs, and high-potential cohorts.",
    grades: "Grades 6 - 12",
    duration: "Half-day / Full-day Bootcamps",
    frequency: "Term-basis or Special Occasion",
    methodology: "Case Studies, Leadership Games, and Practical Simulating Activities",
    features: [
      "Interactive simulations testing leadership under simulated pressure.",
      "Interactive sessions on managing academic stress and peer pressure.",
      "Goal setting sheets and daily execution plans for exam preparation.",
      "Critical thinking and design-thinking sprints to solve school-level problems."
    ],
    outcomes: [
      "Ignited enthusiasm for personal goal-setting and self-discipline.",
      "Equipped with tools to handle anxiety, digital distractions, and screen addiction.",
      "Practical leadership frameworks used by student body leaders.",
      "Enhanced group problem-solving capabilities."
    ],
    modules: [
      { title: "Workshop A: Lead Like a Champion", desc: "Self-awareness, emotional intelligence, delegation, and feedback in student leadership." },
      { title: "Workshop B: Master of Time", desc: "Defeating procrastination, the Pomodoro technique, calendar management, and focus." },
      { title: "Workshop C: Public Speaking Masterclass", desc: "Overcoming stage fright, microphone technique, and structuring keynote talks." },
      { title: "Workshop D: Mindful Minds", desc: "Coping with exam stress, positive self-talk, and building healthy emotional outlets." }
    ],
    faqs: [
      { q: "Can these workshops be customized for our student council?", a: "Yes. We frequently design custom leadership induction workshops for newly elected school prefects and student council members." },
      { q: "What materials do you provide?", a: "Every participant receives a workbook, planning templates, and access to our online resource repository." }
    ]
  },
  {
    slug: "teacher-workshops",
    title: "Teacher Workshops",
    shortDescription: "Professional development empowering teachers with modern, activity-based pedagogy.",
    longDescription: "A school's culture is shaped by its educators. HappyMinds Teacher Workshops provide professional development that transforms classrooms. We move teachers away from lecture-heavy instruction towards active, enquiry-based pedagogy. Teachers learn how to weave critical thinking, storytelling, and collaborative work into daily math, science, and history classes. We also provide actionable strategies for classroom management and teacher wellness.",
    grades: "Educators & School Staff",
    duration: "Full Day (6 Hours)",
    frequency: "Quarterly / Semester-basis",
    methodology: "Hands-on Classroom Simulation and Pedagogical Workshops",
    features: [
      "Demonstration of active learning strategies that fit the standard curriculum.",
      "Training in student engagement metrics and formative assessment design.",
      "Non-verbal classroom management techniques that build respect over fear.",
      "Teacher mental-health modules to prevent burnout and spark passion."
    ],
    outcomes: [
      "Higher student participation and engagement in regular subject classes.",
      "Ability to create multi-sensory lesson plans that reach all learning styles.",
      "Reduced behavioral disruption in classrooms without relying on punishment.",
      "Re-energized teacher motivation and cooperative teacher culture."
    ],
    modules: [
      { title: "Module 1: The Active Classroom", desc: "Moving from chalk-and-talk to student-led research and peer-tutoring templates." },
      { title: "Module 2: Socratic questioning", desc: "How to draft high-order questions that stimulate analytical discussion in STEM and Arts." },
      { title: "Module 3: Constructive Class Management", desc: "Setting boundaries, dealing with difficult behavior, and maintaining emotional calm." },
      { title: "Module 4: Teacher Wellness", desc: "Vocal health, time efficiency strategies, stress management, and maintaining joy in teaching." }
    ],
    faqs: [
      { q: "Are these workshops aligned with CBSE / ICSE / State Board standards?", a: "Yes, our active learning strategies are board-agnostic and help teachers meet the experiential learning requirements mandated by the National Education Policy (NEP 2020)." },
      { q: "Do teachers receive certificates?", a: "Yes, all participating teachers receive a professional development certificate from Grwsure." }
    ]
  },
  {
    slug: "parent-workshops",
    title: "Parent Workshops",
    shortDescription: "Guidance on positive parenting, managing screen time, and supporting student growth.",
    longDescription: "Learning doesn't stop at the school gate. Our Parent Workshops build a collaborative bridge between the home and the classroom. We address modern parental anxieties: screen addiction, positive discipline, communication gaps, and academic stress management. We equip parents with practical techniques to foster active reading, confidence, and emotional security in their children, creating a supportive growth environment at home.",
    grades: "Parents & Guardians",
    duration: "3 Hours (Half-day)",
    frequency: "Term-basis",
    methodology: "Interactive Q&A Panel, Scenario Analysis, and Actionable Checklists",
    features: [
      "Real-world scenario analyses (e.g., how to respond to academic failure or tantrums).",
      "Actionable techniques for setting digital limits and managing smartphone use.",
      "Positive discipline methods that replace yelling with natural consequences.",
      "Reading-at-home frameworks that support school literacy programs."
    ],
    outcomes: [
      "Reduced parenting anxiety and greater confidence in resolving family conflicts.",
      "Stronger parent-child bond and more open communication channels.",
      "Healthy boundaries regarding smartphone usage and screen time.",
      "Effective home routines that support classroom academic success."
    ],
    modules: [
      { title: "Module 1: The Screen-Time Struggle", desc: "Setting digital contracts, introducing 'tech-free zones', and modeling good screen habits." },
      { title: "Module 2: Words That Work", desc: "Changing communication styles: replacing constant criticism with encouraging feedback." },
      { title: "Module 3: Supporting Academics Without Stress", desc: "Differentiating healthy motivation from toxic academic pressure, especially during board exams." },
      { title: "Module 4: Interactive Parenting Forum", desc: "An open Q&A session address specific behavioral challenges with child psychologists." }
    ],
    faqs: [
      { q: "Can these workshops be conducted online?", a: "Yes, we offer both in-person weekend sessions at the school campus and interactive online webinars." },
      { q: "What age range of children does this cover?", a: "We have two tracks: one focused on early childhood and pre-teen growth (ages 5-11) and another specialized in teenage parenting issues (ages 12-17)." }
    ]
  },
  {
    slug: "school-design-consultancy",
    title: "School Design Consultancy",
    shortDescription: "Creating physically accessible, sustainable, and highly engaging modern learning spaces.",
    longDescription: "The environment is the 'third teacher.' Our School Design Consultancy division advises educational management boards on building spaces that stimulate creativity, focus, and collaboration. From optimizing natural lighting and acoustics to design-planning modern, collaborative libraries, sensory pathways, and interactive corridors, we make sure that school architecture aligns with progressive learning models and meets full physical accessibility standards.",
    grades: "School Promoters & Trustees",
    duration: "Project-based",
    frequency: "As Required",
    methodology: "Space Audit, Ergonomic Analysis, and Sustainable Design Consulting",
    features: [
      "Physical classroom layouts that transition from lectures to group-work in seconds.",
      "Sensory pathways and green outdoor learning environments.",
      "Modernizing school libraries into interactive knowledge hubs and maker spaces.",
      "Ergonomic analysis to ensure sitting comfort, good acoustics, and eye-health."
    ],
    outcomes: [
      "School spaces that inspire pride and spark curiosity in students.",
      "Flexible architectural solutions that accommodate modern pedagogies.",
      "Compliance with global safety, accessibility, and environmental standards.",
      "Optimized student movement layouts that reduce hallway congestion."
    ],
    modules: [
      { title: "Stage 1: Spatial Audit", desc: "Analyzing current usage of classrooms, libraries, corridors, and open spaces to find underutilized areas." },
      { title: "Stage 2: Conceptual Layouts", desc: "Creating floor plans and structural recommendations focused on flexible furniture, acoustics, and natural lighting." },
      { title: "Stage 3: Library & Lab Modernization", desc: "Transforming standard book repositories into welcoming hubs that foster reading and critical hands-on work." },
      { title: "Stage 4: Execution Review", desc: "Working with school project engineers and carpenters to oversee materials and ensure ergonomic safety." }
    ],
    faqs: [
      { q: "Do you construct the buildings yourselves?", a: "No, we work as design consultants and advisors. We collaborate with your architects and contractors to optimize layouts for learning outcomes." },
      { q: "Is this only for new schools?", a: "No. We specialize in retrofitting and modernizing existing school campuses on tight budgets, transforming underutilized corridors into creative learning zones." }
    ]
  },
  {
    slug: "inter-school-competition",
    title: "Inter-School Competitions",
    shortDescription: "Coordinating dynamic arts, drama, public speaking, and reading festivals that celebrate talent.",
    longDescription: "HappyMinds Inter-School Competitions are designed to celebrate talent, build confidence, and connect school communities. Instead of highly high-stress cutthroat rivalries, our festivals focus on creative growth and peer learning. We host structured competitions in public speaking, acting, storytelling, and singing, providing a highly professional and positive stage environment where every participant feels valued and encouraged.",
    grades: "Grades 1 - 12",
    duration: "Annual Festivals / Sprints",
    frequency: "Annual",
    methodology: "Multidisciplinary Talent Showcases & Rubric-based Professional Judging",
    features: [
      "Categories in public speaking, storytelling, spelling bee, and drama.",
      "A scoring rubric that judges progress and expression, not just memorization.",
      "Interactive workshop sessions hosted for participants between rounds.",
      "Collaborative group categories that encourage teamwork across different grade groups."
    ],
    outcomes: [
      "Unforgettable performance opportunities that build lifetime memories.",
      "Healthy relationship building and interaction with peers from different schools.",
      "Recognition of creative skills beyond standard academic parameters.",
      "Encouragement of cooperative arts and performance cultures in schools."
    ],
    modules: [
      { title: "Category A: The Speaking Stars", desc: "Declamation, impromptus, and persuasive speaking competitions judged on content, projection, and poise." },
      { title: "Category B: Drama & Expression", desc: "Solo monologues and street plays addressing modern community themes and social values." },
      { title: "Category C: The Storytelling Arena", desc: "Spoken-word storytelling where kids bring narratives to life using voice, mime, and emotional projection." },
      { title: "Category D: Literacy Decathlon", desc: "Speed reading comprehension, vocabulary challenges, and creative writing contests." }
    ],
    faqs: [
      { q: "How are schools registered?", a: "Principals and coordinators register school contingents directly through our online events registration system." },
      { q: "Who are the judges?", a: "We invite prominent authors, soft skills trainers, theatre professionals, and senior educators to form a fair, independent jury panel." }
    ]
  }
];
