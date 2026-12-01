"use client";

import { motion, type MotionValue } from "motion/react";

interface HomeProjectsHeadingProps {
  opacity?: MotionValue<number> | number;
  y?: MotionValue<number> | number;
  scale?: MotionValue<number> | number;
  pointerEvents?: MotionValue<"auto" | "none">;
  className?: string;
}

export default function HomeProjectsHeading({
  opacity,
  y,
  scale,
  pointerEvents,
  className = "",
}: HomeProjectsHeadingProps) {
  const isMotionDriven =
    opacity !== undefined || y !== undefined || scale !== undefined;

  return (
    <motion.div
      style={
        isMotionDriven
          ? {
              opacity,
              y,
              scale,
              pointerEvents,
            }
          : undefined
      }
      className={`text-center max-w-3xl mx-auto px-4 ${className}`}
    >
      <div className="inline-flex flex-col items-center">
        <span className="text-xs sm:text-sm font-medium text-primaryColor mb-3 tracking-[0.25em] uppercase">
          Explore All Projects
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          <span className="bg-clip-text text-transparent bg-linear-to-r from-primaryColor to-primaryColor/70">
            My
          </span>{" "}
          Projects
        </h2>
        <div className="w-24 h-1 bg-linear-to-r from-primaryColor to-transparent mt-5 rounded-full" />
        <p className="mt-5 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Explore featured full-stack platforms, interactive web experiences,
          and production applications built with Next.js, TypeScript, and modern
          backend architectures.
        </p>
      </div>
    </motion.div>
  );
}
