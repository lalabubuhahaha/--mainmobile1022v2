import { ChevronRightIcon } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Popup } from "../../../../components/Popup";
import { PopupList } from "../../../../components/Popup";

const newsItems = [
  { text: "佛祖街22號禁止進入⛔", time: "10/22  22:56" },
  { text: "缺冰塊！！", time: "10/22  17:32" },
  { text: "10/18-21 光復鄉只出不進", time: "10/22  10:22" },
  { text: "10/18-21 光復鄉只出不進", time: "10/22  10:22" },
  { text: "10/18-21 光復鄉只出不進", time: "10/22  10:22" },
];

const preparationItems = [
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---24px---line--task-line.svg",
    label: "保險",
    badge: "更新",
    content: (
      <>
        <span className="font-bold">免費</span>
        <span>加保志工保險</span>
      </>
    ),
    hasArrow: true,
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---24px---line--task-line.svg",
    label: "雨鞋",
    content: (
      <>
        <span>自備或縣府糖廠大倉問問看</span>
        <span className="text-sm leading-[21px]">(請帶回家) 、</span>
        <span className="font-bold">防穿刺鞋墊</span>
      </>
    ),
    hasArrow: false,
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---24px---line--task-line.svg",
    label: "工具",
    content: "依需求自備",
    hasArrow: false,
  },
  {
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---24px---line--task-line.svg",
    label: "防護",
    content: (
      <>
        <span className="font-bold">護目鏡</span>
        <span className="text-sm leading-[21px]">(防沙塵)</span>
        <span>、</span>
        <span className="font-bold">口罩</span>
        <span>、</span>
        <span className="font-bold">手套、</span>
        <span>長褲長袖、帽子、厚襪子</span>
      </>
    ),
    hasArrow: false,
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
    icon: "https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---mach.svg",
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

export const TaskInformationSection = (): JSX.Element => {
  const [showPopup, setShowPopup] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);

  return (
    <section className="flex z-[1] mt-6 w-full max-w-[1200px] mx-auto px-4 relative flex-col items-start gap-6 flex-1 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms]">
      <div className="gap-4 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex items-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
          <img
            className="relative flex-1 h-[271px] object-cover rounded-[40px]"
            alt="Banner"
            src="https://c.animaapp.com/mh2zjk0kOdfrND/img/banner-1.svg"
          />

          <Card className="flex flex-col w-[389px] h-[271px] items-end gap-3 p-6 bg-[#fdd327] rounded-[40px] border-0 shadow-none">
            <CardContent className="p-0 w-full h-full flex flex-col gap-3">
                  <div className="flex-1 self-stretch text-base leading-6 whitespace-nowrap relative flex items-center justify-start [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black tracking-[0]">
                即時快訊
              </div>

              <div className="flex-col items-start gap-1 flex relative self-stretch w-full flex-[0_0_auto]">
                {newsItems.map((item, index) => (
                  <div
                    key={index}
                    className="items-center gap-3 pt-0 pb-1 px-0 border-b [border-bottom-style:solid] border-[#fbf590] flex relative self-stretch w-full flex-[0_0_auto]"
                  >
                    <div className="relative flex items-center justify-start flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px]">
                      {item.text.includes("10/18-21") ? (
                        <>
                          <span className="[font-family:'Outfit',Helvetica] font-medium leading-[21px]">
                            10/18-21{" "}
                          </span>
                          <span className="[font-family:'Noto_Sans_TC',Helvetica] leading-[21px]">
                            光復鄉只出不進
                          </span>
                        </>
                      ) : (
                        item.text
                      )}
                    </div>

                    <div className="relative flex items-center justify-center w-[75px] [font-family:'outfit-Medium',Helvetica] font-medium text-black text-sm tracking-[0] leading-[21px]">
                      {item.time}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end w-full">
                <Button className="px-5 pt-1 pb-2 bg-black h-8 gap-2 rounded-[20px] hover:bg-black/90 transition-colors w-auto">
                  <span className="font-bold text-white leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
                    more
                  </span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="gap-10 p-8 w-full bg-[rgba(255,255,255,0.6)] rounded-[40px] border-0 shadow-none">
          <CardContent className="p-0 flex items-stretch gap-10">
            <div className="flex-col gap-3 flex-1 flex items-start relative min-h-0">
              <h2 className="relative flex items-center justify-start self-stretch [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6">
                任務資訊 &amp; 行前準備
              </h2>

              <div className="gap-3 flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                <Card className="flex flex-col items-end justify-end gap-4 p-4 relative self-stretch w-full flex-[0_0_auto] bg-[rgba(255,255,255,0.6)] rounded-[24px_48px_24px_24px] border-0 shadow-none">
                  <CardContent className="p-0 w-full flex flex-col gap-4">
                    <div className="flex flex-col items-start gap-1 relative self-stretch w-full flex-[0_0_auto]">
                      <h3 className="relative flex items-center justify-start self-stretch [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6">
                        現場已無志工分配處
                      </h3>
                    </div>

                    <div className="flex flex-col items-end gap-1 relative self-stretch w-full flex-[0_0_auto]">
                      <p className="relative flex items-center justify-start self-stretch h-6 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-[#3d3d3d] text-sm tracking-[0] leading-[21px] whitespace-nowrap">
                        線上游擊任務
                      </p>

                      <div className="flex items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                        <Button 
                          className="pl-4 pr-3 pt-[9px] pb-[11px] bg-[#fcdbac] h-12 gap-2 rounded-[20px] hover:bg-[#fcdbac]/90 transition-colors shadow-none w-auto"
                          asChild
                        >
                          <a href="https://gf250923.org/volunteer-register" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <span className="font-bold text-[#bf4b0f] leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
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
                          className="h-12 gap-2 pl-4 pr-3 pt-[9px] pb-[11px] bg-[#fff289] rounded-[20px] hover:bg-[#fff289]/90 transition-colors shadow-none"
                          asChild
                        >
                          <Link to="/task" className="flex items-center gap-2">
                            <span className="font-bold text-[#864e0d] leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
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

                <div className="flex flex-col items-start relative self-stretch w-full flex-[0_0_auto]">
                  {preparationItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 pl-0 pr-2 py-3 border-b border-[#f7f7f7] w-full cursor-pointer hover:bg-[#f7f7f7]/50 transition-colors"
                    >
                      <div className="inline-flex items-center pl-0 pr-1.5 pt-0 pb-0.5 bg-[#ffde55] rounded-lg flex-shrink-0">
                        <img className="w-6 h-6" alt="Icon" src={item.icon} />
                        <span className="text-sm leading-[21px] whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black tracking-[0]">
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 flex-1 min-w-0">
                        {item.badge && (
                          <Badge className="h-4 px-1 bg-[#dc3545] rounded hover:bg-[#dc3545] flex-shrink-0">
                            <span className="[font-family:'outfit-Bold',Helvetica] font-bold text-white text-xs tracking-[0] leading-[18px] whitespace-nowrap">
                              {item.badge}
                            </span>
                          </Badge>
                        )}
                        <div className="flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-base tracking-[0] leading-6 text-left">
                          {item.content}
                        </div>
                      </div>

                      {item.hasArrow && (
                        <ChevronRightIcon className="w-6 h-6 text-black flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 flex-1 items-start relative self-stretch">
              <h2 className="self-stretch text-base leading-6 relative flex items-center justify-start [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black tracking-[0] flex-shrink-0">
                生活資訊
              </h2>

              <div className="flex flex-col gap-2 flex-1 self-stretch w-full">
                {[0, 1, 2].map((rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex gap-2 flex-1 w-full"
                  >
                    {lifeInfoItems
                      .slice(rowIndex * 3, rowIndex * 3 + 3)
                      .map((item, colIndex) => (
                        <Card
                          key={colIndex}
                          className="flex flex-col items-center justify-center gap-1 px-3 py-4 flex-1 bg-white rounded-3xl border-0 cursor-pointer shadow-button transition-shadow"
                          onClick={() => {
                            if (item.label === "志工社群") {
                              setShowPopup(true);
                            } else if (item.label === "管制路段") {
                              setShowImagePopup(true);
                            }
                          }}
                        >
                          <CardContent className="p-0 flex flex-col items-center gap-1">
                            <img
                              className="w-8 h-8"
                              alt="Icon"
                              src={item.icon}
                            />
                            <span className="font-bold text-black text-left leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
                              {item.label}
                            </span>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-col items-start gap-4 flex-1 flex relative self-stretch">
              <div className="flex flex-col items-start gap-3 relative flex-1 self-stretch w-full">
                <h2 className="items-center justify-start [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 flex relative self-stretch">
                  志工常見QA
                </h2>

                <div className="flex flex-col items-start gap-4 relative flex-1 self-stretch w-full">
                  <Card className="flex-col items-start gap-3 px-4 py-5 flex-1 w-full bg-yellow-50 rounded-3xl flex relative self-stretch border-0 shadow-none">
                    <CardContent className="p-0 w-full">
                      <div className="flex-col items-start gap-1 pt-0 pb-2 px-0 w-full flex-[0_0_auto] flex relative self-stretch">
                        <div className="items-center gap-[9px] w-full flex-[0_0_auto] flex relative self-stretch">
                          <span className="relative flex items-center justify-start w-fit [font-family:'outfit-Bold',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap">
                            Ｑ
                          </span>
                          <p className="relative flex items-center justify-start flex-1 font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] [font-style:var(--TW-body-2-font-style)]">
                            我預計10/xx前往花蓮，10 /xx 有沒有需要人幫忙？
                          </p>
                        </div>

                        <div className="flex items-start gap-[9px] w-full">
                          <span className="[font-family:'outfit-Bold',Helvetica] font-bold text-black text-base tracking-[0] leading-6 whitespace-nowrap flex-shrink-0">
                            Ａ
                          </span>
                          <p className="flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-base tracking-[0] leading-6">
                            災區狀況變化較為迅速，<span className="font-bold text-[#dc3545]">建議前1-2天</span>確認需求後再出發。
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="flex flex-col items-end gap-3 px-4 py-5 relative self-stretch w-full flex-[0_0_auto] bg-yellow-50 rounded-3xl border-0 shadow-none">
                <CardContent className="p-0 w-full">
                  <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-base tracking-[0] leading-6 text-left">
                    這裡以志工需求為中心，希望能協助志工
                    <span className="font-bold">整合並分類相關內容</span>
                    ，讓大家能更快速地找到所需資訊。
                  </p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="flex items-start justify-between pt-5 pb-10 px-0 relative self-stretch w-full flex-[0_0_auto] bg-transparent border-t [border-top-style:solid] border-white mt-auto">
        <div className="inline-flex flex-col items-start gap-3 relative flex-[0_0_auto]">
          <p className="relative flex items-center justify-start w-fit [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] whitespace-nowrap">
            由若有任何問題或建議，歡迎填寫回饋表單，或協助回報即時資訊協助更新！
          </p>

          <div className="inline-flex items-start justify-end gap-2 relative flex-[0_0_auto]">
            <Button className="pt-[9px] pb-[11px] px-6 bg-black min-w-[132px] h-12 gap-2 rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="font-bold text-white leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
                網站問題回饋
              </span>
            </Button>

            <Button className="pt-[9px] pb-[11px] px-6 bg-black min-w-[132px] h-12 gap-2 rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="font-bold text-white leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
                回報即時資訊
              </span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 relative flex-1">
          <p className="relative flex items-center justify-end self-stretch [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-right tracking-[0] leading-[21px]">
            本平台資訊由志工自發整理，資料來源包含官方公告、社群與現場回報，僅供參考。
            <br />
            實際狀況以現場公告與官方資訊為準。
          </p>

          <p className="relative flex items-center justify-end self-stretch [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-right tracking-[0] leading-[21px]">
            © <span className="font-bold">2025</span> 超人任務資訊站. All rights
            reserved.
          </p>
        </div>
      </footer>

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
    </section>
  );
};
