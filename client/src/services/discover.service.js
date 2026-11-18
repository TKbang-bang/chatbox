import api from "./api.service";

export const getDiscoverDataService = async (t, q, page, limit) => {
  try {
    const response = await api.get(
      `/search/discover?t=${t}&q=${q}&page=${page}&limit=${limit}`,
    );

    if (response.status != 200)
      throw new Error(response.data.message || "Unxpected error");

    return {
      success: true,
      data: response.data.data,
      pagination: response.data.pagination,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response.data.error.message || error.message,
    };
  }
};
