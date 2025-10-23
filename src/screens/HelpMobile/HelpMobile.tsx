import React from "react";
import { Button } from "../../components/ui/button";
import { MobileHeader } from "../../components/MobileHeader";
import { ActionSection } from "./sections/ActionSection";
import { InformationSection } from "./sections/InformationSection";

export const HelpMobile = (): JSX.Element => {
  return (
    <div
      className="bg-[#ffde55] w-full min-h-screen flex flex-col relative"
      data-model-id="21156:6286"
    >
      <MobileHeader logoImage="https://c.animaapp.com/mh2zjk0kOdfrND/img/----------------5.png" />

      <main className="flex flex-col w-full mt-20">
        <InformationSection />
      </main>

      <div className="mt-6">
        <ActionSection />
      </div>

      <Button className="inline-flex items-center justify-center gap-2 pl-2.5 pr-[7px] py-2 fixed top-[692px] right-0 z-50 bg-[#ffde55] rounded-[16px_0px_0px_16px] shadow-[0px_0px_9px_#00000026] hover:bg-[#ffde55] h-auto transition-transform hover:translate-x-[-4px]">
        <div className="flex items-center justify-center w-fit mt-[-1.00px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[2.40px] leading-[17.6px]">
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
