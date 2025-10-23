import React from "react";
import { DesktopNavbar } from "../../components/DesktopNavbar";
import { TaskInformationSection } from "./sections/TaskInformationSection";

export const TaskDesktop = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col"
      data-model-id="21155:3416"
    >
      <DesktopNavbar logoTextSrc="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------4.png" />
      <div className="flex-1 flex flex-col">
        <TaskInformationSection />
      </div>
    </div>
  );
};
