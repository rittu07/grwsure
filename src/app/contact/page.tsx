import ContactClient from "./ContactClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Contact Us in Kuzhithurai, Kanyakumari",
  description:
    "Call +91 63801 11799, WhatsApp or visit HappyMinds at Court Road, Kuzhithurai, to plan student, teacher or parent workshops at your school.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <ContactClient />
    </>
  );
}
