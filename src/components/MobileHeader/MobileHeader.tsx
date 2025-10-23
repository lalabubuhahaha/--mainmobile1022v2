import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { MenuMobile } from "../../screens/MenuMobile";

interface MobileHeaderProps {
  logoImage: string;
  animationDelay?: string;
}

export const MobileHeader = ({ logoImage, animationDelay = "0ms" }: MobileHeaderProps): JSX.Element => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <header className="flex w-full items-center justify-between px-5 py-4 fixed top-0 left-0 z-[3] bg-[#ffdd54b2] backdrop-blur-[2px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(2px)_brightness(100%)] translate-y-[-1rem] animate-fade-in opacity-0">
        <Link
          className="flex w-[155px] items-end gap-2 relative"
          to="/main"
        >
          <img
            className="relative w-5 h-10"
            alt="Img"
            src="https://c.animaapp.com/mh2zjk0kOdfrND/img/-----.svg"
          />

          <img
            className="relative w-[126.85px] h-[34.25px]"
            alt="Image"
            src={logoImage}
          />
        </Link>

        <Button
          size="icon"
          className="w-12 h-12 p-2 bg-black rounded-full hover:bg-black/90 transition-colors"
          onClick={() => setShowMenu(true)}
        >
          <img
            className="w-7 h-7"
            alt="Menu"
            src="https://c.animaapp.com/mh2zjk0kOdfrND/img/icon---32px---solid---menu-fill.svg"
          />
        </Button>
      </header>

      {showMenu && <MenuMobile onClose={() => setShowMenu(false)} />}
    </>
  );
};
