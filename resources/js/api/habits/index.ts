import http from "@api/services/http";

type CreatePayload = {
    name: string;
    goal: number | unknown;
}

export async function createHabit(habitData: CreatePayload) {
    const { data } = await http.post("/api/habit", habitData);
    return data;
}

type UpdatePayload = {
    name: string;
    goal: number | unknown;
}

export async function updateHabit(habitId: number,habitData: UpdatePayload) {
    const { data } = await http.put(`/api/habit/${habitId}`, habitData);
    return data;
}

export async function deleteHabit(habitId: number) {
    const { data } = await http.delete(`/api/habit/${habitId}`);
    return data;
}

type UpdateOrdersPayload = {
    ids: number[];
}

export async function updateHabitOrder(habitsIdsData: UpdateOrdersPayload) {
    const { data } = await http.post("/api/habit/order", habitsIdsData);
    return data;
}

type HabitsStatusPayload = {
    habit_id: number;
    status: number;
    date: string;
}

export async function updateHabitStatus(habitStatusData: HabitsStatusPayload) {
    const { data } = await http.post("/api/habit/change-status", habitStatusData);
    return data;
}
