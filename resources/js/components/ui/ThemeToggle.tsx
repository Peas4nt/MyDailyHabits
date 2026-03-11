import IconButton from "@mui/material/IconButton";
import DarkMode from "@mui/icons-material/DarkMode";
import LightMode from "@mui/icons-material/LightMode";
import { useThemeMode } from "@/theme/ThemeModeContext";

export default function ThemeToggle() {
    const { mode, toggleMode } = useThemeMode();
    return (
        <IconButton
            onClick={toggleMode}
            aria-label={mode === "dark" ? "Light theme" : "Dark theme"}
        >
            {mode === "dark" ? <LightMode /> : <DarkMode />}
        </IconButton>
    );
}
