import HomeClient from "./HomeClient";
import { pageMetadata } from "@/utils/seo";

export const metadata = pageMetadata({
  title: "Student Development Programs for Schools | HappyMinds IN",
  absoluteTitle: true,
  description:
    "HappyMinds IN runs activity-based communication, reading, storytelling, theatre and leadership programs for school students in Kanyakumari, Tamil Nadu.",
  path: "/",
});

export default function Page() {
  return <HomeClient />;
}
