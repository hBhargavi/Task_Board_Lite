import axios from "axios";

const API_URL = "http://localhost:2608/api/tasks";

export const getTasks = () => axios.get(API_URL);

export const createTask = (task) => axios.post(API_URL, task);

export const updateTask = (id, task) => {
  console.log("PUT calling with id:", id);
  return axios.put(`${API_URL}/${id}`, task);
};

export const deleteTask = (id) =>
  axios.delete(`${API_URL}/${id}`);
