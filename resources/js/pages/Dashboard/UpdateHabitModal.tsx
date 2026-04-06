import React, { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateHabit } from "@/api/habits";
import { Habit } from "@/types";

const habitSchema = z.object({
    name: z.string().min(1, "Name is required"),
    goal: z.coerce.number().min(0, "Goal must be at least 0"),
});

type HabitFormData = {
    name: string;
    goal: number | unknown;
};

type Props = {
    open: boolean;
    onClose: () => void;
    habit: Habit | null;
};

const UpdateHabitModal = ({ open, onClose, habit }: Props) => {
    const queryClient = useQueryClient();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<HabitFormData>({
        resolver: zodResolver(habitSchema),
    });

    useEffect(() => {
        if (habit) {
            reset({
                name: habit.name,
                goal: habit.goal,
            });
        }
    }, [habit, reset]);

    const mutation = useMutation({
        mutationFn: (data: HabitFormData) => updateHabit(habit!.id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
            onClose();
        },
    });

    const onSubmit: SubmitHandler<HabitFormData> = (data) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>Update Habit</DialogTitle>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <TextField
                        {...register("name")}
                        label="Habit Name"
                        fullWidth
                        margin="normal"
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />
                    <TextField
                        {...register("goal")}
                        label="Monthly Goal"
                        type="number"
                        fullWidth
                        margin="normal"
                        error={!!errors.goal}
                        helperText={errors.goal?.message}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={mutation.isPending}>
                        {mutation.isPending ? "Updating..." : "Update"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default UpdateHabitModal;
