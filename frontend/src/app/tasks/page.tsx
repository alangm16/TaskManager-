// src/app/tasks/page.tsx
"use client"; // Necesario para UseState, useEffect, eventos

import { useEffect, useCallback, useState, useEffectEvent } from "react";
import { getTasks, type Task } from "@/services/api";
import TaskCard from "@/components/TaskCard";
import TaskForm from "@/components/TaskForm";

export default function TaskPage() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [userId, setUserId] = useState<number | null>(null);

    // useCallback para no recrear la funcion en cada render
    const loadTasks = useCallback(async () => {
        // Leemos el Id que el login guardo en el navegador
        const id = Number(localStorage.getItem("userId")) || 1;
        if (!id) return;

        setUserId(id);
        const data = await getTasks(id);
        setTasks(data);
    }, []);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    return (
        <main className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-6">Mis Tareas</h1>

            {/*Fommulario para crear tarea*/}
            {userId && (
                <div className="mb-6 p-4 bg-white rounded-xl border">
                    <h2 className="text-sm font-medium text-gray-600 mb-3">Nueva tarea</h2>
                    <TaskForm userId={userId} onSucces={loadTasks} />
                </div>
            )}

            {/*Lista de tareas */}
            <div className="flex flex-col gap-3">
                {tasks.length === 0 ? (
                    <p className="text-center text-gray-400 py-8">
                        No tienes tareas aún
                    </p>
                ) : (
                    tasks.map(task => (
                        <TaskCard key={task.id} task={task} onUpdate={loadTasks} />
                    ))
                )}
            </div>
        </main>
    );
}