import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

type Props = {
    label: string;
    onPrev: () => void;
    onNext: () => void;
};

const MonthControls = ({ label, onPrev, onNext }: Props) => {
    return (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <IconButton onClick={onPrev} size="small" aria-label="previous month">
                <ChevronLeftIcon />
            </IconButton>
            <Typography
                variant="subtitle1"
                sx={{ fontWeight: "bold", minWidth: 140, textAlign: "center" }}
            >
                {label}
            </Typography>
            <IconButton onClick={onNext} size="small" aria-label="next month">
                <ChevronRightIcon />
            </IconButton>
        </Box>
    );
};

export default MonthControls;
