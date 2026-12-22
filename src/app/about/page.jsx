"use client";

import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import NavBar from "@/components/NavBar";
import CodeTyping from "@/components/ui/CodeTyping";
import { gsap } from "gsap";
import CustomCursor from "@/components/CustomCursor";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiPostman,
  SiFigma,
  SiGooglechrome,
  SiDiscord,
  SiHtml5,
  SiCss3,
  SiGoogletagmanager,
  SiGoogleanalytics,
  SiMysql,
  SiJupyter,
  SiGithub,
  SiAdobephotoshop,
  SiAdobelightroom,
  SiCanva,
  SiWondersharefilmora,
  SiAdobepremierepro,
  SiCplusplus,
} from "react-icons/si";
import {
  FaTrophy,
  FaJava,
  FaDatabase,
  FaLinkedin,
  FaBehance,
  FaGithub,
  FaDribbble,
  FaInstagram,
  FaUnsplash,
} from "react-icons/fa";

export default function About() {
  const [time, setTime] = useState("");
  const containerRef = useRef(null); // fixed

  // Clock updater
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const [hh = "", mm = "", ss = ""] = time.split(":");

  // GSAP animation
  useEffect(() => {
    if (!containerRef.current) return;
    const blocks = containerRef.current.querySelectorAll(".block-animate");

    gsap.set(blocks, { opacity: 0, y: 40 });
    gsap.to(blocks, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
    });
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white flex justify-center items-center p-6 transition-colors duration-500">
       <CustomCursor />
      <NavBar />
      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-12 grid-rows-[repeat(3,_auto)] gap-6 max-w-7xl w-full"
      >
        {/* Profile Image */}
        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden md:col-span-4 md:row-span-2 flex items-center justify-center shadow-md dark:shadow-lg relative">
          {/* Badge */}
          {/* <div className="absolute top-90 left-33 z-10 flex items-center gap-2 bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-full px-3 py-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            <span className="text-white text-sm font-medium">Available for work</span>
          </div> */}

          <div className="relative h-full w-full">
            <Image
              src="/image/p.jpg"
              alt="Profile"
              width={400}
              height={400}
              className="object-cover h-full w-full"
            />
            {/* Linear gradient overlay from bottom to top */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          </div>
        </div>

        {/* Intro */}
        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-8 md:row-span-1 flex flex-col justify-center shadow-md dark:shadow-lg">
          <h1
            className="text-[3.5rem] font-light leading-tight"
            style={{ fontFamily: "Reaktif, sans-serif" }}
          >
            I’m Ishita{" "}
            <span className="font-semibold text-purple-900">Jana</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-1">
            Hi, I’m Ishita Jana, a Media Science student passionate about
            creating meaningful, audience-focused content. I have experience
            collaborating with editors and writers on publication briefs,
            crafting brand messaging, and developing compelling story ideas.
            With copywriting and content strategy at the heart of my work, I
            bring a creative yet strategic approach to communication. I’m also
            honoured to have secured 1st place worldwide at the FIAP
            Photographic World Cup 2024. I’m eager to bring my creativity,
            ideas, and storytelling skills to a dynamic media team.
          </p>
        </div>

        {/* Skills */}
        <div className="block-animate relative bg-purple-900 border-[10px] border-purple-200 rounded-4xl p-8 flex flex-col justify-center md:col-span-5 md:row-span-1 overflow-hidden">
          {/* Star in top-right corner */}
          <img
            src="/image/star.svg"
            alt="Star"
            className="absolute top-4 right-4 w-24 h-24 opacity-55"
          />
          <h2
            className="text-5xl text-white font-bold mb-6"
            style={{ fontFamily: "Reaktif, sans-serif" }}
          >
            SKILLS
          </h2>
          <ul className="max-w-2xl space-y-1 text-base font-medium leading-relaxed text-white">
            <li>
              Copywriting, Content Strategy, Visual Content, Storyline Ideation,
              Campaign Ideation, Working to Briefs, Status Reporting, Cross-team
              Coordination.
            </li>
          </ul>
        </div>

        {/* Time Block */}
        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl flex flex-col justify-center items-center text-center p-6 md:col-span-3 md:row-span-1 shadow-md dark:shadow-lg">
          {/* Location with Icon */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <FaMapMarkerAlt className="text-orange-500 text-lg" />
            <p className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
              Kolkata, West Bengal
            </p>
          </div>
          <h2 className="text-5xl font-bold tracking-widest font-mono">
            {hh}:{mm}:<span className="text-orange-500">{ss}</span>
          </h2>

          <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest">
            Current Local Time
          </p>
        </div>

        {/* AKA */}
        {/* <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-5 md:row-span-2 shadow-md dark:shadow-lg">
          <h2 className="text-3xl font-bold mb-3">AKA.</h2>
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
            Within the realm of designers, I’m recognised by the alias gxuri, a
            name I’ve been using ever since I embarked on my design journey.
          </p>
        </div> */}

        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-5 md:row-span-2 shadow-md dark:shadow-lg transition-colors duration-500">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Education
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-8">
            My academic journey and milestones that laid the foundation for my
            technical expertise.
          </p>

          {/* Education Timeline */}
          <div className="max-w-2xl mx-auto p-4">
            <div className="relative ml-4 space-y-10 border-l border-gray-300 dark:border-gray-700">
              {/* Item 1: Master's */}
              <div className="relative pl-8">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Bhawanipur Global Campus
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                  MSc in Media Science
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  2025 – Expected 2027 · Kolkata
                </p>
              </div>

              {/* Item 2: Graduation */}
              <div className="relative pl-8">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Midnapore College Autonomous
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                  MA in English Literature
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  2021 – 2024 · Medinipur
                </p>

                <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  GPA: 7.9
                </p>
              </div>

              {/* Item 3: Higher Secondary */}
              <div className="relative pl-8">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Belda Gangadhar Academy
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Higher Secondary · WBCHSE (Science)
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  2019 – 2021 · Belda
                </p>

                <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  Percentage: 91%
                </p>
              </div>

              {/* Item 4: Secondary */}
              <div className="relative pl-8">
                <div className="absolute -left-2 top-1.5 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  Belda Pravati Balka Vidyapith
                </h3>

                <p className="mt-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Secondary School · WBBSE
                </p>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  2013 – 2019 · Belda
                </p>

                <p className="mt-1 text-sm font-bold text-indigo-600 dark:text-indigo-400">
                  Percentage: 90.60%
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Awards & Recognition */}
        <div className="block-animate rounded-2xl bg-white p-8 shadow-md dark:bg-neutral-900 dark:shadow-lg md:col-span-7 flex flex-col justify-center gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl text-indigo-500 dark:text-indigo-400">
              <FaTrophy />
            </span>

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
              Award & Recognition
            </span>
          </div>

          <h3 className="text-xl font-bold uppercase leading-snug text-gray-900 dark:text-white">
            Winner – 1st Universities and Academics Photographic World Cup
          </h3>

          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
            FIAP Patronage | 2024
          </p>

          <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300">
            Secured <strong>1st position worldwide</strong> as part of
            <strong> Team Bengal Photography Institute.</strong>
          </p>
        </div>

        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-7 md:row-span-2 shadow-md dark:shadow-lg transition-colors duration-500">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Experience
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed mb-8">
            My professional journey and creative experiences that shaped my
            skills, strengthened my perspective, and helped me grow in the media
            industry.
          </p>

          {/* Experience Section */}
          <div className="mx-auto max-w-2xl p-4">
            <div className="space-y-12">
              {/* Experience 1 */}
              <div className="relative pl-8">
                {/* Independent Timeline Dot */}
                <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold leading-snug text-gray-800 dark:text-gray-200">
                  Charcoal Journal / Social Media Content & Marketing Executive
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Jan 2022 – Jan 2024 · Kolkata
                </p>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  <li>
                    Created <strong>20+ editorial assets</strong> tailored to
                    publication themes, boosting narrative clarity and reader
                    engagement.
                  </li>
                  <li>
                    Liaised directly with <strong>editors and writers</strong>{" "}
                    to align visual concepts with{" "}
                    <strong>editorial briefs</strong> and publishing deadlines.
                  </li>
                </ul>
              </div>

              {/* Experience 2 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold leading-snug text-gray-800 dark:text-gray-200">
                  RobiBAR-e-Ritu (Multisensory High Tea Show) / Promotional
                  Content & Event Coordinator
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Mar 2024 – Jun 2024 · Kolkata
                </p>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  <li>
                    Produced <strong>promotional content assets</strong> used to
                    market the event across digital channels.
                  </li>
                  <li>
                    Coordinated on-site with event organizers and stakeholders
                    to
                    <strong> capture key brand moments</strong> on schedule.
                  </li>
                </ul>
              </div>

              {/* Experience 3 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-white bg-indigo-500 shadow-md dark:border-neutral-900 dark:bg-indigo-400" />

                <h3 className="text-lg font-semibold leading-snug text-gray-800 dark:text-gray-200">
                  Muse in the Mirror (Short Film) / Script Writer & Visual
                  Content Associate
                </h3>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  Jun 2026 – Aug 2026
                </p>

                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  <li>
                    Developed <strong>visual content</strong> for a short film
                    project through <strong>camera execution</strong> and
                    <strong> scene planning</strong>.
                  </li>
                  <li>
                    Contributed to <strong>storyline ideation</strong> to shape
                    the narrative direction. Translated narratives into visual
                    sequences through{" "}
                    <strong>
                      cinematography, copywriting, and shot division
                    </strong>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Extra AKA */}
        {/* <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-4 md:row-span-1 shadow-md dark:shadow-lg flex flex-col items-center text-center">
      

          <h1 className="text-orange-500 text-[clamp(24px,5vw,58px)] font-mono font-bold mt-4 overflow-hidden border-r-4 border-white whitespace-nowrap animate-typewriter">
            Hello World! :)
          </h1>
        </div> */}
        {/* Social Links */}

        {/* Recent Works */}
        {/* Recent Works */}
        <div className="block-animate flex flex-col gap-5 rounded-2xl bg-white p-8 shadow-md dark:bg-neutral-900 dark:shadow-lg md:col-span-5 md:row-span-1">
          <h2 className="text-3xl font-bold">RECENT WORKS.</h2>

          <ul className="text-base text-gray-700 dark:text-gray-300">
            <li className="flex items-start justify-between gap-4">
              <span>
                <strong className="font-semibold">
                  Michi – Brand Identity Creation
                </strong>
                <br />
                <span className="text-sm leading-relaxed">
                  Brand identity, visual content, mood boards and communication
                  guidelines.
                </span>
              </span>

              <span className="shrink-0 text-sm text-gray-500 dark:text-gray-400">
                2025–26
              </span>
            </li>
          </ul>
        </div>

        {/* <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-3 md:row-span-1 shadow-md dark:shadow-lg flex flex-col items-center justify-center text-center">
          <CodeTyping />
        </div> */}

        {/* Stack */}
        <div className="block-animate bg-white dark:bg-neutral-900 rounded-2xl p-8 md:col-span-12  md:row-span-1 flex flex-col gap-6 shadow-md dark:shadow-lg">
          <h2 className="text-3xl font-bold">SOFTWARE.</h2>

          <div className="flex gap-6 flex-wrap text-6xl text-black-700 dark:text-white">
            {/* Existing Icons */}
            {/* Languages */}
            {/* <FaJava className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiCplusplus className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" /> */}

            {/* HTML & CSS */}
            {/* <SiHtml5 className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiCss3 className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" /> */}

            {/* Analytics */}
            {/* <SiGoogletagmanager className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiGoogleanalytics className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" /> */}

            {/* Data */}
            {/* <SiMysql
              className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110"
              title="SQL"
            />
            <FaDatabase
              className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110"
              title="DBMS"
            /> */}

            {/* <SiNextdotjs className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiTailwindcss className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiPostman className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiFigma className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiGooglechrome className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiDiscord className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" /> */}

            {/* New Additions */}

            {/* Coding & Tools */}
            {/* <SiJupyter className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiGithub className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" /> */}

            {/* Creative */}
            <SiAdobephotoshop className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiAdobelightroom className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
            <SiCanva className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />

            <SiWondersharefilmora className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />

            <SiAdobepremierepro className="cursor-pointer hover:text-orange-400 transition-transform duration-300 hover:scale-110" />
          </div>
        </div>
        {/* <div className="block-animate rounded-2xl p-8 md:col-span-3 md:row-span-1 shadow-md dark:shadow-lg flex flex-col items-center justify-center text-center">
          <span
            className="text-black dark:text-white font-semibold text-[clamp(48px,15vw,120px)] transition-transform duration-300 hover:scale-110"
            style={{ fontFamily: "'goodly', sans-serif" }}
          >
            g
          </span>
        </div> */}
      </div>
    </main>
  );
}
