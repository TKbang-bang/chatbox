import React, { useEffect, useState, useRef } from "react";
import { GroupIcon, SadIcon, SearhIcon, UserIcon } from "../svg/icons";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import "../styles/views/discover.css";

import noUser from "../assets/no_user.png";
import { getDiscoverDataService } from "../services/discover.service";
import { toast } from "sonner";
import {
  cancelRequestService_,
  sendRequestService_,
} from "../services/activities.service";

function Discover() {
  const [searchParams, setSearchParams] = useSearchParams();

  const type = searchParams.get("t") || "all";
  const query = searchParams.get("q") || "";

  const [value, setValue] = useState("");
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const observerRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = {
      t: type,
    };

    if (value.trim()) {
      params.q = value.trim();
    }

    setSearchParams(params);
  };

  const handleSendRequest = async (id, type) => {
    const res = await sendRequestService_(id, type);
    if (!res.success) return toast.error(res.message);

    setData(
      data.map((dt) => {
        if (dt.id == id) dt.has_sent_request = true;
        return dt;
      }),
    );

    toast.success(res.message);
  };
  const handleCancelRequest = async (id, type) => {
    const res = await cancelRequestService_(id, type);
    if (!res.success) return toast.error(res.message);

    setData(
      data.map((dt) => {
        if (dt.id == id) dt.has_sent_request = false;
        return dt;
      }),
    );

    toast.warning(res.message);
  };

  useEffect(() => {
    setValue(query);
    setPage(1);
  }, [query, type]);

  // useEffect(() => {
  //   const getData = async () => {
  //     const res = await getDiscoverDataService(type, query, page, limit);
  //     if (!res.success) return toast.error(res.message);

  //     page > 1 ? setData((prev) => [...prev, ...res.data]) : setData(res.data);
  //     // setData(res.data);
  //     setPagination(res.pagination);

  //     console.log({ res });
  //   };

  //   getData();
  // }, [type, query, page, limit]);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);

      try {
        const res = await getDiscoverDataService(type, query, page, limit);
        if (!res.success) {
          toast.error(res.message);
          return;
        }

        setData((prev) => (page > 1 ? [...prev, ...res.data] : res.data));
        setPagination(res.pagination);
      } catch (error) {
        toast.error("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [type, query, page, limit]);

  useEffect(() => {
    const element = observerRef.current;
    if (!element || !pagination.hasNextPage || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          setPage((prev) => prev + 1);
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [pagination.hasNextPage, loading]);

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
            <NavLink
              className={() => (type === "all" ? "active" : "")}
              to={`/discover?t=all${query ? `&q=${encodeURIComponent(query)}` : ""}`}
            >
              All
            </NavLink>
          </li>

          <li>
            <NavLink
              className={() => (type === "users" ? "active" : "")}
              to={`/discover?t=users${query ? `&q=${encodeURIComponent(query)}` : ""}`}
            >
              Users
            </NavLink>
          </li>

          <li>
            <NavLink
              className={() => (type === "groups" ? "active" : "")}
              to={`/discover?t=groups${query ? `&q=${encodeURIComponent(query)}` : ""}`}
            >
              Groups
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="discover_result">
        {data.length > 0 ? (
          <>
            {data.map((dt) => (
              <>
                {dt.type == "user" && (
                  <article key={dt.id}>
                    <img
                      src={`${dt.avatar ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${dt.avatar}` : noUser}`}
                      alt={dt.username}
                    />

                    <div className="info">
                      <h2 className="name">
                        <span>
                          {dt.firstname} {dt.lastname}
                        </span>
                        <span className="svg_span">
                          <UserIcon />
                        </span>
                      </h2>

                      <p className="username">{dt.username}</p>
                    </div>

                    {dt.is_in_chat ? (
                      <button
                        className="get_in_chat"
                        onClick={() =>
                          (window.location = `/chats/${dt.chat_id}`)
                        }
                      >
                        Get in chat
                      </button>
                    ) : (
                      <>
                        {dt.is_receiving_request ? (
                          <button className="accept_request">
                            Accept request
                          </button>
                        ) : (
                          <>
                            {dt.has_sent_request ? (
                              <button
                                className="cancel"
                                onClick={() =>
                                  handleCancelRequest(dt.id, dt.type)
                                }
                              >
                                Cancel request
                              </button>
                            ) : (
                              <button
                                className="send"
                                onClick={() =>
                                  handleSendRequest(dt.id, dt.type)
                                }
                              >
                                Send request
                              </button>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </article>
                )}
                {dt.type == "group" && (
                  <article key={dt.id}>
                    <img
                      src={
                        dt.avatar
                          ? `${import.meta.env.VITE_SERVER_URL}/uploads/images/${dt.avatar}`
                          : noUser
                      }
                      alt={dt.name}
                    />

                    <div className="info">
                      <h2 className="name">
                        <span>{dt.name}</span>
                        <span className="svg_span">
                          <GroupIcon />
                        </span>
                      </h2>

                      <p>{dt.amount_of_members}</p>
                    </div>

                    {dt.is_in_chat ? (
                      <button
                        className="get_in_chat"
                        onClick={() =>
                          (window.location = `/chats/${dt.chat_id}`)
                        }
                      >
                        Get in chat
                      </button>
                    ) : (
                      <>
                        {dt.has_sent_request ? (
                          <button
                            className="cancel"
                            onClick={() => handleCancelRequest(dt.id, dt.type)}
                          >
                            Cancel request
                          </button>
                        ) : (
                          <button
                            className="send"
                            onClick={() => handleSendRequest(dt.id, dt.type)}
                          >
                            Send request
                          </button>
                        )}
                      </>
                    )}
                  </article>
                )}
              </>
            ))}
          </>
        ) : (
          <div className="not_found">
            <h1>
              <SadIcon />
              <span>No Data found</span>
            </h1>
          </div>
        )}

        {pagination.hasNextPage && (
          <div className="observer" ref={observerRef}></div>
        )}

        {/* {pagination.hasNextPage && (
          <button className="next_page" onClick={handleGetMoreData}>
            Load more
          </button>
        )} */}
      </div>
    </section>
  );
}

export default Discover;
