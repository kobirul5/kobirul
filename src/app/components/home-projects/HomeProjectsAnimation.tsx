"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projectss";
import HomeProjectsHeading from "./HomeProjectsHeading";
import HomeProjectCard from "./HomeProjectCard";

interface HomeProjectsAnimationProps {
  projects: Project[];
}

export default function HomeProjectsAnimation({
  projects,
}: HomeProjectsAnimationProps) {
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

  // Heading & description dissolve downward before cards arrive at center
  const headingOpacity = useTransform(smoothProgress, [0, 0.06, 0.17], [1, 1, 0]);
  const headingY = useTransform(smoothProgress, [0, 0.06, 0.2], [0, 0, 110]);
  const headingScale = useTransform(smoothProgress, [0, 0.06, 0.2], [1, 1, 0.94]);
  const headingPointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.15 ? "none" : "auto"
  );

  // Subtle scroll hint at initial state
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.04, 0.11], [1, 1, 0]);

  // Card 1: bottom-right -> upward & center -> settle into left slot (-107%)
  const card1X = useTransform(
    smoothProgress,
    [0, 0.1, 0.19, 0.29, 0.41, 1],
    ["140%", "140%", "58%", "0%", "-107%", "-107%"]
  );
  const card1Y = useTransform(
    smoothProgress,
    [0, 0.1, 0.19, 0.29, 0.41, 1],
    ["95%", "95%", "40%", "-2%", "0%", "0%"]
  );
  const card1Scale = useTransform(
    smoothProgress,
    [0, 0.1, 0.19, 0.29, 0.41, 1],
    [0.88, 0.88, 1.02, 1.09, 1, 1]
  );
  const card1Opacity = useTransform(
    smoothProgress,
    [0, 0.1, 0.16, 1],
    [0, 0, 1, 1]
  );

  // Card 2: bottom-right -> upward -> settle into center slot (0%)
  const card2X = useTransform(
    smoothProgress,
    [0, 0.34, 0.44, 0.55, 0.64, 1],
    ["145%", "145%", "62%", "0%", "0%", "0%"]
  );
  const card2Y = useTransform(
    smoothProgress,
    [0, 0.34, 0.44, 0.55, 0.64, 1],
    ["95%", "95%", "38%", "-2%", "0%", "0%"]
  );
  const card2Scale = useTransform(
    smoothProgress,
    [0, 0.34, 0.44, 0.55, 0.64, 1],
    [0.88, 0.88, 1.03, 1.09, 1, 1]
  );
  const card2Opacity = useTransform(
    smoothProgress,
    [0, 0.34, 0.41, 1],
    [0, 0, 1, 1]
  );

  // Card 3: bottom-right -> upward & leftward -> settle into right slot (+107%)
  const card3X = useTransform(
    smoothProgress,
    [0, 0.58, 0.68, 0.77, 0.86, 1],
    ["155%", "155%", "124%", "103%", "107%", "107%"]
  );
  const card3Y = useTransform(
    smoothProgress,
    [0, 0.58, 0.68, 0.77, 0.86, 1],
    ["95%", "95%", "36%", "-3%", "0%", "0%"]
  );
  const card3Scale = useTransform(
    smoothProgress,
    [0, 0.58, 0.68, 0.77, 0.86, 1],
    [0.88, 0.88, 1.04, 1.08, 1, 1]
  );
  const card3Opacity = useTransform(
    smoothProgress,
    [0, 0.58, 0.65, 1],
    [0, 0, 1, 1]
  );

  // Bottom CTA reveals when all 3 cards settle
  const ctaOpacity = useTransform(smoothProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const ctaY = useTransform(smoothProgress, [0.8, 0.9, 1], [16, 0, 0]);
  const ctaPointerEvents = useTransform(smoothProgress, (value) =>
    value > 0.82 ? "auto" : "none"
  );

  const cardMotionStyles = [
    {
      x: card1X,
      y: card1Y,
      scale: card1Scale,
      opacity: card1Opacity,
      zIndex: 10,
    },
    {
      x: card2X,
      y: card2Y,
      scale: card2Scale,
      opacity: card2Opacity,
      zIndex: 20,
    },
    {
      x: card3X,
      y: card3Y,
      scale: card3Scale,
      opacity: card3Opacity,
      zIndex: 30,
    },
  ];

  return (
    <div ref={containerRef} className="relative h-[420vh] w-full">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-6 px-6 bg-[radial-gradient(ellipse_at_center,rgba(255,100,33,0.12)_0%,transparent_72%)]">
        {/* Subtle Ambient Glows */}
        <div className="pointer-events-none absolute top-12 right-12 w-96 h-96 rounded-full bg-primaryColor/30 blur-[115px] opacity-55" />
        <div className="pointer-events-none absolute bottom-12 left-12 w-80 h-80 rounded-full bg-primaryColor/25 blur-[105px] opacity-45" />

        {/* Main Animated Stage */}
        <div className="relative flex-1 flex items-center justify-center w-full max-w-7xl mx-auto">
          {/* Initial Centered Title & Description */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
            <HomeProjectsHeading
              opacity={headingOpacity}
              y={headingY}
              scale={headingScale}
              pointerEvents={headingPointerEvents}
            />
            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="mt-10 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-4 w-4 text-primaryColor animate-bounce" />
            </motion.div>
          </div>

          {/* 3 Sequentially Animated Project Cards */}
          {projects.slice(0, 3).map((project, index) => {
            const motionStyle = cardMotionStyles[index];
            return (
              <motion.div
                key={project.id}
                style={{
                  x: motionStyle.x,
                  y: motionStyle.y,
                  scale: motionStyle.scale,
                  opacity: motionStyle.opacity,
                  zIndex: motionStyle.zIndex,
                }}
                className="absolute w-[min(28.5vw,390px)] h-[min(520px,calc(100svh-220px))] will-change-transform"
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

        {/* Bottom Progress Bar & See All CTA */}
        <div className="relative z-40 shrink-0 flex flex-col items-center gap-3 pt-2">
          <div className="w-44 h-1 rounded-full bg-border/60 overflow-hidden">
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
