import axios from "axios";

const BASE_URL = "http://localhost:8080/api/tasks";

export const getTasks = () => axios.get(BASE_URL);
export const createTask = data => axios.post(BASE_URL, data);
export const updateTask = (id, data) => axios.put(`${BASE_URL}/${id}`, data);
export const deleteTask = id => axios.delete(`${BASE_URL}/${id}`);
