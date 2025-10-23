import React from "react";
import { DesktopNavbar } from "../../components/DesktopNavbar";
import { MainContentSection } from "./sections/MainContentSection";

export const HelpDesktop = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col"
      data-model-id="21156:5843"
    >
      <DesktopNavbar logoTextSrc="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------3.png" />
      <div className="flex-1 flex flex-col">
        <MainContentSection />
      </div>
    </div>
  );
};
