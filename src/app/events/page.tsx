import React from "react";
import { getEvents } from "@/utils/sanity.client";
import EventsClient from "./EventsClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "School Events & Student Workshops",
  description:
    "Upcoming HappyMinds student workshops, storytelling events and teacher training sessions in Kanyakumari district, Tamil Nadu.",
  path: "/events",
});

export default async function Page() {
  const events = await getEvents();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Events", path: "/events" }])} />
      <EventsClient events={events} />
    </>
  );
}
