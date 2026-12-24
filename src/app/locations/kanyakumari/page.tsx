import KanyakumariClient from "./KanyakumariClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Student Development Programs in Kanyakumari",
  description:
    "In-school communication, storytelling, reading and teacher training programs in Kanyakumari district: Nagercoil, Marthandam and Kuzhithurai.",
  path: "/locations/kanyakumari",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Kanyakumari", path: "/locations/kanyakumari" }])} />
      <KanyakumariClient />
    </>
  );
}
