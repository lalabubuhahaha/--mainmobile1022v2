import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { ResponsiveMain } from "./screens/ResponsiveMain";
import { ResponsiveHelp } from "./screens/ResponsiveHelp";
import { ResponsiveNews } from "./screens/ResponsiveNews";
import { ResponsiveTask } from "./screens/ResponsiveTask";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <ResponsiveMain />,
  },
  {
    path: "/main",
    element: <ResponsiveMain />,
  },
  {
    path: "/news",
    element: <ResponsiveNews />,
  },
  {
    path: "/help",
    element: <ResponsiveHelp />,
  },
  {
    path: "/task",
    element: <ResponsiveTask />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
