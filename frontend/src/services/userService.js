import API from "./api";

export const getBookmarks = async () => {
  const response = await API.get("/bookmarks");
  return response.data;
};

export const addBookmark = async (questionId) => {
  const response = await API.post(`/bookmarks/${questionId}`);
  return response.data;
};

export const removeBookmark = async (questionId) => {
  const response = await API.delete(`/bookmarks/${questionId}`);
  return response.data;
};

export const getProgress = async () => {
  const response = await API.get("/progress");
  return response.data;
};

export const toggleProgress = async (questionId) => {
  const response = await API.post(`/progress/${questionId}`);
  return response.data;
};
