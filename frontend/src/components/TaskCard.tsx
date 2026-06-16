// src/components/TaskCard.tsx

import { completeTask, deleteTask, type Task } from "@/services/api";

interface Props {
    task: Task;
    onUpdate?: () => void;
}

export default function TaskCard ({ task, onUpdate} : Props) {
    const handleComplete = async () => {
        await completeTask(task.id);
        onUpdate?.();
    };


    const handleDelete = async () => {
        await deleteTask(task.id);
        onUpdate?.();
    };

    return (
        <div className={`flex items-start justify-between gap-3 p-4 rounded-lg border bg-white ${task.completed ? "opacity-60 border-gray-200" : "border-gray-300"}`}>
            <div className="flex-1">
                <p className={`font-medium ${task.completed ? "line-through text-gray-400" : ""}`}>
                    {task.title}
                </p>
                {task.description && (
                    <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                )}
            </div>
            <div className="flex gap-2">
                {!task.completed && (
                    <button onClick={handleComplete} className="text-sm px-3 py-1 rounded bg-green-100 text-green-700 hover:bg-green-200">
                        ✓
                    </button>
                )}
                <button onClick={handleDelete} className="text-sm px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200">
                    X
                </button>
            </div>
        </div>
    )
}