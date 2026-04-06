import { Habit, HabitStatus, MontsDays } from "@/types";
import {
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    CircularProgress,
    LinearProgress,
    IconButton,
    Box,
    useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateHabitStatus, updateHabitOrder } from "@/api/habits";
import UpdateHabitModal from "./UpdateHabitModal";
import DeleteHabitModal from "./DeleteHabitModal";
import { useModal } from "@/hooks/useModal";

type Props = {
    habits: Habit[];
    habitsStatuses: Record<number, HabitStatus[]>;
    days: MontsDays[];
};

const getColors = (isDarkMode: boolean) =>
    isDarkMode
        ? ["#1e3a5f", "#1b3320", "#432818", "#3d1a2b"] // Gentle Dark variants
        : ["#e3f2fd", "#e8f5e9", "#fff3e0", "#fce4ec"]; // Gentle Light variants

const TableSmallCell = (props: React.ComponentProps<typeof TableCell>) => (
    <TableCell
        align="center"
        {...props}
        sx={{
            padding: "2px",
            width: "35px",
            minWidth: "35px",
            maxWidth: "35px",
            height: "35px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            ...props.sx,
        }}
    />
);

const TableHabitStatusCell = ({
    habitsId,
    oldStatus,
    date,
    color,
}: {
    habitsId: number;
    oldStatus: number;
    date: string;
    color: string;
}) => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    const queryClient = useQueryClient();
    let [status, setStatus] = useState(oldStatus);
    const today = new Date().toISOString().split("T")[0];
    const isToday = date === today;

    const todayBg = isDarkMode
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(0, 0, 0, 0.06)";

    const updateStatusMutation = useMutation({
        mutationFn: (newStatus: number) =>
            updateHabitStatus({
                habit_id: habitsId,
                date: date,
                status: newStatus,
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
        },
    });

    const onClick = () => {
        const nextStatus = status === 0 ? 1 : status === 1 ? 2 : 0;

        setStatus(nextStatus);
        updateStatusMutation.mutate(nextStatus);
    };

    return (
        <TableSmallCell
            onClick={onClick}
            sx={{
                cursor: updateStatusMutation.isPending ? "wait" : "pointer",
                opacity: updateStatusMutation.isPending ? 0.5 : 1,
                backgroundColor:
                    status === 2 ? color : isToday ? todayBg : "transparent",
                transition: "all 0.2s",
                "&:hover": {
                    backgroundColor:
                        status === 2
                            ? color
                            : isToday
                              ? todayBg
                              : "rgba(0, 0, 0, 0.04)",
                    filter: "brightness(0.95)",
                    zIndex: 1,
                },
            }}
        >
            {status === 0 ? (
                ""
            ) : status === 1 ? (
                <AccessTimeOutlinedIcon />
            ) : (
                <DoneOutlinedIcon />
            )}
        </TableSmallCell>
    );
};

