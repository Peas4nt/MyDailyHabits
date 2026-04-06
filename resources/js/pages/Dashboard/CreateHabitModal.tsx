import React from "react";
import { useForm } from "react-hook-form";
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
import { createHabit } from "@/api/habits";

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
};

const CreateHabitModal = ({ open, onClose }: Props) => {
    const queryClient = useQueryClient();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<HabitFormData>({
        resolver: zodResolver(habitSchema),
        defaultValues: {
            name: "",
            goal: 0,
        },
    });

    const mutation = useMutation({
        mutationFn: createHabit,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
            reset();
            onClose();
        },
    });

    const onSubmit = (data: HabitFormData) => {
        mutation.mutate(data);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>Create New Habit</DialogTitle>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <DialogContent>
                    <TextField
                        {...register("name")}
                        label="Habit Name"
                        fullWidth
                        margin="normal"
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        autoFocus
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
                    <Button onClick={onClose} disabled={mutation.isPending}>
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={mutation.isPending}
                    >
                        {mutation.isPending ? "Creating..." : "Create"}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    );
};

export default CreateHabitModal;
