import { ChevronRightIcon } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Popup } from "../../../../components/Popup";
import { PopupList } from "../../../../components/Popup";

const newsItems = [
  {
    text: "佛祖街22號禁止進入⛔",
    time: "10/22  22:56",
  },
  {
    text: "缺冰塊！！",
    time: "10/22  17:32",
  },
  {
    text: "10/18-21 光復鄉只出不進",
    time: "10/22  10:22",
  },
];

const preparationItems = [
  {
    tag: "保險",
    content: "免費加保志工保險",
  },
  {
    tag: "雨鞋",
    content: "自備或縣府糖廠大倉問問看(請帶回家)、防穿刺鞋墊",
  },
  {
    tag: "工具",
    content: "依需求自備",
  },
  {
    tag: "防護",
    content: "護目鏡(防沙塵)、口罩、手套、長褲長袖、帽子、厚襪子",
  },
];

const lifeInfoItems = [
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---line.svg",
    label: "志工社群",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---lunchbox.svg",
    label: "飲食/便當",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---mach-1.svg",
    label: "物資媒合",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---hospital.svg",
    label: "醫療",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---bus.svg",
    label: "交通",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---house.svg",
    label: "住宿",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---forbit.svg",
    label: "管制路段",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---emergency.svg",
    label: "避難路線",
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/frame-1003662.svg",
    label: "官方臉書",
  },
];

