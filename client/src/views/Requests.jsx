import React, { useEffect, useState, useRef } from "react";
import {
  GroupIcon,
  RightMidArrow,
  SadIcon,
  SearhIcon,
  UserIcon,
} from "../svg/icons";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import "../styles/views/requests.css";

import noUser from "../assets/no_user.png";
import { getDiscoverDataService } from "../services/discover.service";
import { toast } from "sonner";
import {
  acceptRequestService_,
  diclineRequest_,
  getRequestsService_,
} from "../services/activities.service";

function Requests() {
  const [searchParams, setSearchParams] = useSearchParams();

  const type = searchParams.get("t") || "all";

  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const observerRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleDeclineRequest = async (id, requestType) => {
    const res = await diclineRequest_(id, requestType);
    if (!res.success) return toast.error(res.message);

    setData((prev) =>
      prev.map((item) =>
        item.id === id && item.type === requestType
          ? { ...item, action: "declined" }
          : item,
      ),
    );

    toast.success("Request declined");
  };

  const handleAcceptRequest = async (id, requestType) => {
    const res = await acceptRequestService_(id, requestType);
    if (!res.success) return toast.error(res.message);

    setData((prev) =>
      prev.map((item) =>
        item.id === id && item.type === requestType
          ? { ...item, action: "accepted" }
          : item,
      ),
    );

    toast.success("Request accepted");
  };

  useEffect(() => {
    setPage(1);
  }, [type]);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);

      try {
        const res = await getRequestsService_(type, page, limit);
        if (!res.success) {
          toast.error(res.message);
          return;
        }

        console.log();

        setData((prev) =>
          page > 1
            ? [
                ...prev,
                ...res.data.map((dt) => {
                  return { ...dt, action: null };
                }),
              ]
            : res.data.map((dt) => {
                return { ...dt, action: null };
              }),
        );
        setPagination(res.pagination);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [type, page, limit]);

  useEffect(() => {
    const element = observerRef.current;
    if (!element || !pagination?.hasNextPage || loading) return;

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
  }, [pagination?.hasNextPage, loading]);

  return (
    <section className="requests">
      <div className="requests_header">
        <ul>
          <li>
            <NavLink
              className={() => (type === "users" ? "active" : "")}
              to={`/requests?t=users`}
            >
              Users
            </NavLink>
          </li>

          <li>
            <NavLink
              className={() => (type === "groups" ? "active" : "")}
              to={`/requests?t=groups`}
            >
              Groups
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="requests_result">
        {data.length > 0 ? (
          <>
            {data.map((dt) => (
              <>
                {dt.type == "user" && (
                  <article key={dt.id}>
                    <div className="user_info">
                      <img src={dt.avatar ?? noUser} alt={dt.username} />

                      <div className="info">
                        <div className="info_">
                          <h2>
                            {dt.firstname} {dt.lastname}
                          </h2>
                          <span className="arrow">
                            <RightMidArrow />
                          </span>
                          <p>Wants to be your friend</p>
                        </div>

                        <p className="username">{dt.username}</p>
                      </div>
                    </div>

                    <div className="actions">
                      {dt.action == "declined" && <p>Request declined</p>}
                      {dt.action == "accepted" && <p>Request accepted</p>}
                      {dt.action == null && (
                        <>
                          <button
                            className="decline"
                            onClick={() => handleDeclineRequest(dt.id, dt.type)}
                          >
                            Decline
                          </button>
                          <button
                            className="accept"
                            onClick={() => handleAcceptRequest(dt.id, dt.type)}
                          >
                            Accept
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                )}
                {dt.type == "group" && (
                  <article key={dt.id}>
                    <img src={dt.avatar} alt={dt.name} />

                    <div className="info">
                      <h2 className="name">
                        <span>{dt.name}</span>
                        <span className="svg_span">
                          <GroupIcon />
                        </span>
                      </h2>

                      <p>{dt.amount_of_members}</p>
                    </div>

                    <div className="btns">
                      <button className="decline">Decline</button>
                      <button className="accept">Accept</button>
                    </div>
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
      </div>
    </section>
  );
}

export default Requests;
