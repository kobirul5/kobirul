"use client";

import { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BsArrowUpRight } from "react-icons/bs";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/projectss";
import { landingProjects } from "@/data/landingProjects";

function ProjectRows({
  items,
  alternate = false,
}: {
  items: Project[];
  alternate?: boolean;
}) {
  return (
    <>
      {items?.map(
        (p, idx) =>
          p && (
            <div
              key={`${p.title}-${p.id}-${idx}`}
              className={`grid gap-10 my-10 lg:grid-cols-2 lg:items-start ${
                (alternate ? idx % 2 === 0 : !p?.rowSet)
                  ? "lg:[direction:rtl]"
                  : ""
              }`}
            >
              <motion.div className="order-2 w-full self-start lg:order-1 lg:[direction:ltr]">
                <div className="flex flex-col gap-6">
                  {/* outline num */}
                  <div className="text-6xl leading-none text-transparent text-outline font-extrabold">
                    {String(p?.id ?? idx + 1).padStart(2, "0")}
                  </div>
                  <h1 className="text-3xl font-bold leading-tight">
                    {p?.title}
                  </h1>
                  <p className="max-w-2xl text-muted-foreground">
                    {p?.description}
                  </p>
                  <div className="space-y-4">
                    {p?.features?.length ? (
                      <div>
                        <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          Features
                        </h2>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          {p.features
                            .slice(0, 6)
                            .map((feature, featureIndex) => (
                              <li
                                key={`${p.id}-feature-${featureIndex}`}
                                className="flex items-start gap-2"
                              >
                                <span className="mt-2 h-2 w-2 rounded-full bg-primaryColor" />
                                <span>{feature}</span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ) : null}

                    {p?.technologies?.length ? (
                      <div>
                        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          Technologies
                        </h2>
                        <div className="flex flex-wrap gap-2">
                          {p.technologies.map((technology) => (
                            <span
                              key={`${p.id}-${technology}`}
                              className="rounded-full border border-primaryColor/20 bg-primaryColor/10 px-3 py-1 text-xs font-medium text-primaryColor"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>
                  {/* buttons */}
                  <div className="flex items-center gap-4">
                    <Link target="_blank" href={p?.link || "#"}>
                      <TooltipProvider delayDuration={100}>
                        <Tooltip>
                          <TooltipTrigger className="border border-primaryColor text-primaryColor hover:text-white hover:bg-primaryColor/90 p-2 px-5 rounded-3xl flex justify-center items-center group">
                            <BsArrowUpRight className="mr-2" />
                            Live
                          </TooltipTrigger>
                        </Tooltip>
                      </TooltipProvider>
                    </Link>
                    {p?.github_client ? (
                      <Link target="_blank" href={p.github_client}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="border border-primaryColor text-primaryColor hover:text-white hover:bg-primaryColor/90 p-2 px-5 rounded-3xl flex justify-center items-center group">
                              <FaGithub className="mr-2" />
                              client
                            </TooltipTrigger>
                          </Tooltip>
                        </TooltipProvider>
                      </Link>
                    ) : null}

                    {p?.github_server ? (
                      <Link target="_blank" href={p.github_server}>
                        <TooltipProvider delayDuration={100}>
                          <Tooltip>
                            <TooltipTrigger className="border border-primaryColor text-primaryColor hover:text-white hover:bg-primaryColor/90 p-2 px-5 rounded-3xl flex justify-center items-center group">
                              <FaGithub className="mr-2" />
                              Server
                            </TooltipTrigger>
                          </Tooltip>
                        </TooltipProvider>
                      </Link>
                    ) : null}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { delay: 0.25, duration: 0.4, ease: "easeIn" },
                }}
                className="order-1 z-10 w-full self-start lg:order-2 lg:[direction:ltr] rounded-2xl"
              >
                <ScrollArea className="h-132.5 rounded-2xl">
                  <div className="flex flex-col gap-5 rounded-2xl">
                    {(p?.images?.length ? p.images : [p?.image])
                      ?.filter(Boolean)
                      .map((image, imageIndex) => (
                        <div
                          key={`${p?.id}-${imageIndex}`}
                          className="relative w-full rounded-2xl"
                        >
                          <Image
                            src={image!}
                            alt={`${p?.title} screenshot ${imageIndex + 1}`}
                            width={1200}
                            height={1500}
                            className="object-cover w-full h-auto rounded-2xl"
                          />
                        </div>
                      ))}
                  </div>
                </ScrollArea>
              </motion.div>
            </div>
          )
      )}
    </>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"main" | "landing">("main");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "landing") {
      setActiveTab("landing");
    }
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[80vh] container mx-auto flex flex-col justify-center py-12 pt-24 lg:pt-28 px-5"
    >
      <Tabs
        value={activeTab}
        onValueChange={(value) =>
          setActiveTab(value === "landing" ? "landing" : "main")
        }
        className="w-full"
      >
        <div className="flex justify-center mb-8">
          <TabsList className="grid grid-cols-2 gap-3 w-full max-w-md bg-transparent p-0">
            <TabsTrigger value="main" className="cursor-pointer">
              Main Projects ({projects.length})
            </TabsTrigger>
            <TabsTrigger value="landing" className="cursor-pointer">
              Landing Pages ({landingProjects.length})
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="main">
          <ProjectRows items={projects} />
        </TabsContent>

        <TabsContent value="landing">
          <ProjectRows items={landingProjects} alternate />
        </TabsContent>
      </Tabs>
    </motion.section>
  );
}
