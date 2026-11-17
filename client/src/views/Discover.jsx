import React, { useEffect, useState } from "react";
import { GroupIcon, SearhIcon, UserIcon } from "../svg/icons";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import "../styles/views/discover.css";

import noUser from "../assets/no_user.png";
import { getDiscoverDataService } from "../services/discover.service";
import { toast } from "sonner";

function Discover() {
  const { type } = useParams();

  const [value, setValue] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (
      window.location.pathname == "/discover" ||
      window.location.pathname == "/discover/"
    )
      navigate("/discover/all");

    const getData = async () => {
      const res = await getDiscoverDataService(type, page, limit);
      if (!res.success) return toast.error(res.message);

      console.log({ data: res.data });
      return toast.success("success");
    };

    getData();
  }, [window.location.pathname]);

  return (
    <section className="discover">
      <div className="discover_header">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <button type="submit">
            <SearhIcon />
          </button>
        </form>

        <ul>
          <li>
            <NavLink to={"/discover/all"}>All</NavLink>
          </li>
          <li>
            <NavLink to={"/discover/users"}>Users</NavLink>
          </li>
          <li>
            <NavLink to={"/discover/groups"}>Groups</NavLink>
          </li>
        </ul>
      </div>

      <div className="discover_result">
        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>bang group</span>
              <span className="svg_span">
                <GroupIcon />
              </span>
            </h2>

            <p>11k members</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>
        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>bang group</span>
              <span className="svg_span">
                <GroupIcon />
              </span>
            </h2>

            <p>11k members</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>

        <article>
          <img src={noUser} alt="username" />

          <div className="info">
            <h2 className="name">
              <span>User One</span>
              <span className="svg_span">
                <UserIcon />
              </span>
            </h2>

            <p>username</p>
          </div>

          <button>Send request</button>
        </article>
      </div>
    </section>
  );
}

export default Discover;
