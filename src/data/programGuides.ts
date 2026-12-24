export interface ProgramGuide {
  /** Why a school would choose this program. */
  whyTitle: string;
  why: string[];
  planTitle: string;
  plan: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

/** Longer guidance for each program page, keyed by program slug. */
export const programGuides: Record<string, ProgramGuide> = {
  chatcircle: {
    whyTitle: "When should a school choose ChatCircle?",
    why: [
      "Choose ChatCircle when students understand English in textbooks but hesitate to use it in conversation. In a full class, only a few confident children usually answer. A speaking circle changes that, because everyone has a turn and nobody is marked.",
      "It suits Grades 4 to 8, when children have enough vocabulary to share opinions and are still open to new speaking habits. It pairs well with Reading Club, which gives students fresh ideas to talk about.",
    ],
    planTitle: "Sample 45-minute ChatCircle session",
    plan: [
      { step: "5 minutes: Warm-up", detail: "A quick name, word or question game so every student speaks once." },
      { step: "10 minutes: Just A Minute", detail: "Short impromptu talks on familiar topics such as food, festivals or friends." },
      { step: "10 minutes: Listening pairs", detail: "Partners share a view, then summarise what the other person said." },
      { step: "15 minutes: Circle discussion", detail: "A group conversation or friendly debate using Point, Explanation, Example and Link." },
      { step: "5 minutes: Reflection", detail: "Each student names one new word or one thing they did well." },
    ],
    faqs: [
      { q: "What is the difference between ChatCircle and Public Speaking?", a: "ChatCircle builds everyday conversation and listening for Grades 4 to 8. Public Speaking is for Grades 5 to 10 and focuses on prepared speeches, debate, anchoring and stage delivery." },
      { q: "Do students need to prepare before each session?", a: "No. Most activities are impromptu and use familiar topics, so students can take part without homework." },
    ],
  },
  "story-carpet": {
    whyTitle: "Why teach storytelling in school?",
    why: [
      "A story gives a nervous child something to hold on to. There is a beginning, a problem and an ending, so the speaker always knows what comes next. That makes storytelling one of the gentlest ways into public speaking.",
      "Story Carpet works from Grade 1, when children act out simple tales, up to Grade 8, when students write and perform their own. It is also useful before an annual day or a storytelling competition.",
    ],
    planTitle: "Sample 60-minute Story Carpet session",
    plan: [
      { step: "10 minutes: Voice and body warm-up", detail: "Volume, pitch and expression games." },
      { step: "10 minutes: Listen to a story", detail: "The trainer tells a short story and students notice how voice and pauses are used." },
      { step: "15 minutes: Build the story", detail: "Groups map the characters, problem and ending." },
      { step: "20 minutes: Perform", detail: "Students retell or act out the story for classmates." },
      { step: "5 minutes: Kind feedback", detail: "Listeners share one thing they enjoyed." },
    ],
    faqs: [
      { q: "Is Story Carpet suitable for very shy children?", a: "Yes. Children begin with group retelling and role-play, and move to solo storytelling as they become comfortable." },
      { q: "What is the difference between Story Carpet and Theatre Classroom?", a: "Story Carpet centres on one speaker telling a story well. Theatre Classroom centres on groups working together on scenes, scripts and stage productions." },
    ],
  },
  "reading-club": {
    whyTitle: "How a reading club helps students",
    why: [
      "Children read more when reading is social. In a club they choose books, talk about characters and hear what their friends enjoyed. Reading stops being only a school task and becomes something to share.",
      "Reading Club suits schools whose students read slowly, avoid books or can read aloud without understanding the text. It can use your own library, whatever its size.",
    ],
    planTitle: "Sample 60-minute Reading Club session",
    plan: [
      { step: "10 minutes: Word warm-up", detail: "A vocabulary game based on the week's text." },
      { step: "20 minutes: Guided reading", detail: "Shared, paired or silent reading with support where needed." },
      { step: "20 minutes: Book talk", detail: "Open questions about characters, choices and ideas." },
      { step: "10 minutes: Reading journal", detail: "Students record new words and a short response." },
    ],
    faqs: [
      { q: "Does our school need a large library?", a: "No. A club can begin with a small set of short stories, poems and articles, then grow as students ask for more." },
      { q: "How is reading progress checked?", a: "Progress is followed through observation, reading tasks, journals and participation in discussions, alongside baseline and later assessments." },
    ],
  },
  "creative-writing-studio": {
    whyTitle: "Why add creative writing to the timetable?",
    why: [
      "Exam writing often teaches students to repeat a model answer. Creative writing asks them to decide what they want to say. That practice builds stronger sentences, clearer organisation and a personal voice.",
      "The studio treats writing as a process. Students plan, draft, share and edit, so they learn that good writing comes from improving a first attempt.",
    ],
    planTitle: "Sample 60-minute writing session",
    plan: [
      { step: "10 minutes: Spark", detail: "A picture, object or opening line to start ideas flowing." },
      { step: "10 minutes: Plan", detail: "A story map or a quick outline." },
      { step: "20 minutes: Write", detail: "Quiet drafting with individual help." },
      { step: "15 minutes: Share and edit", detail: "Partners give one compliment and one suggestion." },
      { step: "5 minutes: Read aloud", detail: "Volunteers share a favourite line." },
    ],
    faqs: [
      { q: "Which kinds of writing do students practise?", a: "Stories, descriptions, poems, dialogues, journals, letters, speeches and articles." },
      { q: "Is the program suitable for students with weak grammar?", a: "Yes. Ideas come first, and grammar is improved during editing, when students can see how a correction makes their own writing clearer." },
    ],
  },
  "theatre-communication": {
    whyTitle: "What students learn from theatre",
    why: [
      "In a scene, students must listen, react, remember lines and support each other. They practise communication and teamwork without being told they are practising. Playing a character also lets quiet students try a louder voice safely.",
      "Theatre Classroom is not training for professional actors. It uses drama as a way to learn, and it can also prepare groups for annual day plays and theatre festivals.",
    ],
    planTitle: "Sample 90-minute Theatre Classroom session",
    plan: [
      { step: "15 minutes: Warm-up", detail: "Movement, breathing and voice exercises." },
      { step: "20 minutes: Improvisation", detail: "Quick drama games that build listening and reaction." },
      { step: "25 minutes: Character work", detail: "Voice, gesture and emotion for a role." },
      { step: "20 minutes: Rehearsal", detail: "Small groups practise a short scene." },
      { step: "10 minutes: Showing and feedback", detail: "Groups perform and discuss what worked." },
    ],
    faqs: [
      { q: "Can the program help with our school annual day?", a: "Yes. Selected students can receive extra coaching for annual day performances, school productions, theatre festivals and inter-school events." },
      { q: "Do we need a stage or costumes?", a: "No. Regular sessions need only a clear, open space. A stage is helpful when the group is preparing for a performance." },
    ],
  },
  "public-speaking-academy": {
    whyTitle: "Who benefits from public speaking training?",
    why: [
      "Public speaking helps far beyond the stage. Students use the same skills in class presentations, viva questions, interviews and school elections. The program suits Grades 5 to 10, including students who are already confident but need structure.",
      "Each student practises often and in small steps, from a one-minute talk to a full speech. Real audiences, such as a school assembly, come only after plenty of practice in class.",
    ],
    planTitle: "Sample 60-minute public speaking session",
    plan: [
      { step: "5 minutes: Voice warm-up", detail: "Breathing, articulation and pace." },
      { step: "10 minutes: Skill focus", detail: "One technique, such as strong openings or eye contact." },
      { step: "15 minutes: Prepare", detail: "Students plan a short speech with a clear structure." },
      { step: "25 minutes: Speak", detail: "Talks in small groups, with volunteers speaking to the class." },
      { step: "5 minutes: Feedback", detail: "One strength and one next step for each speaker." },
    ],
    faqs: [
      { q: "Does the program cover debate and anchoring?", a: "Yes. Students practise debate, group discussion and anchoring, as well as informative, persuasive and impromptu speeches." },
      { q: "At what age should children start public speaking?", a: "Younger children can begin with storytelling and show-and-tell. The structured Public Speaking program starts from Grade 5." },
    ],
  },
  "student-workshops": {
    whyTitle: "When is a workshop better than a weekly class?",
    why: [
      "A workshop works well when you want to focus on one theme quickly: training a new student council, preparing for exams, or opening the school year with a team-building day.",
      "It is also an easy way to try HappyMinds before starting a weekly program. For lasting change in speaking or reading, follow the workshop with regular sessions.",
    ],
    planTitle: "Sample half-day student workshop",
    plan: [
      { step: "Opening", detail: "Icebreakers and a shared goal for the day." },
      { step: "Activity 1", detail: "A team challenge that shows the main skill in action." },
      { step: "Learning", detail: "A short discussion of what helped and what did not." },
      { step: "Activity 2", detail: "Role-play or a case study from school life." },
      { step: "Action plan", detail: "Each student writes one step to take in the next week." },
    ],
    faqs: [
      { q: "Can you train our student council or school leaders?", a: "Yes. The Leadership and Team Building workshop covers collaboration, communication and responsible decision-making, and can be adapted for student leaders." },
      { q: "Do you offer exam stress and study skills workshops?", a: "Yes. Schools can choose goal setting and study skills, or emotional well-being and stress management." },
    ],
  },
  "teacher-workshops": {
    whyTitle: "What teachers take back to the classroom",
    why: [
      "Teachers do not need more theory. They need activities that work with a full class and a fixed syllabus. In these workshops, teachers first try each activity as learners, then adapt it for their own subject.",
      "The approach supports the move towards experiential, competency-based teaching in the National Education Policy 2020. A single training day covers the essentials, and quarterly sessions help the new habits last.",
    ],
    planTitle: "Sample full-day teacher workshop",
    plan: [
      { step: "Session 1", detail: "Experience an activity-based lesson from the student's side." },
      { step: "Session 2", detail: "Questioning, discussion and participation strategies." },
      { step: "Session 3", detail: "Positive classroom management with real situations." },
      { step: "Session 4", detail: "Plan a lesson for your own class and get feedback from colleagues." },
    ],
    faqs: [
      { q: "Is the training only for English teachers?", a: "No. Activity-based teaching, questioning and classroom management are useful in every subject, and teachers plan examples for their own classes." },
      { q: "Do you conduct teacher training at our school?", a: "Yes. HappyMinds conducts teacher training in schools across Kanyakumari district, including Nagercoil, Marthandam and Kuzhithurai." },
    ],
  },
  "parent-workshops": {
    whyTitle: "Why schools host parent workshops",
    why: [
      "Children make faster progress when home and school give the same message. A parent workshop creates that shared understanding on subjects many families find hard, such as phones, study routines and exam pressure.",
      "Sessions are practical and respectful. Parents discuss real situations, compare what works and leave with simple steps to try the same week.",
    ],
    planTitle: "Sample 3-hour parent workshop",
    plan: [
      { step: "Welcome", detail: "Parents share the one challenge they most want help with." },
      { step: "Main topic", detail: "Practical guidance on the theme chosen by the school." },
      { step: "Situations", detail: "Small groups work through everyday examples." },
      { step: "Questions", detail: "Open discussion with the trainer." },
      { step: "Home plan", detail: "Each family chooses two small changes to begin with." },
    ],
    faqs: [
      { q: "Which topics are most suitable for parents?", a: "Schools can choose positive parenting, digital wellness, supporting learning at home, or raising confident and resilient children." },
      { q: "Can we hold the workshop with a parent-teacher meeting?", a: "Tell us your meeting date when you ask for a proposal, and we will discuss a timing and format that fits." },
    ],
  },
  "school-design-consultancy": {
    whyTitle: "Small changes that improve learning spaces",
    why: [
      "A better classroom does not always need a new building. Moving furniture, improving light, reducing echo or turning a corridor into a reading corner can change how a space is used.",
      "The consultancy helps trustees and principals decide what to change first. We advise on the design, and your own architect or contractor carries out the work.",
    ],
    planTitle: "What a space audit looks at",
    plan: [
      { step: "Light and air", detail: "Daylight, glare, ventilation and heat." },
      { step: "Sound", detail: "Echo and noise between rooms." },
      { step: "Layout", detail: "How easily a class can move from listening to group work." },
      { step: "Access", detail: "Safe movement for every student, including those with disabilities." },
      { step: "Unused space", detail: "Corridors, corners and libraries that could do more." },
    ],
    faqs: [
      { q: "Can you help redesign a school library?", a: "Yes. Library modernisation is part of the service, including layout, seating and reading areas that invite students in." },
    ],
  },
  "inter-school-competition": {
    whyTitle: "What students gain from competitions",
    why: [
      "A competition gives students a reason to prepare and a real audience to speak to. They also see how students from other schools think, write and perform.",
      "The aim is encouragement as well as excellence. Performances are judged with clear rubrics, and every participant receives a certificate.",
    ],
    planTitle: "How to prepare your students",
    plan: [
      { step: "Choose events early", detail: "Match each student to a strength, such as storytelling, debate or writing." },
      { step: "Share the rubric", detail: "Students should know what the judges will look for." },
      { step: "Practise with an audience", detail: "Begin with a small group, then the class, then an assembly." },
      { step: "Rehearse the timing", detail: "Finishing on time helps a speaker stay calm." },
      { step: "Reflect afterwards", detail: "Discuss what went well before looking at results." },
    ],
    faqs: [
      { q: "How can our school take part in the next competition?", a: "Contact HappyMinds on +91 63801 11799 or through the proposal form. We will share dates and guidelines when the next event is announced." },
    ],
  },
};
