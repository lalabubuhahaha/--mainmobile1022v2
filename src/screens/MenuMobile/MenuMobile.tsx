import { ExternalLinkIcon, XIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";

const menuItems = [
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

const footerLinks = [
  { label: "關於本站" },
  { label: "隱私權政策" },
  { label: "服務條款" },
];

interface MenuMobileProps {
  onClose: () => void;
}

export const MenuMobile = ({ onClose }: MenuMobileProps): JSX.Element => {
  return (
    <>
      {/* Overlay - 50% opacity black, covers full screen */}
      <div 
        className="fixed inset-0 z-[100] bg-black/50"
        onClick={onClose}
      />
      
      {/* Menu Panel - 66% width, 90% opacity black, slides in from right */}
      <div
        className="fixed top-0 right-0 bottom-0 w-2/3 z-[101] flex flex-col min-h-screen items-start gap-[127px] p-10 bg-[rgba(0,0,0,0.9)] animate-slide-in-right"
        data-model-id="21045:1542"
      >
        <div className="items-end gap-5 flex-1 grow flex flex-col w-full">
          <Button
            variant="ghost"
            size="icon"
            className="w-11 h-11 rounded-full hover:bg-white/10"
            onClick={onClose}
          >
            <XIcon className="w-7 h-7 text-white" />
          </Button>

          <nav className="items-start flex-1 grow flex flex-col w-full gap-0">
            {menuItems.map((item, index) => {
              const content = (
                <>
                  <span className="flex items-center justify-start flex-1 [font-family:'Noto_Sans_TC',Helvetica] font-bold text-white text-lg tracking-[0] leading-[27px]">
                    {item.label}
                  </span>
                  {item.hasExternalIcon && (
                    <ExternalLinkIcon className="w-6 h-6 text-white" />
                  )}
                </>
              );

              const className = `flex w-full h-16 items-center justify-start gap-2 px-2 py-[17px] hover:bg-white/10 transition-colors rounded`;

              if (item.isExternal && item.to) {
                return (
                  <a 
                    key={index} 
                    className={className} 
                    href={item.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                  >
                    {content}
                  </a>
                );
              }
              
              return item.to ? (
                <Link key={index} className={className} to={item.to} onClick={onClose}>
                  {content}
                </Link>
              ) : (
                <button key={index} className={className}>
                  {content}
                </button>
              );
            })}
          </nav>
        </div>

        <footer className="items-end justify-center gap-4 flex flex-col w-full">
          {footerLinks.map((link, index) => (
            <button
              key={index}
              className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[21px] whitespace-nowrap hover:underline transition-all"
            >
              {link.label}
            </button>
          ))}
        </footer>
      </div>
    </>
  );
};
