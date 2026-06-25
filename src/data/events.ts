export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  category: "Workshop" | "Reading Club" | "Competition" | "Teacher Training";
  isUpcoming: boolean;
  registrationLimit?: number;
}

export const eventsData: EventItem[] = [
  {
    id: "event-1",
    title: "HappyMinds ChatCircle Leadership Bootcamp",
    date: "July 15, 2026",
    time: "09:30 AM - 04:30 PM",
    venue: "Grwsure Hall, Kuzhithurai, Kanyakumari",
    description: "An intensive full-day experiential bootcamp for students in grades 6-9. Focuses on team cooperation, public speaking, active listening, and conflict resolution through engaging group games and Socratic debates.",
    category: "Workshop",
    isUpcoming: true,
    registrationLimit: 50
  },
  {
    id: "event-2",
    title: "Storytelling and Public Speaking Showcase",
    date: "July 28, 2026",
    time: "02:00 PM - 05:00 PM",
    venue: "R.K. Nadar Auditorium, Court Road, Kuzhithurai",
    description: "A public platform showcasing stories and performances by children enrolled in our Story Carpet programs. Open to parents, teachers, and school administrators to witness young storytellers in action.",
    category: "Competition",
    isUpcoming: true,
    registrationLimit: 100
  },
  {
    id: "event-3",
    title: "NEP 2020 Experiential Pedagogy Workshop for Teachers",
    date: "August 05, 2026",
    time: "10:00 AM - 04:00 PM",
    venue: "St. Thomas School Conference Hall, Kanyakumari",
    description: "Empowering school teachers with classroom activities, formative assessment design, Socratic questioning methods, and positive discipline models that align with the National Education Policy guidelines.",
    category: "Teacher Training",
    isUpcoming: true,
    registrationLimit: 40
  },
  {
    id: "event-4",
    title: "Kanyakumari Reading Club Summer Fest 2026",
    date: "May 10, 2026",
    time: "10:00 AM - 01:00 PM",
    venue: "Post Office Junction Community Library, Kuzhithurai",
    description: "A literacy carnival celebrating summer reading milestones. Included character roleplay, literary quizzes, book swaps, and parent-child reading circles.",
    category: "Reading Club",
    isUpcoming: false
  },
  {
    id: "event-5",
    title: "Theatre and Expression Showcase 2026",
    date: "April 18, 2026",
    time: "03:00 PM - 06:00 PM",
    venue: "Kuzhithurai Town Hall, Kanyakumari",
    description: "A dynamic stage production featuring short plays written and performed by students from 5 local partner schools, demonstrating the confidence-building power of theatre.",
    category: "Workshop",
    isUpcoming: false
  }
];
