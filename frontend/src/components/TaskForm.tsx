"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormData } from "@/schemas/task.schema";
import { createTask } from "@/services/api";

interface Props {
    userId: number;
    onSucces: () => void;
}

export default function TaskForm({ userId, onSucces} : Props ) {
    const {
        register, // Conecta el input al form
        handleSubmit, //wrapper que valida antes de llamar onSubmit
        formState: { errors, isSubmitting}, // errores y estado de carga
        reset, //limpia el formulario
    } = useForm<TaskFormData>({
        resolver: zodResolver(taskSchema),
    });

    const onSubmit = async (data: TaskFormData) => {
        // Si llegamos aqui, data ya  esta validado por Zod
        await createTask({ ...data, userId });
        reset();
        onSucces();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            <div>
                <input
                {...register("title")}
                placeholder="Titulo de la tarea"
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-blue-300" />
                {errors.title && (
                    <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
                )}
            </div>
            <div>
                <textarea {...register("description")}
                placeholder="Descripcion (Opcional)"
                rows={2}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:-fing-blue-300 resize-none"
                />
                {errors.description && (
                    <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>
                )}
            </div>
            <button 
            type="submit" 
            disabled={isSubmitting}
            className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
                {isSubmitting ? "Creando..." : "Crear tarea"}        
            </button>
        </form>
    );
}