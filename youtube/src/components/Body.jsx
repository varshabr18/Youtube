import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

function Body() {
  return (
    <div className="flex mt-10">
      <SideBar />
      <Outlet />
    </div>
  );
}

export default Body;