export const MainContentSection = (): JSX.Element => {
  const [showPopup, setShowPopup] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);

  return (
    <section className="flex flex-col w-full">
      <div className="flex flex-col gap-6 p-5">
        <img
          className="w-full h-[86px] object-cover rounded-[32px] translate-y-[-1rem] animate-fade-in opacity-0"
          alt="Banner"
          src="https://c.animaapp.com/mh2zjk0kOdfrND/img/banner.svg"
        />

        <div className="flex flex-col gap-3 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <h2 className="text-base leading-6 text-left [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
            即時快訊
          </h2>

          <div className="flex flex-col gap-1">
            {newsItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 pb-1 border-b border-[#fbf590]"
              >
                <p className="flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm leading-[21px]">
                  {item.text}
                </p>
                <time className="w-[75px] [font-family:'outfit-Medium',Helvetica] font-medium text-black text-sm leading-[21px]">
                  {item.time}
                </time>
              </div>
            ))}
          </div>

          <div className="flex justify-end w-full">
            <Button className="h-8 px-5 pt-1 pb-2 bg-black rounded-[20px] hover:bg-black/90 transition-colors w-auto">
              <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-white text-base leading-6">
                more
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 p-5 bg-white rounded-[0px_64px_32px_32px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="flex flex-col gap-3">
          <h2 className="text-base leading-6 text-left [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
            任務資訊 &amp; 行前準備
          </h2>

          <div className="flex flex-col gap-3">
            <Card className="bg-[#f7f7f7] rounded-[24px_48px_24px_24px] border-0 shadow-none">
              <CardContent className="flex flex-col gap-4 p-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-base leading-6 text-left [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
                    現場已無志工分配處
                  </h3>
                </div>

                <div className="flex flex-col gap-1">
                  <p className="text-sm leading-[21px] [font-family:'Noto_Sans_TC',Helvetica] font-normal text-[#3d3d3d]">
                    線上游擊任務
                  </p>

                  <div className="flex gap-2">
                    <Button 
                      className="h-12 min-w-[132px] px-4 bg-[#fcdbac] hover:bg-[#fcdbac]/90 rounded-[20px] transition-colors shadow-none"
                      asChild
                    >
                      <a href="https://gf250923.org/volunteer-register" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-[#bf4b0f] text-base leading-6">
                          志工媒合平台
                        </span>
                        <div className="w-6 h-6 rounded-full bg-[#F5821F] flex items-center justify-center flex-shrink-0">
                          <img
                            className="w-4 h-4"
                            alt="Icon line right"
                            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDdMMTUgMTJMMTAgMTciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg=="
                          />
                        </div>
                      </a>
                    </Button>

                    <Button 
                      className="h-12 min-w-[132px] px-4 bg-[#fff289] hover:bg-[#fff289]/90 rounded-[20px] transition-colors shadow-none"
                      asChild
                    >
                      <Link to="/task" className="flex items-center gap-2">
                        <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-[#864e0d] text-base leading-6">
                          收集任務情報
                        </span>
                        <div className="w-6 h-6 rounded-full bg-[#EDB505] flex items-center justify-center flex-shrink-0">
                          <img
                            className="w-4 h-4"
                            alt="Icon line right"
                            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEwIDdMMTUgMTJMMTAgMTciIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPg=="
                          />
                        </div>
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col">
              {preparationItems.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 py-3 pr-2 border-b border-[#f7f7f7] hover:bg-gray-50 transition-colors"
                >
                  <div className="inline-flex items-center pr-1.5 pb-0.5 bg-[#ffde55] rounded-lg">
                    <img
                      className="w-6 h-6"
                      alt="Icon line task"
                      src="https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---24px---line--task-line.svg"
                    />
                    <span className="text-sm leading-[21px] [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
                      {item.tag}
                    </span>
                  </div>

                  <p className="flex-1 text-left [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-base leading-6">
                    {item.tag === "保險" && (
                      <>
                        <span className="font-bold">免費</span>
                        <span>加保志工保險</span>
                      </>
                    )}
                    {item.tag === "雨鞋" && (
                      <>
                        <span>自備或縣府糖廠大倉問問看</span>
                        <span className="text-sm leading-[21px]">
                          (請帶回家) 、
                        </span>
                        <span className="font-bold">防穿刺鞋墊</span>
                      </>
                    )}
                    {item.tag === "工具" && <span>依需求自備</span>}
                    {item.tag === "防護" && (
                      <>
                        <span className="font-bold">護目鏡</span>
                        <span className="text-sm leading-[21px]">(防沙塵)</span>
                        <span>、</span>
                        <span className="font-bold">口罩</span>
                        <span>、</span>
                        <span className="font-bold">手套、</span>
                        <span>長褲長袖、帽子、厚襪子</span>
                      </>
                    )}
                  </p>

                  {item.tag === "保險" && (
                    <ChevronRightIcon className="w-6 h-6" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-base leading-6 text-left [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
            生活資訊
          </h2>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {lifeInfoItems.slice(0, 3).map((item, index) => (
                <button
                  key={index}
                  className="flex-1 flex flex-col items-center gap-1 px-3 py-4 bg-white rounded-3xl shadow-button transition-shadow"
                  onClick={() => {
                    if (item.label === "志工社群") {
                      setShowPopup(true);
                    }
                  }}
                >
                  <img className="w-8 h-8" alt={item.label} src={item.icon} />
                  <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base leading-6 text-left whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {lifeInfoItems.slice(3, 6).map((item, index) => (
                <button
                  key={index}
                  className="flex-1 flex flex-col items-center gap-1 px-3 py-4 bg-white rounded-3xl shadow-button transition-shadow"
                  onClick={() => {
                    // Add specific popup logic for these items if needed
                  }}
                >
                  <img className="w-8 h-8" alt={item.label} src={item.icon} />
                  <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base leading-6 text-left whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {lifeInfoItems.slice(6, 9).map((item, index) => (
                <button
                  key={index}
                  className="flex-1 flex flex-col items-center gap-1 px-3 py-4 bg-white rounded-3xl shadow-button transition-shadow"
                  onClick={() => {
                    if (item.label === "管制路段") {
                      setShowImagePopup(true);
                    }
                  }}
                >
                  {item.label === "官方臉書" ? (
                    <div className="relative w-8 h-8">
                      <img
                        className="absolute top-px left-px w-[29px] h-[29px]"
                        alt={item.label}
                        src={item.icon}
                      />
                    </div>
                  ) : (
                    <img className="w-8 h-8" alt={item.label} src={item.icon} />
                  )}
                  <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base leading-6 text-left whitespace-nowrap">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* List Popup */}
        {showPopup && (
          <Popup
            mode="list"
            title="志工社群"
            timestamp="10/22 22:30"
            onClose={() => setShowPopup(false)}
          >
            <PopupList
              variant="yellow"
              title="官方 LINE 社群"
              subtitle="車頭有「免費接駁紅布條」"
            />
            <PopupList
              variant="white"
              title="民間 LINE 社群"
              subtitle="車頭有「免費接駁紅布條」"
            />
            <PopupList
              variant="green"
              title="慈濟 LINE 社群"
              subtitle="車頭有「免費接駁紅布條」"
            />
            <PopupList
              variant="red"
              title="加入行政院 LINE 社群"
              subtitle="車頭有「免費接駁紅布條」"
            />
            <PopupList
              variant="route"
              title="太巴塱-莉莉阿嬤義廚"
              subtitle="10/20-10/27 僅提供午餐"
              phone="0987798032"
              address="東富村富田街37巷5號"
            />
          </Popup>
        )}

        {/* Image Popup */}
        {showImagePopup && (
          <Popup
            mode="image"
            onClose={() => setShowImagePopup(false)}
            showNavigation={true}
            onPrevious={() => console.log("Previous image")}
            onNext={() => console.log("Next image")}
          >
            <img
              src="https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png"
              alt="管制路段資訊"
              className="w-full h-auto rounded-2xl"
            />
          </Popup>
        )}

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <h2 className="text-base leading-6 [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black">
              志工常見QA
            </h2>

            <Card className="bg-yellow-50 rounded-3xl border-0 shadow-none">
              <CardContent className="flex flex-col gap-3 p-5">
                <div className="flex flex-col gap-1 pb-2">
                  <div className="flex items-center gap-[9px]">
                    <span className="[font-family:'outfit-Bold',Helvetica] font-bold text-black text-base leading-6">
                      Ｑ
                    </span>
                    <p className="flex-1 font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] [font-style:var(--TW-body-2-font-style)]">
                      我預計10/xx前往花蓮，10 /xx 有沒有需要人幫忙？
                    </p>
                  </div>

                  <div className="flex items-center gap-[9px]">
                    <span className="[font-family:'outfit-Bold',Helvetica] font-bold text-black text-base leading-6">
                      Ａ
                    </span>
                    <p className="flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-base leading-6">
                      <span className="text-black">災區狀況變化較為迅速，</span>
                      <span className="font-bold text-[#dc3545]">
                        建議前1-2天
                      </span>
                      <span className="text-black">確認需求後再出發。</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-yellow-50 rounded-3xl border-0 shadow-none">
            <CardContent className="flex flex-col gap-3 p-5">
              <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-base leading-6">
                <span>這裡以志工需求為中心，希望能協助志工</span>
                <span className="font-bold">整合並分類相關內容</span>
                <span>，讓大家能更快速地找到所需資訊。</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
