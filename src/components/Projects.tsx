"use client";

import React, { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbBrandGithub } from "react-icons/tb";
import { RxOpenInNewWindow } from "react-icons/rx";
import { projects } from "@/data/projects";
import InView from "./InView";
import { PixelImage } from "./PixelImage";
import ProjectModal from "./ProjectModal";

type Tab = "live" | "personal";

const TABS: { id: Tab; label: string }[] = [
  { id: "live", label: "Live Projects" },
  { id: "personal", label: "Personal Projects" },
];

const BLUR =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k=";

const Projects = () => {
  const [activeTab, setActiveTab] = useState<Tab>("live");
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentProjects = projects.filter((p) => p.type === activeTab);

  const openModal = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Keep selectedProject so the exit animation can play
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <section
      id="projects"
      className="text-white max-w-4xl xl:max-w-6xl mx-auto pt-[8rem] px-4 scroll-mt-28"
    >
      <div className="flex flex-col items-center gap-4 pb-12 justify-center">
        <h1 className="text-4xl tracking-widest text-[#d4a574]" data-section-title>
          PROJECTS
        </h1>
        <div className="border-white border-2 w-16" />
      </div>

      {/* Tabs — sliding pill */}
      <div className="flex justify-center mb-14">
        <div
          role="tablist"
          className="relative flex rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative z-10 rounded-full px-5 sm:px-6 py-2.5 text-sm sm:text-base font-medium transition-colors duration-300 ${
                  active ? "text-black" : "text-gray-300 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-tab-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#d4a574] to-[#feb47b] shadow-[0_4px_20px_-4px_rgba(254,180,123,0.5)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex flex-col gap-16 lg:gap-24"
        >
          {currentProjects.map((project, index) => {
            const reversed = index % 2 === 1;
            return (
              <InView key={project.id} className="w-full">
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
                  {/* Image */}
                  <div
                    onClick={() => openModal(project)}
                    className={`group relative w-full cursor-pointer overflow-hidden rounded-lg lg:col-span-7 lg:row-start-1 ${
                      reversed ? "lg:col-start-6" : "lg:col-start-1"
                    }`}
                  >
                    <PixelImage
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={500}
                      grid="8x8"
                      grayscaleAnimation
                      pixelFadeInDuration={600}
                      maxAnimationDelay={800}
                      colorRevealDelay={1000}
                      className="w-full aspect-[16/10]"
                      blurDataURL={BLUR}
                    />
                    {/* Click indicator */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <RxOpenInNewWindow className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content — overlaps the image slightly on desktop */}
                  <div
                    className={`relative z-10 flex flex-col gap-4 items-start text-left lg:col-span-6 lg:row-start-1 ${
                      reversed
                        ? "lg:col-start-1"
                        : "lg:col-start-7 lg:items-end lg:text-right"
                    }`}
                  >
                    <h3 className="text-2xl font-bold text-[#ff7e5f]">{project.title}</h3>
                    <div className="w-full rounded-xl p-4 md:p-6 bg-gradient-to-br from-[#ff7e5f]/20 to-[#feb47b]/20 backdrop-blur-md border border-[#ff7e5f]/30 ring-1 ring-white/10 text-left shadow-[6px_4px_0_rgba(0,0,0,0.55),12px_8px_22px_rgba(0,0,0,0.35)]">
                      <p className="text-sm md:text-base">{project.description}</p>
                    </div>
                    <ul
                      className={`flex flex-wrap gap-x-4 gap-y-1 text-xs md:text-sm tracking-wide text-gray-300 ${
                        reversed ? "" : "lg:justify-end"
                      }`}
                    >
                      {project.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <div className="text-2xl flex gap-4">
                      {project.github && (
                        <a
                          className="hover:text-[#feb47b] duration-300"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                        >
                          <TbBrandGithub />
                        </a>
                      )}
                      <a
                        className="hover:text-[#feb47b] duration-300"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live site"
                      >
                        <RxOpenInNewWindow />
                      </a>
                    </div>
                  </div>
                </article>
              </InView>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <ProjectModal isOpen={isModalOpen} onClose={closeModal} project={selectedProject} />
    </section>
  );
};

export default Projects;
