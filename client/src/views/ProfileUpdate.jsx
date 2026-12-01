import React, { useEffect, useState } from "react";
import {
  getUserInformation_,
  updateUserProfile,
} from "../services/activities.service";
import { toast } from "sonner";

import noUser from "../assets/no_user.png";
import { CameraIcon } from "../svg/icons";
import "../styles/views/profile.css";

function ProfileUpdate() {
  const [user, setUser] = useState({});
  const [file, setFile] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const result = await getUserInformation_();
      if (!result.success) return toast.error(result.message);

      setUser(result.data);
    };

    getUser();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const result = await updateUserProfile(file);
    if (!result.success) return toast.error(result.message);

    window.location = "/profile";
    return;
  };

  return (
    <section className="profile">
      <div className="container">
        <form className="user_info" onSubmit={handleSubmit}>
          <div className="img_container">
            {file ? (
              <img src={URL.createObjectURL(file)} />
            ) : (
              <img
                src={
                  user.avatar
                    ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${user.avatar}`
                    : noUser
                }
                alt=""
              />
            )}
            <label htmlFor="file" className="lbl">
              <CameraIcon />
            </label>

            <input
              type="file"
              id="file"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button type="submit" className="sbm">
            Update
          </button>
        </form>
      </div>
    </section>
  );
}

export default ProfileUpdate;
