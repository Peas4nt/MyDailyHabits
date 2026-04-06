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
import { deleteHabit } from "@/api/habits";

type Props = {
    open: boolean;
    onClose: () => void;
    habitId: number | null;
};

const DeleteHabitModal = ({ open, onClose, habitId }: Props) => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: () => deleteHabit(habitId!),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
            onClose();
        },
    });

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Delete Habit</DialogTitle>
            <DialogContent>
                <Typography>Are you sure about that?</Typography>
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

export default DeleteHabitModal;
