import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "@/api/comments";

type Props = {
    open: boolean;
    onClose: () => void;
    commentId: number | null;
};

const DeleteCommentModal = ({ open, onClose, commentId }: Props) => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: () => deleteComment(commentId!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
            onClose();
        },
    });

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Delete Comment</DialogTitle>
            <DialogContent>
                <Typography>Are you sure you want to delete this comment?</Typography>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={() => mutation.mutate()} color="error" variant="contained" disabled={mutation.isPending}>
                    {mutation.isPending ? "Deleting..." : "Delete"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DeleteCommentModal;
