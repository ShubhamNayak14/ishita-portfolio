"use client";

import BadgeButton from "@/components/ui/badge-button";

import Projects from "@/components/projects"; 
import CustomCursor from "@/components/CustomCursor";

export default function ProjectsPage() {
  return (
    <>
      {/* <ProjectHore /> */}
      <CustomCursor />
    <main className="min-h-screen">
      <Projects />
    </main>
      {/* <Project initFilterBy={initFilterBy} initFilterKey={initFilterKey} /> */}
      {/* <ComingSoon /> */}
      {/* <Coming/> */}
      {/* <ScrollText text="Let'sconnect" className="" /> */}
      <div className="w-full flex justify-center py-15  top-0 md:py-20">
        <BadgeButton />
      </div>
    </>
  );
}
