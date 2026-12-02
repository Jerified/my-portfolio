"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, PanInfo, useDragControls } from "framer-motion";
import { X, ExternalLink, Github, Calendar, MapPin, Briefcase, TrendingUp, Check } from "lucide-react";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  company?: string;
  role?: string;
  duration?: string;
  location?: string;
  description: string;
  technologies: string[];
  achievements?: string[];
  impact?: string[];
  image: string;
  link: string;
  github?: string;
  type: "live" | "personal";
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const useIsMobile = (query = "(max-width: 767px)") => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return isMobile;
};

const sheetVariants = {
  hidden: { y: "100%" },
  visible: { y: 0, transition: { type: "spring", damping: 32, stiffness: 320, mass: 0.9 } },
  exit: { y: "100%", transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] } },
};

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", damping: 28, stiffness: 300 } },
  exit: { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18, ease: "easeIn" } },
};

const contentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, project }) => {
  const isMobile = useIsMobile();
  const dragControls = useDragControls();

  // Lock page scroll + close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 500) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center md:p-8">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key={isMobile ? "sheet" : "dialog"}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            variants={isMobile ? sheetVariants : dialogVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            drag={isMobile ? "y" : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={isMobile ? handleDragEnd : undefined}
            className="relative w-full md:max-w-4xl max-h-[92vh] md:max-h-[88vh] flex flex-col overflow-hidden
                       bg-[#141416] text-gray-200 border border-white/10
                       rounded-t-3xl md:rounded-2xl shadow-[0_24px_80px_-12px_rgba(0,0,0,0.7)]"
          >
            {/* Mobile drag handle */}
            <div
              className="md:hidden flex justify-center pt-3 pb-3 cursor-grab active:cursor-grabbing touch-none"
              onPointerDown={(e) => dragControls.start(e)}
            >
              <span className="h-1.5 w-10 rounded-full bg-white/20" />
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 md:top-4 md:right-4 z-20 grid place-items-center h-9 w-9 rounded-full
                         bg-black/40 backdrop-blur border border-white/10 text-gray-300
                         hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto overscroll-contain">
              <motion.div variants={contentVariants} initial="hidden" animate="visible">
                {/* Hero image */}
                <motion.div variants={itemVariants} className="px-4 md:px-6 pt-0 md:pt-6">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl md:rounded-2xl border border-white/10 bg-white/5">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 900px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-transparent opacity-70" />
                  </div>
                </motion.div>

                <div className="px-5 md:px-10 pt-6 pb-8 md:pb-10 flex flex-col gap-7">
                  {/* Title block */}
                  <motion.div variants={itemVariants} className="space-y-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#ff7e5f]/30 bg-[#ff7e5f]/10 px-3 py-1 text-xs font-medium text-[#feb47b]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff7e5f]" />
                      {project.type === "live" ? "Live Project" : "Personal Project"}
                    </span>
                    <h2 id="project-modal-title" className="text-2xl md:text-4xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h2>
                    {(project.role || project.duration || project.location) && (
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400">
                        {project.role && (
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="w-4 h-4 text-[#feb47b]" />
                            {project.role}
                            {project.company && project.company !== project.title && (
                              <span className="text-gray-500">· {project.company}</span>
                            )}
                          </span>
                        )}
                        {project.duration && (
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-4 h-4 text-[#feb47b]" />
                            {project.duration}
                          </span>
                        )}
                        {project.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#feb47b]" />
                            {project.location}
                          </span>
                        )}
                      </div>
                    )}
                  </motion.div>

                  <motion.p variants={itemVariants} className="text-[15px] md:text-base leading-relaxed text-gray-300">
                    {project.description}
                  </motion.p>

                  {/* Links */}
                  <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff7e5f] to-[#feb47b] px-5 py-2.5 text-sm font-semibold text-black
                                 hover:brightness-110 active:scale-[0.98] transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Visit Site
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white
                                   hover:bg-white/10 active:scale-[0.98] transition"
                      >
                        <Github className="w-4 h-4" />
                        Source
                      </a>
                    )}
                  </motion.div>

                  {/* Tech */}
                  <motion.div variants={itemVariants} className="space-y-3">
                    <h3 className="text-xs font-medium uppercase tracking-widest text-gray-500">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs md:text-sm text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* What I did & impact */}
                  {((project.achievements?.length ?? 0) > 0 || (project.impact?.length ?? 0) > 0) && (
                    <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {project.achievements && project.achievements.length > 0 && (
                        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6">
                          <h3 className="mb-4 text-base font-semibold text-white">What I Did</h3>
                          <ul className="space-y-3">
                            {project.achievements.map((a, i) => (
                              <li key={i} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#feb47b]" />
                                <span>{a}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {project.impact && project.impact.length > 0 && (
                        <div className="rounded-2xl border border-[#ff7e5f]/20 bg-gradient-to-br from-[#ff7e5f]/[0.08] to-transparent p-5 md:p-6">
                          <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
                            <TrendingUp className="h-4 w-4 text-[#ff7e5f]" />
                            Impact
                          </h3>
                          <ul className="space-y-3">
                            {project.impact.map((m, i) => (
                              <li key={i} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#ff7e5f]" />
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
              {/* iOS safe area */}
              <div className="md:hidden h-[env(safe-area-inset-bottom)]" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
