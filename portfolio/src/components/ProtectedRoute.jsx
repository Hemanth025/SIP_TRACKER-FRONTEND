"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute({ children }) {
    const { token, loading } = useAuth();

    const router = useRouter();

    useEffect(() => {
        if (!loading && !token) {
            router.replace("/login");
        }
    }, [token, loading]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!token) {
        return null;
    }

    return children;
}