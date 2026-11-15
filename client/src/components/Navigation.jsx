import React from "react";
import { NavLink } from "react-router-dom";
import { ChatBox, ChatIcon, DiscoverIcon } from "../svg/icons";
import "../styles/components/navigation_nav.css";

import noUser from "../assets/no_user.png";

function NavigationNav() {
  return (
    <nav className="navigation_nav">
      <NavLink to={"/chats"} className="header first logo">
        <h1>
          <ChatBox />
          <span>ChatBox</span>
        </h1>
      </NavLink>

      <ul>
        <li>
          <NavLink to={"/chats"}>
            <ChatIcon />
            <span>Chats</span>
          </NavLink>
        </li>
        <li>
          <NavLink to={"/discover"}>
            <DiscoverIcon />
            <span>Discover</span>
          </NavLink>
        </li>
        <li>
          <NavLink to={"/profile"}>
            <img src={noUser} alt="name" />
            <span>Profile</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavigationNav;
