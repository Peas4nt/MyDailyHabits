import http from "@api/services/http";


export async function getComments(query?: { year?: string; month?: string }) {
    const { data } = await http.get("/api/comment", { params: query });
    return data;
}

type CreateCommentPayload = {
    text: string;
    date: string;
};

export async function createComment(commentData: CreateCommentPayload) {
    const { data } = await http.post("/api/comment", commentData);
    return data;
}

type UpdateCommentPayload = {
    text: string;
};

export async function updateComment(id: number, commentData: UpdateCommentPayload) {
    const { data } = await http.put(`/api/comment/${id}`, commentData);
    return data;
}

export async function deleteComment(id: number) {
    const { data } = await http.delete(`/api/comment/${id}`);
    return data;
}
