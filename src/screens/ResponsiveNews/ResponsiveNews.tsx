import React from "react";
import { NewsMobile } from "../NewsMobile";
import { NewsDesktop } from "../NewsDesktop";

export const ResponsiveNews = (): JSX.Element => {
  return (
    <>
      <div className="block lg:hidden">
        <NewsMobile />
      </div>
      <div className="hidden lg:block">
        <NewsDesktop />
      </div>
    </>
  );
};
