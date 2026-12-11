import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import Appbar from "@/components/layout/app-bar";
export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <Appbar />
      <Outlet />
    </React.Fragment>
  );
}
