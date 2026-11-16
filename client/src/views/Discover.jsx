import React, { useEffect, useState } from "react";
import { GroupIcon, SearhIcon, UserIcon } from "../svg/icons";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import "../styles/views/discover.css";

import noUser from "../assets/no_user.png";

function Discover() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const { type } = useParams();

  useEffect(() => {
    if (
      window.location.pathname == "/discover" ||
      window.location.pathname == "/discover/"
    )
      navigate("/discover/all");
  }, [window.location.pathname]);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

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
