"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import Heading from "@/components/Heading";
import { Flame, Target, BookMarked, Code2, ChevronDown } from "lucide-react";

interface GithubStats {
  totalContributions: number;
  longestStreak: number;
  publicRepos: number;
  topLanguage: string;
}

const GithubCalendarSection = () => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [stats, setStats] = useState<GithubStats | null>(null);
  const shouldReduceMotion = useReducedMotion();
  
  const currentYear = new Date().getFullYear();
  const [years, setYears] = useState<number[]>([currentYear]);
  const [selectedYear, setSelectedYear] = useState<number | "last">("last");
  const [yearContributions, setYearContributions] = useState<number>(0);

  useEffect(() => {
    // Theme observer logic
    if (typeof document !== "undefined") {
      setTheme(
        document.documentElement.classList.contains("dark") ? "dark" : "light"
      );

      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.attributeName === "class") {
            const isDark = document.documentElement.classList.contains("dark");
            setTheme(isDark ? "dark" : "light");
          }
        });
      });

      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });

      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    // Fetch Github Stats for Calendar (Total Contributions, Streak, Repos, Top Language)
    const fetchGithubStats = async () => {
      try {
        const [contributionsRes, userRes, reposRes, allYearsRes] = await Promise.all([
          fetch("https://github-contributions-api.jogruber.de/v4/kobirul5?y=last"),
          fetch("https://api.github.com/users/kobirul5"),
          fetch("https://api.github.com/users/kobirul5/repos?per_page=100"),
          fetch("https://github-contributions-api.jogruber.de/v4/kobirul5")
        ]);
        
        const data = await contributionsRes.json();
        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const allYearsData = await allYearsRes.json();

        if (allYearsData && allYearsData.total) {
          const availableYears = Object.keys(allYearsData.total)
            .filter((key) => key !== "lastYear")
            .map(Number)
            .filter((num) => !isNaN(num))
            .sort((a, b) => b - a);

          if (availableYears.length > 0) {
            setYears(availableYears);
          }
        }
        
        // Calculate Longest Streak
        let currentStreak = 0;
        let longestStreak = 0;
        
        if (data && data.contributions) {
          data.contributions.forEach((day: { count: number }) => {
            if (day.count > 0) {
              currentStreak++;
              longestStreak = Math.max(longestStreak, currentStreak);
            } else {
              currentStreak = 0;
            }
          });
        }

        // Calculate Top Language
        const langs: Record<string, number> = {};
        if (Array.isArray(reposData)) {
          reposData.forEach((r: any) => {
            if (r.language) {
              langs[r.language] = (langs[r.language] || 0) + 1;
            }
          });
        }
        const topLanguage = Object.entries(langs).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

        const totalLastYear = data?.total?.lastYear || 0;
        setStats({
          totalContributions: totalLastYear,
          longestStreak: longestStreak,
          publicRepos: userData?.public_repos || 0,
          topLanguage: topLanguage,
        });
        setYearContributions(totalLastYear);
      } catch (error) {
        console.error("Failed to fetch Github stats", error);
      }
    };

    fetchGithubStats();
  }, []);

  useEffect(() => {
    if (selectedYear === "last") return;
    const fetchYearStats = async () => {
      try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/kobirul5?y=${selectedYear}`);
        const data = await res.json();
        setYearContributions(data?.total?.[selectedYear] || 0);
      } catch (error) {
        console.error("Failed to fetch year stats", error);
      }
    };

    fetchYearStats();
  }, [selectedYear]);

  // Custom orange theme to match the primaryColor (#ff6421)
  const customTheme = {
    light: ["#f1f5f9", "#ffd8c8", "#ffb291", "#ff8b5a", "#ff6421"],
    dark: ["#1e293b", "#5c2b17", "#993d18", "#cc4e1a", "#ff6421"],
  };

  const statItems = stats
    ? [
        { label: "Contributions", value: stats.totalContributions, icon: Target },
        { label: "Longest Streak", value: `${stats.longestStreak} Days`, icon: Flame },
        { label: "Public Repos", value: stats.publicRepos, icon: BookMarked },
        { label: "Top Language", value: "TypeScript", icon: Code2 },
      ]
    : [];

  return (
    <div className="flex flex-col items-center justify-center w-full my-20 overflow-hidden px-4 md:px-0">
      <style>{`
        .react-activity-calendar__tooltip {
          background-color: #ff6421 !important;
          color: #fff !important;
          border-radius: 6px !important;
          padding: 6px 10px !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.3) !important;
          z-index: 50 !important;
        }
        .react-activity-calendar__tooltip-arrow {
          fill: #ff6421 !important;
        }
      `}</style>
      <Heading
        subTitle="Contributions & Stats"
        title1="My Github"
        title2="Activity"
      />

      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl mx-auto mt-12 relative group"
      >
        {/* Card Container */}
        <div className="relative w-full bg-background/60 backdrop-blur-2xl border border-border/50 p-6 md:p-10 rounded-4xl flex flex-col items-center justify-center">
          
          {/* GitHub Live Stats */}
          {stats && (
            <div className="w-full flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 mb-10">
              {statItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { y: -4, transition: { duration: 0.2, ease: "easeOut" } }
                    }
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center gap-4 bg-primaryColor/10 px-5 md:px-6 py-4 rounded-2xl border border-primaryColor/20 transition-colors hover:border-primaryColor/40"
                  >
                    <Icon className="text-primaryColor" size={28} />
                    <div className="flex flex-col">
                      <span className="text-sm text-foreground/70 font-medium">{item.label}</span>
                      <span className="text-2xl font-bold text-foreground">{item.value}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* GitHub Calendar Container */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col xl:flex-row gap-6 mt-8"
          >
            {/* Calendar & Header */}
            <div className="flex-1 border border-border/50 rounded-xl p-4 md:p-6 bg-background/40">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={String(selectedYear)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="text-foreground text-sm md:text-base font-medium"
                  >
                    {yearContributions.toLocaleString()} contributions in {selectedYear === "last" ? "the last year" : selectedYear}
                  </motion.span>
                </AnimatePresence>
                <button className="text-xs md:text-sm text-foreground/70 hover:text-foreground flex items-center gap-1 transition-colors">
                  Contribution settings <ChevronDown size={14} />
                </button>
              </div>
              <div className="w-full overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primaryColor/20 scrollbar-track-transparent">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={String(selectedYear)}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="min-w-max flex justify-center"
                  >
                    <GitHubCalendar
                      username="kobirul5"
                      colorScheme={theme}
                      theme={customTheme}
                      blockSize={15}
                      blockMargin={5}
                      fontSize={14}
                      year={selectedYear}
                      showTotalCount={false}
                      tooltips={{
                        activity: {
                          text: (activity) => {
                            const date = new Date(activity.date);
                            const formattedDate = date.toLocaleDateString("en-US", { 
                              month: "short", 
                              day: "numeric", 
                              year: "numeric" 
                            });
                            return `${activity.count} contribution${activity.count !== 1 ? 's' : ''} on ${formattedDate}`;
                          },
                        },
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Year Selector */}
            <div className="flex flex-row xl:flex-col gap-2 overflow-x-auto pb-2 xl:pb-0 scrollbar-none">
              {years.map((y) => {
                const isSelected =
                  selectedYear === y || (selectedYear === "last" && y === currentYear);
                return (
                  <button
                    key={y}
                    onClick={() => setSelectedYear(y)}
                    className={`relative px-4 md:px-5 py-2 md:py-2.5 rounded-lg text-sm text-left whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? "text-white font-medium"
                        : "text-foreground hover:bg-foreground/5"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="githubYearActivePill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-primaryColor shadow-md shadow-primaryColor/20"
                      />
                    )}
                    <span className="relative z-10">{y}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
          
        </div>
      </motion.div>
    </div>
  );
};

export default GithubCalendarSection;
