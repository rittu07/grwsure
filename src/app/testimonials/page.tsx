import TestimonialsClient from "./TestimonialsClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Testimonials from Schools & Parents",
  description:
    "Read what principals, teachers, parents and students say about HappyMinds communication, storytelling and parenting programs.",
  path: "/testimonials",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Testimonials", path: "/testimonials" }])} />
      <TestimonialsClient />
    </>
  );
}