const HabitsTable = ({ habits, habitsStatuses, days }: Props) => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === "dark";
    const colors = getColors(isDarkMode);

    const todayBg = isDarkMode
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(0, 0, 0, 0.06)";

    const queryClient = useQueryClient();
    const [orderedHabits, setOrderedHabits] = useState(habits);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
    const [isDraggable, setIsDraggable] = useState(false);

    const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);
    const editModal = useModal();
    const deleteModal = useModal();

    useEffect(() => {
        setOrderedHabits(habits);
    }, [habits]);

    const reorderMutation = useMutation({
        mutationFn: updateHabitOrder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["dashboard"] });
        },
    });

    const onDragStart = (index: number) => {
        setDraggedIndex(index);
    };

    const onDragOver = (e: React.DragEvent, index: number) => {
        e.preventDefault();
        setDragOverIndex(index);
    };

    const onDrop = (index: number) => {
        if (draggedIndex === null || draggedIndex === index) return;

        const newOrder = [...orderedHabits];
        const [removed] = newOrder.splice(draggedIndex, 1);
        newOrder.splice(index, 0, removed);

        setOrderedHabits(newOrder);
        setDraggedIndex(null);
        setDragOverIndex(null);
        setIsDraggable(false);

        reorderMutation.mutate({ ids: newOrder.map((h) => h.id) });
    };

    const handleEditClick = (habit: Habit) => {
        setSelectedHabit(habit);
        editModal.openModal();
    };

    const handleDeleteClick = (habit: Habit) => {
        setSelectedHabit(habit);
        deleteModal.openModal();
    };

    return (
        <>
            {orderedHabits.length === 0 ? (
                <Typography>No habits found</Typography>
            ) : (
                <Table
                    size="small"
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        outline:
                            draggedIndex !== null
                                ? "2px dashed #1976d2"
                                : "none",
                        outlineOffset: "4px",
                        borderRadius: "4px",
                        backgroundColor:
                            draggedIndex !== null
                                ? "rgba(25, 118, 210, 0.02)"
                                : "transparent",
                        transition: "all 0.2s ease",
                        "& .MuiTableCell-root": {
                            borderLeft: "1px solid",
                            borderRight: "1px solid",
                            borderColor: "divider",
                        },
                    }}
                >
                    <TableHead>
                        <TableRow>
                            <TableCell rowSpan={2} align="center">
                                Habits
                            </TableCell>
                            {days.map((day) => (
                                <TableSmallCell
                                    key={day.day}
                                    sx={{
                                        backgroundColor:
                                            day.date == new Date().toISOString().split("T")[0]
                                                ? todayBg
                                                : "transparent",
                                    }}
                                >
                                    {day.weekday_short}
                                </TableSmallCell>
                            ))}
                            <TableCell rowSpan={2} align="center">
                                Goal
                            </TableCell>
                        </TableRow>

                        <TableRow>
                            {days.map((day) => (
                                <TableSmallCell
                                    key={`day-label-${day.day}`}
                                    sx={{
                                        backgroundColor:
                                            day.date == new Date().toISOString().split("T")[0]
                                                ? todayBg
                                                : "transparent",
                                    }}
                                >
                                    {day.day}
                                </TableSmallCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody onMouseLeave={() => setDragOverIndex(null)}>
                        {orderedHabits.map((habit, index) => (
                            <TableRow
                                key={habit.id}
                                draggable={isDraggable}
                                onDragStart={() => onDragStart(index)}
                                onDragOver={(e) => onDragOver(e, index)}
                                onDrop={() => onDrop(index)}
                                onDragEnd={() => {
                                    setIsDraggable(false);
                                    setDraggedIndex(null);
                                    setDragOverIndex(null);
                                }}
                                sx={{
                                    opacity: draggedIndex === index ? 0.5 : 1,
                                    transition: "all 0.2s ease",
                                    borderTop:
                                        dragOverIndex === index &&
                                        draggedIndex !== index
                                            ? "3px solid #1976d2"
                                            : "inherit",
                                    backgroundColor:
                                        draggedIndex === index
                                            ? "action.hover"
                                            : "inherit",
                                }}
                            >
                                <TableCell
                                    key={habit.id}
                                    sx={{
                                        "&:hover .habit-actions": {
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Typography variant="body2">
                                            {habit.name}
                                        </Typography>
                                        <Box
                                            className="habit-actions"
                                            sx={{
                                                opacity: 0,
                                                transition: "opacity 0.2s",
                                                display: "flex",
                                                ml: 1,
                                            }}
                                        >
                                            <IconButton
                                                size="small"
                                                sx={{ cursor: "grab" }}
                                                onMouseDown={() =>
                                                    setIsDraggable(true)
                                                }
                                                onMouseUp={() =>
                                                    setIsDraggable(false)
                                                }
                                            >
                                                <MenuIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                onClick={() =>
                                                    handleEditClick(habit)
                                                }
                                            >
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() =>
                                                    handleDeleteClick(habit)
                                                }
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </TableCell>
                                {Object.keys(habitsStatuses).length === 0 ? (
                                    <TableSmallCell
                                        colSpan={days.length}
                                        align="center"
                                    >
                                        <CircularProgress
                                            enableTrackSlot
                                            size="30px"
                                        />
                                    </TableSmallCell>
                                ) : (
                                    <>
                                        {habitsStatuses[habit.id] ===
                                        undefined ? (
                                            <TableSmallCell
                                                colSpan={days.length}
                                                align="center"
                                            >
                                                <CircularProgress
                                                    enableTrackSlot
                                                    size="30px"
                                                />
                                            </TableSmallCell>
                                        ) : (
                                            <>
                                                {habitsStatuses[habit.id].map(
                                                    (status: HabitStatus) => (
                                                        <TableHabitStatusCell
                                                            key={status.date}
                                                            habitsId={habit.id}
                                                            oldStatus={
                                                                status.status
                                                            }
                                                            date={status.date}
                                                            color={
                                                                colors[
                                                                    index %
                                                                        colors.length
                                                                ]
                                                            }
                                                        />
                                                    ),
                                                )}
                                                <TableCell
                                                    align="center"
                                                    sx={{ minWidth: 100 }}
                                                >
                                                    {(() => {
                                                        const completedCount =
                                                            habitsStatuses[
                                                                habit.id
                                                            ].filter(
                                                                (s) =>
                                                                    s.status ==
                                                                    2,
                                                            ).length;
                                                        const isGoalReached =
                                                            habit.goal > 0 &&
                                                            completedCount >=
                                                                habit.goal;
                                                        const progress =
                                                            habit.goal > 0
                                                                ? Math.min(
                                                                      (completedCount /
                                                                          habit.goal) *
                                                                          100,
                                                                      100,
                                                                  )
                                                                : 0;
                                                        const goldColor =
                                                            isDarkMode
                                                                ? "#FFD700"
                                                                : "#B8860B"; // Bright gold for dark, deep gold for light

                                                        return (
                                                            <Box
                                                                sx={{
                                                                    width: "100%",
                                                                    display:
                                                                        "flex",
                                                                    flexDirection:
                                                                        "column",
                                                                    gap: 0.5,
                                                                }}
                                                            >
                                                                <Typography
                                                                    variant="caption"
                                                                    sx={{
                                                                        fontWeight:
                                                                            isGoalReached
                                                                                ? "bold"
                                                                                : "medium",
                                                                        color: isGoalReached
                                                                            ? goldColor
                                                                            : "text.secondary",
                                                                        fontSize:
                                                                            "0.75rem",
                                                                    }}
                                                                >
                                                                    {
                                                                        completedCount
                                                                    }{" "}
                                                                    /{" "}
                                                                    {habit.goal}
                                                                </Typography>
                                                                <LinearProgress
                                                                    variant="determinate"
                                                                    value={
                                                                        progress
                                                                    }
                                                                    sx={{
                                                                        height: 6,
                                                                        borderRadius: 5,
                                                                        backgroundColor:
                                                                            theme
                                                                                .palette
                                                                                .divider,
                                                                        "& .MuiLinearProgress-bar":
                                                                            {
                                                                                backgroundColor:
                                                                                    isGoalReached
                                                                                        ? goldColor
                                                                                        : theme
                                                                                              .palette
                                                                                              .primary
                                                                                              .main,
                                                                                borderRadius: 5,
                                                                            },
                                                                    }}
                                                                />
                                                            </Box>
                                                        );
                                                    })()}
                                                </TableCell>
                                            </>
                                        )}
                                    </>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}

            <UpdateHabitModal
                open={editModal.isOpen}
                onClose={editModal.closeModal}
                habit={selectedHabit}
            />
            <DeleteHabitModal
                open={deleteModal.isOpen}
                onClose={deleteModal.closeModal}
                habitId={selectedHabit?.id || null}
            />
        </>
    );
};

export default HabitsTable;
