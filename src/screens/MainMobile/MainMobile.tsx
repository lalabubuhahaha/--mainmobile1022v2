import React from "react";
import { Button } from "../../components/ui/button";
import { MobileHeader } from "../../components/MobileHeader";
import { MainContentSection } from "./sections/MainContentSection";
import { SiteFooterSection } from "./sections/SiteFooterSection";

export const MainMobile = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col relative"
      data-model-id="21025:2254"
    >
      <MobileHeader logoImage="https://c.animaapp.com/mh2zjk0kOdfrND/img/---------------.png" />

      <main className="flex flex-col w-full mt-20 z-[1] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <MainContentSection />
      </main>

      <div className="mt-6">
        <SiteFooterSection />
      </div>

      <aside className="fixed top-[692px] right-0 z-[2] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <Button className="h-auto inline-flex items-center justify-center gap-2 pl-2.5 pr-[7px] py-2 bg-[#ffde55] rounded-[16px_0px_0px_16px] shadow-[0px_0px_9px_#00000026] hover:bg-[#ffde55]/90 transition-colors">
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
      </aside>
    </div>
  );
};
