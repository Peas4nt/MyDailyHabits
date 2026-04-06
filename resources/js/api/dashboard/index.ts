import http from "@api/services/http";

type DashboardPayload = {
    query: {
        month: string;
        year: string;
    }
}

export async function dashboard(dashboardPayload: DashboardPayload) {
    const { data } = await http.get("/api/home", { params: dashboardPayload.query });
    return data;
}
