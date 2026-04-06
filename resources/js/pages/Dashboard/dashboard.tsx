import { useQuery } from "@tanstack/react-query";
import NavBar from "@/components/NavBar";
import MainLayout from "@/components/ui/MainLayout";
import PaperBox from "@/components/ui/PaperBox";
import { dashboard } from "@/api/dashboard";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import { DashboardData } from "@/types";
import HabitsTable from "./HabitsTable";
import AddIcon from "@mui/icons-material/Add";
import CreateHabitModal from "./CreateHabitModal";
import { useModal } from "@/hooks/useModal";
import MonthControls from "./MonthControls";
import { useMonthPicker } from "@/hooks/useMonthPicker";
import CommentsSection from "./CommentsSection";
import { Button } from "@mui/material";

const Dashboard = () => {
    const { isOpen, openModal, closeModal } = useModal();
    const { month, year, label, nextMonth, prevMonth } = useMonthPicker();

    const { data, isLoading, error } = useQuery<DashboardData>({
        queryKey: ["dashboard", month, year],
        queryFn: () =>
            dashboard({
                query: {
                    month,
                    year,
                },
            }),
    });

    if (isLoading) {
        return (
            <MainLayout topRight={<NavBar />}>
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    minHeight="50vh"
                >
                    <CircularProgress />
                </Box>
            </MainLayout>
        );
    }

    if (error) {
        return (
            <MainLayout topRight={<NavBar />}>
                <Alert severity="error">Failed to load dashboard data</Alert>
            </MainLayout>
        );
    }

    const habits = data?.habits || [];
    const comments = data?.comments || [];
    const habitsStatuses = data?.habitsStatuses || {};
    const days = data?.days || [];

    return (
        <MainLayout topRight={<NavBar />}>
            <Grid size={{ xs: 12, md: 6 }}>
                <PaperBox>
                    <div>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                            }}
                        >
                            <Typography variant="h4">Habits</Typography>
                            <MonthControls
                                label={label}
                                onPrev={prevMonth}
                                onNext={nextMonth}
                            />

                            <Button
                                variant="outlined"
                                startIcon={<AddIcon />}
                                onClick={openModal}
                            >
                                New Habit
                            </Button>
                        </Box>

                        <HabitsTable
                            habits={habits}
                            habitsStatuses={habitsStatuses}
                            days={days}
                        />
                    </div>
                </PaperBox>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <CommentsSection comments={comments} />
            </Grid>
            <CreateHabitModal open={isOpen} onClose={closeModal} />
        </MainLayout>
    );
};

export default Dashboard;
