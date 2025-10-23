import React from "react";
import { Button } from "../../components/ui/button";
import { MobileHeader } from "../../components/MobileHeader";
import { FooterSection } from "./sections/FooterSection";
import { MainContentSection } from "./sections/MainContentSection";

export const TaskMobile = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col relative"
      data-model-id="21052:15429"
    >
      <MobileHeader logoImage="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------6.png" />

      <main className="flex flex-col w-full mt-20 relative z-[1]">
        <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <MainContentSection />
        </div>
      </main>

      <div className="mt-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <FooterSection />
      </div>

      <Button className="inline-flex z-[2] items-center justify-center gap-2 pl-2.5 pr-[7px] py-2 fixed top-[692px] right-0 bg-[#ffde55] rounded-[16px_0px_0px_16px] shadow-[0px_0px_9px_#00000026] hover:bg-[#ffde55]/90 transition-colors h-auto">
        <div className="relative flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[2.40px] leading-[17.6px]">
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
