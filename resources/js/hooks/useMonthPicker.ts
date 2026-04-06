import { useState } from "react";

export const useMonthPicker = () => {
    const [date, setDate] = useState(new Date());

    const nextMonth = () => {
        setDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    };

    const prevMonth = () => {
        setDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    };

    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const label = date.toLocaleString("default", { month: "long", year: "numeric" });

    return {
        month: String(month),
        year: String(year),
        label,
        nextMonth,
        prevMonth,
    };
};
