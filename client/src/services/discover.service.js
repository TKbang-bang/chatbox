import api from "./api.service";

export const getDiscoverDataService = async (type, page, limit) => {
  try {
    const response = await api.get(
      `/search/discover/${type}?page=${page}&limit=${limit}`,
    );

    if (response.status != 200)
      throw new Error(response.data.message || "Unxpected error");

    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response.data.error.message || error.message,
    };
  }
};
