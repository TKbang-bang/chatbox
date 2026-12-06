import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/views/not_found.css";
import { NotFoundIcon } from "../svg/icons";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="not_found" aria-labelledby="not-found-title">
      <div className="not_found_content">
        <div className="not_found_illustration" aria-hidden="true">
          <span className="not_found_number">4</span>
          <div className="not_found_icon">
            <NotFoundIcon />
          </div>
          <span className="not_found_number">4</span>
        </div>

        <span className="not_found_label">ERROR 404</span>

        <h1 id="not-found-title">Oops! Lost connection?</h1>

        <p>
          Looks like this conversation doesn't exist. The page you're looking
          for may have been moved, deleted, or never existed.
        </p>

        <div className="not_found_actions">
          <button className="not_found_primary" onClick={() => navigate("/")}>
            Back to home
          </button>

          <button className="not_found_secondary" onClick={() => navigate(-1)}>
            Go back
          </button>
        </div>

        <div className="not_found_footer">
          <span>Still connected to</span>
          <Link to="/">ChatBox</Link>
          <span>?</span>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
