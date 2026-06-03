import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function SideBar() {
  const slide = useSelector((store) => store.app.isMenuOpen);
  if (!slide) return null;
  return (
    <div className="shadow-lg pl-5">
      <ul className="pb-5">
        <Link to="/">
          <li className="font-bold">Home</li>
        </Link>
        <li>Shorts</li>
        <li>Video</li>
        <li>Live</li>
      </ul>
      <h1 className="font-bold">Subscription</h1>
      <ul className="pb-5">
        <li>Music</li>
        <li>Sports</li>
        <li>Gaming</li>
        <li>Movies</li>
      </ul>
      <h1 className="font-bold">WatchLater</h1>
      <ul className="pb-5">
        <li>Your Channel</li>
        <li>History</li>
        <li>Liked Videos</li>
        <li>Downloads</li>
      </ul>
    </div>
  );
}

export default SideBar;
