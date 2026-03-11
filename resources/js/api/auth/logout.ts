import http from "@api/services/http";

export async function logout() {
    const { data } = await http.post("/api/logout");
    return data;
}
