export type Habit = {
    id: number;
    name: string;
    goal: number;
    order: number;
    created_at: string;
    updated_at: string;
};

export type Comment = {
    id: number;
    text: string;
    date: string;
    created_at: string;
    updated_at: string;
};

export type HabitStatus = {
    day: number;
    date: string;
    status: number;
};

export type MontsDays = {
    day: number;
    weekday_short: string;
    weekday: string;
    date: string;
    is_weekend: boolean;
}

export type DashboardData = {
    year: number;
    month: {
        id: number;
        name: string;
    };
    days: MontsDays[];
    habits: Habit[];
    habitsStatuses: Record<number, HabitStatus[]>;
    comments: Comment[];
};
