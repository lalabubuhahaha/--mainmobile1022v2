import React from "react";
import { MainMobile } from "../MainMobile";
import { MainDesktop } from "../MainDesktop";

export const ResponsiveMain = (): JSX.Element => {
  return (
    <>
      <div className="block lg:hidden">
        <MainMobile />
      </div>
      <div className="hidden lg:block">
        <MainDesktop />
      </div>
    </>
  );
};
