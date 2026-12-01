"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projectss";
import HomeProjectsHeading from "./HomeProjectsHeading";
import HomeProjectCard from "./HomeProjectCard";

interface HomeProjectsMobileAnimationProps {
  projects: Project[];
}

export default function HomeProjectsMobileAnimation({
  projects,
}: HomeProjectsMobileAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Initial centered heading moves downward and fades out before Card 1 enters
  const headingOpacity = useTransform(smoothProgress, [0, 0.05, 0.15], [1, 1, 0]);
  const headingY = useTransform(smoothProgress, [0, 0.05, 0.18], [0, 0, 90]);
  const headingScale = useTransform(smoothProgress, [0, 0.05, 0.18], [1, 1, 0.94]);
  const headingPointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.14 ? "none" : "auto"
  );
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.04, 0.11], [1, 1, 0]);

  // Card 1: enters from right (+120%) -> centers (0%) -> exits to left (-120%)
  const card1X = useTransform(
    smoothProgress,
    [0, 0.1, 0.24, 0.36, 0.52, 1],
    ["120%", "120%", "0%", "0%", "-120%", "-120%"]
  );
  const card1Opacity = useTransform(
    smoothProgress,
    [0, 0.1, 0.18, 0.42, 0.52, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const card1Scale = useTransform(
    smoothProgress,
    [0, 0.1, 0.24, 0.36, 0.52, 1],
    [0.92, 0.92, 1, 1, 0.92, 0.92]
  );
  const card1PointerEvents = useTransform(smoothProgress, (value) =>
    value >= 0.15 && value <= 0.45 ? "auto" : "none"
  );

  // Card 2: enters from right (+120%) -> centers (0%) -> exits to left (-120%)
  const card2X = useTransform(
    smoothProgress,
    [0, 0.36, 0.52, 0.64, 0.8, 1],
    ["120%", "120%", "0%", "0%", "-120%", "-120%"]
  );
  const card2Opacity = useTransform(
    smoothProgress,
    [0, 0.36, 0.44, 0.7, 0.8, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const card2Scale = useTransform(
    smoothProgress,
    [0, 0.36, 0.52, 0.64, 0.8, 1],
    [0.92, 0.92, 1, 1, 0.92, 0.92]
  );
  const card2PointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.45 && value <= 0.72 ? "auto" : "none"
  );

  // Card 3: enters from right (+120%) -> settles in center (0%)
  const card3X = useTransform(
    smoothProgress,
    [0, 0.64, 0.82, 1],
    ["120%", "120%", "0%", "0%"]
  );
  const card3Opacity = useTransform(
    smoothProgress,
    [0, 0.64, 0.74, 1],
    [0, 0, 1, 1]
  );
  const card3Scale = useTransform(
    smoothProgress,
    [0, 0.64, 0.82, 1],
    [0.92, 0.92, 1, 1]
  );
  const card3PointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.72 ? "auto" : "none"
  );

  // Bottom CTA appears cleanly once Card 3 settles (and stays clickable)
  const ctaOpacity = useTransform(smoothProgress, [0.76, 0.88, 1], [0, 1, 1]);
  const ctaY = useTransform(smoothProgress, [0.76, 0.88, 1], [14, 0, 0]);
  const ctaPointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.8 ? "auto" : "none"
  );

  const cardMotionStyles = [
    {
      x: card1X,
      opacity: card1Opacity,
      scale: card1Scale,
      pointerEvents: card1PointerEvents,
      zIndex: 10,
    },
    {
      x: card2X,
      opacity: card2Opacity,
      scale: card2Scale,
      pointerEvents: card2PointerEvents,
      zIndex: 20,
    },
    {
      x: card3X,
      opacity: card3Opacity,
      scale: card3Scale,
      pointerEvents: card3PointerEvents,
      zIndex: 30,
    },
  ];

  return (
    <div ref={containerRef} className="relative h-[340vh] w-full">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-5 px-4 bg-[radial-gradient(ellipse_at_center,rgba(255,100,33,0.12)_0%,transparent_72%)]">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute top-10 right-4 w-56 h-56 rounded-full bg-primaryColor/30 blur-[80px] opacity-45" />
        <div className="pointer-events-none absolute bottom-10 left-4 w-52 h-52 rounded-full bg-primaryColor/25 blur-[80px] opacity-35" />

        {/* Stage */}
        <div className="relative flex-1 flex items-center justify-center w-full mx-auto">
          {/* Centered Heading */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
            <HomeProjectsHeading
              opacity={headingOpacity}
              y={headingY}
              scale={headingScale}
              pointerEvents={headingPointerEvents}
            />
            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="mt-8 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-4 w-4 text-primaryColor animate-bounce" />
            </motion.div>
          </div>

          {/* Right-to-Left Sliding Project Cards */}
          {projects.slice(0, 3).map((project, index) => {
            const motionStyle = cardMotionStyles[index];
            return (
              <motion.div
                key={project.id}
                style={{
                  x: motionStyle.x,
                  opacity: motionStyle.opacity,
                  scale: motionStyle.scale,
                  pointerEvents: motionStyle.pointerEvents,
                  zIndex: motionStyle.zIndex,
                }}
                className="absolute w-[min(88vw,420px)] h-[min(470px,calc(100svh-215px))] will-change-transform"
              >
                <HomeProjectCard
                  project={project}
                  index={index}
                  className="h-full w-full"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Progress Bar & CTA */}
        <div className="relative z-40 shrink-0 flex flex-col items-center gap-2.5 pt-2">
          <div className="w-36 h-1 rounded-full bg-border/60 overflow-hidden">
            <motion.div
              style={{ scaleX: smoothProgress }}
              className="h-full w-full origin-left rounded-full bg-primaryColor"
            />
          </div>

          <motion.div
            style={{
              opacity: ctaOpacity,
              y: ctaY,
              pointerEvents: ctaPointerEvents,
            }}
          >
            <Link href="/projects" className="inline-flex justify-center">
              <Button>See My All Projects</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
