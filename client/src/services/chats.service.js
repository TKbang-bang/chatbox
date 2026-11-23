import api from "./api.service";

export const getChatsService_ = async () => {
  try {
    const response = await api.get("/chats");
    if (response.status != 200) throw new Error(response?.data?.error?.message);

    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected error",
    };
  }
};

export const getUserInChatService_ = async (chatId) => {
  try {
    const response = await api.get(`/chats/${chatId}`);
    if (response.status != 200) throw new Error(response?.data?.error?.message);

    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.error?.message || "Unexpected error",
    };
  }
};
