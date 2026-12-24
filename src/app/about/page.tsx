import AboutClient from "./AboutClient";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "About Us: Our Story, Mission & Vision",
  description:
    "HappyMinds is an educational initiative by Grwsure in Kanyakumari, helping school students communicate, create and lead through activity-based learning.",
  path: "/about",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <AboutClient />
    </>
  );
}
