export interface Program {
  slug: string;
  title: string;
  /** Page title and meta description shown in search results. */
  seoTitle: string;
  seoDescription: string;
  /** Plain-language line under the H1 saying what the program is. */
  tagline: string;
  relatedPosts: string[];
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
    seoTitle: "ChatCircle: Speaking & Listening Program",
    seoDescription: "Weekly communication program for Grades 4–8. Speaking circles, JAM sessions, active listening and debate that build spoken English confidence in school.",
    tagline: "Spoken English and communication skills program for Grades 4–8",
    relatedPosts: ["creating-safe-spaces-dialogue", "why-communication-skills-matter", "english-speaking-activities-for-students"],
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
    seoTitle: "Storytelling Program for Schools",
    seoDescription: "Story Carpet teaches Grades 1–8 storytelling, voice modulation, body language and stage confidence through theatre-based classroom sessions.",
    tagline: "Storytelling and stage confidence program for Grades 1–8",
    relatedPosts: ["how-storytelling-builds-confidence", "the-power-of-drama-theatre", "building-empathy-diverse-viewpoints"],
    shortDescription: "A theatre-inspired storytelling program that develops imagination, public speaking, creative thinking, expressive reading, and stage confidence through stories and role-play.",
    longDescription: "Story Carpet is HappyMinds’ signature storytelling and theatre-based learning program designed to develop confident, expressive, and creative communicators. Through stories, voice modulation, body language, role-play, and interactive performance activities, students strengthen their communication skills while building confidence and imagination.\n\nAs part of the HappyMinds curriculum, every student participates in Story Carpet sessions to develop storytelling, presentation, and expressive speaking skills. During the lead-up to school events, annual day celebrations, and competitions, selected students receive advanced performance coaching through intensive workshops conducted by our resource persons. These sessions prepare them to deliver impactful stage performances with confidence and creativity.",
    grades: "Grades 1–8",
    duration: "60 Minutes per Session",
    frequency: "Weekly or Bi-Weekly",
    methodology: "Storytelling • Theatre-Based Learning • Performance Coaching",
    features: [
      "Vocal projection and pitch variation training for dynamic speaking.",
      "Body language and facial expression coaching to enhance narrative impact.",
      "Plot mapping exercises based on the Hero's Journey framework.",
      "Regular mini-storytelling festivals hosted within the school."
    ],
    outcomes: [
      "Build confidence in storytelling and public speaking.",
      "Improve voice modulation, pronunciation, and expressive communication.",
      "Develop body language, stage presence, and audience engagement.",
      "Strengthen creativity, imagination, and narrative skills.",
      "Prepare selected students for annual day performances, storytelling competitions, and school events.",
      "Foster collaboration, leadership, and self-expression through performance-based learning."
    ],
    modules: [
      { title: "Module 1: Foundations of Storytelling", desc: "Students discover the basics of storytelling, including voice clarity, pronunciation, expression, listening skills, and audience engagement through interactive activities." },
      { title: "Module 2: Expression & Performance", desc: "Students develop voice modulation, facial expressions, body language, gestures, movement, and stage presence through theatre-based learning and role-play." },
      { title: "Module 3: Story Creation & Creative Expression", desc: "Students learn to understand stories, organize ideas, create original narratives, and present them with confidence using imagination and creative thinking." },
      { title: "Module 4: Performance & Showcase", desc: "Students apply their learning through storytelling presentations, classroom performances, and showcase events. Selected students receive advanced coaching for school functions, competitions, and annual day performances." }
    ],
    faqs: [
      { q: "Does Story Carpet support academic learning?", a: "Yes. Story Carpet strengthens communication, reading comprehension, vocabulary, creative thinking, and presentation skills through storytelling and theatre-based learning. These skills help students become more confident learners across all subjects." },
      { q: "How are students selected for advanced performance coaching?", a: "Every student participates in Story Carpet as part of the HappyMinds curriculum. Before school events, competitions, and annual day celebrations, interested and promising students are selected for advanced coaching in storytelling, stage presence, voice modulation, and performance techniques by our resource persons." }
    ]
  },
  {
    slug: "reading-club",
    title: "Reading Club",
    seoTitle: "Reading Club Program for Schools",
    seoDescription: "A guided school reading club for Grades 3–8 that builds reading fluency, comprehension, vocabulary and a lasting habit of independent reading.",
    tagline: "School reading program for fluency, vocabulary and comprehension",
    relatedPosts: ["how-to-start-a-reading-club-in-school", "benefits-of-reading-clubs", "critical-thinking-vs-memorization"],
    shortDescription: "A guided reading program that strengthens reading fluency, comprehension, vocabulary, and the habit of independent reading through engaging books and discussions.",
    longDescription: "In today’s digital world, developing a consistent reading habit is essential for academic success and lifelong learning. The HappyMinds Reading Club encourages students to become thoughtful, confident, and independent readers through guided reading experiences.\n\nStudents explore age-appropriate fiction, non-fiction, biographies, poems, short stories, and informative texts while learning effective reading strategies such as vocabulary building, comprehension, critical thinking, discussion, and reflective reading. Interactive activities, group discussions, and reading journals help students connect with what they read and express their ideas with confidence.\n\nOur goal is not simply to improve reading ability but to nurture curiosity, a love for books, and lifelong learning habits.",
    grades: "Grades 3–8",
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
      { title: "Module 1: Building Reading Habits", desc: "Develop reading confidence, fluency, vocabulary, and daily reading routines through engaging texts." },
      { title: "Module 2: Understanding the Text", desc: "Strengthen comprehension, inference, summarising, questioning, and critical thinking skills." },
      { title: "Module 3: Reading, Reflection & Discussion", desc: "Encourage students to analyse stories, share opinions, participate in book discussions, and maintain reading journals." },
      { title: "Module 4: Reading Beyond the Classroom", desc: "Apply reading through creative responses, book reviews, presentations, reading challenges, and literary activities that cultivate lifelong readers." }
    ],
    faqs: [
      { q: "Does Reading Club improve academic performance?", a: "Yes. Regular reading strengthens vocabulary, comprehension, writing, communication, and critical thinking, supporting learning across all academic subjects." },
      { q: "What reading materials are used?", a: "Students read carefully selected age-appropriate books, stories, poems, articles, and informational texts from a variety of genres, aligned with their reading level and learning objectives." }
    ]
  },
  {
    slug: "creative-writing-studio",
    title: "Creative Writing Studio",
    seoTitle: "Creative Writing Program for Students",
    seoDescription: "Weekly creative writing classes for Grades 4–8: stories, poetry, journals and speeches, with editing practice and chances to be published.",
    tagline: "Creative writing classes in school for Grades 4–8",
    relatedPosts: ["fostering-creative-thinking", "benefits-of-reading-clubs", "how-storytelling-builds-confidence"],
    shortDescription: "Students learn to express their ideas confidently through stories, essays, journals, poetry, speeches, and creative writing challenges.",
    longDescription: "The HappyMinds Creative Writing Studio helps students transform their ideas into meaningful writing through guided practice, creativity, and real-world expression. Students learn to write with clarity, imagination, and confidence while strengthening their language and communication skills.\n\nThrough stories, journals, articles, descriptive writing, poetry, dialogues, speeches, and creative projects, students explore different writing styles and develop their own unique voice. They also learn planning, drafting, editing, proofreading, and peer review as part of the writing process.\n\nSelected student works may be featured in the HappyMinds Student Magazine and other school literary publications, giving young writers an authentic platform to showcase their creativity.",
    grades: "Grades 4–8",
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
      { title: "Module 1: Building Strong Writers", desc: "Develop vocabulary, sentence construction, paragraph writing, and creative thinking through engaging writing activities." },
      { title: "Module 2: Exploring Different Writing Forms", desc: "Learn narrative writing, descriptive writing, poetry, dialogue, journal writing, letters, speeches, and article writing." },
      { title: "Module 3: Editing & Publishing", desc: "Strengthen drafting, proofreading, editing, and constructive peer feedback while improving writing quality." },
      { title: "Module 4: Showcase & Student Publication", desc: "Create a personal writing portfolio and contribute selected works to school newsletters, literary events, or the HappyMinds Student Magazine." }
    ],
    faqs: [
      { q: "Does Creative Writing Studio improve academic writing?", a: "Yes. The program strengthens vocabulary, grammar, organization, creativity, and written communication, helping students perform better in academic and creative writing tasks." },
      { q: "Will students have opportunities to publish their work?", a: "Yes. Students build a personal writing portfolio, and selected pieces may be featured in the HappyMinds Student Magazine, school newsletters, literary events, and writing showcases." }
    ]
  },
  {
    slug: "theatre-communication",
    title: "Theatre Classroom",
    seoTitle: "Theatre & Drama Program for Schools",
    seoDescription: "Theatre-based learning for Grades 3–9. Role-play, improvisation and stage work that build communication, teamwork and confidence.",
    tagline: "Theatre in education program for Grades 3–9",
    relatedPosts: ["the-power-of-drama-theatre", "overcoming-public-speaking-anxiety", "developing-emotional-intelligence"],
    shortDescription: "Drama, movement, music, and role-play transform learning into an engaging experience while developing communication, teamwork, leadership, and confidence.",
    longDescription: "The HappyMinds Theatre Classroom is a theatre-based learning program that develops communication, confidence, creativity, and collaboration through drama. Students participate in role-play, improvisation, character building, voice training, movement, and stage activities that make learning engaging and meaningful.\n\nRather than training professional actors, the program uses theatre as an educational tool to strengthen self-expression, leadership, teamwork, emotional awareness, and public speaking. Throughout the program, students rehearse and perform scripted or original productions, applying their learning in authentic stage experiences.\n\nSelected students receive advanced coaching for school productions, annual day performances, theatre festivals, and inter-school events.",
    grades: "Grades 3–9",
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
      { title: "Module 1: Theatre Foundations", desc: "Students explore voice projection, body language, facial expressions, stage confidence, and theatre games." },
      { title: "Module 2: Character & Improvisation", desc: "Develop character creation, improvisation, dialogue delivery, teamwork, and emotional expression through interactive drama activities." },
      { title: "Module 3: Rehearsal & Production", desc: "Students rehearse scripts, understand stage movement, blocking, timing, and collaborative performance techniques." },
      { title: "Module 4: Live Performance", desc: "Students showcase their learning through classroom presentations, school productions, annual day performances, theatre festivals, and selected inter-school events." }
    ],
    faqs: [
      { q: "Is theatre experience required to join?", a: "No. The program is designed for all students, regardless of prior experience. Activities are adapted to help every learner participate with confidence." }
    ]
  },
  {
    slug: "public-speaking-academy",
    title: "Public Speaking",
    seoTitle: "Public Speaking Program for Students",
    seoDescription: "Public speaking training for Grades 5–10: speech writing, debate, anchoring, voice and body language, with real practice at school events.",
    tagline: "Public speaking and presentation training for Grades 5–10",
    relatedPosts: ["overcoming-public-speaking-anxiety", "why-communication-skills-matter", "importance-of-soft-skills-readiness"],
    shortDescription: "Students learn speech delivery, presentation techniques, debates, anchoring, storytelling, and body language to become confident speakers.",
    longDescription: "The HappyMinds Public Speaking program equips students with the confidence and communication skills needed to express their ideas effectively in academic, social, and leadership settings. Through structured activities, interactive presentations, debates, group discussions, speeches, and impromptu speaking exercises, students learn to communicate with clarity, confidence, and purpose.\n\nThe program develops voice projection, pronunciation, body language, audience engagement, presentation skills, and critical thinking while helping students overcome stage fear. Students also gain practical experience by speaking during school assemblies, classroom presentations, competitions, and leadership events.",
    grades: "Grades 5–10",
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
      { title: "Module 1: Foundations of Public Speaking", desc: "Develop confidence, voice clarity, pronunciation, posture, and effective communication techniques." },
      { title: "Module 2: Speech Development", desc: "Learn to organize ideas, structure speeches, and deliver informative, persuasive, inspirational, and impromptu presentations." },
      { title: "Module 3: Presentation & Leadership Skills", desc: "Strengthen audience engagement, visual presentation, questioning techniques, debate, group discussion, and leadership communication." },
      { title: "Module 4: Stage Performance & Showcase", desc: "Apply learning through classroom presentations, school assemblies, competitions, leadership forums, and public speaking showcases." }
    ],
    faqs: [
      { q: "Is the program suitable for shy students?", a: "Yes. The program is designed to help students gradually build confidence through supportive activities, guided practice, and regular speaking opportunities." },
      { q: "What opportunities do students receive to practice?", a: "Students regularly participate in speeches, debates, presentations, group discussions, school assemblies, competitions, and leadership events, allowing them to apply their learning in real-life situations." }
    ]
  },
  {
    slug: "student-workshops",
    title: "Student Workshops",
    seoTitle: "Life Skills & Leadership Workshops",
    seoDescription: "Half-day and full-day student workshops for Grades 6–12 on leadership, goal setting, study skills, public speaking and emotional well-being.",
    tagline: "Leadership, soft skills and life skills workshops for Grades 6–12",
    relatedPosts: ["life-skills-education-in-schools", "leadership-activities-for-students", "importance-of-soft-skills-readiness"],
    shortDescription: "Intensive training bootcamps focused on leadership, goal setting, and digital age emotional well-being.",
    longDescription: "The HappyMinds Student Workshops are interactive, activity-based learning experiences designed to inspire, motivate, and equip students with essential life and leadership skills. Conducted as half-day or full-day sessions, these workshops combine discussions, games, role-plays, team challenges, and reflective activities to create meaningful learning experiences beyond the classroom.\n\nEach workshop focuses on developing communication, leadership, emotional well-being, critical thinking, teamwork, and responsible decision-making, helping students become confident learners and responsible future leaders.",
    grades: "Grades 6–12",
    duration: "Half-Day or Full-Day Workshop",
    frequency: "Term-wise or Special School Events",
    methodology: "Case Studies, Leadership Games, and Practical Simulating Activities",
    features: [
      "Interactive games and experiential learning activities.",
      "Leadership, communication, and teamwork challenges.",
      "Public speaking and confidence-building sessions.",
      "Emotional well-being, stress management, and resilience activities.",
      "Goal setting, study skills, and personal development exercises.",
      "Critical thinking, creativity, and collaborative problem-solving tasks."
    ],
    outcomes: [
      "Greater self-confidence and communication skills.",
      "Improved leadership, teamwork, and decision-making abilities.",
      "Better emotional awareness and stress management strategies.",
      "Stronger goal-setting and personal responsibility.",
      "Enhanced critical thinking and creative problem-solving skills.",
      "Increased motivation for academic and personal growth."
    ],
    modules: [
      { title: "Workshop A: Leadership & Team Building", desc: "Develop leadership qualities, collaboration, communication, and responsible decision-making through engaging activities." },
      { title: "Workshop B: Goal Setting & Study Skills", desc: "Learn effective time management, study techniques, productivity habits, and strategies for achieving academic goals." },
      { title: "Workshop C: Public Speaking & Confidence", desc: "Build confidence through speeches, presentations, group discussions, storytelling, and stage activities." },
      { title: "Workshop D: Emotional Well-being & Life Skills", desc: "Develop emotional intelligence, resilience, stress management, positive thinking, and healthy interpersonal relationships." }
    ],
    faqs: [
      { q: "Can schools choose workshop topics?", a: "Yes. Workshops can be customized to meet the needs of different age groups, academic levels, school events, and student development goals." },
      { q: "Are the workshops activity-based?", a: "Yes. Every workshop includes interactive games, discussions, role-plays, team challenges, reflection activities, and practical learning experiences to ensure active student participation." }
    ]
  },
  {
    slug: "teacher-workshops",
    title: "Teacher Workshops",
    seoTitle: "Teacher Training Workshops",
    seoDescription: "Full-day teacher training on activity-based learning, classroom management, assessment and storytelling, with a participation certificate.",
    tagline: "Teacher training in activity-based and experiential learning",
    relatedPosts: ["teacher-development-strategies", "classroom-management-alternatives", "experiential-learning-nep-2020"],
    shortDescription: "Professional development empowering teachers with modern, activity-based pedagogy.",
    longDescription: "The HappyMinds Teacher Workshops are designed to empower educators with innovative teaching strategies, classroom engagement techniques, and student-centered learning practices. Through interactive sessions, teachers explore practical approaches to communication, activity-based learning, classroom management, assessment, and student well-being.\n\nOur workshops encourage educators to create inclusive, engaging, and inspiring classrooms where every student has the opportunity to learn, participate, and succeed.",
    grades: "Educators, Coordinators & School Staff",
    duration: "Full-Day Workshop (6 Hours)",
    frequency: "Quarterly or Semester-Based",
    methodology: "Hands-on Classroom Simulation and Pedagogical Workshops",
    features: [
      "Activity-based teaching methodologies.",
      "Classroom engagement and student participation strategies.",
      "Storytelling and creative learning techniques.",
      "Communication and presentation skills for educators.",
      "Classroom management and positive discipline practices.",
      "Student assessment, feedback, and reflective teaching.",
      "Teacher well-being and professional growth.",
      "Collaborative learning and best classroom practices."
    ],
    outcomes: [
      "Greater confidence in delivering engaging lessons.",
      "Improved classroom management and student participation.",
      "Enhanced communication and facilitation skills.",
      "Practical strategies for activity-based and experiential learning.",
      "Stronger teacher-student relationships.",
      "A more positive and collaborative classroom environment."
    ],
    modules: [
      { title: "Workshop A: Engaging Classroom Practices", desc: "Creating active, student-centered learning experiences through interactive teaching strategies." },
      { title: "Workshop B: Communication & Classroom Management", desc: "Building positive classroom relationships, effective communication, and practical classroom management techniques." },
      { title: "Workshop C: Creative Teaching Strategies", desc: "Using storytelling, collaborative learning, critical thinking, and creative activities across different subjects." },
      { title: "Workshop D: Teacher Well-being & Professional Growth", desc: "Developing resilience, reflective teaching practices, continuous professional learning, and work-life balance." }
    ],
    faqs: [
      { q: "Can the workshop be customized for our school’s needs?", a: "Yes. The content can be tailored to suit your school’s curriculum, teaching priorities, and professional development goals." },
      { q: "Will teachers receive a certificate?", a: "Yes. Participants receive a HappyMinds Certificate of Participation upon successful completion of the workshop." }
    ]
  },
  {
    slug: "parent-workshops",
    title: "Parent Workshops",
    seoTitle: "Parenting Workshops for Schools",
    seoDescription: "Half-day parent workshops on positive parenting, screen time, study routines and raising confident, resilient children. Hosted at your school.",
    tagline: "Positive parenting and screen-time workshops hosted by schools",
    relatedPosts: ["screen-time-rules", "positive-parenting-growth-mindset", "parent-involvement-in-education"],
    shortDescription: "Guidance on positive parenting, managing screen time, and supporting student growth.",
    longDescription: "The HappyMinds Parent Workshops help parents become active partners in their child’s learning and overall development. These interactive sessions provide practical guidance on creating a positive home environment that supports communication, emotional well-being, learning, and healthy habits.\n\nOur workshops address the everyday challenges faced by families, including screen time management, positive parenting, study habits, confidence building, emotional resilience, and effective parent-child communication. Through practical strategies and real-life discussions, parents gain the confidence to support their children’s academic and personal growth.",
    grades: "Parents & Guardians",
    duration: "3 Hours (Half-Day)",
    frequency: "Term-Based",
    methodology: "Interactive Q&A Panel, Scenario Analysis, and Actionable Checklists",
    features: [
      "Positive parenting and effective communication strategies.",
      "Supporting children’s emotional well-being and resilience.",
      "Healthy screen-time and digital wellness practices.",
      "Creating productive study habits and learning routines at home.",
      "Building confidence, responsibility, and independence in children.",
      "Strengthening collaboration between parents and the school."
    ],
    outcomes: [
      "Better parent-child communication and stronger relationships.",
      "Practical strategies for supporting learning at home.",
      "Increased awareness of children’s emotional and developmental needs.",
      "Healthier approaches to screen use and digital balance.",
      "Greater confidence in guiding children’s academic and personal growth.",
      "Stronger partnership between home and school."
    ],
    modules: [
      { title: "Workshop A: Positive Parenting", desc: "Understanding children’s emotional, social, and academic development through positive parenting practices." },
      { title: "Workshop B: Digital Wellness & Healthy Habits", desc: "Managing screen time, promoting responsible technology use, and creating balanced daily routines." },
      { title: "Workshop C: Supporting Learning at Home", desc: "Building reading habits, study routines, motivation, and effective parent-child learning strategies." },
      { title: "Workshop D: Raising Confident & Resilient Children", desc: "Developing confidence, emotional resilience, communication, and life skills that prepare children for future success." }
    ],
    faqs: [
      { q: "Why should parents attend these workshops?", a: "The workshops provide practical guidance that helps parents support their children’s learning, emotional well-being, and overall development while strengthening the partnership between home and school." },
      { q: "Can the sessions be customized for our school’s parent community?", a: "Yes. Workshop topics can be tailored to address the specific needs and priorities of your school’s parents and guardians." }
    ]
  },
  {
    slug: "school-design-consultancy",
    title: "School Design Consultancy",
    seoTitle: "School Design Consultancy",
    seoDescription: "Classroom, library and campus design advice for schools: space audits, flexible layouts, acoustics, lighting and accessibility planning.",
    tagline: "Classroom, library and learning-space design advice",
    relatedPosts: ["how-school-space-design-impacts-focus", "fostering-creative-thinking", "experiential-learning-nep-2020"],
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
    seoTitle: "Inter-School Competitions",
    seoDescription: "Public speaking, storytelling, theatre, debate and creative writing competitions for Grades 3–12, with certificates for every participant.",
    tagline: "Public speaking, storytelling and arts contests for Grades 3–12",
    relatedPosts: ["leadership-activities-for-students", "overcoming-public-speaking-anxiety", "how-storytelling-builds-confidence"],
    shortDescription: "Coordinating dynamic arts, drama, public speaking, and reading festivals that celebrate talent.",
    longDescription: "The HappyMinds Inter-School Competitions provide students with a meaningful platform to showcase their talents, build confidence, and learn through healthy competition. Designed to encourage creativity, collaboration, and personal growth, these events bring together students from different schools in a positive and inspiring environment.\n\nCompetitions are conducted in areas such as public speaking, storytelling, theatre, creative writing, reading, debate, music, and other literary and cultural events, giving students opportunities to demonstrate their skills while learning from their peers. Every event is organised with a focus on participation, encouragement, and excellence, ensuring that each student enjoys a rewarding learning experience.",
    grades: "Grades 3–12",
    duration: "One-Day or Multi-Day Event",
    frequency: "Annual or Special Event",
    methodology: "Multidisciplinary Talent Showcases & Rubric-based Professional Judging",
    features: [
      "Public Speaking",
      "Storytelling",
      "Creative Writing",
      "Reading Challenge",
      "Theatre & Dramatic Performance",
      "Debate & Group Discussion",
      "Poetry Recitation",
      "Music & Creative Expression",
      "Quiz & Literary Events"
    ],
    outcomes: [
      "Build confidence through public performance.",
      "Develop communication and presentation skills.",
      "Encourage creativity and critical thinking.",
      "Promote teamwork, leadership, and sportsmanship.",
      "Foster friendships and collaboration across schools.",
      "Inspire students to pursue excellence through positive competition."
    ],
    modules: [
      { title: "Category A: The Speaking Stars", desc: "Declamation, impromptus, and persuasive speaking competitions judged on content, projection, and poise." },
      { title: "Category B: Drama & Expression", desc: "Solo monologues and street plays addressing modern community themes and social values." },
      { title: "Category C: The Storytelling Arena", desc: "Spoken-word storytelling where kids bring narratives to life using voice, mime, and emotional projection." },
      { title: "Category D: Literacy Decathlon", desc: "Speed reading comprehension, vocabulary challenges, and creative writing contests." }
    ],
    faqs: [
      { q: "Who can participate in the competitions?", a: "Students from partner schools and invited institutions can participate in individual and team events based on the competition guidelines." },
      { q: "Are certificates and awards provided?", a: "Yes. All participants receive certificates, and outstanding performers are recognised with awards, trophies, and special achievements based on the event categories." }
    ]
  }
];
