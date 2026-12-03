import React, { useEffect, useState } from "react";
import "../styles/views/profile.css";
import { CameraIcon, LeaveIcon } from "../svg/icons";
import { getUserInformation_ } from "../services/activities.service";
import { toast } from "sonner";
import noUser from "../assets/no_user.png";
import { logoutService_ } from "../services/auth.service";

function Profile() {
  const [user, setUser] = useState({});

  const handleLogout = async () => {
    const result = await logoutService_();
    if (!result.success) return toast.error(result.message);

    window.location = "/signin";
    return;
  };

  useEffect(() => {
    const getUser = async () => {
      const result = await getUserInformation_();
      if (!result.success) return toast.error(result.message);

      setUser(result.data);
    };

    getUser();
  }, []);

  return (
    <section className="profile">
      <div className="container">
        <div className="user_info">
          <div className="img_container">
            <img
              src={
                user.avatar
                  ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${user.avatar}`
                  : noUser
              }
              alt=""
            />
            <button popoverTarget="opt">
              <CameraIcon />
            </button>
            <ul id="opt" popover="auto" className="opt">
              <li>
                <a href="/profile/update">Update photo</a>
              </li>
            </ul>
          </div>

          <div className="names">
            <h2 className="name">
              {user.firstname} {user.lastname}
            </h2>

            <p className="username">{user.username}</p>
          </div>
        </div>
        <ul className="configs">
          <li>
            <button type="button" onClick={handleLogout}>
              <span>Log Out</span>
              <LeaveIcon />
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Profile;
