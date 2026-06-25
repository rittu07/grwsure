import React from "react";
import { getEvents } from "@/utils/sanity.client";
import EventsClient from "./EventsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HappyMinds IN | Upcoming Student Events & Workshops",
  description: "Browse upcoming student dialogue bootcamps, storytelling stages, teacher professional training seminars, and past events in Kanyakumari.",
  alternates: {
    canonical: "/happyminds/events/",
  },
};

export default async function Page() {
  const events = await getEvents();
  return <EventsClient events={events} />;
}
