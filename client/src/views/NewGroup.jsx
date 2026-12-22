import React, { useState } from "react";
import { ArrowLeft, PlusIcon, SwapArrowsIcon } from "../svg/icons";
import "../styles/views/new_group.css";
import { toast } from "sonner";
import { createGroupService_ } from "../services/activities.service";

function NewGroup() {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !name || !description)
      return toast.error("All feilds are required");

    const result = await createGroupService_(name, description, file);
    if (!result.success) return toast(result.message);

    return (window.location = "/chats");
  };

  return (
    <section className="new_group">
      <form className="info_container" onSubmit={handleSubmit}>
        <a href="/chats" aria-label="Back to chats">
          <ArrowLeft />
        </a>

        <div className="img_container">
          <input
            type="file"
            id="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {!file && (
            <label className="lb_file" htmlFor="file">
              <PlusIcon />
            </label>
          )}

          {file && <img src={URL.createObjectURL(file)} alt="" />}
          {file && (
            <label className="switch" htmlFor="file">
              <SwapArrowsIcon />
            </label>
          )}
        </div>

        <div className="desc">
          <input
            type="text"
            placeholder="Group name..."
            value={name}
            maxLength={30}
            minLength={3}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="text_area_container">
            <textarea
              placeholder="Description..."
              value={description}
              maxLength={200}
              minLength={3}
              onChange={(e) => setDescription(e.target.value)}
            />

            <p>{description.length}/200</p>
          </div>

          <button type="submit">Create new group</button>
        </div>
      </form>
    </section>
  );
}

export default NewGroup;
