import React from "react";
import { Button } from "../../components/ui/button";
import { MobileHeader } from "../../components/MobileHeader";
import { FooterSection } from "./sections/FooterSection";
import { MainContentSection } from "./sections/MainContentSection";

export const NewsMobile = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col relative"
      data-model-id="21095:3017"
    >
      <MobileHeader logoImage="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------2.png" />

      <div className="flex flex-col w-full mt-20 relative z-[1]">
        <MainContentSection />
      </div>

      <div className="mt-6">
        <FooterSection />
      </div>

      <Button className="inline-flex items-center justify-center gap-2 pl-2.5 pr-[7px] py-2 fixed top-[692px] right-0 z-[2] bg-[#ffde55] rounded-[16px_0px_0px_16px] shadow-[0px_0px_9px_#00000026] hover:bg-[#ffde55]/90 transition-colors h-auto">
        <div className="flex items-center w-fit mt-[-1.00px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[2.40px] leading-[17.6px] relative justify-center">
          我即
          <br />
          要時
          <br />
          回資
          <br />
          報訊
        </div>
      </Button>
    </div>
  );
};
