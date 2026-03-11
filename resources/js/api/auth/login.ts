import http from "@api/services/http";

export type LoginPayload = {
    email: string;
    password: string;
};

export async function login(payload: LoginPayload) {
    const { data } = await http.post("/api/login", payload);
    return data;
}
