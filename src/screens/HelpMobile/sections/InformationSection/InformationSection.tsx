import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const assistanceChannels = [
  {
    id: 1,
    title: "小蜜蜂招募",
    description: "加入招募社群，協助載送物資",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 2,
    title: "車站旁小蜜蜂招募",
    description: "災區內人力接駁，車站旁黃色車棚",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 3,
    title: "消毒超人",
    description: "加入成為消毒超人",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 4,
    title: "義廚情報",
    description: "加入媒合義廚需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 5,
    title: "游擊情報",
    description: "即時關注大群任務需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 6,
    title: "撿垃圾超人",
    description: "非常需要！原地上工！",
    iconBg: "#fac177",
  },
  {
    id: 7,
    title: "撿工具回車站超人",
    description: "下午非常需要！原地上工！",
    iconBg: "#fac177",
  },
  {
    id: 8,
    title: "水電超人情報",
    description: "加入媒合水電需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 9,
    title: "重機具超人情報",
    description: "加入媒合重機具需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 10,
    title: "門窗超人情報",
    description: "加入媒合門窗需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
  {
    id: 11,
    title: "按摩推拿超人情報",
    description: "加入媒合水電需求",
    iconBg:
      "url(https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png) 50% 50% / cover",
  },
];

export const InformationSection = (): JSX.Element => {
  return (
    <section className="px-5 py-0 w-full flex flex-col items-start">
      <header className="h-[68px] gap-2 px-0 py-4 w-full flex items-center justify-center">
        <h2 className="flex-1 font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] flex items-center justify-start [font-style:var(--TW-heading-4-font-style)]">
          災民可獲取協助的管道
        </h2>
      </header>

      <div className="justify-center px-0 py-3 w-full flex items-center gap-2">
        <p className="flex-1 font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] flex items-center justify-start [font-style:var(--TW-body-2-font-style)]">
          這裡有災民可以尋求幫助的管道，會持續更新政府、民間的相關協助，整合您需要知道的資訊。
        </p>
      </div>

      <div className="flex flex-col items-start gap-2 w-full">
        {assistanceChannels.map((channel) => (
          <Card
            key={channel.id}
            className="w-full bg-white rounded-[32px] border-0 shadow-none cursor-pointer transition-transform hover:scale-[1.02]"
          >
            <CardContent className="h-20 px-5 py-4 flex items-center gap-2">
              <div
                className="w-12 h-12 rounded-2xl flex-shrink-0"
                style={{ background: channel.iconBg }}
              />

              <div className="flex-1 flex flex-col items-start">
                <h3 className="w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 flex items-center justify-start">
                  {channel.title}
                </h3>

                <div className="flex items-center gap-3 w-full">
                  <p className="flex-1 font-normal text-[#3d3d3d] text-sm leading-[21px] flex items-center justify-start [font-family:'Noto_Sans_TC',Helvetica] tracking-[0]">
                    {channel.description}
                  </p>

                  <ChevronRightIcon className="w-6 h-6 flex-shrink-0 text-[#3d3d3d]" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
