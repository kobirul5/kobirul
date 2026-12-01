"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { projects } from "@/data/projectss";
import { Button } from "@/components/ui/button";
import HomeProjectsHeading from "./HomeProjectsHeading";
import HomeProjectCard from "./HomeProjectCard";
import HomeProjectsAnimation from "./HomeProjectsAnimation";

export default function HomeProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const featuredProjects = projects.slice(0, 3);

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

          {/* Mobile & Tablet Responsive Layout */}
          <div className="lg:hidden relative px-5 py-12 space-y-10">
            <div className="pointer-events-none absolute top-0 right-0 w-48 h-48 z-[-1] bg-primaryColor/40 rounded-full blur-[70px] opacity-40" />

            <div className="min-h-[45svh] flex items-center justify-center">
              <HomeProjectsHeading />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <HomeProjectCard
                    project={project}
                    index={index}
                    className="h-full"
                  />
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <Link href="/projects">
                <Button>See My All Projects</Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
