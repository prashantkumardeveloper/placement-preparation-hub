import API from "./api";

export const getAdminStats = async () => {
  const response = await API.get("/admin/stats");
  return response.data;
};

export const getAdminUsers = async (params = {}) => {
  const response = await API.get("/admin/users", { params });
  return response.data;
};

export const updateUserRole = async (userId, role) => {
  const response = await API.patch(`/admin/users/${userId}/role`, { role });
  return response.data;
};

export const deleteAdminUser = async (userId) => {
  const response = await API.delete(`/admin/users/${userId}`);
  return response.data;
};
