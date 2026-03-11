import { useCallback } from "react";
import { AUTH_TOKEN_KEY } from "@/constants/auth";

export function useAuthToken() {
    const setToken = useCallback((token: string) => {
        if (typeof window === "undefined") return;
        localStorage.setItem(AUTH_TOKEN_KEY, token);
    }, []);

    const getToken = useCallback((): string | null => {
        if (typeof window === "undefined") return null;
        return localStorage.getItem(AUTH_TOKEN_KEY);
    }, []);

    const clearToken = useCallback(() => {
        if (typeof window === "undefined") return;
        localStorage.removeItem(AUTH_TOKEN_KEY);
    }, []);

    return { setToken, getToken, clearToken };
}
