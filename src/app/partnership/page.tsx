import PartnershipClient from "./PartnershipClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "School Partnership Packages",
  description:
    "Bring communication, reading and life skills programs to your school. Compare HappyMinds packages for curriculum, trainers and teacher training.",
  path: "/partnership",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "School Partnership", path: "/partnership" }])} />
      <PartnershipClient />
    </>
  );
}
