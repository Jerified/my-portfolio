'use client'

import React from 'react'
import { FastIcon, IntuitiveIcon, ResponsiveIcon, DynamicIcon } from './FeatureIcons'
import { Code, Database, Server, Users } from 'lucide-react'
import Image from 'next/image'
// @ts-ignore
import { SkillBars } from 'react-skills'
import Skills from './Skills'
import { MagicCard } from './MagicCard'
import { NeonGradientCard } from './NeonGradientCard'
import { Meteors } from './Meteors'
import { ClipPathImage } from './ClipPathImage'
import FileTreeDemo from './FileTreeDemo'
import CodeComparisonDemo from './CodeComparisonDemo'
import { HoverStackCard } from './HoverStackCard'
import { RemoteWorkMap } from './RemoteWorkMap'

const skills = [
  { name: 'CSS', level: 90, color: '#2c5282' },
  { name: 'HTML', level: 90, color: '#2c5282' },
  { name: 'JavaScript', level: 80, color: '#2c5282' },
  { name: 'React', level: 80, color: '#2c5282' },
  { name: 'Next.js', level: 85, color: '#2c5282' },
  { name: 'TypeScript', level: 65, color: '#2c5282' },
  { name: 'Node.js', level: 60, color: '#2c5282' },
  { name: 'Tailwindcss', level: 90, color: '#2c5282' },
  { name: 'MongoDB', level: 70, color: '#2c5282' },
  { name: 'Go', level: 70, color: '#2c5282' },
  { name: 'MySQL', level: 75, color: '#2c5282' },
]

