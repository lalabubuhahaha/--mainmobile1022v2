import React from "react";
import { DesktopNavbar } from "../../components/DesktopNavbar";
import { ContentSection } from "./sections/ContentSection/ContentSection";

export const NewsDesktop = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col"
      data-model-id="21155:5499"
    >
      <DesktopNavbar logoTextSrc="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------1.png" />
      <div className="flex-1 flex flex-col">
        <ContentSection />
      </div>
    </div>
  );
};
