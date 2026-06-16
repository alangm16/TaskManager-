import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {"Content-Type": "application/json"},
});

console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);

export interface Task {
    id: number;
    title: string;
    description?: string;
    completed: boolean;
}

export interface TaskRequest {
    title: string;
    description?: string;
    userId: number;
}

// Funciones de la API
export const getTasks = (userId: number) =>
    api.get<Task[]>(`/tasks/user/${userId}`).then(r => r.data);

export const createTask = (data: TaskRequest) =>
    api.post<Task>("/tasks", data).then(r => r.data);

export const completeTask = (id: number) =>
    api.put<Task>(`/tasks/${id}/complete`).then(r => r.data);

export const deleteTask = (id: number) =>
    api.delete(`/tasks/${id}`);

export default api;