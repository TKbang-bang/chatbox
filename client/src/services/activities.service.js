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
