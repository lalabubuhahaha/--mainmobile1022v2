import React from "react";
import { Button } from "../../../../components/ui/button";

const footerButtons = [{ label: "網站問題回饋" }, { label: "回報即時資訊" }];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-start gap-6 pt-5 pb-20 px-5 w-full bg-transparent opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:0ms]">
      <div className="flex flex-col items-start gap-3 w-full">
        <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px]">
          由若有任何問題或建議，歡迎填寫回饋表單，或協助回報即時資訊協助更新！
        </p>

        <div className="flex items-start gap-2 flex-wrap">
          {footerButtons.map((button, index) => (
            <Button
              key={index}
              className="min-w-[132px] h-12 gap-2 px-6 bg-black rounded-[20px] hover:bg-black/90 transition-colors"
            >
              <span className="font-bold text-white text-base leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] tracking-[0]">
                {button.label}
              </span>
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start gap-4 w-full">
        <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px]">
          本平台資訊由志工自發整理，資料來源包含官方公告、社群與現場回報，僅供參考。
          <br />
          實際狀況以現場公告與官方資訊為準。
        </p>

        <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[14px]">
          <span className="leading-[21px]">© </span>
          <span className="font-bold leading-[21px]">2025</span>
          <span className="leading-[21px]">
            {" "}
            超人任務資訊站. All rights reserved.
          </span>
        </p>
      </div>
    </footer>
  );
};
