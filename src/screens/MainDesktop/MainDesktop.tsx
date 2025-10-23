import React from "react";
import { DesktopNavbar } from "../../components/DesktopNavbar";
import { TaskInformationSection } from "./sections/TaskInformationSection";

export const MainDesktop = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col"
      data-model-id="21124:2547"
    >
      <DesktopNavbar logoTextSrc="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------7.png" />
      <div className="flex-1 flex flex-col">
        <TaskInformationSection />
      </div>
    </div>
  );
};
