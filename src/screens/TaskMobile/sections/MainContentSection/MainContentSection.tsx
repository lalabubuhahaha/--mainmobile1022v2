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
    id: 1,
    title: "小蜜蜂招募",
    description: "加入招募社群，協助載送物資",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 2,
    title: "車站旁小蜜蜂招募",
    description: "災區內人力接駁，車站旁黃色車棚",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 3,
    title: "消毒超人",
    description: "加入成為消毒超人",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 4,
    title: "義廚情報",
    description: "加入媒合義廚需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 5,
    title: "游擊情報",
    description: "即時關注大群任務需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 6,
    title: "撿垃圾超人",
    description: "非常需要！原地上工！",
    imageUrl: null,
    bgColor: "#fac177",
  },
  {
    id: 7,
    title: "撿工具回車站超人",
    description: "下午非常需要！原地上工！",
    imageUrl: null,
    bgColor: "#fac177",
  },
  {
    id: 8,
    title: "水電超人情報",
    description: "加入媒合水電需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 9,
    title: "重機具超人情報",
    description: "加入媒合重機具需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 10,
    title: "門窗超人情報",
    description: "加入媒合門窗需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
  {
    id: 11,
    title: "按摩推拿超人情報",
    description: "加入媒合水電需求",
    imageUrl: "https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png",
    bgColor: null,
  },
];

export const MainContentSection = (): JSX.Element => {
  const [activeCategory, setActiveCategory] = React.useState("frontline");

  return (
    <section className="px-5 py-0 w-full flex flex-col items-start">
      <header className="h-[68px] gap-2 px-0 py-4 w-full flex items-center justify-center">
        <h1 className="flex-1 mt-[-1.00px] font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] flex items-center justify-start [font-style:var(--TW-heading-4-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
          收集任務情報
        </h1>
      </header>

      <nav className="flex items-center gap-1 px-0 py-3 w-full bg-[#ffdd5480] backdrop-blur-[15px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(15px)_brightness(100%)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        {taskCategories.map((category) => (
          <Button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`h-auto px-3 py-1.5 rounded-xl border-2 font-bold text-base leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] tracking-[0] transition-colors shadow-sm ${
              activeCategory === category.id
                ? "bg-black text-white border-black hover:bg-black/90"
                : "bg-transparent text-[#cc8c02] border-[#cc8c02] hover:bg-[#cc8c02]/10"
            }`}
          >
            {category.label}
          </Button>
        ))}
      </nav>

      <div className="flex flex-col items-start gap-2 w-full">
        {taskItems.map((task, index) => (
          <Card
            key={task.id}
            className="w-full bg-white rounded-[32px] border-0 shadow-none cursor-pointer transition-shadow translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${400 + index * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="flex h-20 px-5 py-4 items-center gap-2">
              {task.imageUrl ? (
                <div
                  className="w-12 h-12 rounded-2xl bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${task.imageUrl})` }}
                />
              ) : (
                <div
                  className="w-12 h-12 rounded-2xl"
                  style={{ backgroundColor: task.bgColor || "#fac177" }}
                />
              )}

              <div className="flex-1 flex flex-col items-start">
                <h2 className="w-full mt-[-1.00px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 flex items-center justify-start">
                  {task.title}
                </h2>

                <div className="flex items-center gap-3 w-full">
                  <p className="flex-1 font-normal text-[#3d3d3d] text-sm leading-[21px] flex items-center justify-start [font-family:'Noto_Sans_TC',Helvetica] tracking-[0]">
                    {task.description}
                  </p>

                  <ChevronRightIcon className="w-6 h-6 text-[#3d3d3d]" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
