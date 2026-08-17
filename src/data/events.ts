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

export const eventsData: EventItem[] = [];
