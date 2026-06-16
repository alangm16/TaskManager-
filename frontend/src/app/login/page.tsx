"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginData } from "@/schemas/user.schema";
import { useRouter } from "next/navigation";
import api from "@/services/api";

export default function LoginPage() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<LoginData>({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit = async (data: LoginData) => {
        try{
            const res = await api.post("/auth/login", data);
            // Guardar userId en localStorage (jwt+cookies)
            localStorage.setItem("userId", res.data.id);
            router.push("/tasks");
        } catch (err: any) {
            // Error del backend : mostrar en el formulario
            setError("email", {message: "Credenciales incorrectas"});
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-full max-w-sm bg-white rounded-xl border p-8 shadow-sm">
                <h1 className="text-xl font-semibold mb-6">Iniciar Sesion</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    <div>
                        <input {...register("email")} type="email" placeholder="Email"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-300 focus:outline-none"/>
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                        <input {...register("password")} type="password" placeholder="Contraseña"
                        className="w-full borded rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-300 focus:outline-none" />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                    </div>
                    <button type="submit" disabled={isSubmitting}
                    className="bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700 disabled:opacity-50">
                        {isSubmitting ? "Entrando..." : "Entrar"}
                    </button>
                </form>
            </div>
        </main>
    );
}