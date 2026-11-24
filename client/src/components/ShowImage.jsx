import React from "react";

import "../styles/components/showimage.css";
import { CloseIcon } from "../svg/icons";

function ShowImage({ url, close }) {
  return (
    <div className="show_image glass">
      <button className="close_image" onClick={() => close()}>
        <CloseIcon />
      </button>

      <img
        src={`${import.meta.env.VITE_SERVER_URL}/uploads/images/${url}`}
        alt=""
      />
    </div>
  );
}

export default ShowImage;
