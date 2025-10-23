import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const taskCategories = [
  { id: "frontline", label: "前線支援", active: true },
  { id: "professional", label: "專業支援", active: false },
];

const taskItems = [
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

export const TaskInformationSection = (): JSX.Element => {
  const [activeCategory, setActiveCategory] = React.useState("frontline");

  return (
    <section className="flex flex-col items-start w-full max-w-[1200px] mx-auto px-4 mt-6 flex-1 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
      <header className="w-full mb-5">
        <h2 className="font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] [font-style:var(--TW-heading-4-font-style)] text-left py-5">
          收集任務情報
        </h2>

        <div className="flex items-center gap-1 px-0 py-3 bg-[#ffdd5480] backdrop-blur-[15px] rounded-lg">
          {taskCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`h-auto px-3 py-1.5 rounded-xl border-2 transition-colors shadow-sm ${
                activeCategory === category.id
                  ? "bg-black text-white border-black hover:bg-black/90"
                  : "bg-transparent text-[#cc8c02] border-[#cc8c02] hover:bg-[#cc8c02]/10"
              }`}
            >
              <span className="font-bold text-base leading-6 [font-family:'Noto_Sans_TC',Helvetica]">
                {category.label}
              </span>
            </Button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 w-full mb-8">
        {taskItems.map((task, index) => (
          <Card
            key={index}
            className="bg-white rounded-[32px] border-0 shadow-none transition-shadow cursor-pointer"
          >
            <CardContent className="flex items-center gap-2 p-5 h-[100px]">
              <div
                className="w-[68px] h-[68px] rounded-[22.67px] bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url(${task.image})` }}
              />

              <div className="flex-1 flex flex-col items-start min-w-0">
                <h3 className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base leading-6 w-full text-left">
                  {task.title}
                </h3>

                <div className="flex items-center gap-3 w-full">
                  <p className="flex-1 font-normal text-[#3d3d3d] text-sm leading-[21px] [font-family:'Noto_Sans_TC',Helvetica] truncate">
                    {task.description}
                  </p>

                  <ChevronRightIcon className="w-6 h-6 flex-shrink-0 text-[#3d3d3d]" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <footer className="flex flex-col lg:flex-row items-start justify-between gap-6 pt-5 pb-10 w-full border-t border-white mt-auto">
        <div className="flex flex-col items-start gap-3">
          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm leading-[21px]">
            由若有任何問題或建議，歡迎填寫回饋表單，或協助回報即時資訊協助更新！
          </p>

          <div className="flex items-start gap-2">
            <Button className="h-auto min-w-[132px] px-6 pt-[9px] pb-[11px] bg-black text-white rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="font-bold text-base leading-6 [font-family:'Noto_Sans_TC',Helvetica]">
                網站問題回饋
              </span>
            </Button>

            <Button className="h-auto min-w-[132px] px-6 pt-[9px] pb-[11px] bg-black text-white rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="font-bold text-base leading-6 [font-family:'Noto_Sans_TC',Helvetica]">
                回報即時資訊
              </span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-4 flex-1">
          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-left lg:text-right leading-[21px]">
            本平台資訊由志工自發整理，資料來源包含官方公告、社群與現場回報，僅供參考。
            <br />
            實際狀況以現場公告與官方資訊為準。
          </p>

          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-left lg:text-right leading-[21px]">
            <span>© </span>
            <span className="font-bold">2025</span>
            <span> 超人任務資訊站. All rights reserved.</span>
          </p>
        </div>
      </footer>
    </section>
  );
};
