"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/data/projectss";
import Heading from "@/components/Heading";
import { Button } from "@/components/ui/button";
import HomeProjectCard from "./HomeProjectCard";

export default function FrontendLandingProjects() {
  const shouldReduceMotion = useReducedMotion();
  const frontendProjects = projects.filter(
    (project) => project.category === "frontend"
  );

  if (frontendProjects.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Frontend Landing Pages"
      className="relative py-12"
    >
      <div className="pointer-events-none absolute top-1/3 right-0 w-48 h-48 md:w-80 md:h-80 z-[-1] bg-primaryColor/25 rounded-full blur-[70px] md:blur-[100px] opacity-35 animate-pulse" />

      <div className="container mx-auto px-2 sm:px-4">
        <Heading
          subTitle="Frontend Craft"
          title1="Landing"
          title2="Pages & UI"
        />

        <p className="text-center text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto -mt-4 mb-10">
          Interactive agency websites, motion-driven UI showcases, and responsive
          frontend landing pages built with modern design systems.
        </p>

        <div
          className={`grid gap-6 max-w-7xl mx-auto ${
            frontendProjects.length === 2
              ? "grid-cols-1 md:grid-cols-2 max-w-4xl"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {frontendProjects.map((project, index) =>
            shouldReduceMotion ? (
              <HomeProjectCard
                key={project.id}
                project={project}
                index={index}
                className="h-full"
              />
            ) : (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <HomeProjectCard
                  project={project}
                  index={index}
                  className="h-full"
                />
              </motion.div>
            )
          )}
        </div>

        <div className="flex justify-center mt-10">
          <Link href="/projects">
            <Button variant="outline">Explore All Projects</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
