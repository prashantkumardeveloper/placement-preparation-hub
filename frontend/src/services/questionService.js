import API from "./api";

export const getQuestions = async (params = {}) => {
  const response = await API.get("/questions", { params });
  return response.data;
};

export const getQuestionById = async (id) => {
  const response = await API.get(`/questions/${id}`);
  return response.data;
};

export const getStats = async () => {
  const response = await API.get("/questions/stats");
  return response.data;
};

export const addQuestion = async (question) => {
  const response = await API.post("/questions", question);
  return response.data;
};

export const updateQuestion = async (id, question) => {
  const response = await API.put(`/questions/${id}`, question);
  return response.data;
};

export const deleteQuestion = async (id) => {
  const response = await API.delete(`/questions/${id}`);
  return response.data;
};
