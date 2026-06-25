import { defineType, defineField } from "sanity";

export const eventType = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Event Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "string",
      placeholder: "e.g., July 15, 2026",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "time",
      title: "Time Range",
      type: "string",
      placeholder: "e.g., 09:30 AM - 04:30 PM",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "venue",
      title: "Venue",
      type: "string",
      placeholder: "e.g., Grwsure Hall, Kuzhithurai, Kanyakumari",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Workshop", value: "Workshop" },
          { title: "Reading Club", value: "Reading Club" },
          { title: "Competition", value: "Competition" },
          { title: "Teacher Training", value: "Teacher Training" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "isUpcoming",
      title: "Is Upcoming?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "registrationLimit",
      title: "Registration Limit (Optional)",
      type: "number",
    }),
  ],
});
