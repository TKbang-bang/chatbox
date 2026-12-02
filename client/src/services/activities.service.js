import api from "./api.service";

export const sendRequestService_ = async (id, type) => {
  try {
    const response = await api.post(`/activities/${type}/request`, { id });
    if (response.status != 204) throw new Error(response.data.error.message);

    return { success: true, message: "Request sent" };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const cancelRequestService_ = async (id, type) => {
  try {
    const response = await api.delete(`/activities/${type}/request/${id}`);
    if (response.status != 204) throw new Error(response.data.error.message);

    return { success: true, message: "Request cancelled" };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const getRequestsService_ = async (type, page, limit) => {
  try {
    const response = await api.get(
      `/activities/requests?t=${type}&page=${page}&limit=${limit}`,
    );
    if (response.status != 200)
      throw new Error(error.response?.data?.error?.message);

    return {
      success: true,
      data: response.data.data,
      pagination: response.data.pagination,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const diclineRequest_ = async (id, type) => {
  try {
    const response = await api.post("/activities/requests/decline", {
      id,
      type,
    });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const diclineGroupRequest_ = async (group_id, user_id, requestType) => {
  try {
    const response = await api.post("/activities/requests/decline/group", {
      group_id,
      user_id,
      type: requestType,
    });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const acceptRequestService_ = async (id, type) => {
  try {
    const response = await api.post("/activities/requests/accept", {
      id,
      type,
    });
    if (response.status != 201) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const acceptGroupRequestService_ = async (groupId, userId, type) => {
  try {
    const response = await api.post("/activities/requests/accept/group", {
      groupId,
      userId,
      type,
    });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const createGroupService_ = async (name, description, file) => {
  try {
    const formData = new FormData();
    formData.append("group_profille", file);
    formData.append("name", name);
    formData.append("description", description);

    const response = await api.post("/activities/create/group", formData);
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const getUserInformation_ = async () => {
  try {
    const response = await api.get("/activities/user/profile");
    if (response.status != 200) throw new Error(response.data?.error?.message);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const updateUserProfile = async (file) => {
  try {
    const formData = new FormData();
    formData.append("profile", file);

    const response = await api.patch(
      "/activities/user/profile/update",
      formData,
    );
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const blockUserService_ = async (userId) => {
  try {
    const response = await api.post("/activities/user/block", { userId });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const unblockUserService_ = async (userId) => {
  try {
    const response = await api.post("/activities/user/unblock", { userId });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};

export const leaveGroupService_ = async (groupId) => {
  try {
    const response = await api.post("/activities/group/leave", { groupId });
    if (response.status != 204) throw new Error(response.data?.error?.message);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected Error",
    };
  }
};
