import { defineType, defineField } from "sanity";

export const programType = defineType({
  name: "program",
  title: "Program",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Program Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "longDescription",
      title: "Long Description",
      type: "text",
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "grades",
      title: "Target Grades",
      type: "string",
      placeholder: "e.g., Grades 4 - 8",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Session Duration",
      type: "string",
      placeholder: "e.g., 45 Minutes per Session",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "frequency",
      title: "Frequency",
      type: "string",
      placeholder: "e.g., Weekly",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "methodology",
      title: "Methodology",
      type: "string",
      placeholder: "e.g., Activity-Based Peer Sharing Circles",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "features",
      title: "Key Features",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "outcomes",
      title: "Key Outcomes",
      type: "array",
      of: [{ type: "string" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "modules",
      title: "Modules / Syllabus Chapters",
      type: "array",
      of: [
        {
          type: "object",
          name: "moduleItem",
          title: "Module Item",
          fields: [
            { name: "title", title: "Module Title", type: "string", validation: (Rule) => Rule.required() },
            { name: "desc", title: "Module Description", type: "text", rows: 3, validation: (Rule) => Rule.required() },
          ],
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "faqs",
      title: "Frequently Asked Questions",
      type: "array",
      of: [
        {
          type: "object",
          name: "faqItem",
          title: "FAQ Item",
          fields: [
            { name: "q", title: "Question", type: "string", validation: (Rule) => Rule.required() },
            { name: "a", title: "Answer", type: "text", rows: 3, validation: (Rule) => Rule.required() },
          ],
        },
      ],
    }),
  ],
});
