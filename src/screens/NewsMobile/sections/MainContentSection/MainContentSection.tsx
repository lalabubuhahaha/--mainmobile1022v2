import { ChevronRightIcon } from "lucide-react";
import React from "react";

const todayNewsItems = [
  { text: "佛祖街22號禁止進入⛔", time: "10/22  22:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  15:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  04:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/22  02:56" },
];

const yesterdayNewsItems = [
  { text: "佛祖街22號禁止進入⛔", time: "10/21  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  17:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  15:56" },
];

const disasterNewsItems = [
  { text: "佛祖街22號禁止進入⛔", time: "10/21  20:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  17:56" },
  { text: "佛祖街22號禁止進入⛔", time: "10/21  15:56" },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-start w-full">
      <header className="h-[68px] gap-2 px-5 py-4 w-full flex items-center justify-center">
        <h1 className="flex-1 font-TW-heading-4 font-[number:var(--TW-heading-4-font-weight)] text-black text-[length:var(--TW-heading-4-font-size)] tracking-[var(--TW-heading-4-letter-spacing)] leading-[var(--TW-heading-4-line-height)] flex items-center justify-start [font-style:var(--TW-heading-4-font-style)]">
          即時快訊
        </h1>
      </header>

      <div className="p-5 bg-white rounded-[24px_24px_32px_32px] flex flex-col items-start gap-8 w-full">
        <div className="flex flex-col items-start gap-8 w-full">
          <div className="flex flex-col items-start gap-2 w-full">
            <h2 className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 justify-start">
              今日 10/22
            </h2>

            {todayNewsItems.map((item, index) => (
              <div
                key={`today-${index}`}
                className="flex items-center justify-between px-0 py-4 w-full border-b [border-bottom-style:solid] border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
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

            {yesterdayNewsItems.map((item, index) => (
              <div
                key={`yesterday-${index}`}
                className="flex items-center justify-between px-0 py-4 w-full border-b [border-bottom-style:solid] border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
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

        <div className="flex flex-col items-start gap-8 w-full">
          <div className="flex flex-col items-start gap-2 w-full">
            <h2 className="flex items-center w-full [font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base tracking-[0] leading-6 justify-start">
              災區相關訊息
            </h2>

            {disasterNewsItems.map((item, index) => (
              <div
                key={`disaster-${index}`}
                className="flex items-center justify-between px-0 py-4 w-full border-b [border-bottom-style:solid] border-[#fbf590] cursor-pointer hover:bg-gray-50 transition-colors"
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

          <footer className="flex flex-col items-start gap-12 px-0 py-4 w-full">
              <p className="flex items-center w-full font-TW-body-2 font-[number:var(--TW-body-2-font-weight)] text-black text-[length:var(--TW-body-2-font-size)] tracking-[var(--TW-body-2-letter-spacing)] leading-[var(--TW-body-2-line-height)] justify-start [font-style:var(--TW-body-2-font-style)]">
              *會清除48小時前的資訊，僅保留必要資訊
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
};
