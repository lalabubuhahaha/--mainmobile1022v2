import React from "react";
import { ChevronRightIcon } from "lucide-react";

type PopupListVariant = "yellow" | "white" | "green" | "red" | "route";

interface PopupListProps {
  variant?: PopupListVariant;
  title: string;
  subtitle?: string;
  address?: string;
  phone?: string;
  onClick?: () => void;
}

const variantStyles = {
  yellow: "bg-[#fff289]",
  white: "bg-[#f7f7f7]",
  green: "bg-[#d3f1a1]",
  red: "bg-[#fef2f2]",
  route: "bg-[#fff289]",
};

const iconBgColors = {
  yellow: "bg-[#EDB505]",
  green: "bg-[#1FB71F]",
  red: "bg-[#DC3545]",
};

export const PopupList = ({
  variant = "white",
  title,
  subtitle,
  address,
  phone,
  onClick,
}: PopupListProps): JSX.Element => {
  const isRoute = variant === "route";

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl transition-all min-h-[64px] hover:brightness-95 ${variantStyles[variant]}`}
    >
      <div className="flex-1 text-left">
        <h3 className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-black text-base leading-6">
          {title}
        </h3>
        {subtitle && (
          <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm leading-[21px]">
            {subtitle}
          </p>
        )}
        {isRoute && (
          <>
            {phone && (
              <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm leading-[21px] mt-1">
                {phone}
              </p>
            )}
            {address && (
              <div className="flex items-center justify-between mt-1">
                <p className="[font-family:'Noto_Sans_TC',Helvetica] font-normal text-black text-sm leading-[21px] flex-1">
                  {address}
                </p>
                <div className="flex items-center justify-center pl-2 pr-0.5 bg-[#f9a825] rounded-lg ml-2 flex-shrink-0 h-6">
                  <span className="[font-family:'Noto_Sans_TC',Helvetica] font-bold text-white text-sm whitespace-nowrap mr-1 text-[14px]">
                    路線
                  </span>
                  <ChevronRightIcon className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {!isRoute && variant !== "white" && ( // Only show icon for non-route and non-white variants
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ml-2 flex-shrink-0 ${iconBgColors[variant as keyof typeof iconBgColors] || 'bg-gray-500'}`}>
          <ChevronRightIcon className="w-4 h-4 text-white" />
        </div>
      )}
    </button>
  );
};
