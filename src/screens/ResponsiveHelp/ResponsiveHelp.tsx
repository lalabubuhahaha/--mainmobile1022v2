import React from "react";
import { HelpMobile } from "../HelpMobile";
import { HelpDesktop } from "../HelpDesktop";

export const ResponsiveHelp = (): JSX.Element => {
  return (
    <>
      <div className="block lg:hidden">
        <HelpMobile />
      </div>
      <div className="hidden lg:block">
        <HelpDesktop />
      </div>
    </>
  );
};
