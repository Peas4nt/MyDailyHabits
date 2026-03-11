import http from "@api/services/http";

export type RegisterPayload = {
    username: string;
    email: string;
    password: string;
};

export async function register(payload: RegisterPayload) {
    const { data } = await http.post("/api/register", payload);
    return data;
}
