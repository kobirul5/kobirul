import dynamic from "next/dynamic";
import Banner from "./components/Banner";
import MySkills from "./components/MySkills";
import HomeProjectsSection from "./components/home-projects/HomeProjectsSection";
import Heading from "@/components/Heading";

const GithubCalendarSection = dynamic(
  () => import("./components/GithubCalendarSection")
);
const FrontendLandingProjects = dynamic(
  () => import("./components/home-projects/FrontendLandingProjects")
);
const BackendProjects = dynamic(
  () => import("./components/BackendProjects")
);
const Experience = dynamic(
  () => import("@/components/Experience/Experience")
);
const Education = dynamic(
  () => import("@/components/Education/Education")
);

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Md. Kobirul Islam | Full Stack Developer – Portfolio",
  description:
    "Welcome to Kobirul Islam's portfolio. Full Stack Developer & Backend Developer at SM Technology. Specializing in Node.js, Express.js, TypeScript, React.js, Next.js, MongoDB, and Prisma ORM. Based in Sirajganj, Bangladesh.",
  path: "/",
});

export default function Home() {
  return (
    <main className="h-full relative space-y-16 overflow-x-clip">
      <section className="z-20 bg-background pt-10 px-5 ">
        <Banner></Banner>
      </section>
      <div className="px-5">
        <section className="text-center mb10 ">
          <MySkills></MySkills>
        </section>
        <section className="mb-10">
          <GithubCalendarSection />
        </section>
        <HomeProjectsSection />
        <FrontendLandingProjects />
        {/* Backend API Projects */}
        <section className="relative">
          <div className="absolute top-1/2 left-0 w-48 h-48 md:w-80 md:h-80 z-[-1] bg-primaryColor/30 rounded-full blur-[70px] md:blur-[100px] opacity-30 animate-pulse"></div>
          <Heading
            subTitle="Server Side Systems"
            title1="Backend"
            title2="API Projects"
          />
          <BackendProjects />
        </section>
        <section className="relative">
          <Experience />
        </section>
        <Education />
      </div>
    </main>
  );
}
