import { ExternalLinkIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

interface DesktopNavbarProps {
  logoTextSrc: string;
}

const navigationItems = [
  {
    label: "我是災民",
    to: "/help",
    hasExternalIcon: false,
    isExternal: false,
  },
  {
    label: "收集任務情報",
    to: "/task",
    hasExternalIcon: false,
    isExternal: false,
  },
  {
    label: "即時快訊",
    to: "/news",
    hasExternalIcon: false,
    isExternal: false,
  },
  {
    label: "志工媒合平台",
    to: "https://gf250923.org/volunteer-register",
    hasExternalIcon: true,
    isExternal: true,
  },
  {
    label: "物資媒合小蜜蜂",
    to: "https://gf-bee.ngrok.app/available",
    hasExternalIcon: true,
    isExternal: true,
  },
];

export const DesktopNavbar = ({ logoTextSrc }: DesktopNavbarProps): JSX.Element => {
  return (
    <header className="flex z-[2] w-full items-center justify-between p-5 bg-[#ffdd54b2] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] translate-y-[-1rem] animate-fade-in opacity-0">
      <Link className="flex w-[155px] items-end gap-2" to="/main">
        <img
          className="w-5 h-10"
          alt="Logo icon"
          src="https://c.animaapp.com/mh2zjk0kOdfrND/img/------1.svg"
        />

        <img
          className="w-[126.85px] h-[34.25px]"
          alt="Logo text"
          src={logoTextSrc}
        />
      </Link>

      <nav className="inline-flex items-center gap-0">
        {navigationItems.map((item, index) => {
          const content = (
            <>
              <span className="font-bold text-black leading-6 whitespace-nowrap [font-family:'Noto_Sans_TC',Helvetica] text-base tracking-[0]">
                {item.label}
              </span>
              {item.hasExternalIcon && <ExternalLinkIcon className="w-6 h-6" />}
            </>
          );

          if (item.isExternal && item.to) {
            return (
              <Button
                key={index}
                asChild
                variant="ghost"
                className="h-auto pt-[5px] pb-[7px] px-6 rounded-[20px] hover:bg-black/5 transition-colors"
              >
                <a href={item.to} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  {content}
                </a>
              </Button>
            );
          }

          if (item.to) {
            return (
              <Button
                key={index}
                asChild
                variant="ghost"
                className="h-auto pt-[5px] pb-[7px] px-6 rounded-[20px] hover:bg-black/5 transition-colors"
              >
                <Link to={item.to} className="flex items-center gap-2">
                  {content}
                </Link>
              </Button>
            );
          }

          return (
            <Button
              key={index}
              variant="ghost"
              className="h-auto pt-[5px] pb-[7px] px-6 rounded-[20px] hover:bg-black/5 transition-colors flex items-center gap-2"
            >
              {content}
            </Button>
          );
        })}
      </nav>
    </header>
  );
};
