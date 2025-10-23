import React from "react";
import { TaskMobile } from "../TaskMobile";
import { TaskDesktop } from "../TaskDesktop";

export const ResponsiveTask = (): JSX.Element => {
  return (
    <>
      <div className="block lg:hidden">
        <TaskMobile />
      </div>
      <div className="hidden lg:block">
        <TaskDesktop />
      </div>
    </>
  );
};
