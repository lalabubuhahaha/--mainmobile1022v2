import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";

const todayNews = [
  { text: "佛祖街22號禁止進入⛔", time: "10/22  22:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  15:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  04:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  02:56" },
];

const yesterdayNews = [
  { text: "佛祖街22號禁止進入⛔", time: "10/21  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  17:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  15:56" },
];

const disasterNews = [
  { text: "佛祖街22號禁止進入⛔", time: "10/21  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  17:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  15:56" },
];

export const ContentSection = (): JSX.Element => {
  return (
    <section className="flex z-[1] mt-6 w-full max-w-[1200px] mx-auto px-4 flex-col items-start gap-6 flex-1 translate-y-[-1rem] animate-fade-in opacity-0">
      <div className="flex flex-col items-start w-full">
        <header className="w-full py-5">
          <h1 className="flex items-center justify-start w-full h-9 font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] [font-style:var(--TW-heading-4-font-style)]">
            即時快訊
          </h1>
        </header>

        <Card className="w-full bg-white rounded-[40px] border-0 shadow-none">
          <CardContent className="flex items-start gap-20 p-10">
            <div className="flex flex-col items-start gap-8 flex-1">
              <div className="flex flex-col items-start gap-2 w-full">
                <h2 className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 justify-start">
                  今日 10/22
                </h2>

                {todayNews.map((item, index) => (
                  <div
                    key={`today-${index}`}
                    className="flex items-center justify-between px-0 py-4 w-full border-b border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.text}
                    </div>

                    <div className="flex items-center justify-start w-20 [font-family:'outfit-Medium',Helvetica] font-medium text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.time}
                    </div>

                    <ChevronRightIcon className="w-6 h-6 text-black" />
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-2 w-full">
                <h2 className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 justify-start">
                  10/21
                </h2>

                {yesterdayNews.map((item, index) => (
                  <div
                    key={`yesterday-${index}`}
                    className="flex items-center justify-between px-0 py-4 w-full border-b border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.text}
                    </div>

                    <div className="flex items-center justify-start w-20 [font-family:'outfit-Medium',Helvetica] font-medium text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.time}
                    </div>

                    <ChevronRightIcon className="w-6 h-6 text-black" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start justify-between flex-1 self-stretch">
              <div className="flex flex-col items-start gap-2 w-full">
                <h2 className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 justify-start">
                  災區相關訊息
                </h2>

                {disasterNews.map((item, index) => (
                  <div
                    key={`disaster-${index}`}
                    className="flex items-center justify-between px-0 py-4 w-full border-b border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.text}
                    </div>

                    <div className="flex items-center justify-start w-20 [font-family:'outfit-Medium',Helvetica] font-medium text-black text-sm tracking-[0] leading-[21px] text-left">
                      {item.time}
                    </div>

                    <ChevronRightIcon className="w-6 h-6 text-black" />
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-12 px-0 py-4 w-full">
                <p className="flex items-center w-full font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] justify-start [font-style:var(--TW-body-2-font-style)]">
                  *會清除48小時前的資訊，僅保留必要資訊
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <footer className="flex items-start justify-between pt-5 pb-10 px-0 w-full bg-transparent border-t border-white mt-auto">
        <div className="inline-flex flex-col items-start gap-3">
          <p className="flex items-center w-fit [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm tracking-[0] leading-[21px] whitespace-nowrap justify-start">
            由若有任何問題或建議，歡迎填寫回饋表單，或協助回報即時資訊協助更新！
          </p>

          <div className="inline-flex items-start justify-end gap-2">
            <Button className="min-w-[132px] h-auto items-center justify-center gap-2 pt-[9px] pb-[11px] px-6 bg-black rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="text-white [font-family:'Noto_Sans_TC',Helvetica] font-bold text-base tracking-[0] leading-6 whitespace-nowrap">
                網站問題回饋
              </span>
            </Button>

            <Button className="min-w-[132px] h-auto items-center justify-center gap-2 pt-[9px] pb-[11px] px-6 bg-black rounded-[20px] hover:bg-black/90 transition-colors">
              <span className="text-white [font-family:'Noto_Sans_TC',Helvetica] font-bold text-base tracking-[0] leading-6 whitespace-nowrap">
                回報即時資訊
              </span>
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-start gap-4 flex-1">
          <p className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-right tracking-[0] leading-[21px] justify-end">
            本平台資訊由志工自發整理，資料來源包含官方公告、社群與現場回報，僅供參考。
            <br />
            實際狀況以現場公告與官方資訊為準。
          </p>

          <p className="flex items-center justify-end w-full [font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm text-right tracking-[0] leading-[14px]">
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