const Hero = () => {
  return (
        <div id="about" className="text-white dark:text-white light:text-gray-900 max-w-4xl xl:max-w-6xl mx-auto pt-10 px-4 relative scroll-mt-28">
      <div className="flex flex-col items-center gap-4 justify-center relative z-10">
        <h1 className="text-4xl text-[#d4a574] dark:text-[#d4a574] light:text-[#b8860b] tracking-widest" data-section-title>ABOUT ME</h1>
        <div className="border-white dark:border-white light:border-gray-900 border-2 w-16"></div>
      </div>

      {/* Frontend Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-4 mt-20 relative z-10">
        {[
          { icon: <FastIcon className="w-12 h-12 md:w-16 md:h-16" />, title: 'Fast', desc: 'Optimized performance & smooth interactions' },
          { icon: <IntuitiveIcon className="w-12 h-12 md:w-16 md:h-16" />, title: 'Intuitive', desc: 'User-friendly and easy-to-navigate UI/UX' },
          { icon: <ResponsiveIcon className="w-12 h-12 md:w-16 md:h-16" />, title: 'Responsive', desc: 'Seamless experience on all devices' },
          { icon: <DynamicIcon className="w-12 h-12 md:w-16 md:h-16" />, title: 'Dynamic', desc: 'Engaging and interactive animations' },
        ].map(({ icon, title, desc }, index) => (
          <MagicCard key={index} className="group cursor-pointer p-2 rounded-2xl">
            <div className="relative rounded-2xl ring-1 ring-white/10 p-3 bg-transparent">
              {/* corner accents */}
              <span className="absolute -top-1 -left-1 h-3 w-5 -rotate-12 bg-transparent rounded-sm border border-[#feb47b]/30" />
              <span className="absolute -top-1 -right-1 h-3 w-5 rotate-12 bg-transparent rounded-sm border border-[#feb47b]/30" />
              <span className="absolute -bottom-1 -left-1 h-3 w-5 rotate-12 bg-transparent rounded-sm border border-[#feb47b]/30" />
              <span className="absolute -bottom-1 -right-1 h-3 w-5 -rotate-12 bg-transparent rounded-sm border border-[#feb47b]/30" />

              {/* inner panel */}
              <div className="rounded-xl ring-1 ring-white/5 p-4 md:p-6 text-center bg-transparent shadow-[inset_0_10px_30px_rgba(0,0,0,0.18)]">
                <div className="flex flex-col justify-center items-center gap-2 md:gap-3">
                  <div className="text-[#feb47b] group-hover:text-[#ff7e5f] transition-colors duration-300">
                    {icon}
                  </div>
                  <h1 className="text-lg md:text-xl font-semibold text-white group-hover:text-[#ff7e5f] transition-colors duration-300">{title}</h1>
                  <p className="text-xs md:text-sm text-center text-gray-300 font-light group-hover:text-gray-200 transition-colors duration-300">{desc}</p>
                </div>
              </div>
            </div>
          </MagicCard>
        ))}
      </div>

      {/* Full-Stack & Backend Highlights */}
      <div className="flex flex-wrap justify-center gap-8 mt-16 relative z-10">
        <HoverStackCard
          title="Full-Stack Developer"
          description="I specialize in building modern web applications with efficient front-end and scalable back-end architectures. From React components to Node.js APIs, I create seamless full-stack solutions."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" className="w-16 h-16">
              <path fill="currentColor" d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32M513.1 518.1l-192 161c-5.2 4.4-13.1.7-13.1-6.1v-62.7c0-2.3 1.1-4.6 2.9-6.1L420.7 512l-109.8-92.2a7.63 7.63 0 0 1-2.9-6.1V351c0-6.8 7.9-10.5 13.1-6.1l192 160.9c3.9 3.2 3.9 9.1 0 12.3M716 673c0 4.4-3.4 8-7.5 8h-185c-4.1 0-7.5-3.6-7.5-8v-48c0-4.4 3.4-8 7.5-8h185c4.1 0 7.5 3.6 7.5 8z"/>
            </svg>
          }
          isDark={false}
        />

        <HoverStackCard
          title="Database & API Design"
          description="Proficient in designing RESTful and GraphQL APIs, managing databases like MySQL and MongoDB, and optimizing performance. I create robust data architectures that scale with your business needs."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" className="w-16 h-16">
              <path fill="currentColor" d="M21 3H11c-1.1 0-2 .9-2 2v22c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2M11 5h10v6H11zm0 8h10v6H11zm0 14v-6h10v6zM2 10v16c0 1.1.9 2 2 2h3v-2H4v-4h3v-2H4v-4h3v-2H4v-4h3V8H4c-1.1 0-2 .9-2 2m26-2h-3v2h3v4h-3v2h3v4h-3v2h3v4h-3v2h3c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2M14 9c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m0 8c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1m0 8c-.55 0-1-.45-1-1s.45-1 1-1s1 .45 1 1s-.45 1-1 1"/>
            </svg>
          }
          isDark={true}
        />
          </div>

      {/* Demos: File Tree and Code Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 relative z-10">
        <FileTreeDemo />
        <CodeComparisonDemo />
        </div>

      {/* Work Anywhere Map */}
      <div className="mt-16 relative z-10">
      </div>

      {/* Who's This Guy Section */}
      <div className="w-full xl:grid grid-cols-2 gap-8 pt-12 my-auto xl:items-center relative z-10">
        <MagicCard className="flex flex-col justify-center items-center flex-1 p-8">
          <div className="mb-6 flex justify-center items-center">
            <div className="relative">
              {/* Orange background with clip-path */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-[#feb47b] to-[#d4a574] opacity-20"
                style={{
                  clipPath: "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
                  transform: "scale(1.1)"
                }}
              />
              <ClipPathImage 
                src="/profile.png" 
                alt="Jeremiah Profile" 
                width={300} 
                height={300}
                clipPath="creative"
                className="shadow-2xl mx-auto border-2 border-[#feb47b]/30 bg-gradient-to-br from-[#feb47b]/10 to-[#d4a574]/10 p-2 relative z-10"
              />
            </div>
          </div>
          <h3 className="pt-6 text-2xl font-bold text-white text-center">Meet Jeremiah</h3>
          <p className="text-base lg:text-lg pt-4 text-gray-300 text-center leading-relaxed">
            Full‑Stack Developer based in Lagos, building for the web worldwide.
          </p>
          <p className="text-sm lg:text-base pt-3 text-gray-400 text-center leading-relaxed">
            I craft fast, accessible interfaces and scalable back‑ends that feel effortless to use.
          </p>
          <div className="pt-6 text-center">
            <a href="#contact" className="inline-block text-base lg:text-lg text-[#feb47b] font-semibold cursor-pointer hover:underline transition-all duration-300 hover:text-[#d4a574]">
              Let&apos;s build something remarkable
            </a>
        </div>
        </MagicCard>

        {/* Skills Section */}
        <div className="w-full my-10 lg:my-0 flex-1 relative z-10">
          <Skills />
        </div>
      </div>

      {/* Remote Work Map Section */}
      <div className="mt-16 relative z-10">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">🌍 Remote Work Ready</h3>
          <p className="text-gray-300">Available across multiple timezones for global collaboration</p>
        </div>
        <RemoteWorkMap />
      </div>
    </div>
  )
}

export default Hero
