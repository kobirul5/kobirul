"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { projects } from "@/data/projectss";
import { Button } from "@/components/ui/button";
import HomeProjectsHeading from "./HomeProjectsHeading";
import HomeProjectCard from "./HomeProjectCard";
import HomeProjectsAnimation from "./HomeProjectsAnimation";
import HomeProjectsMobileAnimation from "./HomeProjectsMobileAnimation";

export default function HomeProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const featuredProjects = projects
    .filter((project) => project.category !== "frontend")
    .slice(0, 3);

  return (
    <section
      aria-label="Featured Projects"
      className="relative -mx-5 bg-linear-to-b from-background via-primaryColor/10 to-background dark:via-primaryColor/12"
    >
      {shouldReduceMotion ? (
        /* Reduced Motion Accessible Layout */
        <div className="container mx-auto px-5 py-16 space-y-12">
          <HomeProjectsHeading />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {featuredProjects.map((project, index) => (
              <HomeProjectCard
                key={project.id}
                project={project}
                index={index}
                className="h-full"
              />
            ))}
          </div>
          <div className="flex justify-center">
            <Link href="/projects">
              <Button>See My All Projects</Button>
            </Link>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Immersive Sticky Scroll-Linked Choreography */}
          <div className="hidden lg:block">
            <HomeProjectsAnimation projects={featuredProjects} />
          </div>

          {/* Mobile & Tablet Left-to-Right Sticky Scroll Animation */}
          <div className="lg:hidden">
            <HomeProjectsMobileAnimation projects={featuredProjects} />
          </div>
        </>
      )}
    </section>
  );
}
