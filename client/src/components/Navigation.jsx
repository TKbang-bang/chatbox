import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import { ChatBox, ChatIcon, DiscoverIcon, RequestsIcon } from "../svg/icons";

import noUser from "../assets/no_user.png";
import "../styles/components/navigation_nav.css";
import { getUserInformation_ } from "../services/activities.service";
import { toast } from "sonner";

function NavigationNav() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const getUser = async () => {
      const result = await getUserInformation_();
      if (!result.success) return toast.error(result.message);

      setUser(result.data);
    };

    getUser();
  }, []);

  return (
    <nav className="navigation_nav" aria-label="Main navigation">
      <NavLink to="/chats" className="header first logo">
        <h1>
          <img className="brand_icon" src="/icon.png" alt="" />
          {/* <ChatBox /> */}
          <span>ChatBox</span>
        </h1>
      </NavLink>

      <ul>
        <li>
          <NavLink to="/chats">
            <ChatIcon />
            <span>Chats</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/requests?t=users">
            <RequestsIcon />
            <span>Requests</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/discover?t=all">
            <DiscoverIcon />
            <span>Discover</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/profile">
            <img src={user?.avatar ? user.avatar : noUser} alt="" />
            <span>Profile</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavigationNav;
