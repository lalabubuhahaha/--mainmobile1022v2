import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const helpChannels = [
  {
    title: "小蜜蜂招募",
    description: "加入招募社群，協助載送物資",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "車站旁小蜜蜂招募",
    description: "災區內人力接駁，車站旁黃色車棚",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "義廚情報",
    description: "加入媒合義廚需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "游擊情報",
    description: "即時關注大群任務需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "水電超人情報",
    description: "加入媒合水電需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "重機具超人情報",
    description: "加入媒合重機具需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "門窗超人情報",
    description: "加入媒合門窗需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "按摩推拿超人情報",
    description: "加入媒合水電需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
  {
    title: "按摩推拿超人情報",
    description: "加入媒合水電需求",
    image: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
  },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="w-full max-w-[1200px] mx-auto px-4 mt-6 flex flex-col gap-6 flex-1">
      <div className="flex flex-col gap-8">
        <header className="py-5">
          <h1 className="font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] [font-style:var(--TW-heading-4-font-style)] text-left translate-y-[-1rem] animate-fade-in opacity-0">
            災民可獲取協助的管道
          </h1>
        </header>

        <div className="flex flex-col gap-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <p className="font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] [font-style:var(--TW-body-2-font-style)] text-left">
            這裡有災民可以尋求幫助的管道，會持續更新政府、民間的相關協助，整合您需要知道的資訊。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            {helpChannels.map((channel, index) => (
              <Card
                key={index}
                className="bg-white rounded-[32px] border-0 shadow-none cursor-pointer transition-transform hover:scale-[1.02]"
              >
                <CardContent className="flex items-center gap-2 p-5 h-[100px]">
                  <div
                    className="w-[68px] h-[68px] rounded-[22.67px] bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url(${channel.image})` }}
                  />

                  <div className="flex-1 flex flex-col gap-0">
                    <h3 className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6">
                      {channel.title}
                    </h3>

                    <div className="flex items-center gap-3">
                      <p className="flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-[#3d3d3d] text-sm tracking-[0] leading-[21px]">
                        {channel.description}
                      </p>

                      {index !== 8 && (
                        <ChevronRightIcon className="w-6 h-6 text-[#3d3d3d] flex-shrink-0" />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <footer className="flex flex-col md:flex-row items-start justify-between gap-6 pt-5 pb-10 border-t border-white mt-auto translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="flex flex-col gap-3">
          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] text-left">
            由若有任何問題或建議，歡迎填寫回饋表單，或協助回報即時資訊協助更新！
          </p>

          <div className="flex flex-wrap items-start gap-2">
            <Button className="h-12 min-w-[132px] bg-black text-white rounded-[20px] px-6 py-[9px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-base leading-6 hover:bg-black/90 transition-colors">
              網站問題回饋
            </Button>

            <Button className="h-12 min-w-[132px] bg-black text-white rounded-[20px] px-6 py-[9px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-base leading-6 hover:bg-black/90 transition-colors">
              回報即時資訊
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:text-right">
          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] text-left">
            本平台資訊由志工自發整理，資料來源包含官方公告、社群與現場回報，僅供參考。
            <br />
            實際狀況以現場公告與官方資訊為準。
          </p>

          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[14px] text-left">
            <span className="leading-[21px]">© </span>
            <span className="font-bold leading-[21px]">2025</span>
            <span className="leading-[21px]">
              {" "}
              超人任務資訊站. All rights reserved.
            </span>
          </p>
        </div>
      </footer>
    </section>
  );
};
